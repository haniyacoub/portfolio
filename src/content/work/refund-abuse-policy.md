---
title: "150,000 linked groups, 35,000 suspects, 95% confirmed"
role: "Senior Product Analyst, Risk and Abuse"
period: "2024 to 2026"
theme: "Abuse policy"
track: "Precision"
company: "Zalando"
order: 5
featured: true
draft: false
summary: "The policy for closing accounts that abuse refunds. I narrowed 150,000 groups of linked accounts to 35,000 suspects, tested a sample of about 250, and confirmed fraud in 95% of them."
context: "Some customers abuse refunds across several linked accounts. Closing accounts is a strong measure, so the policy had to show it would hit abusers and leave ordinary customers alone."
contribution: "I designed the policy for closing accounts that abuse refunds. I started from 150,000 groups of linked accounts and narrowed them to 35,000 suspects. Then I tested a sample of about 250."
outcome: "Fraud was confirmed in 95% of the sample."
impact: "Narrowed <strong>150,000 groups</strong> of linked accounts to <strong>35,000 suspects</strong>, and confirmed fraud in <strong>95%</strong> of a tested sample of about 250."
indexMetric: 0
metrics:
  - chart: "proportion"
    label: "Fraud confirmed in the tested sample"
    value: 95
    of: "of a tested sample of about 250"
    remainderLabel: "Not confirmed"
  - chart: "gate-funnel"
    label: "From every linked group to a policy worth acting on"
    unit: "groups"
    stages:
      - name: "Groups of linked accounts"
        survivors: 150000
      - name: "Suspects"
        survivors: 35000
        key: true
      - name: "Sample tested"
        note: "About 250 tested. Fraud confirmed in 95% of them."
tags: ["Policy design", "Refund abuse", "Sampling", "SQL"]
---

The work ran in three steps: find the groups of linked accounts, narrow them to
the ones that look like abuse, and test a sample. Fraud was confirmed in 95% of
that sample.
