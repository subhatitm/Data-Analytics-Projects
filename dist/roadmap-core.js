window.ROADMAP_CORE = [
  {
    id: 'foundations',
    title: 'Analytics foundations',
    goal: 'Turn a business question into something you can count and check.',
    intro: 'Imagine a shopkeeper hands you four receipts. You will read the sales file like those receipts before opening a formula editor.',
    lessons: [
      {
        title: 'Read one row like a receipt',
        explain: 'A table stores facts in rows and columns. Each row in sales.csv represents one order for one product. A column has the same meaning all the way down.',
        steps: [
          'Open sales.csv in a spreadsheet. The first row names the columns. Read the row directly underneath it from left to right.',
          'Read order_id as the label on a receipt. Read units as how many items the customer bought and unit_price as the dollar price for one item.',
          'Multiply units by unit_price to find revenue, the dollar value of the sale. The file contains no costs, so calculating profit would require more information.'
        ],
        examples: [{label: 'Read order 101', code: 'East · Tea · 2 units × $5 per unit', result: 'The East region sold two units of tea for $10 on January 1, 2025.'}],
        practice: 'Translate order 103 into a sentence and calculate its revenue.',
        answer: 'On January 3, 2025, the East region sold three units of coffee at $8 each, bringing in $24.'
      },
      {
        title: 'Define a question and a measure',
        explain: '“How did we do?” could mean several things. Give the question a time period, a measure and something to compare. This tells another person exactly how to repeat the analysis.',
        steps: [
          'Ask which region earned more revenue in the four sample orders from January 1 through January 4, 2025.',
          'Write how you will measure it. Calculate the value of each order, then add the order values for each region.',
          'Before grouping anything, check the four order IDs. Each appears once, and each row has a region, units and a price. Save an untouched copy of the source file.'
        ],
        examples: [{label: 'A total you can check by hand', code: '$10 + $8 + $24 + $20', result: 'All four orders together brought in $62.'}],
        practice: 'Suppose order 103 were pasted in a second time. How would the row count and total reveal the mistake?',
        answer: 'There would be five rows, four distinct order IDs and $86 in revenue. Investigate the repeated receipt before reporting the total.'
      }
    ],
    links: [{label: 'OpenStax guide to data and descriptive statistics', url: 'https://openstax.org/books/introductory-business-statistics-2e/pages/1-1-definitions-of-statistics-probability-and-key-terms'}]
  },
  {
    id: 'statistics',
    title: 'Statistics for everyday questions',
    goal: 'Describe a typical order, compare groups fairly and explain the limits of a sample.',
    intro: 'Statistics starts with simple questions. How much did customers usually spend? How different were the orders? What share of revenue came from each region?',
    lessons: [
      {
        title: 'Describe a typical order and its spread',
        explain: 'The mean shares a total equally across all orders. The median is the middle value after sorting. The range tells you how far apart the smallest and largest values are.',
        steps: [
          'Write down the four order values. Sort them from smallest to largest to get $8, $10, $20 and $24.',
          'Divide the $62 total by four to get the mean. For the median, average the two middle values because there are an even number of orders.',
          'Subtract the smallest value from the largest to get the range. Report the units as dollars per order.'
        ],
        examples: [
          {label: 'Mean order value', code: '62 ÷ 4', result: '$15.50 per order.'},
          {label: 'Median order value', code: '(10 + 20) ÷ 2', result: '$15.00 per order.'}
        ],
        practice: 'What is the range? If a fifth customer placed a $100 order, what would happen to the mean and median?',
        answer: 'The original range is $24 − $8 = $16. With the fifth order the mean becomes $162 ÷ 5 = $32.40, while the middle value becomes $20. One large order can pull the mean upward.'
      },
      {
        title: 'Choose what belongs under the division sign',
        explain: 'A percentage compares a part with its whole. An average per order divides revenue by the number of orders. Writing the bottom number in words helps you explain what your result means.',
        steps: [
          'Add East’s two order values and repeat for West. Check that the two group totals add to $62.',
          'For East’s share of all revenue, divide East revenue by total revenue and multiply by 100.',
          'For East’s average order value, divide East revenue by the two East orders.'
        ],
        examples: [
          {label: 'East share of revenue', code: '34 ÷ 62 × 100', result: 'About 54.8% of the revenue in these four orders.'},
          {label: 'East average order value', code: '34 ÷ 2', result: '$17 per East order.'}
        ],
        practice: 'Find West’s share of revenue and its average order value. Could these four orders establish which region will earn more next month?',
        answer: 'West earned $28, about 45.2% of total revenue, or $14 per order. A forecast would need more dates and enough orders to see whether this difference repeats.'
      }
    ],
    links: [{label: 'OpenStax worked examples of the mean and median', url: 'https://openstax.org/books/introductory-business-statistics-2e/pages/2-3-measures-of-the-center-of-the-data'}]
  },
  {
    id: 'powerbi',
    title: 'Power BI reporting',
    goal: 'Build a report whose totals you can check against the original orders.',
    intro: 'Use Power BI Desktop on Windows for these steps. You will import the CSV, tell the software how to read its columns, and build one report page with a chart and a filter.',
    lessons: [
      {
        title: 'Import a CSV with Power Query',
        explain: 'Power Query records the steps that prepare your data. A column’s type tells the program whether its values are dates, numbers or text.',
        steps: [
          'Open a blank Power BI Desktop report. Select Home → Get data → Text/CSV, choose sales.csv, then choose Transform Data.',
          'Name the query sales. Check that the first row supplies the six column names. Use the type icon beside each column name to set order_id, region and product to Text, units to Whole Number, unit_price to Fixed Decimal Number and order_date to Date.',
          'Confirm that four order rows remain and the dates cover January 1–4, 2025. Select Home → Close & Apply to load the table.'
        ],
        examples: [{label: 'Check a column type', code: 'order_date → Date', result: 'You can filter by calendar date. Order 104 falls on January 4, 2025.'}],
        practice: 'Why set order_id to Text when the sample IDs look like numbers?',
        answer: 'An ID identifies a receipt. Adding IDs has no useful meaning, and text can preserve leading zeros in future files if imported as text from the start.'
      },
      {
        title: 'Build a measure in DAX',
        explain: 'A measure is a named calculation that updates when a reader filters the report. DAX is the formula language you use to write it.',
        steps: [
          'Select the sales table in the Data pane. Choose Modeling → New measure, enter the Revenue formula below in the formula bar and press Enter.',
          'SUMX visits each visible sales row, multiplies its units by its unit price, then adds the results. Format Revenue as US dollars in Measure tools.',
          'Add a Card visual and place Revenue in it. With all four orders included, check it against the $62 total you calculated by hand.'
        ],
        examples: [{label: 'Revenue measure', code: 'Revenue = SUMX(sales, sales[units] * sales[unit_price])', result: 'The unfiltered card shows $62.00.'}],
        practice: 'Add a second measure with SUM to show how many individual items were sold. What should its card display?',
        answer: 'Use Total Units = SUM(sales[units]). The result is 10 items across four orders.'
      },
      {
        title: 'Compare regions and test a slicer',
        explain: 'A bar chart compares the size of groups. A slicer is a control that lets the reader choose which records the report uses.',
        steps: [
          'On an empty part of the report page, add a clustered bar chart. Put region on the Y-axis and Revenue on the X-axis. Turn on data labels and title the chart “Revenue by region (USD)”.',
          'Add a Slicer visual and give it the product field. Select Tea. Read the regional bars and the Revenue card together.',
          'Clear the slicer selection, confirm the original total returns and save the report as a .pbix file.'
        ],
        examples: [{label: 'Test the Tea filter', code: 'East: 2 × $5 = $10\nWest: 4 × $5 = $20', result: 'Two bars totaling $30. Clear the selection to restore East $34, West $28 and the $62 card.'}],
        practice: 'Choose Coffee. Predict the two bars and the card before you look.',
        answer: 'East should show $24 and West $8. The card should show $32. If it still shows $62, check that the product slicer filters the card and uses the sales table.'
      }
    ],
    links: [
      {label: 'Microsoft guide to importing CSV files', url: 'https://learn.microsoft.com/en-us/power-query/connectors/text-csv'},
      {label: 'Microsoft reference for SUMX', url: 'https://learn.microsoft.com/en-us/dax/sumx-function-dax'},
      {label: 'Microsoft guide to slicers', url: 'https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers'}
    ]
  },
  {
    id: 'portfolio',
    title: 'Explain and share a project',
    goal: 'Give another person enough evidence to understand and reproduce your finding.',
    intro: 'A small finished project can show how you think. Use one question, a checkable calculation and a chart that a reader can explain in their own words.',
    lessons: [
      {
        title: 'Write a finding with evidence',
        explain: 'A reader needs to know what you measured, the size of the difference and how much data supports it.',
        steps: [
          'Write a sentence naming the time period, the comparison and the measured difference.',
          'Put the underlying counts next to the comparison. State one limitation of the sample.',
          'Suggest the next piece of evidence you would collect before making a decision.'
        ],
        examples: [{label: 'A finding for the shopkeeper', code: 'East $34 − West $28 = $6', result: 'From January 1–4, East earned $6 more than West. Each region had only two orders. Compare a full month before changing the sales plan.'}],
        practice: 'Can you explain West’s result by saying “customers in West prefer tea”? Write a sentence you can support with these receipts.',
        answer: 'Tea brought in $20 of West’s $28 across two orders. The file has no customer preference survey, and more orders would help establish a purchasing pattern.'
      },
      {
        title: 'Package a project someone can repeat',
        explain: 'A README is the short guide a visitor sees when they open a project. Use it to connect the question, source data, analysis and findings.',
        steps: [
          'Save sales.csv, your workbook or SQL query, and an image of the finished chart together. Name each file so a reader knows which one to open.',
          'Create README.md. Describe the question, label the four orders as practice data, define revenue, and give the steps needed to reproduce your chart.',
          'Reopen the project from a fresh copy of the CSV. Confirm the row count, total revenue and regional totals. Record the expected numbers in the README.'
        ],
        examples: [{label: 'A reproducible check', code: '4 order IDs\nEast $34 + West $28 = $62', result: 'A reviewer can compare the source file and final chart with these expected values.'}],
        practice: 'Choose a field you care about and adapt the question. What would one row mean, which columns would you need, and what check would you keep?',
        answer: 'For travel, one row might represent a booking with a booking ID, destination, number of tickets, fare and booking date. To compare booking value by destination, multiply tickets by fare, group by destination and check that the totals add to the overall booking value.'
      },
      {
        title: 'Optional next step: repeat a check with Python',
        explain: 'Python lets you save repeatable instructions in a script. Its pandas library reads tables. Try this after you can explain the same calculation in a spreadsheet.',
        steps: [
          'In a Python notebook with pandas installed, put sales.csv in the same folder as the notebook.',
          'Run the four lines below in one cell. The first two lines load pandas and read the file. The next lines calculate each order’s revenue and then its total.',
          'Compare the printed number with your spreadsheet. Save the notebook with your project if it reproduces the result.'
        ],
        examples: [{label: 'Calculate the total from the CSV', code: "import pandas as pd\nsales = pd.read_csv('sales.csv')\nrevenue = sales['units'] * sales['unit_price']\nprint(revenue.sum())", result: 'The numeric total is 62 dollars.'}],
        practice: 'How would you check that all four rows were loaded?',
        answer: 'Run print(len(sales)). It should print 4, the number of data rows below the header.'
      }
    ],
    links: [
      {label: 'GitHub guide to project READMEs', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'},
      {label: 'pandas guide to reading and writing tables', url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html'}
    ]
  }
];
