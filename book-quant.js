BOOKS.push({
  id: 'quant', title: 'Quantitative Aptitude', short: 'Quant',
  blurb: 'Formula sheets and medium-level practice sets for the arithmetic topics that appear in placement aptitude rounds.',
  testWord: 'Practice set',
  chapters: [
  { part: 'Numbers', title: 'Number System', html: `
<h2>Divisibility rules</h2>
<table><tr><th>By</th><th>Rule</th></tr>
<tr><td>2, 5, 10</td><td>Last digit</td></tr><tr><td>3, 9</td><td>Sum of digits divisible by 3 / 9</td></tr>
<tr><td>4</td><td>Last two digits divisible by 4</td></tr><tr><td>8</td><td>Last three digits divisible by 8</td></tr>
<tr><td>6</td><td>Divisible by 2 and 3</td></tr><tr><td>11</td><td>(sum of odd-place digits) − (sum of even-place digits) is 0 or a multiple of 11</td></tr></table>
<h2>Unit digit of powers</h2>
<p>Unit digits repeat in cycles of at most 4. Find the remainder of the exponent when divided by 4 (use 4 if the remainder is 0).</p>
<table><tr><th>Base ends in</th><th>Cycle</th></tr>
<tr><td>2</td><td>2, 4, 8, 6</td></tr><tr><td>3</td><td>3, 9, 7, 1</td></tr><tr><td>7</td><td>7, 9, 3, 1</td></tr><tr><td>8</td><td>8, 4, 2, 6</td></tr>
<tr><td>4</td><td>4, 6 (odd → 4, even → 6)</td></tr><tr><td>9</td><td>9, 1 (odd → 9, even → 1)</td></tr><tr><td>0, 1, 5, 6</td><td>Always the same</td></tr></table>
<p>Example: unit digit of 7<sup>95</sup>: 95 mod 4 = 3 → third in cycle → <b>3</b>.</p>
<h2>Factors</h2>
<p>If N = p<sup>a</sup> · q<sup>b</sup> · r<sup>c</sup> then number of factors = (a+1)(b+1)(c+1). Example: 360 = 2³ · 3² · 5 → 4·3·2 = <b>24</b> factors.</p>
<h2>Remainders</h2>
<ul><li>Remainder of a product = product of remainders (then take remainder again).</li>
<li>Find a small power that gives remainder 1, e.g. 2⁴ = 16 ≡ 1 (mod 5), so 2<sup>31</sup> = (2⁴)⁷ · 2³ ≡ 8 ≡ 3 (mod 5).</li></ul>
<h2>Useful sums</h2>
<pre>1 + 2 + ... + n        = n(n+1)/2
1² + 2² + ... + n²     = n(n+1)(2n+1)/6
1³ + ... + n³          = [n(n+1)/2]²
Sum of first n odd numbers = n²</pre>
<p><b>Trailing zeros in n!</b> = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + … (100! has 20 + 4 = 24).</p>
`, quiz: [
    ['Unit digit of 7^95?', ['7', '9', '3', '1'], 2, '95 mod 4 = 3 → cycle 7, 9, 3, 1 → 3.'],
    ['How many factors does 360 have?', ['18', '24', '20', '36'], 1, '360 = 2³·3²·5 → 4·3·2.'],
    ['Number of trailing zeros in 100!?', ['20', '24', '25', '21'], 1, '100/5 + 100/25 = 20 + 4.'],
    ['Remainder when 2^31 is divided by 5?', ['1', '2', '3', '4'], 2, '2^4 ≡ 1, so 2^31 ≡ 2^3 = 8 ≡ 3.'],
    ['Smallest number to add to 2497 so it becomes divisible by 9?', ['2', '5', '4', '7'], 1, 'Digit sum 22; next multiple of 9 is 27.'],
    ['Sum of the first 50 natural numbers?', ['1250', '1275', '1300', '2550'], 1, '50·51/2.'],
  ]},
  { part: 'Numbers', title: 'HCF and LCM', html: `
<h2>Basics</h2>
<p><b>HCF</b> (GCD) = largest number dividing all. <b>LCM</b> = smallest number divisible by all. Prime factorisation: HCF takes the <i>lowest</i> powers of common primes; LCM takes the <i>highest</i> powers of all primes.</p>
<pre>For two numbers:  a × b = HCF × LCM
HCF of fractions = HCF of numerators / LCM of denominators
LCM of fractions = LCM of numerators / HCF of denominators</pre>
<h2>Standard question types</h2>
<table><tr><th>Question</th><th>Answer</th></tr>
<tr><td>Greatest number dividing a, b, c leaving the <b>same remainder</b></td><td>HCF of the differences |a−b|, |b−c|, |a−c|</td></tr>
<tr><td>Greatest number dividing a and b leaving remainders r1 and r2</td><td>HCF(a − r1, b − r2)</td></tr>
<tr><td>Least number which, divided by x, y, z, leaves remainder r in each case</td><td>LCM(x, y, z) + r</td></tr>
<tr><td>Things happening at intervals (bells, lights) — when together again</td><td>LCM of intervals</td></tr>
<tr><td>Largest tile/length that fits exactly</td><td>HCF</td></tr></table>
<p>Euclid's algorithm: HCF(a, b) = HCF(b, a mod b). Example: HCF(2032, 1651) → HCF(1651, 381) → HCF(381, 127) → 127.</p>
`, quiz: [
    ['HCF of two numbers is 12 and LCM is 360. One number is 72. The other is:', ['60', '48', '72', '30'], 0, '12·360/72 = 60.'],
    ['Greatest number that divides 43, 91 and 183 leaving the same remainder in each case:', ['4', '7', '9', '13'], 0, 'HCF(48, 92, 140) = 4.'],
    ['Least number which leaves remainder 4 when divided by 6, 9 and 15:', ['94', '90', '184', '96'], 0, 'LCM = 90; 90 + 4.'],
    ['Three bells ring every 12, 18 and 30 minutes. After ringing together, when will they next ring together?', ['1.5 hours', '3 hours', '6 hours', '2 hours'], 1, 'LCM = 180 min.'],
    ['Largest number that divides 1657 and 2037 leaving remainders 6 and 5 respectively:', ['127', '123', '235', '305'], 0, 'HCF(1651, 2032) = 127.'],
  ]},
  { part: 'Arithmetic', title: 'Percentages', html: `
<h2>Core ideas</h2>
<pre>x% of y          = x·y / 100
Percent change   = (change / original) × 100
Successive changes a% and b%  ->  net = a + b + ab/100   (use negative for decrease)</pre>
<p>Example: +10% then +20% → 10 + 20 + 2 = <b>32%</b>. +20% then −20% → 20 − 20 − 4 = <b>−4%</b>.</p>
<h2>Relative comparisons</h2>
<ul><li>If A is r% more than B, then B is less than A by <b>r/(100 + r) × 100</b>%. (A is 25% more → B is 20% less.)</li>
<li>If A is r% less than B, then B is more than A by <b>r/(100 − r) × 100</b>%.</li></ul>
<h2>Price and consumption</h2>
<p>If price rises by r%, consumption must fall by <b>r/(100 + r) × 100</b>% to keep spending the same.</p>
<h2>Population / depreciation</h2>
<pre>After n years:  P(1 + r/100)^n        (growth)
                P(1 - r/100)^n        (depreciation)</pre>
<h2>Elections and exams</h2>
<p>If the winner gets x% of valid votes and wins by M votes, then (x − (100 − x))% of total = M. Fraction shortcuts: 12.5% = 1/8, 16.66% = 1/6, 20% = 1/5, 33.33% = 1/3, 37.5% = 3/8, 62.5% = 5/8.</p>
`, quiz: [
    ['The price of sugar rises by 25%. By what percent must a family cut consumption to keep spending the same?', ['25%', '20%', '18%', '22.5%'], 1, '25/125 × 100.'],
    ['Two successive increases of 10% and 20% equal a single increase of:', ['30%', '32%', '28%', '31%'], 1, '10 + 20 + (10·20)/100.'],
    ['A town has 10,000 people and grows 10% per year. Population after 2 years?', ['12,000', '12,100', '11,000', '12,210'], 1, '10000 × 1.21.'],
    ["A's salary is 20% more than B's. By what percent is B's salary less than A's?", ['20%', '16.67%', '25%', '15%'], 1, '20/120 × 100.'],
    ['In a two-candidate election, the winner gets 60% of the votes and wins by 500 votes. Total votes?', ['2000', '2500', '3000', '5000'], 1, '60% − 40% = 20% = 500.'],
  ]},
  { part: 'Arithmetic', title: 'Profit, Loss and Discount', html: `
<h2>Formulas</h2>
<pre>Profit = SP - CP        Profit% = Profit / CP × 100
SP = CP × (100 + P%) / 100        SP = CP × (100 - L%) / 100
Discount is always on Marked Price (MP):  SP = MP × (100 - D%) / 100</pre>
<p>Profit and loss percentages are on <b>cost price</b>; discount is on <b>marked price</b>.</p>
<h2>Shortcuts</h2>
<ul><li><b>Successive discounts</b> d1 and d2 → single discount = d1 + d2 − d1·d2/100. (10% and 20% → 28%.)</li>
<li><b>Mark up m% then discount d%:</b> net profit% = m − d − m·d/100. (40% up, 20% off → 12% profit.)</li>
<li><b>Two items sold at the same SP, one at x% profit and one at x% loss:</b> always a net <b>loss of x²/100 %</b>.</li>
<li><b>Dishonest weights:</b> gain% = (true weight − false weight) / false weight × 100. Using 900 g for 1 kg → 100/900 = 11.11%.</li>
<li>If CP of x items = SP of y items, profit% = (x − y)/y × 100.</li></ul>
`, quiz: [
    ['An article bought for ₹400 is sold for ₹500. Profit %?', ['20%', '25%', '30%', '22.5%'], 1, '100/400.'],
    ['Two articles are sold for ₹990 each, one at 10% profit and the other at 10% loss. Overall:', ['No profit no loss', '1% loss', '1% profit', '2% loss'], 1, 'Same SP, ±x% → loss of x²/100 = 1%.'],
    ['Marked price ₹1000 with successive discounts of 10% and 20%. Selling price?', ['₹700', '₹720', '₹750', '₹680'], 1, '1000 × 0.9 × 0.8.'],
    ['A shopkeeper sells at cost price but uses a 900 g weight for 1 kg. Gain %?', ['10%', '11.11%', '9.09%', '12.5%'], 1, '100/900 × 100.'],
    ['Goods are marked 40% above cost and sold at a 20% discount. Profit %?', ['20%', '12%', '15%', '8%'], 1, '1.4 × 0.8 = 1.12.'],
  ]},
  { part: 'Arithmetic', title: 'Simple and Compound Interest', html: `
<h2>Simple interest</h2>
<pre>SI = P × R × T / 100          Amount = P + SI</pre>
<p>A sum doubles at SI when R × T = 100 (e.g. 12.5% for 8 years). It becomes n times when R × T = 100(n − 1).</p>
<h2>Compound interest</h2>
<pre>A = P(1 + R/100)^n            CI = A - P
Half-yearly:  rate R/2, periods 2n
Quarterly:    rate R/4, periods 4n</pre>
<h2>CI − SI shortcuts</h2>
<pre>2 years:  CI - SI = P(R/100)^2
3 years:  CI - SI = P(R/100)^2 (3 + R/100)</pre>
<p>If amounts after n and n+1 years are known, the rate = (A<sub>n+1</sub> − A<sub>n</sub>) / A<sub>n</sub> × 100. Example: ₹6050 → ₹6655 means 605/6050 = <b>10%</b>.</p>
<p>Handy: 10% for 2 years → 21% total CI; 10% for 3 years → 33.1%; 20% for 2 years → 44%.</p>
`, quiz: [
    ['Simple interest on ₹5000 at 8% per annum for 3 years?', ['₹1000', '₹1200', '₹1250', '₹1500'], 1, '5000·8·3/100.'],
    ['Compound interest on ₹10,000 at 10% per annum for 2 years?', ['₹2000', '₹2100', '₹2200', '₹2010'], 1, '10000 × 0.21.'],
    ['Difference between CI and SI on ₹5000 at 10% for 2 years?', ['₹25', '₹50', '₹100', '₹55'], 1, '5000 × (0.1)².'],
    ['A sum doubles in 8 years at simple interest. Rate?', ['10%', '12.5%', '8%', '15%'], 1, 'R × T = 100.'],
    ['A sum amounts to ₹6050 in 2 years and ₹6655 in 3 years at compound interest. Rate?', ['8%', '10%', '12%', '9.5%'], 1, '605 / 6050 = 10%.'],
  ]},
  { part: 'Arithmetic', title: 'Ratio, Proportion, Averages and Ages', html: `
<h2>Ratios</h2>
<ul><li>Combine A:B and B:C by making B equal. A:B = 2:3 and B:C = 4:5 → 8:12 and 12:15 → A:B:C = <b>8:12:15</b>.</li>
<li>Divide an amount in ratio a:b → parts a/(a+b) and b/(a+b) of the total.</li>
<li><b>Partnership:</b> profit is shared in the ratio of (capital × time).</li></ul>
<h2>Averages</h2>
<pre>Average = Sum / Count          Sum = Average × Count</pre>
<ul><li>Removing or adding an item: compare totals. If 5 numbers average 20 (total 100) and after removing one, 4 numbers average 18 (total 72), the removed number is 28.</li>
<li>Average of consecutive numbers = (first + last) / 2. Average of first n odd numbers = n; of first n even numbers = n + 1.</li>
<li>Average speed for equal distances at x and y = 2xy/(x + y) (not (x + y)/2).</li></ul>
<h2>Ages</h2>
<p>Write present ages as multiples of x from the ratio, form one equation from the past/future condition, solve for x. Age differences stay constant over time.</p>
<pre>A:B = 3:5 now; after 6 years 2:3
(3x + 6)/(5x + 6) = 2/3  ->  9x + 18 = 10x + 12  ->  x = 6
A = 18, B = 30</pre>
`, quiz: [
    ['If A:B = 2:3 and B:C = 4:5, then A:B:C is:', ['2:3:5', '8:12:15', '8:12:5', '6:12:15'], 1, ''],
    ['The average of 5 numbers is 20. After removing one number the average becomes 18. The removed number is:', ['22', '28', '25', '30'], 1, '100 − 72.'],
    ['A invests ₹5000 for 12 months and B invests ₹6000 for 6 months. Out of a profit of ₹1600, A gets:', ['₹800', '₹1000', '₹900', '₹600'], 1, '60000 : 36000 = 5 : 3 → 5/8 × 1600.'],
    ["The ratio of A's and B's present ages is 3:5. After 6 years it will be 2:3. A's present age?", ['12', '18', '15', '24'], 1, 'x = 6 → 3x = 18.'],
    ['The average of the first 10 odd numbers is:', ['10', '11', '9', '20'], 0, 'Sum = 100.'],
  ]},
  { part: 'Arithmetic', title: 'Time and Work, Pipes and Cisterns', html: `
<h2>Core idea: work rate</h2>
<p>If A finishes a job in a days, A does 1/a of it per day. Rates add when people work together.</p>
<pre>A alone a days, B alone b days  ->  together ab/(a + b) days
A + B together T days, A alone a days  ->  B alone = aT/(a - T)</pre>
<p><b>LCM method</b> (easier): take total work = LCM of the days. A: 10 days, B: 15 days → work = 30 units, A does 3/day, B does 2/day → together 5/day → 6 days.</p>
<h2>Efficiency</h2>
<p>If A is twice as efficient as B, A takes half the time. Efficiency ∝ 1/time.</p>
<h2>Man-days</h2>
<pre>M1 × D1 × H1 / W1 = M2 × D2 × H2 / W2
(men × days × hours per day / work)</pre>
<h2>Pipes and cisterns</h2>
<p>Same as work: an inlet adds +1/a per hour, an outlet (leak) adds −1/b per hour.</p>
<pre>Fill in 6 h, empty in 9 h, both open:  1/6 - 1/9 = 1/18  ->  18 hours</pre>
`, quiz: [
    ['A can finish a job in 10 days and B in 15 days. Working together they take:', ['5 days', '6 days', '8 days', '12.5 days'], 1, '10·15/25.'],
    ['A and B together finish a job in 12 days; A alone takes 20 days. B alone takes:', ['24 days', '30 days', '32 days', '8 days'], 1, '1/12 − 1/20 = 1/30.'],
    ['Pipe A fills a tank in 6 hours; pipe B empties it in 9 hours. Both are opened together on an empty tank. Time to fill?', ['15 h', '18 h', '12 h', '3.6 h'], 1, '1/6 − 1/9 = 1/18.'],
    ['12 men complete a job in 10 days. How many days will 15 men take?', ['8', '12', '9', '7.5'], 0, '120 man-days / 15.'],
    ['A is twice as efficient as B. Together they finish a job in 12 days. A alone takes:', ['18 days', '24 days', '36 days', '16 days'], 0, 'Rates 2:1, total 3 units/day × 12 = 36 units; A does 2/day.'],
  ]},
  { part: 'Arithmetic', title: 'Time, Speed and Distance', html: `
<h2>Basics</h2>
<pre>Speed = Distance / Time
km/h -> m/s : multiply by 5/18        m/s -> km/h : multiply by 18/5</pre>
<p><b>Average speed</b> = total distance / total time. For equal distances at x and y: <b>2xy/(x + y)</b>.</p>
<h2>Relative speed</h2>
<p>Same direction: subtract speeds. Opposite directions: add speeds.</p>
<h2>Trains</h2>
<table><tr><th>Situation</th><th>Distance covered</th></tr>
<tr><td>Crossing a pole / person / signal</td><td>Length of train</td></tr>
<tr><td>Crossing a platform / bridge</td><td>Train length + platform length</td></tr>
<tr><td>Two trains crossing each other</td><td>Sum of lengths, at relative speed</td></tr></table>
<h2>Boats and streams</h2>
<pre>Downstream speed d = u + v      Upstream speed w = u - v
Boat speed u = (d + w)/2        Stream speed v = (d - w)/2</pre>
<p>Tip: in train problems convert everything to m/s and metres first.</p>
`, quiz: [
    ['72 km/h in m/s is:', ['15', '20', '25', '18'], 1, '72 × 5/18.'],
    ['A car goes to a place at 40 km/h and returns at 60 km/h. Average speed for the round trip?', ['50 km/h', '48 km/h', '45 km/h', '52 km/h'], 1, '2·40·60 / 100.'],
    ['A 150 m train crosses a pole in 10 seconds. Its speed in km/h?', ['15', '54', '45', '60'], 1, '15 m/s × 18/5.'],
    ['A 200 m train at 72 km/h crosses a 300 m platform in:', ['15 s', '25 s', '20 s', '10 s'], 1, '500 m / 20 m/s.'],
    ['A boat goes 15 km/h downstream and 9 km/h upstream. Speed in still water?', ['12 km/h', '3 km/h', '24 km/h', '6 km/h'], 0, '(15 + 9)/2.'],
    ['Trains of 100 m and 150 m run in opposite directions at 40 km/h and 50 km/h. Time to cross each other?', ['10 s', '12 s', '9 s', '25 s'], 0, 'Relative 90 km/h = 25 m/s; 250/25.'],
  ]},
  { part: 'Counting', title: 'Permutations and Combinations', html: `
<h2>Counting principles</h2>
<p><b>Multiplication rule:</b> if one task can be done in m ways and another in n ways, both together in m × n ways. <b>Addition rule:</b> either/or → m + n.</p>
<pre>nPr = n! / (n - r)!        (order matters: arrangements)
nCr = n! / (r! (n - r)!)   (order does not matter: selections)
nCr = nC(n-r)</pre>
<h2>Standard results</h2>
<table><tr><th>Situation</th><th>Count</th></tr>
<tr><td>Arrange n items with repeats p, q, …</td><td>n! / (p! q! …)</td></tr>
<tr><td>n people around a circular table</td><td>(n − 1)!</td></tr>
<tr><td>Necklace / garland (flip allowed)</td><td>(n − 1)!/2</td></tr>
<tr><td>Select at least one from n</td><td>2ⁿ − 1</td></tr>
<tr><td>Handshakes among n people</td><td>nC2</td></tr>
<tr><td>Diagonals of an n-sided polygon</td><td>n(n − 3)/2</td></tr>
<tr><td>Some items always together</td><td>Treat the group as one unit, then multiply by internal arrangements</td></tr></table>
<p>Example: LEVEL has 5 letters with L×2 and E×2 → 5!/(2!·2!) = <b>30</b>.</p>
<p>Example: a committee of 2 men from 5 and 3 women from 6 → 5C2 × 6C3 = 10 × 20 = <b>200</b>.</p>
`, quiz: [
    ['Number of arrangements of the letters of "LEVEL":', ['120', '30', '60', '20'], 1, '5!/(2!·2!).'],
    ['Number of ways to choose 3 people from 7:', ['35', '210', '21', '42'], 0, '7C3.'],
    ['Ways to seat 6 people around a round table:', ['720', '120', '60', '360'], 1, '(6 − 1)!.'],
    ['A committee of 2 men and 3 women is chosen from 5 men and 6 women. Number of ways:', ['200', '150', '120', '300'], 0, '10 × 20.'],
    ['Number of diagonals in a hexagon:', ['6', '9', '12', '15'], 1, '6·3/2.'],
    ['How many 4-digit numbers can be formed from the digits 1–6 without repetition?', ['360', '1296', '720', '120'], 0, '6·5·4·3.'],
  ]},
  { part: 'Counting', title: 'Probability', html: `
<h2>Basics</h2>
<pre>P(E) = favourable outcomes / total outcomes        0 ≤ P ≤ 1
P(not E) = 1 - P(E)
P(A or B) = P(A) + P(B) - P(A and B)
Independent events: P(A and B) = P(A) × P(B)</pre>
<p>"At least one" problems are easiest with the complement: P(at least one) = 1 − P(none).</p>
<h2>Sample spaces</h2>
<ul><li><b>Coins:</b> n coins → 2ⁿ outcomes.</li>
<li><b>Dice:</b> two dice → 36 outcomes. Sum 7 has the most ways (6); sum 2 or 12 has 1.</li>
<li><b>Cards:</b> 52 cards, 4 suits × 13. 26 red, 26 black. 12 face cards (J, Q, K), 4 aces.</li>
<li><b>Balls from a bag without replacement:</b> use combinations, e.g. P(both red) = (red C 2) / (total C 2).</li></ul>
<p>Example: a card is a king or a heart → (4 + 13 − 1)/52 = 16/52 = <b>4/13</b> (the king of hearts is counted once).</p>
`, quiz: [
    ['Two dice are thrown. Probability that the sum is 7?', ['1/6', '1/9', '7/36', '1/12'], 0, '6 of 36 outcomes.'],
    ['Three coins are tossed. Probability of at least one head?', ['1/2', '3/8', '7/8', '3/4'], 2, '1 − 1/8.'],
    ['A card is drawn from a standard deck. Probability it is a king or a heart?', ['17/52', '4/13', '1/4', '1/13'], 1, '(4 + 13 − 1)/52.'],
    ['A bag has 5 red and 3 blue balls. Two are drawn without replacement. Probability both are red?', ['5/14', '25/64', '5/16', '10/56'], 0, '5C2/8C2 = 10/28.'],
    ['Two dice are thrown. Probability that the product is even?', ['1/2', '3/4', '1/4', '2/3'], 1, '1 − P(both odd) = 1 − 9/36.'],
  ]},
  { part: 'Mixtures', title: 'Mixtures and Alligation', html: `
<h2>Rule of alligation</h2>
<p>Mixing a cheaper item (price c) with a dearer item (price d) to get mean price m:</p>
<pre>cheaper : dearer  =  (d - m) : (m - c)</pre>
<p>Example: rice at ₹20 and ₹30 mixed to get ₹24 → (30 − 24) : (24 − 20) = 6 : 4 = <b>3 : 2</b>.</p>
<h2>Adding water / changing a ratio</h2>
<p>Keep the quantity that does <b>not</b> change fixed. 40 L of milk:water 3:1 has 30 L milk, 10 L water. For 3:2 with the same 30 L milk, water must be 20 L → add <b>10 L</b>.</p>
<h2>Repeated replacement</h2>
<pre>Quantity of original liquid left = V × (1 - x/V)^n
V = container volume, x = amount removed and replaced each time, n = times</pre>
<p>80 L milk, 8 L replaced with water twice → 80 × (0.9)² = <b>64.8 L</b> milk.</p>
<h2>Mixing two mixtures</h2>
<p>Convert each to a fraction of the ingredient, combine by weight, then simplify.</p>
`, quiz: [
    ['Rice at ₹20/kg and ₹30/kg is mixed to get a mixture worth ₹24/kg. Ratio (cheaper : dearer)?', ['2:3', '3:2', '4:6', '1:1'], 1, '(30 − 24) : (24 − 20) = 6 : 4.'],
    ['A 40 L mixture has milk and water in ratio 3:1. How much water must be added to make it 3:2?', ['5 L', '10 L', '15 L', '20 L'], 1, 'Milk 30 L stays; water must go from 10 L to 20 L.'],
    ['A container has 80 L of milk. 8 L is removed and replaced with water; this is done twice. Milk left?', ['64 L', '64.8 L', '72 L', '65.6 L'], 1, '80 × 0.9².'],
    ['A 60 L mixture contains 20% water. How much water must be added to make water 25% of the mixture?', ['3 L', '4 L', '5 L', '6 L'], 1, 'Milk 48 L = 75% → total 64 L.'],
    ['Two alloys have gold:copper in ratios 2:3 and 3:7. Equal weights are melted together. New ratio of gold:copper?', ['5:10', '7:13', '1:2', '5:13'], 1, 'Gold fraction (0.4 + 0.3)/2 = 0.35 → 7:13.'],
  ]},
  ],
  final: { title: 'Mixed Quant Test', note: 'Random questions drawn from all practice sets — different each time.', random: 20 },
});
