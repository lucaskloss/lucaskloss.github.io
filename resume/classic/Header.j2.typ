{% macro image() %}
#pad(left: {{ design.header.photo_space_left }}, right: {{ design.header.photo_space_right }}, image("{{ cv.photo.name }}", width: {{ design.header.photo_width }}))
{% endmacro %}

{% macro connection_row(connections) %}
#connections(
{% for connection in connections %}
  [{{ connection }}],
{% endfor %}
)
{% endmacro %}

{% if cv.photo %}
#grid(
{% if design.header.photo_position == "left" %}
  columns: (auto, 1fr),
{% else %}
  columns: (1fr, auto),
{% endif %}
  column-gutter: 0cm,
  align: horizon + left,
{% if design.header.photo_position == "left" %}
  [{{ image() }}],
{% endif %}
  [
{% endif %}
{% if cv.name %}
= {{ cv.name }}
{% endif %}

{% if cv.headline %}
#headline([{{ cv.headline }}])
{% endif %}

{# Start the second row at GitHub, independent of translated text widths. #}
{% set rows = namespace(break_at=cv._connections|length) %}
{% for connection in cv._connections %}
{% if loop.index0 < rows.break_at and ('#connection-with-icon("github")' in connection or '#link("https://github.com/' in connection) %}
{% set rows.break_at = loop.index0 %}
{% endif %}
{% endfor %}
{{ connection_row(cv._connections[:rows.break_at]) }}
{% if rows.break_at < cv._connections|length %}
#v(0.5em)
{{ connection_row(cv._connections[rows.break_at:]) }}
{% endif %}
{% if cv.photo %}
{% if design.header.photo_position == "left" %}
  ]
)
{% else %}
  ],
  [{{ image() }}],
)
{% endif %}
{% endif %}
