---
title: "From a week to a day: AI agents for investigators"
role: "Fraud Prevention Analyst, AWS Payments and Fraud Prevention"
period: "2026"
theme: "AI tooling"
track: "Tooling"
company: "AWS"
order: 2
featured: true
draft: false
summary: "AI agents that gather the evidence on an account, weigh the warning signs and draft the case report. An investigation that took about a week now takes about a day."
context: "A fraud investigation starts with gathering evidence from many places before anyone can judge the account. That first pass is slow and repetitive. Separately, many flagged cases were never reviewed by a person, so nobody knew which flags were right."
contribution: "I built AI agents that do the first pass of an investigation: they gather the evidence on an account, weigh the warning signs and draft the case report for an investigator to check. I also built a process in which an AI model labels flagged cases that no person had reviewed."
outcome: "Investigators start from a drafted case instead of a blank page. And the team can now see which flags were right and which were wrong, including on cases no person had looked at."
impact: "An investigation that took <strong>about a week</strong> now takes <strong>about a day</strong>."
indexMetric: 0
metrics:
  - chart: "stat"
    label: "Time per investigation"
    value: "1"
    unit: "day"
    context: "About a day with the agents. It took about a week before."
tags: ["AI agents", "LLM", "Investigations", "Labelling"]
---

The agents do the gathering; the investigator still makes the call.

The time saved comes from the first pass: collecting the evidence, laying out the
warning signs and drafting the report. The judgement at the end stays with a
person.

The labelling process answers a quieter question. A flag nobody reviews is a
flag nobody can learn from. Labelling those cases shows which flags were right
and which were wrong.
