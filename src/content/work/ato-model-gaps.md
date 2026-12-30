---
title: "Owning what an account-takeover model gets wrong"
role: "Fraud Prevention Analyst, AWS Payments and Fraud Prevention"
period: "2026"
theme: "Model outcomes · rules"
track: "Precision"
company: "AWS"
order: 1
featured: true
draft: false
summary: "Scientists build the model that detects accounts taken over by attackers. I answer for how its predictions hold up, and write the rules that close the gaps it leaves."
context: "AWS runs a machine learning model that detects accounts taken over by attackers. A model like this is never finished: some takeovers get through, and some are caught later than they should be. Someone has to own those misses and turn them into fixes."
contribution: "I own the results of the model across AWS. I investigate the accounts it missed or caught too late and find the cause. I tell the scientists what to fix, such as which cases the model should learn from next. To close the gaps the model leaves, I write and propose rules on top of it. Each rule is tested on past cases, run silently beside the live system to prove it holds, and only then switched on and monitored."
outcome: "More than 20 rules I wrote and proposed are live, closing gaps the model leaves with very few false alarms. Separately, I designed rules that catch thousands of abusive accounts with almost no effect on legitimate customers, and set usage limits for Amazon EBS based on each customer's risk score, which caps what a fraudulent account can use."
impact: "<strong>More than 20 rules</strong> live on top of the model, each one <strong>tested on past cases and run silently</strong> before switch-on."
metrics:
  - chart: "stat"
    label: "Rules live on top of the model"
    value: "20+"
    context: "Each tested on past cases and run silently beside the live system before it was switched on."
  - chart: "gate-funnel"
    label: "How a rule earns its place"
    stages:
      - name: "Tested on past cases"
        note: "Does it catch what it should, and how many good customers would it touch?"
      - name: "Run silently"
        note: "Beside the live system, with no action taken, to prove it holds on new traffic."
      - name: "Switched on"
        key: true
      - name: "Monitored"
        note: "False alarms watched after launch, not only before."
tags: ["Model outcomes", "Rules", "False positives", "SQL"]
---

The model is someone else's to build and mine to answer for.

When it misses a takeover, the useful question is not who the attacker was but
why the model did not see it. The answer goes back to the scientists as
something they can act on, such as which cases the model should learn from
next.

Some gaps are closed with rules on top of the model. None of them goes live on
faith: each is tested on past cases, then
run silently beside the live system, and only switched on once it has held.
