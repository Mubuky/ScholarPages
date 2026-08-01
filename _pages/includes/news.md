{% assign visible_news_items = site.news.visible_items | default: 3 %}

<span class="anchor" id="-news"></span>

# News

<div class="news-list" id="news-list" data-news-limit="{{ visible_news_items }}">
{% for item in site.data.news %}
  <article class="news-item{% if forloop.index > visible_news_items %} news-item--extra{% endif %}">
    <time class="news-date" datetime="{{ item.datetime }}">{{ item.date }}</time>
    <div class="news-item__body">
      <span class="news-item__icon" aria-hidden="true">{{ item.icon }}</span>
      <div class="news-item__content">{{ item.content | markdownify }}</div>
    </div>
  </article>
{% endfor %}
</div>

{% if site.data.news.size > visible_news_items %}
<div class="news-actions">
  <button class="news-toggle" type="button" data-news-toggle aria-controls="news-list" aria-expanded="false">
    <span class="news-toggle__label">Show more news</span>
    <span class="news-toggle__icon" aria-hidden="true"></span>
  </button>
</div>
{% endif %}
