---
layout: default
permalink: /blog/
title: Blog
nav: true
nav_order: 1
pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 9
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
---

<div class="post">
  <header class="post-header">
    <p class="label">Blog</p>
    <h1 class="post-title">{{ site.blog_name }}<span class="accent">.</span></h1>
    <p class="post-description">{{ site.blog_description }}</p>
  </header>
  <article class="journal">
    <nav class="topics" aria-label="Topics">
      <a href="{{ '/blog/' | relative_url }}" aria-current="page">All articles</a>
      {% for category in site.categories %}
      <a href="{{ category[0] | slugify | prepend: '/blog/category/' | relative_url }}">{{ category[0] }}</a>
      {% endfor %}
    </nav>
    <div>
      <div class="cards">
        {% for post in paginator.posts %}
        {% include article_card.liquid post=post %}
        {% endfor %}
      </div>
      {% include pagination.liquid %}
    </div>
  </article>
</div>
