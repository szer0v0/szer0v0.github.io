---
layout: post
title: 기존 글 모아보기
permalink: /archive/
---

{% for post in site.posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

{% for label in site.ordered_collections %}
{% unless label == "posts" or label == "pages" %}
{% for entry in site[label] %}
- [{{ entry.title }}]({{ entry.url | relative_url }})
{% endfor %}
{% endunless %}
{% endfor %}
