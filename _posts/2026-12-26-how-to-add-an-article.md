---
layout: post
title: How to add an article to this site
description: One text file per article. The page, the card and the listing are made for you.
date: 2026-12-26
categories: Guides
tags: writing
art: wave
---

_This is a sample article, written to show the design. Delete its file when you no longer need it._

Every article is one text file in the `_posts` folder. Its name starts with the date, so an article for 5 January 2027 could be called `2027-01-05-my-first-article.md`.

## Start with the details

The top of the file holds the title and a few settings:

```yaml
---
layout: post
title: My first article
description: One sentence that appears on the card.
date: 2027-01-05
categories: Physics
art: lattice
---
```

The category becomes a topic in the list beside the articles. A new category appears there as soon as one article uses it.

## Choose a picture

Each card has a picture. Set `art` to `lattice`, `wave` or `orbit` for one of the drawings, or set `thumbnail` to the path of your own image.

## Write below the details

Everything after the second row of dashes is the article, in Markdown. Leave a blank line between paragraphs, and start a heading with `##`.

Save the file, and the article appears on the blog and on the home page.
