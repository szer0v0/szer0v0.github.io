---
layout: post
title: "개발·연구 일지"
permalink: /topics/research-log/
portfolio_section: research-log
---

개발과 연구 과정에서 만난 문제, 실패한 실험과 해결 과정을 기록합니다.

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

[기존 글 전체 보기]({{ "/archive/" | relative_url }})
