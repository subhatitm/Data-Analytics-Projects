'use strict';

window.ROADMAP_SQL = {
  id: 'sql',
  title: 'SQL',
  goal: 'Use a database to find which region earned more, then check the result against Excel.',
  intro: 'SQL lets you ask questions about tables. A query is a written question. Each row in our sales table is one order, and each column records one fact about it. These examples use SQLite. Keep the same practice tab open as you move through them.',
  lessons: [
    {
      title: 'Open your first table',
      explain: 'Start with a question you can answer by reading the rows yourself. Which product appears on each order? SELECT names the columns to show, and FROM names the table that holds them.',
      steps: [
        'Download the SQL practice file and open it in a text editor. Open SQLite Fiddle using the link in this guide. Wait until its Run button appears.',
        'Replace the text in the Fiddle input box with the whole file. Click Run. You should see 4 under orders_loaded. The sample stays available in this tab until the database session ends.',
        'Use Clear Input, paste the example below, and click Run. Clear Input clears the query text and leaves the tables available. ORDER BY order_id puts the rows in order by their ID.'
      ],
      examples: [{
        label: 'List the four orders',
        code: 'SELECT order_id, product\nFROM sales\nORDER BY order_id;',
        result: 'order_id | product\n101 | Tea\n102 | Coffee\n103 | Coffee\n104 | Tea'
      }],
      practice: 'Change product to region. Which region placed order 102?',
      answer: 'West. The second row reads 102 and West.'
    },
    {
      title: 'Choose the rows you need',
      explain: 'WHERE tests each row. A row stays in the result when the condition is true. Put text such as East inside single quotes. AND requires both conditions to be true.',
      steps: [
        'Start with the question “Which East orders sold at least three units?” Use region for the location and units for the quantity.',
        'Read >= as “at least.” Change it to > when the threshold itself should be excluded.',
        'Use IN for a short list of possible values, or OR when either of two conditions is enough.'
      ],
      examples: [
        {label: 'Find qualifying orders', code: "SELECT order_id, units\nFROM sales\nWHERE region = 'East' AND units >= 3\nORDER BY order_id;", result: 'order_id | units\n103 | 3'},
        {label: 'List the regions represented once each', code: "SELECT DISTINCT region\nFROM sales\nWHERE product IN ('Tea', 'Coffee')\nORDER BY region;", result: 'region\nEast\nWest'}
      ],
      practice: 'Keep the three-unit threshold and change the region to West. Which order qualifies?',
      answer: 'Order 104 qualifies with 4 units.'
    },
    {
      title: 'Calculate sales and find the largest order',
      explain: 'A calculation can make a new column in the answer. Multiply units by unit_price to calculate revenue in dollars. AS gives the calculated column a readable name.',
      steps: [
        'For order 101, two units at $5 each give $10. The same calculation applies to every other row.',
        'ORDER BY revenue DESC sorts results from highest revenue to lowest. The second sort key, order_id, gives tied orders a predictable order.',
        'LIMIT 2 keeps the first two rows after sorting. Use both sorting and a limit to ask for the largest or smallest values.'
      ],
      examples: [{
        label: 'Find the top two orders by revenue',
        code: 'SELECT order_id, units * unit_price AS revenue\nFROM sales\nORDER BY revenue DESC, order_id\nLIMIT 2;',
        result: 'order_id | revenue\n103 | 24\n104 | 20'
      }],
      practice: 'Replace DESC with ASC and set LIMIT to 1. Which order brought in the least revenue?',
      answer: 'Order 102 brought in $8.'
    },
    {
      title: 'Count orders and describe a typical sale',
      explain: 'An aggregate function combines several rows into a summary. COUNT(*) counts rows. SUM adds values, AVG finds their mean, and MIN and MAX find the smallest and largest.',
      steps: [
        'Check what one row means before counting. Each row here represents one order, so the number of rows is the number of orders.',
        'Calculate revenue inside SUM or AVG. Averaging unit_price alone would answer a different question about listed prices.',
        'Check the total by hand. Adding 10, 8, 24 and 20 gives $62. Dividing by four orders gives an average of $15.50.'
      ],
      examples: [
        {label: 'Summarise the whole table', code: 'SELECT COUNT(*) AS orders,\n       SUM(units * unit_price) AS revenue,\n       AVG(units * unit_price) AS average_order\nFROM sales;', result: 'orders | revenue | average_order\n4 | 62 | 15.5'},
        {label: 'Find the range of order sizes', code: 'SELECT MIN(units) AS smallest, MAX(units) AS largest\nFROM sales;', result: 'smallest | largest\n1 | 4'}
      ],
      practice: 'Replace COUNT(*) with COUNT(DISTINCT product). How many different products appear?',
      answer: 'There are 2 different products, Tea and Coffee.'
    },
    {
      title: 'Compare regions and filter their totals',
      explain: 'GROUP BY collects rows that share a value. SUM can then calculate one total per region. WHERE filters individual orders before grouping. HAVING filters the finished groups.',
      steps: [
        'Put region in both SELECT and GROUP BY to label each regional total.',
        'Check that the two totals add back to $62. This catches missing groups or an accidental filter.',
        'Add HAVING when the question depends on a group total, such as which regions earned at least $30.'
      ],
      examples: [
        {label: 'Compare regional revenue', code: 'SELECT region, SUM(units * unit_price) AS revenue\nFROM sales\nGROUP BY region\nORDER BY revenue DESC, region;', result: 'region | revenue\nEast | 34\nWest | 28'},
        {label: 'Keep regions that reached $30', code: 'SELECT region, SUM(units * unit_price) AS revenue\nFROM sales\nGROUP BY region\nHAVING SUM(units * unit_price) >= 30\nORDER BY region;', result: 'region | revenue\nEast | 34'}
      ],
      practice: 'Group by product instead of region in the first example. Which product earned more?',
      answer: 'Coffee earned $32 and Tea earned $30. The two groups still add up to $62.'
    },
    {
      title: 'Match an order to a second table',
      explain: 'The products table keeps one supplier entry per product. A JOIN matches rows using a shared value called a key. A LEFT JOIN keeps every order, even when a matching product entry is missing.',
      steps: [
        'Use s as a short name for sales and p for products. For example, s.product means the product column from the sales table.',
        'ON s.product = p.product tells SQLite which rows belong together. This example has one products row per product, so each order has at most one match.',
        'Inspect the supplier for Coffee. Its matching product row has a NULL supplier, which means the name is unknown. COALESCE supplies a display label for that missing value.'
      ],
      examples: [
        {label: 'Look up a supplier for each order', code: "SELECT s.order_id, s.product,\n       COALESCE(p.supplier, 'Unknown') AS supplier\nFROM sales AS s\nLEFT JOIN products AS p ON s.product = p.product\nORDER BY s.order_id;", result: 'order_id | product | supplier\n101 | Tea | Leaf House\n102 | Coffee | Unknown\n103 | Coffee | Unknown\n104 | Tea | Leaf House'},
        {label: 'Find a product missing its supplier', code: 'SELECT product\nFROM products\nWHERE supplier IS NULL\nORDER BY product;', result: 'product\nCoffee'}
      ],
      practice: 'Change LEFT JOIN to INNER JOIN in the first example. How many orders remain and why?',
      answer: 'All 4 orders remain because both Tea and Coffee have matching product rows. A missing supplier name still belongs to a matching row.'
    },
    {
      title: 'Label orders with a business rule',
      explain: 'CASE turns a rule into a readable label. WHEN gives the condition, THEN gives the label for a match, and ELSE gives the label for other rows.',
      steps: [
        'Choose a rule someone else can repeat. In this example, an order worth $20 or more is labelled Large.',
        'Use >= to include the $20 boundary. Put the output labels in single quotes.',
        'Read the rows around the boundary to check that the rule gives the labels you intended.'
      ],
      examples: [{
        label: 'Separate large orders from standard orders',
        code: "SELECT order_id,\n       CASE WHEN units * unit_price >= 20 THEN 'Large'\n            ELSE 'Standard' END AS order_size\nFROM sales\nORDER BY order_id;",
        result: 'order_id | order_size\n101 | Standard\n102 | Standard\n103 | Large\n104 | Large'
      }],
      practice: 'Change >= 20 to > 20. Which order changes label?',
      answer: 'Order 104 changes to Standard because it is worth exactly $20.'
    },
    {
      title: 'Break a question into two steps',
      explain: 'A common table expression (CTE) gives a temporary name to a query result. WITH introduces it. The name lasts for the statement, so you can follow a calculation one step at a time.',
      steps: [
        'First calculate revenue for every order. Give that result the name order_values.',
        'Then use a query in parentheses to find the average of those revenues. This inner query returns a single value, $15.50.',
        'Use the average as a threshold in the outer query to find orders above it.'
      ],
      examples: [{
        label: 'Find orders above the average order value',
        code: 'WITH order_values AS (\n  SELECT order_id, units * unit_price AS revenue\n  FROM sales\n)\nSELECT order_id, revenue\nFROM order_values\nWHERE revenue > (SELECT AVG(revenue) FROM order_values)\nORDER BY order_id;',
        result: 'order_id | revenue\n103 | 24\n104 | 20'
      }],
      practice: 'Reverse the comparison to find orders below the average. Which two appear?',
      answer: 'Orders 101 and 102 appear, with revenues of $10 and $8.'
    },
    {
      title: 'Explore dates and running totals',
      explain: 'Use these techniques once you are comfortable with grouped totals. A date function can group orders by calendar month. A window function calculates across related rows while keeping each row visible.',
      steps: [
        'The sample dates use year-month-day order. In SQLite, strftime with %Y-%m extracts the year and month together, so January from different years stays separate.',
        'For a running total, OVER defines which rows to include. Sort by date and then order ID so same-day orders have a consistent sequence.',
        'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW means “start at the first row and add everything through this row.” The last value should equal total revenue.'
      ],
      examples: [
        {label: 'Summarise revenue by month', code: "SELECT strftime('%Y-%m', order_date) AS month,\n       SUM(units * unit_price) AS revenue\nFROM sales\nGROUP BY strftime('%Y-%m', order_date)\nORDER BY month;", result: 'month | revenue\n2025-01 | 62'},
        {label: 'Watch revenue accumulate order by order', code: 'SELECT order_id,\n       SUM(units * unit_price) OVER (\n         ORDER BY order_date, order_id\n         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS running_revenue\nFROM sales\nORDER BY order_date, order_id;', result: 'order_id | running_revenue\n101 | 10\n102 | 18\n103 | 42\n104 | 62'}
      ],
      practice: 'Predict the running total after order 103. Check it, then write one sentence answering which region earned more across all four orders.',
      answer: 'The running total reaches $42 after order 103. Across all four orders, East earned $34 and West earned $28, a difference of $6.'
    }
  ],
  links: [
    {label: 'Open SQLite Fiddle to run the examples', url: 'https://sqlite.org/fiddle/'},
    {label: 'SQLite guide to selecting and grouping rows', url: 'https://sqlite.org/lang_select.html'},
    {label: 'SQLite aggregate functions', url: 'https://sqlite.org/lang_aggfunc.html'},
    {label: 'SQLite guide to WITH', url: 'https://sqlite.org/lang_with.html'},
    {label: 'SQLite date and time functions', url: 'https://sqlite.org/lang_datefunc.html'},
    {label: 'SQLite window functions', url: 'https://sqlite.org/windowfunctions.html'}
  ]
};
