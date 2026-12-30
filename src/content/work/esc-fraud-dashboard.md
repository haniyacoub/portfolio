---
title: "Fraud data for a brand-new AWS region"
role: "Fraud Prevention Analyst, AWS Payments and Fraud Prevention"
period: "2026"
theme: "BI · automation"
track: "Tooling"
company: "AWS"
order: 3
featured: false
draft: false
summary: "I own the fraud prevention data for the AWS European Sovereign Cloud. I built its first fraud and revenue dashboard and the daily job that takes action on fraudulent accounts."
context: "The AWS European Sovereign Cloud is AWS's new cloud region for the EU. A new region starts with no shared view of the fraud landing on it, and no automated way to act on it."
contribution: "I own the fraud prevention data in the region. I built its first fraud and revenue dashboard. I also built, and run, the daily automated job that takes action on fraudulent accounts there. Built-in checks must pass before it can shut down many accounts at once."
outcome: "The dashboard is now the organisation's single reference for the region's numbers. The daily job acts on fraud without waiting for a person, and its checks stop it from acting on many accounts at once unless they pass."
impact: "Built the <strong>first fraud and revenue dashboard</strong> for a new AWS region, now the organisation's <strong>single reference</strong> for its numbers."
metrics:
  - chart: "signal-matrix"
    label: "What I built and own for the region"
    signals:
      - "Fraud prevention data"
      - "Fraud and revenue dashboard"
      - "Daily enforcement job"
      - "Checks before bulk action"
    activeCount: 4
    caption: "The dashboard is the organisation's single reference for the region's numbers. The daily job's built-in checks must pass before it can shut down many accounts at once."
tags: ["Dashboards", "SQL", "Automation", "Data ownership"]
---

A new region needs one set of numbers everyone agrees on before it needs anything
clever. The dashboard is that set of numbers.

The daily job is the other half: acting on fraud without waiting for someone to
press a button, with checks that have to pass before it can act on many accounts
at once.
