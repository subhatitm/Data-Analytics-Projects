'use strict';

window.ROADMAP_ADVANCED = {
  id: 'advanced',
  title: 'Advanced analysis',
  goal: 'Check the data behind a decision, then test how sensitive the answer is to your assumptions.',
  intro: 'Pick a question about data quality, returning customers, experiments or forecasts. Edit the example numbers to see how the conclusion changes.',
  lessons: [
    {
      title: 'Find a join that counts sales twice',
      explain: 'A join attaches information from one table to rows in another. If a product matches two entries in a lookup table, its sale appears twice in the joined result. The original receipt still represents just one sale.',
      steps: [
        'Use the four sales orders. They contain two Tea orders worth $30 together and two Coffee orders worth $32 together.',
        'Imagine an inner join to a product list with one Tea entry and two Coffee entries. Each Tea order matches once. Each Coffee order matches twice.',
        'Compare the order count, distinct order IDs and revenue before and after the join. Check that the lookup key is unique before using the result for reporting.'
      ],
      examples: [
        {label: 'Check the number of joined rows', code: '2 Tea orders × 1 match + 2 Coffee orders × 2 matches', result: '6 rows appear in the result, although there are only 4 distinct order IDs.'},
        {label: 'Reconcile the revenue', code: '$30 × 1 + $32 × 2', result: 'The joined rows add to $94. The original $62 total reveals a $32 overcount.'}
      ],
      practice: 'Give Coffee three matching entries. Predict the new row count and revenue. Then return the number of matches to one.',
      answer: 'Three matches give 8 rows and $126. One match restores 4 rows and $62. Identify why a product key repeats before removing any lookup records.'
    },
    {
      title: 'Measure whether a customer group returns',
      explain: 'A cohort is a group of people who started in the same period. To measure one-month retention, count how many distinct customers from each starting group purchased in the next calendar month.',
      steps: [
        'Use a separate practice sample. Of 40 January first-time customers, 12 purchased again in February. Of 20 February first-time customers, 8 purchased again in March.',
        'Divide the returning customers by the original number in each cohort. Count each returning person once, even if they made several purchases.',
        'Pool the counts to describe both cohorts together. Give every cohort its full follow-up month before comparing it with the others.'
      ],
      examples: [
        {label: 'Compare equally aged cohorts', code: 'January: 12 ÷ 40 × 100\nFebruary: 8 ÷ 20 × 100', result: 'One-month retention was 30% and 40%. The February cohort was 10 percentage points higher.'},
        {label: 'Pool the customers', code: '(12 + 8) ÷ (40 + 20) × 100', result: '20 of 60 customers returned, or about 33.3%. The larger January cohort has more influence on this total.'}
      ],
      practice: 'Increase January returners to 16. What happens to each cohort rate and the pooled rate?',
      answer: 'January rises to 40%, February stays at 40%, and 24 of 60 customers return overall, also 40%.'
    },
    {
      title: 'Interpret an A/B conversion experiment',
      explain: 'An A/B experiment randomly assigns people to two versions. Compare the share of users who purchase in the same observation window. This practice example counts one outcome per person.',
      steps: [
        'Group A sees the current page. Of 1,000 assigned users, 100 purchase. Group B sees the new page. Of its 1,000 users, 120 purchase.',
        'Calculate each conversion rate. Subtract the rates to measure the percentage-point change. Divide that difference by A’s rate for the relative change.',
        'Use the approximate interval in the lab to see the sampling uncertainty. Its formula assumes independent users and enough purchasers and non-purchasers in each group. Check random assignment, data collection and planned duration before making a release decision.'
      ],
      examples: [
        {label: 'Absolute and relative change', code: 'A = 100 / 1,000 = 10%\nB = 120 / 1,000 = 12%\nRelative change = (12% − 10%) / 10%', result: 'B is higher by 2 percentage points, a 20% relative increase in this sample.'},
        {label: 'Approximate 95% interval for the rate difference', code: 'SE = √(A × (1 − A) / usersA + B × (1 − B) / usersB)\nInterval = (B − A) ± 1.96 × SE', result: 'Use rates as fractions in this calculation. The interval is approximately −0.74 to +4.74 percentage points. It includes zero, so the direction is still uncertain.'}
      ],
      practice: 'Keep the assigned users fixed and reduce B to 100 purchasers. Which two measures of change become zero?',
      answer: 'Both groups convert at 10%. The observed difference is zero percentage points and the relative change is 0%. Sampling uncertainty remains.'
    },
    {
      title: 'Test a forecast on a week you held back',
      explain: 'A baseline is a simple prediction to compare with a more complex method. Hide the newest week, predict it from older observations, then compare your prediction with what actually happened.',
      steps: [
        'Use weekly order counts of 18, 24 and 30 for the first three weeks. Set aside the fourth week’s actual count of 33.',
        'Predict week four using the mean of weeks one through three. Also make a last-week baseline by repeating week three’s count.',
        'Reveal week four. For each forecast, calculate the absolute error, the size of the gap regardless of direction. Repeat this check on several later weeks before choosing a method.'
      ],
      examples: [
        {label: 'Make two predictions', code: 'Three-week moving average = (18 + 24 + 30) / 3\nLast-week baseline = 30', result: 'The moving average predicts 24 orders. The last-week baseline predicts 30.'},
        {label: 'Score the forecasts on unseen data', code: '|33 − 24| = 9\n|33 − 30| = 3', result: 'The errors are 9 orders and 3 orders. The last-week baseline came closer on this particular week.'}
      ],
      practice: 'Change only the held-back actual count to 23. Which forecast is closer now? Did the predictions themselves change?',
      answer: 'The moving average is closer, with an error of 1 versus 7 orders. Both predictions stay the same because neither used the held-back week.'
    }
  ],
  links: [
    {label: 'Microsoft guide to fact tables and dimension keys', url: 'https://learn.microsoft.com/en-us/power-bi/guidance/star-schema'},
    {label: 'Google Analytics guide to cohort exploration', url: 'https://support.google.com/analytics/answer/9670133'},
    {label: 'Microsoft Research on online experiments', url: 'https://www.microsoft.com/en-us/research/publication/online-experimentation-at-microsoft/'},
    {label: 'NIST guide to a moving average', url: 'https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc421.htm'}
  ]
};
