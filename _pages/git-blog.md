---
layout: post
title: Git Blog
permalink: /topics/projects/git-blog/
portfolio_section: projects
portfolio_group: git-blog
---

Git 블로그를 만들고 개선하는 과정을 기록합니다.

{% assign group_posts = site.posts | where: "portfolio_section", page.portfolio_section | where: "portfolio_group", page.portfolio_group | sort: "date" %}
{% if group_posts.size > 0 %}
<ul>
{% for post in group_posts %}
<li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <small>{{ post.date | date: "%Y-%m-%d" }}</small></li>
{% endfor %}
</ul>
{% else %}
아직 등록된 글이 없습니다.
{% endif %}
