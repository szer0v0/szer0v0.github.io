---
layout: post
title: "논문 리뷰"
permalink: /topics/paper-reviews/
portfolio_section: paper-reviews
---

논문의 연구 질문, 핵심 방법, 한계와 재현 결과를 정리합니다.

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
