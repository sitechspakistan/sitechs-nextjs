---
title: "n8n Pricing in 2027: What n8n Really Costs (Plans, Hosting, AI and Build)"
seoTitle: "n8n Pricing 2027: What n8n Really Costs"
description: "n8n pricing explained: Cloud plans from $20/month, free self-hosting, and the real cost of hosting, AI usage and building workflows."
date: 2026-12-29
topic: ai-automation
author: sitechs
cover: https://images.unsplash.com/photo-1743385779347-1549dabf1320
coverAlt: "A notebook with a hand-drawn workflow diagram and a pen"
takeaways:
  - "n8n Cloud costs $20 a month for 2,500 workflow executions (Starter) or $50 a month for 10,000 (Pro), billed annually."
  - "The Community edition is free if you host it yourself."
  - "Your real bill also includes hosting, AI usage and the time to build and maintain workflows, which usually costs more than the plan itself."
---

n8n is one of the cheapest automation tools you can pick, because it charges per workflow run, not per step or per user. But the price on the plan card is only one of four costs. As an [AI automation agency](/services/ai-automations) that builds n8n workflows every week, we see all four on real invoices. This guide breaks down each one, so you can budget before you build. If you are still choosing what to automate, start with our list of [AI automations that pay off first for small businesses](/blog/ai-for-small-business).

