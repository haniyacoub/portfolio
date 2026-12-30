---
title: "Forecasting review volume as a range, not a single line"
role: "Fraud Prevention Analyst, AWS Payments and Fraud Prevention"
period: "2026"
theme: "Forecasting"
track: "Forecasting"
company: "AWS"
order: 4
featured: false
draft: false
summary: "A forecast of how many cases human reviewers will receive, built by simulating 40,000 scenarios. It gave the team a low and a high figure to plan staffing around."
context: "Staffing a review team needs a forecast of how many cases will arrive. A single number hides how uncertain that is, and plans built on it break the first time reality lands outside it."
contribution: "I forecast how many cases human reviewers will receive by simulating 40,000 scenarios, and reported the result as a range rather than one figure."
outcome: "The team got a low and a high figure to plan staffing around, instead of a single line that would be wrong in one direction or the other."
impact: "<strong>40,000 simulated scenarios</strong> turned into a <strong>low and a high figure</strong> for staffing."
metrics:
  - chart: "stat"
    label: "Scenarios simulated"
    value: "40,000"
    context: "Reported as a low and a high figure to plan staffing around."
tags: ["Monte Carlo", "Forecasting", "Python", "Planning"]
---

A forecast is only useful if it says how wrong it might be.

Simulating many scenarios turns one guess into a range. The team plans for the
low end and the high end, instead of planning for one number and being surprised.
