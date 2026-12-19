{# Size the metadata column to its content rather than the fixed Experience width. #}
{% set lines = entry.main_column.splitlines() %}
{# RenderCV uses a single space in each empty cell to skip the unused first row. #}
#regular-entry(
  [ ],
  [ ],
  main-column-second-row: [
    {# Keep 2.5pt of the old 7.5pt blank-row spacing. #}
    #v(2.5pt)
    #grid(
      columns: (1fr, auto),
      column-gutter: 8pt,
      align: (left, right),
      [{{ lines[:2]|join('\n\n')|indent(8) }}],
      [{{ entry.date_and_location_column.splitlines()|join('\n\n')|indent(8) }}],
    )
{% for line in lines[2:] %}
    {{ line|indent(4) }}

{% endfor %}
  ],
)