We checked the prices below on [n8n's pricing page](https://n8n.io/pricing) on December 29, 2026.

## n8n pricing plans at a glance

Every n8n plan includes unlimited users, unlimited workflows and every integration. You pay for how many times your workflows run each month.

| Plan | Price (billed annually) | Executions per month | Hosting | Best for |
| --- | --- | --- | --- | --- |
| Community | Free | No plan limit | You host it | Technical teams with their own server |
| Starter | $20/month | 2,500 | n8n Cloud | First 1–3 workflows |
| Pro | $50/month | 10,000 | n8n Cloud | Small teams running daily automations |
| Business | $800/month | 40,000 | Self-hosted only | Companies needing SSO, Git and multiple environments |
| Enterprise | Custom quote | Custom | Cloud or self-hosted | Large teams with SLA and compliance needs |

Prices are in US dollars. Visitors in Europe see euros: €20 for Starter, €50 for Pro and €667 for Business. Monthly billing costs more than annual billing. n8n also offers a free Cloud trial with no credit card, which includes 1,000 executions.

## What counts as an n8n execution?

One execution is one full run of a workflow, however many steps it has. A 2-step workflow and a 40-step workflow each count as one execution per run. That is the main reason n8n gets cheaper than Zapier as your workflows get more complex, because [Zapier counts every successful action step as a task](https://help.zapier.com/hc/en-us/articles/8496196837261).

To pick a plan, count how often each workflow is triggered:

| Workflow | How often it runs | Executions per month | Plan that fits |
| --- | --- | --- | --- |
| New website lead goes to the CRM, with a Slack alert | 15 leads a day | 450 | Starter |
| Orders sync to a Google Sheet | On a schedule, every hour | 720 | Starter |
| Inbox checked for new invoices | On a schedule, every 5 minutes | 8,640 | Pro |

The first two together use 1,170 executions, well within Starter. The third one alone needs Pro, only because its schedule runs so often.

A schedule uses one execution every time it fires, even when there is nothing to do. A webhook runs only when something happens. n8n's app triggers that check for new data, such as the Google Drive trigger, [count only when they find something](https://docs.n8n.io/workflows/executions/).

## The n8n costs that aren't on the pricing page

1. **Hosting (self-hosted only).** The Community edition is free, but you pay for the server. A small cloud server for a few workflows typically costs $10–$50 a month. Add backups and someone's time for updates and security fixes.
2. **AI usage.** If a workflow calls OpenAI, Claude or Gemini, those providers bill you per use on your own account. Costs range from a few dollars to a few hundred dollars a month, depending on volume and the model you choose.
3. **Building and maintaining workflows.** Someone has to design, test and monitor each workflow, and fix it when an app changes its API. For most small businesses, this is the largest cost. You can do it in-house or bring in [AI automation engineers](/hire/ai-automation-engineers).
4. **The jump between plans.** Pro is $50 a month and Business is $800 a month, 16 times more. If you need SSO or Git version control, plan for that jump early, or self-host the Community edition instead if you can do without them.

## n8n Cloud vs self-hosted: which costs less?

Self-hosting is cheaper on paper, and n8n Cloud is cheaper once you count your team's time. Pick based on who will look after the server.

| | n8n Cloud (Starter or Pro) | Self-hosted Community edition |
| --- | --- | --- |
| Software cost | $20–$50 a month | Free |
| Server cost | Included | About $10–$50 a month |
| Execution limit | 2,500 or 10,000 a month | Limited only by your server |
| Updates, backups, security | Handled by n8n | Your job |
| Where data lives | n8n's servers | Your own server, useful for strict data rules |
| Best for | Teams without a developer | Teams with a developer, or high volumes |

Our rule of thumb: start on Cloud while you have fewer than 5 workflows. Move to self-hosting when you regularly pass 10,000 executions a month, or when clients require you to keep data on your own servers.

## How much does it cost to build n8n workflows?

At Sitechs, one production workflow costs $1,500–$3,000 as a fixed price, including 30 days of support. A set of 3–5 connected automations costs $3,000–$8,000. That covers mapping the process, building, testing, error alerts and handover. Freelance n8n developers typically charge $40–$100 an hour, and senior specialists charge more.

You can see what these builds look like in our [case studies](/case-studies), or talk to our [n8n developers](/hire/n8n-developers) about your own workflow. To check whether a build would pay for itself, use the sums in our guide to [what AI automation costs a small business](/blog/ai-automation-cost).

### What the first year really costs: three examples

| Business | Setup | n8n plan (1 year) | Build | First-year total, before AI usage |
| --- | --- | --- | --- | --- |
| Agency with one lead-routing workflow | n8n Cloud Starter | $240 | $1,500–$3,000 | About $1,740–$3,240 |
| Small team with 3–5 daily automations | n8n Cloud Pro | $600 | $3,000–$8,000 | About $3,600–$8,600 |
| Company with high volumes and strict data rules | Self-hosted Community | Free, plus $120–$600 for the server | $3,000–$8,000 | About $3,120–$8,600 |

The pattern is clear: the n8n plan is usually less than a fifth of the first-year cost. Choosing the right workflows to automate matters far more than choosing between Starter and Pro.

## 5 ways to keep your n8n bill low

1. **Use webhooks instead of schedules.** A workflow that runs only when something happens uses a fraction of the executions.
2. **Combine small workflows.** One workflow that handles a new lead end to end counts as one execution, not five.
3. **Pay annually** once you know which plan fits. It is cheaper than monthly billing.
4. **Use a smaller AI model** for simple jobs like sorting emails, and save the larger models for writing and reasoning.
5. **Add error alerts from day one.** A broken workflow that fails silently costs more in lost leads than any n8n plan.

## n8n pricing FAQ

### Is n8n free?

Yes, the Community edition is free to self-host, with no execution limit from n8n. You still pay for the server it runs on. n8n Cloud starts at $20 a month.

### Does n8n charge per user?

No. Every plan includes unlimited users and workflows. You pay only for monthly executions.

### How much does an n8n execution cost?

On Starter, 2,500 executions cost $20, about $0.008 each. On Pro, 10,000 cost $50, about $0.005 each.

### Is n8n cheaper than Zapier?

For workflows with many steps, usually yes. n8n counts one execution per workflow run, while Zapier counts each successful action step as a task.

### How much does it cost to hire an n8n developer?

Freelancers typically charge $40–$100 an hour. Sitechs builds a production workflow for a fixed $1,500–$3,000, including 30 days of support. If you'd rather have someone on your team, you can [hire an n8n developer](/hire/n8n-developers) full-time or part-time.

## Get a cost estimate for your workflows

Not sure which plan you need, or what your workflow will cost to build? Book a [free automation audit](/start-a-project). In 30 minutes, we'll map one process, estimate its monthly executions and give you a fixed build price in writing.
