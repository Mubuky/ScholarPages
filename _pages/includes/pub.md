{% assign publication_data = site.data.publications %}

<span class="anchor" id="-publications"></span>

# Publications

<p class="publication-legend"><span><sup>*</sup> Equal contribution &nbsp;&nbsp; <sup>†</sup> Project lead</span> <span>The leading papers are <mark>highlighted</mark>.</span></p>

<div class="publication-filter" role="group" aria-label="Filter publications by research topic">
  <button class="publication-filter__button is-active" type="button" data-publication-filter="all" aria-pressed="true">All <span class="publication-filter__count" aria-hidden="true"></span></button>
  {% for topic in publication_data.topics %}
  <button class="publication-filter__button" type="button" data-publication-filter="{{ topic[0] }}" aria-pressed="false">{{ topic[1] }} <span class="publication-filter__count" aria-hidden="true"></span></button>
  {% endfor %}
</div>

<p id="publication-filter-status" class="screen-reader-text" aria-live="polite"></p>

{% for paper in publication_data.papers %}
{% include publication-card.html paper=paper %}
{% endfor %}
