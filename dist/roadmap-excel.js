window.ROADMAP_EXCEL = {
  id: 'excel',
  title: 'Excel',
  goal: 'Turn four sales orders into a checked revenue report and explain which region earned more.',
  intro: 'Open the sample CSV in Excel and name the sheet Sales. Save a copy as an Excel workbook (.xlsx) so you can keep formulas and extra sheets. Work through the lessons in order. Use empty cells to the right of column G for your experiments. Examples use English function names and commas between inputs. Some regional settings use a semicolon between inputs.',
  lessons: [
    {
      title: 'Read a sheet and calculate your first sale',
      explain: 'A row runs across the sheet. Each sample row below the headers describes one order. A column runs down the sheet and holds one kind of information. D2 means column D, row 2. A formula starts with an equals sign.',
      steps: [
        'Check that the six headings occupy A1 through F1 and each order has its own row. If everything appears in column A, import the CSV using a comma as the delimiter.',
        'Select D2 to see the units sold, then select E2 to see the price per unit. Enter revenue in G1. In G2 multiply the two values with the * symbol and press Enter.',
        'Select G2 and drag the small square at its bottom-right corner down to G5. Excel changes the row numbers as it copies. Format E2 through E5 and G2 through G5 as currency.'
      ],
      examples: [
        {label: 'Revenue for order 101 in G2', code: '=D2*E2', result: '$10.00, because two units sold for $5 each.'},
        {label: 'Check the copied formula in G4', code: '=D4*E4', result: '$24.00 for order 103. The four revenues in order are $10, $8, $24 and $20.'}
      ],
      practice: 'Before looking at G5, use the units and unit price to work out order 104 on paper. Which cells should its formula use?',
      answer: 'D5 holds 4 and E5 holds 5. The formula =D5*E5 gives $20.'
    },
    {
      title: 'Describe the whole group of orders',
      explain: 'A function is a calculation with a name. Its inputs go inside parentheses. A range such as G2:G5 means every cell from G2 through G5, including both ends.',
      steps: [
        'Write each example in its own empty cell. Select the result and look at the formula bar to see how it was calculated.',
        'Use COUNT for the number of numeric values and COUNTA for the number of nonempty cells. The number of orders and the number of units answer different questions.',
        'For the median, put the revenues in order on paper. With four orders the middle lies halfway between the second and third values.'
      ],
      examples: [
        {label: 'Total revenue', code: '=SUM(G2:G5)', result: '$62.00.'},
        {label: 'How many orders?', code: '=COUNT(A2:A5)', result: '4 numeric order IDs. =COUNTA(C2:C5) also gives 4 filled product cells.'},
        {label: 'Mean revenue per order', code: '=AVERAGE(G2:G5)', result: '$15.50, or $62 divided by 4 orders.'},
        {label: 'Middle order value', code: '=MEDIAN(G2:G5)', result: '$15.00. The two middle values are $10 and $20.'},
        {label: 'Smallest and largest order', code: '=MIN(G2:G5)\n=MAX(G2:G5)', result: 'Enter each formula in a separate cell. They return $8 and $24.'}
      ],
      practice: 'How many units were sold? What share of revenue came from order 101? Calculate the share in H2 and fill down without changing the total used to divide.',
      answer: '=SUM(D2:D5) gives 10 units. In H2 use =G2/SUM($G$2:$G$5) and apply Percentage with two decimal places. Order 101 accounts for 16.13%. The dollar signs lock the total range when you copy down. The four unrounded shares add to 100%.'
    },
    {
      title: 'Give orders a label with IF',
      explain: 'A condition is a yes-or-no question. IF chooses an answer depending on whether the question is true. For example, a shop might label any order worth at least $20 as Large.',
      steps: [
        'Write the rule in words first. “At least” includes the cutoff, so enter >= for greater than or equal to.',
        'Give IF the test first, then the value for a true test, then the value for a false test. Put text such as "Large" in double quotes.',
        'Use AND when all the tests must pass. Use OR when any one test is enough. Try your rule on an order exactly at the cutoff.'
      ],
      examples: [
        {label: 'Label order 101', code: '=IF(G2>=20,"Large","Standard")', result: 'Standard. Copying down gives Standard, Standard, Large, Large.'},
        {label: 'Test two conditions on order 103', code: '=AND(B4="East",G4>=20)', result: 'TRUE. Order 103 is in East and is worth $24.'},
        {label: 'Test whether either condition holds', code: '=OR(B3="East",C3="Tea")', result: 'FALSE. Order 102 is in West and contains Coffee.'}
      ],
      practice: 'Build a rule that shows Review for West orders worth at least $20 and OK for the rest. Which order qualifies?',
      answer: 'Start with =IF(AND(B2="West",G2>=20),"Review","OK") and fill down. Only order 104 qualifies. Its $20 revenue meets the cutoff exactly.'
    },
    {
      title: 'Count or sum only the rows you need',
      explain: 'A condition can also decide which rows go into a total. SUMIFS adds the matching amounts, COUNTIFS counts the matching rows, and AVERAGEIF finds the mean for one matching group.',
      steps: [
        'For SUMIFS choose the range of numbers to add first. Then provide a range to test and the value you are looking for.',
        'Add another range and condition when a row must meet two requirements. Keep all ranges aligned to rows 2 through 5.',
        'Check the result by finding the matching rows yourself. Count distinct orders here by counting rows because the sample has one row per order.'
      ],
      examples: [
        {label: 'Revenue in East', code: '=SUMIFS(G2:G5,B2:B5,"East")', result: '$34 from orders 101 and 103.'},
        {label: 'Coffee units sold in East', code: '=SUMIFS(D2:D5,B2:B5,"East",C2:C5,"Coffee")', result: '3 units from order 103.'},
        {label: 'Count Tea orders', code: '=COUNTIF(C2:C5,"Tea")', result: '2 orders.'},
        {label: 'Count West orders worth at least $20', code: '=COUNTIFS(B2:B5,"West",G2:G5,">=20")', result: '1 order.'},
        {label: 'Average Coffee order revenue', code: '=AVERAGEIF(C2:C5,"Coffee",G2:G5)', result: '$16.00, the mean of $8 and $24.'}
      ],
      practice: 'Which product earned more revenue? Build one total per product. Confirm that the two totals cover all sales.',
      answer: 'Use =SUMIF(C2:C5,"Tea",G2:G5) for $30 and replace Tea with Coffee for $32. Coffee earned $2 more. Together they equal the $62 grand total. SUMIF takes the condition range first and the amounts last.'
    },
    {
      title: 'Clean text before grouping it',
      explain: 'An extra space or an inconsistent label can split one group into two. A helper column holds a cleaned copy beside the original so you can compare them.',
      steps: [
        'Try the typed text examples in spare cells first. The spaces inside the quotes are intentional.',
        'Use TRIM to remove extra ordinary spaces. Use UPPER or LOWER if you need a consistent writing style, and SUBSTITUTE when one known piece of text needs replacement.',
        'Compare the cleaned labels with the originals before using them in a report. Keep codes such as 0017 as text when the leading zeros carry meaning.'
      ],
      examples: [
        {label: 'Remove extra spaces', code: '=TRIM("  East  ")', result: 'East. =LEN(TRIM("  East  ")) returns 4 characters.'},
        {label: 'Standardize a region label', code: '=UPPER(TRIM(B2))', result: 'EAST.'},
        {label: 'Read a prefix from a code', code: '=LEFT("ORD-101",3)', result: 'ORD. =RIGHT("ORD-101",3) returns the text 101.'},
        {label: 'Convert imported numeric text', code: '=VALUE(SUBSTITUTE("8 units"," units",""))', result: 'The number 8. SUBSTITUTE removes the known suffix and VALUE turns the remaining text into a number.'}
      ],
      practice: 'Clean the typed label "  coffee  " and return it in capitals. How many characters are left?',
      answer: '=UPPER(TRIM("  coffee  ")) gives COFFEE. =LEN(TRIM("  coffee  ")) gives 6.'
    },
    {
      title: 'Work with dates and reporting periods',
      explain: 'Excel stores a date as a number and displays it as a calendar date. That is why subtracting two dates gives the number of days between them.',
      steps: [
        'Check =ISNUMBER(F2). A real Excel date gives TRUE. If it gives FALSE, import order_date as a Date column using year-month-day order before trying date calculations.',
        'Use YEAR, MONTH and DAY to pick out parts of the date. DATE builds a date from a year, month and day without relying on how your region writes dates.',
        'For a calendar month, include dates from the first day up to the start of the next month. This also handles rows that have a time attached.'
      ],
      examples: [
        {label: 'Extract the reporting year and month', code: '=YEAR(F2)\n=MONTH(F2)', result: 'In separate cells these give 2025 and 1 for order 101.'},
        {label: 'Days between the first and last sample orders', code: '=F5-F2', result: '3 days. Format the result as General or Number.'},
        {label: 'January revenue', code: '=SUMIFS(G2:G5,F2:F5,">="&DATE(2025,1,1),F2:F5,"<"&DATE(2025,2,1))', result: '$62. The & joins each comparison sign to the date used by the test.'}
      ],
      practice: 'Find total revenue for January 3 and 4 only.',
      answer: 'Use =SUMIFS(G2:G5,F2:F5,">="&DATE(2025,1,3),F2:F5,"<"&DATE(2025,1,5)). The two qualifying orders total $44.'
    },
    {
      title: 'Look up one order by its ID',
      explain: 'A lookup starts with something you know, such as an order ID, and returns another value on the same row. An ID that occurs once identifies one order.',
      steps: [
        'First find 103 by eye in column A and read across to the product in column C. This gives you an answer to check.',
        'For XLOOKUP, specify the ID, the range to search, the range to return from and the words to show for a missing ID.',
        'XLOOKUP is available in Microsoft 365 and Excel 2021 or later. In Excel 2016 or 2019 use exact-match VLOOKUP or INDEX with MATCH.'
      ],
      examples: [
        {label: 'Find the product for order 103', code: '=XLOOKUP(103,A2:A5,C2:C5,"Order missing")', result: 'Coffee. Changing 103 to 999 gives Order missing.'},
        {label: 'Use the older exact-match lookup', code: '=VLOOKUP(103,A2:G5,3,FALSE)', result: 'Coffee. The ID is in the first column of the search area and product is its third column. FALSE requests an exact match.'},
        {label: 'Find a position, then return its value', code: '=INDEX(G2:G5,MATCH(103,A2:A5,0))', result: '$24. MATCH finds 103 in position 3 of the ID range. INDEX returns position 3 of the revenue range.'}
      ],
      practice: 'Return the revenue for order 104. Then try an ID that does not exist and display a clear message.',
      answer: '=XLOOKUP(104,A2:A5,G2:G5,"Order missing") returns $20. With 999 it returns Order missing. In older Excel, =IFNA(VLOOKUP(104,A2:G5,7,FALSE),"Order missing") handles the same two cases.'
    },
    {
      title: 'Check missing values, duplicates and errors',
      explain: 'A total can look plausible even when a price is missing or an order was entered twice. Use small checks to find the source row before you publish a number.',
      steps: [
        'Check the price column for blanks. A missing price needs investigation because multiplying units by a blank reference can produce zero.',
        'Count how often each order ID appears in the source. Copy the duplicate test down and investigate any TRUE result against the source record.',
        'When a rate needs a denominator, decide what to display if it is zero. IFERROR can supply a readable result, but also hides other formula errors. Test the original calculation first.'
      ],
      examples: [
        {label: 'Check for missing prices', code: '=COUNTBLANK(E2:E5)', result: '0 blanks.'},
        {label: 'Check whether ID 101 repeats', code: '=COUNTIF($A$2:$A$5,A2)>1', result: 'FALSE. Filling down gives FALSE on all four sample rows.'},
        {label: 'Revenue per unit, rounded for display', code: '=IFERROR(ROUND(SUM(G2:G5)/SUM(D2:D5),2),"Check units")', result: '$6.20 per unit when formatted as currency. The source totals are $62 and 10 units.'}
      ],
      practice: 'In a copy of the sheet, change ID 104 to 101. Which rows should the duplicate check flag? Could you detect this by checking total revenue alone?',
      answer: 'Rows 2 and 5 both show TRUE because each now contains 101. Revenue still totals $62, so the ID check catches an issue the grand total misses.'
    },
    {
      title: 'Filter records and list unique groups',
      explain: 'Filtering lets you inspect a subset, such as the two East orders. Sorting puts the records in a chosen order. Always sort the whole data area together so each price and product stays with its order.',
      steps: [
        'Use the original four orders for this and the final lesson. Select A1:G5, choose Data → Filter and select East in the region header. Clear the filter after checking the two matching IDs.',
        'In Microsoft 365 or Excel 2021 or later, try these formulas in empty areas outside the data table. Leave enough empty cells below each formula for its results to expand.',
        'In Excel 2016 or 2019 use the header filter for subsets, Data → Sort for ordering, and a PivotTable with region in Rows for a list of groups.'
      ],
      examples: [
        {label: 'List the regions that appear', code: '=UNIQUE(B2:B5)', result: 'Two cells containing East and West.'},
        {label: 'Return only East order IDs', code: '=FILTER(A2:A5,B2:B5="East","No matching orders")', result: '101 and 103.'},
        {label: 'List revenues from largest to smallest', code: '=SORT(G2:G5,1,-1)', result: '24, 20, 10, 8. The -1 selects descending order.'}
      ],
      practice: 'Filter for Coffee. Which two orders appear, and which has the larger revenue?',
      answer: 'Orders 102 and 103 appear. Order 103 has $24 revenue and order 102 has $8. The FILTER equivalent for the IDs is =FILTER(A2:A5,C2:C5="Coffee").'
    },
    {
      title: 'Build a PivotTable and explain the result',
      explain: 'A PivotTable collects rows into groups and calculates a summary for each group. Use it to answer the question “Which region earned more revenue in these four orders?”',
      steps: [
        'Clear any source filter. Select A1:G5 on Sales, choose Insert → PivotTable, and put the result on a new worksheet.',
        'Drag region into Rows and revenue into Values. Set the value calculation to Sum and format it as currency. If Excel offers Count by default, check that revenue contains numbers.',
        'Compare the grand total with the original Sales sheet. Select the region names and their two totals to build a bar chart. Label the measure Revenue ($) and leave Grand Total out of the chart.'
      ],
      examples: [
        {label: 'Cross-check the PivotTable grand total from the new sheet', code: '=SUM(Sales!G2:G5)', result: '$62.00. Sales! tells Excel to use cells on the Sales worksheet.'},
        {label: 'Check the difference between regions', code: '=SUMIF(Sales!B2:B5,"East",Sales!G2:G5)-SUMIF(Sales!B2:B5,"West",Sales!G2:G5)', result: '$6. East earned $34 and West earned $28.'}
      ],
      practice: 'Write one sentence answering the regional question. Then replace region with product in the PivotTable Rows area and report which product earned more.',
      answer: 'Across four orders dated January 1–4, 2025, East earned $34, which was $6 more than West. Grouping by product shows Coffee at $32 and Tea at $30. The grand total is $62 in both views.'
    }
  ],
  links: [
    {label: 'Microsoft Excel functions A–Z (complete reference)', url: 'https://support.microsoft.com/en-us/excel/excel-functions-alphabetical'},
    {label: 'Microsoft Excel functions by category and version', url: 'https://support.microsoft.com/en-us/excel/excel-functions-by-category'},
    {label: 'Microsoft guide to creating a PivotTable', url: 'https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data'}
  ]
};
