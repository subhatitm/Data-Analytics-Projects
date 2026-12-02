window.CAREER_PATHS = [
  {
    id: "analyst",
    title: "General Analytics",
    role: "Data Analyst",
    summary: "Turn a business question into reliable data, clear charts, and a recommendation someone can act on.",
    metrics: ["Weekly volume", "Completion rate", "Median turnaround"],
    steps: [
      "Define the decision, the reporting period, and the unit each row represents.",
      "Clean the records, check for duplicates, and calculate the same metrics across segments.",
      "Present the most important change and name the next question worth investigating."
    ],
    topic: "Analytics Foundations",
    project: {
      title: "Build a weekly performance report",
      description: "Use a sample service-request log to explain how workload and response times changed over eight weeks.",
      tools: ["Excel or Google Sheets", "SQL"],
      deliverables: [
        "Document the row grain, data checks, and metric definitions.",
        "Build a weekly scorecard with volume, completion rate, and turnaround time.",
        "Write a short recommendation supported by two charts."
      ],
      estimated: "3–5 hours"
    }
  },
  {
    id: "finance",
    title: "Finance",
    role: "FP&A Analyst",
    summary: "Explain budget variances and show which revenue or cost assumptions drive the forecast.",
    metrics: ["Budget variance", "Gross margin", "Forecast error"],
    steps: [
      "Align the budget and actuals by month, account, and cost center.",
      "Calculate dollar and percentage variances, then trace the largest differences to their drivers.",
      "Build a forecast with explicit assumptions and show how changing them affects the result."
    ],
    topic: "Spreadsheets",
    project: {
      title: "Explain a missed monthly budget",
      description: "Use sample budget and actuals tables to explain a margin shortfall and update the next-quarter forecast.",
      tools: ["Excel or Google Sheets", "Power BI"],
      deliverables: [
        "Reconcile actuals to the supplied totals.",
        "Build a variance bridge for the largest revenue and cost drivers.",
        "Compare base and downside forecasts and document their assumptions."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    role: "Supply Chain Analyst",
    summary: "Find where shipments miss promised dates and prioritize fixes by carrier, route, or warehouse.",
    metrics: ["On-time delivery", "Transit time", "Freight cost per shipment"],
    steps: [
      "Join shipment milestones to promised delivery dates and standardize timestamps.",
      "Compare delivery rates and transit times by route and carrier, with shipment volume alongside each rate.",
      "Identify the routes with the most late shipments and quantify the cost and service trade-off."
    ],
    topic: "SQL",
    project: {
      title: "Diagnose late deliveries",
      description: "Use sample shipment, carrier, and order tables to identify where late deliveries concentrate.",
      tools: ["SQL", "Power BI or Tableau"],
      deliverables: [
        "Write a query that returns one row per shipment.",
        "Build a route scorecard that shows volume, on-time delivery, and cost.",
        "Recommend one route or carrier to investigate and state the evidence needed."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "operations",
    title: "Operations",
    role: "Operations Analyst",
    summary: "Pinpoint workflow bottlenecks and estimate how a process change could affect throughput.",
    metrics: ["Throughput", "Cycle time", "Rework rate"],
    steps: [
      "Map the workflow stages and define when each case enters and leaves a stage.",
      "Separate waiting from processing time and compare high-volume periods with typical periods.",
      "Estimate the effect of reducing wait or rework at the largest bottleneck."
    ],
    topic: "Applied Analytics",
    project: {
      title: "Find a processing bottleneck",
      description: "Use a sample application workflow log to identify which stage contributes most to slow case completion.",
      tools: ["SQL", "Excel or Google Sheets"],
      deliverables: [
        "Create a stage-level table with processing and waiting times.",
        "Compare throughput and rework across stages and shifts.",
        "Estimate the impact of one change and define a metric to track after launch."
      ],
      estimated: "3–5 hours"
    }
  },
  {
    id: "travel",
    title: "Travel & Hospitality",
    role: "Travel Analytics Analyst",
    summary: "Use bookings and seasonal demand to anticipate occupancy, cancellations, and staffing needs.",
    metrics: ["Occupancy", "Cancellation rate", "Booking lead time"],
    steps: [
      "Build a daily bookings table with capacity, stay dates, and cancellation status.",
      "Compare lead times and cancellation patterns by channel, weekday, and season.",
      "Forecast weekly demand and measure how well it performs against a seasonal baseline."
    ],
    topic: "Statistics",
    project: {
      title: "Forecast hotel occupancy",
      description: "Use sample reservations and room inventory to forecast four weeks of occupancy for a hotel.",
      tools: ["Python or Excel", "Tableau or Power BI"],
      deliverables: [
        "Plot booking lead time and cancellations by channel.",
        "Backtest the forecast against a seasonal baseline.",
        "Share a four-week demand chart and identify dates at risk of exceeding capacity."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "healthcare",
    title: "Healthcare",
    role: "Healthcare Operations Analyst",
    summary: "Measure access to care and appointment capacity using de-identified or synthetic scheduling data.",
    metrics: ["Wait to appointment", "No-show rate", "Slot utilization"],
    steps: [
      "Use synthetic or de-identified data and define which appointments count as eligible.",
      "Compare appointment waits and missed visits across clinics, times, and booking channels.",
      "Identify a scheduling change that could be tested and define how to evaluate it."
    ],
    topic: "Statistics",
    project: {
      title: "Improve appointment access",
      description: "Use a synthetic outpatient appointment log to see when long waits and unused slots occur together.",
      tools: ["SQL", "Power BI or Tableau"],
      deliverables: [
        "Document the eligibility rules and separate cancellations from no-shows.",
        "Show wait-time distributions and appointment volumes by clinic.",
        "Propose one scheduling test with a success metric and a capacity guardrail."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "marketing",
    title: "Marketing",
    role: "Marketing Analyst",
    summary: "Connect campaign spend to acquisition results and explain where the conversion funnel loses customers.",
    metrics: ["Conversion rate", "Cost per acquisition", "Return on ad spend"],
    steps: [
      "Normalize campaign names and join spend, visits, conversions, and revenue at a common grain.",
      "Compare funnel rates by channel and check how results change under different attribution rules.",
      "Recommend a budget test and specify the volume and efficiency metrics that determine success."
    ],
    topic: "Marketing Analytics",
    project: {
      title: "Evaluate campaign efficiency",
      description: "Use sample campaign and conversion data to compare channel efficiency and propose a small budget reallocation.",
      tools: ["SQL", "Looker Studio or Power BI"],
      deliverables: [
        "Create a campaign report that reconciles spend and conversion totals.",
        "Show funnel drop-off and cost per acquisition for each channel.",
        "Describe the attribution rule, its limitations, and a budget test."
      ],
      estimated: "3–5 hours"
    }
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    role: "Retail Analyst",
    summary: "Explain changes in sales and margin by connecting transactions, promotions, and stock availability.",
    metrics: ["Gross margin", "Sell-through", "Stockout rate"],
    steps: [
      "Build a store-and-SKU view that accounts for returns, discounts, and inventory snapshots.",
      "Compare sales, margin, and availability across products and stores.",
      "Recommend a change to replenishment or promotions and define how its impact would be measured."
    ],
    topic: "BI & Visualization",
    project: {
      title: "Review a promotion and its inventory impact",
      description: "Use sample retail sales and inventory records to see how a promotion affected sell-through and profitability.",
      tools: ["SQL", "Tableau or Power BI"],
      deliverables: [
        "Combine sales and inventory at the store, product, and week level.",
        "Compare units, margin, and stockouts before and during the promotion.",
        "Recommend a change and explain which comparisons support it."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "product",
    title: "Product",
    role: "Product Analyst",
    summary: "Use event data to understand onboarding, feature adoption, and whether users return.",
    metrics: ["Activation rate", "Feature adoption", "Week-one retention"],
    steps: [
      "Define the signup, activation, and return events and specify the user cohort window.",
      "Deduplicate events and compare the funnel and retention for complete cohorts.",
      "Propose a product experiment with a primary outcome and a guardrail metric."
    ],
    topic: "SQL",
    project: {
      title: "Find friction in onboarding",
      description: "Use a sample product event stream to find where new users stop during their first session and whether they return.",
      tools: ["SQL", "Python or Looker Studio"],
      deliverables: [
        "Build a session funnel and document the event order and conversion window.",
        "Chart week-one retention by signup cohort.",
        "Write an experiment proposal for the largest actionable drop-off."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "people",
    title: "People & HR",
    role: "People Analytics Analyst",
    summary: "Understand staffing and retention patterns while protecting the privacy of employees and applicants.",
    metrics: ["Voluntary attrition", "Time to fill", "Offer acceptance"],
    steps: [
      "Choose a reporting period and define eligible headcount and voluntary exits.",
      "Compare hiring and retention metrics at an aggregate level and suppress very small groups.",
      "Identify a pattern to investigate and list the context stakeholders would need before acting."
    ],
    topic: "Applied Analytics",
    project: {
      title: "Build a workforce trends review",
      description: "Use synthetic headcount, exit, and recruiting tables to explain recent changes in staffing.",
      tools: ["Excel or Google Sheets", "Power BI"],
      deliverables: [
        "Define denominators and rules for suppressing small groups.",
        "Create a dashboard showing monthly attrition and recruiting funnel metrics.",
        "Write two follow-up questions that could explain the largest changes."
      ],
      estimated: "3–5 hours"
    }
  },
  {
    id: "public-sector",
    title: "Public Sector",
    role: "Public Service Data Analyst",
    summary: "Track how reliably public services respond and identify geographic gaps that deserve closer review.",
    metrics: ["Requests per resident", "Resolution time", "Service target attainment"],
    steps: [
      "Clean service request dates, categories, and district identifiers.",
      "Join population estimates and compare districts using both counts and per-capita rates.",
      "Investigate reporting differences and suggest where the agency should review service performance."
    ],
    topic: "BI & Visualization",
    project: {
      title: "Map municipal service performance",
      description: "Use a sample municipal service-request log to compare workload and resolution times across districts.",
      tools: ["SQL", "Power BI or Tableau"],
      deliverables: [
        "Publish district-level counts, per-capita demand, and completion times.",
        "Build a map with readable labels and a separate table for precise comparisons.",
        "Explain one potential data quality issue and how to validate a service gap."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "education",
    title: "Education",
    role: "Education Data Analyst",
    summary: "Find where learners disengage or struggle so educators can focus support at the right point.",
    metrics: ["Attendance rate", "Course completion", "Assessment progress"],
    steps: [
      "Define enrollment cohorts and align learning activity to the course schedule.",
      "Review attendance and completion by cohort while keeping small groups private.",
      "Identify a point where support could help and define a way to measure the effect."
    ],
    topic: "Statistics",
    project: {
      title: "Find where course participation drops",
      description: "Use a synthetic learning-platform export to study how participation changes over an eight-week course.",
      tools: ["Python or Excel", "Tableau or Power BI"],
      deliverables: [
        "Document who counts as enrolled, active, and complete.",
        "Chart participation by course week and compare complete cohorts.",
        "Propose a pilot support activity and define the outcome to track."
      ],
      estimated: "3–5 hours"
    }
  },
  {
    id: "energy",
    title: "Energy & Sustainability",
    role: "Energy Data Analyst",
    summary: "Analyze meter data to explain consumption patterns and find where peak demand can be reduced.",
    metrics: ["Energy use (kWh)", "Peak demand (kW)", "Energy per square meter"],
    steps: [
      "Normalize meter intervals and units, and flag missing readings and daylight-saving gaps.",
      "Compare energy intensity and peak periods by site, time of day, and weather.",
      "Estimate the savings opportunity from shifting demand and document the assumptions."
    ],
    topic: "Data Engineering",
    project: {
      title: "Identify a building's peak demand windows",
      description: "Use sample electric meter and weather data to find recurring peaks and test a scheduling scenario.",
      tools: ["Python", "SQL", "Power BI or Tableau"],
      deliverables: [
        "Build a clean interval dataset with missing-reading flags.",
        "Visualize demand profiles by site, hour, and day type.",
        "Estimate the peak reduction under a specific schedule change."
      ],
      estimated: "4–6 hours"
    }
  },
  {
    id: "sports",
    title: "Sports",
    role: "Sports Data Analyst",
    summary: "Use game and event data to compare performance while accounting for playing time and match context.",
    metrics: ["Shots per 90", "Shot conversion", "Possession share"],
    steps: [
      "Join event and lineup tables and verify timestamps and minutes played.",
      "Calculate per-90 rates and compare shot locations by opponent and score state.",
      "Use a scouting visual to explain a pattern and make the sample size clear."
    ],
    topic: "Python",
    project: {
      title: "Build a football shot profile",
      description: "Use sample match events to compare shot quality indicators and attacking patterns for two teams.",
      tools: ["Python", "pandas", "Matplotlib"],
      deliverables: [
        "Check match and player totals and document the selection window.",
        "Create shot maps and a comparison table with counts and rates.",
        "Summarize the strongest pattern and describe a limitation of the sample."
      ],
      estimated: "4–6 hours"
    }
  }
];
