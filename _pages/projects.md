---
layout: post
title: "프로젝트"
permalink: /topics/projects/
portfolio_section: projects
---

문제 정의부터 구현, 평가와 회고까지 프로젝트의 전체 과정을 기록합니다.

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
