---
layout: post
title: "컴퓨터공학"
permalink: /topics/computer-science/
portfolio_section: computer-science
---

자료구조, 알고리즘, 운영체제, 네트워크와 데이터베이스를 공부하고 구현합니다.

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
