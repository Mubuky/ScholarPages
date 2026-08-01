{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign scholar_badge_url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class="anchor" id="about-me"></span>

# Biography

Write a concise introduction covering your current role, institution, and academic background. Link the people and organizations that help visitors understand your work.

Describe your research interests and current focus in one short paragraph. You can optionally display an automatically updated [Google Scholar citation badge]({{ site.author.googlescholar }}) using the generated endpoint:

[![Google Scholar citations](https://img.shields.io/endpoint?url={{ scholar_badge_url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations)]({{ site.author.googlescholar }})
