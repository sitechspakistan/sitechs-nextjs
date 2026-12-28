---
# HOW TO PUBLISH
#  1. Copy this file. Name it after the search, for example website-redesign-cost.md.
#     The file name becomes the address, so do not change it after publishing.
#  2. Fill in the settings below and write the article under the second ---.
#  3. Look at it on http://localhost:3000/blog while draft is true.
#  4. Run: npm run blog:check
#  5. Delete the draft line and push. When it is live, run: npm run indexnow

draft: true                      # only visible on your computer
title: "The question or topic, in the words people search"
seoTitle: ""                     # optional, a shorter title for Google (under 60 characters)
description: "One or two sentences that answer the search and say what the reader gets. 110 to 160 characters."
date: 2027-01-01
# updated: 2027-06-01            # add when you really change the article
topic: ai-automation             # ai-automation, web-development, web-design, seo, chrome-extensions, hiring
author: sitechs                  # or a person from src/data/blog.js
cover: /assets/blog/file-name.jpg  # 1600 x 900, in public/assets/blog, or an images.unsplash.com address
coverAlt: "What the picture shows"
takeaways:                       # two to four short lines that answer the question
  - "The direct answer, with the number or the choice."
  - "The second most useful thing to know."
---

Answer the question in the first two or three sentences. Then say who this is for.

## A heading that says what the section covers

Start each section with its main point. Use your own numbers, screenshots and
examples: that is what other sites cannot copy.

Link to a [related service](/services/ai-automations) and to another article
where it helps the reader. Link to the source when you quote a fact.

![What the picture shows](/assets/blog/another-file.jpg "Optional caption")

| Option | Cost | Good for |
| --- | --- | --- |
| First | $100 | Small teams |
| Second | $300 | Larger teams |

## FAQ

### A question people really ask?

A short, complete answer. The questions here are also given to search engines as
structured data.
