# lucaskloss.github.io

## Résumé (English, German, French)

Edit the English résumé and its layout in [`resume/resume-en.yaml`](resume/resume-en.yaml), a standard [RenderCV](https://docs.rendercv.com/) input file. To change or remove the shared headshot, edit `cv.photo`. Only commit the photo or generated files if you want them in this public repository.

With `uv` installed, run from the repository root:

```sh
uv sync --project resume --locked
uv run --project resume --locked python resume/build-resumes.py
```

[`resume/pyproject.toml`](resume/pyproject.toml) declares the Python version and RenderCV dependency; [`resume/uv.lock`](resume/uv.lock) pins the resolved versions. `uv sync` creates `resume/.venv`. If you skip it, `uv run` syncs the environment automatically.

This writes matching `.pdf` and `.typ` files for `resume-en`, `resume-de`, and `resume-fr` to `resume/build/`. If configured, the shared headshot is copied there because the Typst files reference it. The first build may download Python, RenderCV, and a Typst package. You do not need to install the Typst CLI separately. The old Typst template and its inputs are preserved in [`resume/legacy/`](resume/legacy/) and are no longer used by RenderCV.

To render just English with the standard RenderCV CLI (outputs go to `resume/rendercv_output/`):

```sh
uv run --project resume --locked rendercv render resume/resume-en.yaml
```

German and French translations are stored in [`resume-translations.yaml`](resume/resume-translations.yaml), keyed by the exact English text. The multilingual build translates section headings and descriptive content; RenderCV formats structured dates for each language. Without an API key, add translations for new or changed text to the catalog. For text that should stay the same, use the English text as the `de` and `fr` values.

### Automatically translate and rebuild on save

Set `DEEPL_API_KEY` in your shell environment (don’t put it in the repository), then run:

```sh
uv run --project resume --locked python resume/build-resumes.py --watch --translate
```

While this command is running, saving the English source rebuilds the PDF and Typst files for all three languages. Only new or changed text in translatable fields (such as headings, job titles, and highlights) is sent to DeepL. The photo, name in the header, email, phone, and social links are not sent. The script saves the results to the translation catalog so you can review or edit them and subsequent builds can reuse them. DeepL’s API quota and pricing depend on your plan. Omit `--watch` for a one-time translation and build, or omit `--translate` to watch with manual translations.