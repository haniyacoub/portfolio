/**
 * profile.ts: editable bio figures, career timeline, markets, stack.
 * Kept out of the markup so copy and numbers change in one place.
 */

/** Framing figures shown beside the opening statement.
    These are what a recruiter scans for in the first screenful, so they buy
    breadth of experience and breadth of *work*. Languages moved to /about.
    A good detail, but not worth a third of the headline space. */
export const facts = [
  { value: "5", unit: "yrs", label: "In data analytics", emphasis: false },
  { value: "20+", unit: "rules", label: "Live at AWS, each tested before switch-on", emphasis: false },
  { value: "1", unit: "day", label: "Per investigation with AI agents, down from a week", emphasis: false },
] as const;

/** Career arc, which drives the Timeline.
    CLOSED date ranges on purpose: an open-ended single year ("2021") leaves a
    recruiter unable to work out tenure, which is one of the few hard tokens
    they actually scan for. Each entry names the sector and the real job title,
    because "Statkraft" and "AUTO1" mean nothing to a reader outside Germany. */
export const career = [
  {
    date: "Jul 2020 to Feb 2021",
    org: "Statkraft",
    detail: "Energy · Quantitative analyst intern, energy markets",
  },
  {
    date: "Oct 2021 to Apr 2024",
    org: "AUTO1 Group",
    detail: "Automotive · Data analyst, customer acquisition",
  },
  {
    date: "May 2024 to Mar 2026",
    org: "Zalando",
    detail: "Fashion e-commerce · Senior product analyst, risk & abuse",
  },
  {
    date: "Mar 2026 to present",
    org: "AWS",
    detail: "Cloud · Fraud prevention analyst, payments & fraud prevention",
  },
] as const;

/** Education and ongoing study. The "ongoing" on the last one is the point:
    it says he is still actively levelling up, which reads better than a date
    from years ago. */
export const education = [
  {
    what: "MSc Business Management",
    where: "SRH Berlin University of Applied Sciences, 2018 to 2021",
  },
  {
    what: "BSc Management Sciences",
    where: "German Jordanian University, 2013 to 2018",
  },
  {
    what: "Data Engineering with AWS",
    where: "Udacity nanodegree, 2024 to 2025",
  },
] as const;

/** Markets covered in the Zalando risk work. */
export const markets = ["DE", "NL", "BE", "FR", "IT", "CH"] as const;

/** Stack, stated plainly. */
export const stack = [
  "SQL",
  "Python",
  "PySpark",
  "Amazon Redshift",
  "Databricks",
  "Tableau",
  "Amazon QuickSight",
  "MicroStrategy",
  "Streamlit",
  "AI agents",
] as const;
