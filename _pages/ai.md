---
layout: post
title: "인공지능"
permalink: /topics/ai/
portfolio_section: ai
---

머신러닝과 딥러닝의 원리를 이해하고 모델 구현 및 실험 결과를 기록합니다.

{% assign section_posts = site.posts | where: "portfolio_section", page.portfolio_section %}
{% if section_posts.size > 0 %}
<ul>
{% for post in section_posts %}
<li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <small>{{ post.date | date: "%Y-%m-%d" }}</small></li>
{% endfor %}
</ul>
{% else %}
아직 등록된 글이 없습니다.
{% endif %}
