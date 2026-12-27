---
layout: post
title: Equations, code and figures in an article
description: A look at how the parts of a technical article appear on the page.
date: 2026-12-27
categories: Guides
tags: writing math code
art: lattice
---

_This is a sample article, written to show the design. Delete its file when you no longer need it._

## Equations

Equations are written in LaTeX. This is the Bose-Hubbard model with power-law hopping in one dimension:

$$
H = -t \sum_{i<j} \frac{1}{|i-j|^{\alpha}} \left( b_i^\dagger b_j + \text{h.c.} \right) + \frac{U}{2} \sum_i n_i (n_i - 1)
$$

They also work inside a sentence: the exponent $$\alpha$$ sets how quickly hopping falls off with distance.

## Figures

<figure class="drawing">
{% include hopping.liquid %}
<figcaption>A boson can hop to any site, but less readily the farther away it is.</figcaption>
</figure>

## Code

```julia
# Hopping amplitude between two sites a distance r apart
hopping(r, α; t = 1.0) = t / r^α

[hopping(r, 2.0) for r in 1:4]
```

## Tables and quotes

| Distance | Hopping for α = 2 |
| -------- | ----------------- |
| 1        | 1                 |
| 2        | 1/4               |
| 3        | 1/9               |

> A quotation, or a sentence worth pausing on, stands apart like this.
