"""Build English, German, and French résumés with RenderCV."""

import argparse
from copy import deepcopy
import json
import os
from pathlib import Path
import sys
import tempfile
import time
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from rendercv.exception import RenderCVUserError
from rendercv.renderer.pdf_png import generate_pdf
from rendercv.renderer.typst import generate_typst
from rendercv.schema.rendercv_model_builder import build_rendercv_model_from_commented_map
from ruamel.yaml import YAML, YAMLError
from typst import TypstError

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "resume-en.yaml"
CATALOG = ROOT / "resume-translations.yaml"
HEADER = ROOT / "classic" / "Header.j2.typ"
LANGUAGES = {"en": "english", "de": "german", "fr": "french"}
TRANSLATABLE_FIELDS = {
    "area", "name", "institution", "position", "location", "summary", "highlights",
    "label", "details", "title", "bullet", "number", "reversed_number",
}


def read_mapping(text, path):
    data = YAML().load(text)
    if not isinstance(data, dict):
        raise ValueError(f"{path.name} must contain a YAML mapping.")
    return data


def map_cv_text(cv, transform):
    # Restrict translation to display text; contact fields, paths, and dates stay local.
    def map_text(value):
        if isinstance(value, str) and value.strip():
            return transform(str(value))
        if isinstance(value, list):
            return [map_text(item) for item in value]
        return value

    def map_entry(entry):
        if isinstance(entry, dict):
            return {
                key: map_text(value) if key in TRANSLATABLE_FIELDS else value
                for key, value in entry.items()
            }
        return map_text(entry)

    result = dict(cv)
    for key in ("location", "headline"):
        if key in cv:
            result[key] = map_text(cv[key])
    source_sections = cv.get("sections")
    if source_sections is not None:
        if not isinstance(source_sections, dict):
            raise ValueError("cv.sections must map section titles to lists of entries.")
        sections = {}
        for heading, entries in source_sections.items():
            if not isinstance(heading, str) or not isinstance(entries, list):
                raise ValueError("Each résumé section must have a text heading and a list of entries.")
            title = transform(str(heading))
            if title in sections:
                raise ValueError(f"Two résumé sections have the same translated heading: {title}")
            sections[title] = [map_entry(entry) for entry in entries]
        result["sections"] = sections
    return result


def deepl_translate(texts, lang, key):
    host = "api-free.deepl.com" if key.endswith(":fx") else "api.deepl.com"
    request = Request(
        f"https://{host}/v2/translate",
        data=json.dumps({"text": texts, "source_lang": "EN", "target_lang": lang.upper()}).encode(),
        headers={"Authorization": f"DeepL-Auth-Key {key}", "Content-Type": "application/json"},
    )
    try:
        with urlopen(request, timeout=30) as response:
            translations = [item["text"] for item in json.load(response)["translations"]]
    except HTTPError as error:
        raise RuntimeError(f"DeepL translation to {lang} failed (HTTP {error.code}).") from error
    if len(translations) != len(texts) or not all(translations):
        raise RuntimeError(f"DeepL returned incomplete {lang} translations.")
    return translations


def update_translations(cv, allow_translation):
    original = CATALOG.read_text(encoding="utf-8")
    catalog = read_mapping(original, CATALOG)
    texts = {}

    def collect(text):
        texts[text] = None
        return text

    map_cv_text(cv, collect)
    missing = {
        lang: [text for text in texts if not catalog.get(text, {}).get(lang)]
        for lang in LANGUAGES if lang != "en"
    }
    if not any(missing.values()):
        return catalog
    if not allow_translation:
        lines = [f"  {lang}: {text}" for lang, values in missing.items() for text in values]
        raise RuntimeError(
            "Add missing entries to resume-translations.yaml or rerun with --translate:\n"
            + "\n".join(lines)
        )
    key = os.environ.get("DEEPL_API_KEY", "").strip()
    if not key:
        raise RuntimeError("Set DEEPL_API_KEY in your environment to use --translate.")
    for lang, values in missing.items():
        if values:
            print(f"Translating {len(values)} new or changed string(s) to {lang} with DeepL.", flush=True)
        for start in range(0, len(values), 50):
            batch = values[start:start + 50]
            for text, translation in zip(batch, deepl_translate(batch, lang, key)):
                catalog.setdefault(text, {})[lang] = translation
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        updated = Path(temp) / CATALOG.name
        yaml = YAML()
        yaml.width = 200
        with updated.open("w", encoding="utf-8") as stream:
            yaml.dump(catalog, stream)
        if CATALOG.read_text(encoding="utf-8") != original:
            raise RuntimeError("The translation catalog changed during the request. Run the build again.")
        updated.replace(CATALOG)
    return catalog


def read_source():
    source = read_mapping(SOURCE.read_text(encoding="utf-8"), SOURCE)
    if not isinstance(source.get("cv"), dict):
        raise ValueError(f"{SOURCE.name} must contain a cv mapping.")
    return source


def render_resume(source, lang, catalog, pdf):
    data = deepcopy(source)
    if lang != "en":
        data["cv"] = map_cv_text(data["cv"], lambda text: catalog[text][lang])
        data["locale"] = {"language": LANGUAGES[lang]}
    settings = data.get("settings") or {}
    render_command = settings.get("render_command") or {}
    data["settings"] = {**settings, "render_command": {
        **render_command,
        "output_folder": str(pdf.parent),
        "typst_path": str(pdf.with_suffix(".typ")),
        "pdf_path": str(pdf),
        "dont_generate_typst": False,
        "dont_generate_pdf": False,
    }}
    model = build_rendercv_model_from_commented_map(data, input_file_path=SOURCE)
    generate_pdf(model, generate_typst(model))


def build(output, allow_translation):
    source = read_source()
    catalog = update_translations(source["cv"], allow_translation)
    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output) as temp:
        staging = Path(temp)
        for lang in LANGUAGES:
            render_resume(source, lang, catalog, staging / f"resume-{lang}.pdf")
        # RenderCV stages the shared photo alongside the Typst sources.
        for artifact in staging.iterdir():
            artifact.replace(output / artifact.name)
    print(f"Built EN, DE, and FR PDFs and Typst sources in {output}", flush=True)


def snapshot():
    paths = [SOURCE, CATALOG, HEADER]
    try:
        photo = read_source()["cv"].get("photo")
        if isinstance(photo, str) and photo:
            paths.append(ROOT / photo)
    except (OSError, ValueError, YAMLError):
        pass  # The build reports source errors; keep watching for a fix.
    result = {}
    for path in paths:
        try:
            stat = path.stat()
            result[path] = (stat.st_mtime_ns, stat.st_size)
        except FileNotFoundError:
            result[path] = None
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", type=Path, default=ROOT / "build")
    parser.add_argument("--watch", action="store_true", help="rebuild when résumé inputs change")
    parser.add_argument("--translate", action="store_true", help="send missing strings to DeepL and save the results")
    args = parser.parse_args()
    previous = None
    try:
        while True:
            current = snapshot() if args.watch else None
            if not args.watch or current != previous:
                previous = current
                try:
                    build(args.output_dir.resolve(), args.translate)
                except (OSError, ValueError, RuntimeError, YAMLError, RenderCVUserError, TypstError) as error:
                    print(f"Build failed: {error}", file=sys.stderr)
                    if not args.watch:
                        return 1
            if not args.watch:
                return 0
            time.sleep(1)
    except KeyboardInterrupt:
        return 0


if __name__ == "__main__":
    sys.exit(main())
