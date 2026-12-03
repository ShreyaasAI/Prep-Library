EASY.quant = {
'Number System': `
<h2>Divisibility tricks (no calculator!)</h2>
<table><tr><th>Divisible by</th><th>Check</th><th>Example</th></tr>
<tr><td>2 / 5 / 10</td><td>Last digit</td><td>3470 → by 10 ✓</td></tr>
<tr><td>3 / 9</td><td>Digit sum divisible by 3 / 9</td><td>2497: 2+4+9+7 = 22 → not by 9</td></tr>
<tr><td>4</td><td>Last 2 digits</td><td>1316: 16 ✓</td></tr>
<tr><td>8</td><td>Last 3 digits</td><td>5128: 128 ✓</td></tr>
<tr><td>11</td><td>(sum of odd-place digits) - (sum of even-place) is 0 or a multiple of 11</td><td>121: (1+1) - 2 = 0 ✓</td></tr></table>
<p><b>Example:</b> what to add to 2497 to make it divisible by 9? Digit sum 22 → next multiple of 9 is 27 → add <b>5</b>.</p>
<h2>Unit digit of powers: cycles repeat</h2>
<table><tr><th>Ends in</th><th>Cycle</th></tr><tr><td>2</td><td>2, 4, 8, 6</td></tr><tr><td>3</td><td>3, 9, 7, 1</td></tr><tr><td>7</td><td>7, 9, 3, 1</td></tr><tr><td>8</td><td>8, 4, 2, 6</td></tr><tr><td>0, 1, 5, 6</td><td>never changes</td></tr><tr><td>4, 9</td><td>two-step cycles (4,6) and (9,1)</td></tr></table>
<p><b>Method:</b> divide the power by 4, use the remainder as the position in the cycle (remainder 0 means the 4th).</p>
<p>7<sup>95</sup>: 95 ÷ 4 leaves 3 → 3rd of (7, 9, 3, 1) = <b>3</b>.</p>
<pre class="py">
print(7 ** 95 % 10)      # Python confirms the unit digit
</pre>
<h2>Counting factors</h2>
<p>Write the number as primes with powers, add 1 to each power, multiply.</p>
<p>360 = 2³ × 3² × 5¹ → (3+1)(2+1)(1+1) = 4 × 3 × 2 = <b>24 factors</b>.</p>
<h2>Remainder trick</h2>
<p>Find a power that gives remainder 1. 2<sup>4</sup> = 16 leaves 1 when divided by 5. So 2<sup>31</sup> = (2<sup>4</sup>)<sup>7</sup> × 2<sup>3</sup> leaves 1 × 8 → remainder <b>3</b>.</p>
<h2>Sum formulas (memorize)</h2>
<pre>1 + 2 + ... + n      = n(n+1)/2
1² + 2² + ... + n²   = n(n+1)(2n+1)/6
Sum of first n odd numbers = n²</pre>
<p><b>Trailing zeros in n!</b> = count the 5s: n/5 + n/25 + n/125 ... For 100!: 20 + 4 = <b>24</b>.</p>
`,

'HCF and LCM': `
<h2>The two ideas</h2>
<ul><li><b>HCF</b> (GCD) = the <b>biggest</b> number that divides all. Think: <i>cutting ribbons into equal pieces, as long as possible</i>.</li>
<li><b>LCM</b> = the <b>smallest</b> number all divide into. Think: <i>when do two buses meet again at the stop</i>.</li></ul>
<div class="tip"><b>Golden formula:</b> for two numbers, <b>a × b = HCF × LCM</b>.<br>Example: HCF 12, LCM 360, one number 72 → other = 12 × 360 / 72 = 60.</div>
<pre class="py">
import math
print(math.gcd(12, 18), math.lcm(12, 18))
</pre>
<h2>Exam question types and the trick for each</h2>
<table><tr><th>Question</th><th>Trick</th></tr>
<tr><td>Biggest number that divides a, b, c leaving the <b>same remainder</b></td><td>HCF of the <b>differences</b></td></tr>
<tr><td>Biggest number dividing a and b leaving remainders r1, r2</td><td>HCF(a - r1, b - r2)</td></tr>
<tr><td>Smallest number leaving remainder r when divided by x, y, z</td><td>LCM(x, y, z) + r</td></tr>
<tr><td>Bells/lights together again</td><td>LCM of the intervals</td></tr>
<tr><td>Largest tile / equal pieces</td><td>HCF</td></tr></table>
<p><b>Example:</b> bells ring every 12, 18, 30 min. Together again after LCM = 180 min = 3 hours.</p>
<pre class="py">
import math
print(math.lcm(12, 18, 30))
print(math.gcd(math.gcd(48, 92), 140))   # same remainder question for 43, 91, 183
</pre>
`,

'Percentages': `
<h2>Percent means "out of 100"</h2>
<p><b>x% of y = x × y / 100.</b> 20% of 250 = 50.</p>
<p><b>Percent change = (change ÷ original) × 100.</b> Always divide by the <b>starting</b> value.</p>
<h2>Successive changes (the +, - trick)</h2>
<div class="tip"><b>Net % = a + b + (a × b)/100</b> (use minus for decrease)<br>+10% then +20% → 10 + 20 + 2 = <b>32%</b><br>+20% then -20% → 20 - 20 - 4 = <b>-4%</b></div>
<pre class="py">
price = 100
price = price * 1.10 * 1.20
print(price)
</pre>
<h2>A is r% more than B</h2>
<p>If A is 25% more than B, then B is less than A by <b>25/125 = 20%</b>. (Divide by the bigger base!) Formula: r/(100 + r) × 100.</p>
<p>Same idea for price and use: if sugar becomes 25% costlier, cut consumption by 25/125 × 100 = <b>20%</b> to keep spending equal.</p>
<h2>Growth</h2>
<pre class="py">
P, r, n = 10000, 10, 2
print(P * (1 + r / 100) ** n)       # population after 2 years of 10% growth
</pre>
<h2>Fractions you should know by heart</h2>
<p>50% = 1/2, 33⅓% = 1/3, 25% = 1/4, 20% = 1/5, 16⅔% = 1/6, 12.5% = 1/8, 37.5% = 3/8, 10% = 1/10.</p>
<p><b>Elections:</b> winner 60%, loser 40%, margin 20% of total = 500 → total = 2500.</p>
`,

'Profit, Loss and Discount': `
<h2>Basic words</h2>
<ul><li><b>CP</b> = cost price (you buy). <b>SP</b> = selling price. <b>MP</b> = marked price (tag).</li>
<li>Profit = SP - CP. <b>Profit % = Profit/CP × 100</b>.</li>
<li>Discount is on <b>MP</b>. Profit/loss is on <b>CP</b>.</li></ul>
<pre class="py">
CP, SP = 400, 500
print("Profit %:", (SP - CP) / CP * 100)
</pre>
<div class="tip"><b>Multiplier trick:</b> 20% profit → SP = CP × 1.2. 10% loss → SP = CP × 0.9.</div>
<h2>Shortcuts that save minutes</h2>
<ul><li><b>Two discounts</b> (10% then 20%): 10 + 20 - (10×20)/100 = <b>28%</b> single discount.</li>
<li><b>Mark up 40%, give 20% off:</b> 1.4 × 0.8 = 1.12 → <b>12% profit</b>.</li>
<li><b>Same SP, one item at x% profit and one at x% loss</b> → always a <b>loss of x²/100 %</b>. (10% each → 1% loss.)</li>
<li><b>Fake weight:</b> uses 900 g for 1 kg → gain = 100/900 × 100 = <b>11.11%</b> (divide by the weight actually given).</li></ul>
<pre class="py">
MP = 1000
print(MP * 0.9 * 0.8)      # successive discounts of 10% and 20%
</pre>
`,

'Simple and Compound Interest': `
<h2>Simple Interest (SI) = same interest every year</h2>
<p><b>SI = P × R × T / 100.</b> Rs 5000 at 8% for 3 years = 5000 × 8 × 3 / 100 = Rs 1200.</p>
<p>A sum <b>doubles</b> when R × T = 100 (8 years → 12.5%).</p>
<h2>Compound Interest (CI) = interest on interest</h2>
<p><b>Amount = P (1 + R/100)<sup>n</sup></b>. CI = Amount - P.</p>
<pre class="py">
P, R, n = 10000, 10, 2
A = P * (1 + R / 100) ** n
print("Amount:", A, " CI:", A - P)
print("SI:", P * R * n / 100)
</pre>
<p>Half-yearly: use R/2 and 2n periods. Quarterly: R/4 and 4n.</p>
<div class="tip"><b>Short tricks:</b><br>CI - SI for 2 years = P × (R/100)². (5000, 10% → 5000 × 0.01 = 50.)<br>10% for 2 years total CI = 21%. 20% for 2 years = 44%.<br>Rate from two amounts: (A₂ - A₁)/A₁ × 100 → (6655 - 6050)/6050 = 10%.</div>
`,

'Ratio, Proportion, Averages and Ages': `
<h2>Ratio = comparing parts</h2>
<p>Ratio 3 : 2 means parts 3 and 2 → total 5 parts. If total = 100, shares are 60 and 40.</p>
<p><b>Joining ratios:</b> A:B = 2:3 and B:C = 4:5. Make B equal (12): A:B = 8:12, B:C = 12:15 → <b>A:B:C = 8:12:15</b>.</p>
<p><b>Partners share profit in the ratio (money × months).</b> 5000 for 12 months = 60,000. 6000 for 6 months = 36,000. Ratio 5:3.</p>
<h2>Averages</h2>
<p><b>Average = Total ÷ Count</b>, so <b>Total = Average × Count</b>. Always work with totals.</p>
<pre class="py">
# 5 numbers average 20. Remove one, 4 numbers average 18. What was removed?
print(5 * 20 - 4 * 18)
</pre>
<ul><li>Average of consecutive numbers = (first + last)/2.</li>
<li>Average of the first n odd numbers = n.</li>
<li>Average speed for equal distances at x and y = <b>2xy/(x+y)</b> (not the simple average!). 40 and 60 → 48.</li></ul>
<h2>Ages: solve with x</h2>
<p>Ages are in ratio 3:5 now; after 6 years 2:3. Let ages be 3x and 5x.</p>
<pre>(3x + 6)/(5x + 6) = 2/3  →  9x + 18 = 10x + 12  →  x = 6
So ages are 18 and 30.</pre>
<p><b>Age difference never changes.</b></p>
`,

'Time and Work, Pipes and Cisterns': `
<h2>Think "work per day"</h2>
<p>If A finishes a job in 10 days, A does <b>1/10 of the job per day</b>. When people work together, <b>add their daily work</b>.</p>
<h3>The LCM trick (fastest)</h3>
<p>A takes 10 days, B takes 15 days. Take total work = LCM(10, 15) = <b>30 units</b>.<br>A does 30/10 = 3 units/day. B does 30/15 = 2 units/day. Together 5/day → <b>30/5 = 6 days</b>.</p>
<pre class="py">
a, b = 10, 15
print("Together:", a * b / (a + b), "days")
</pre>
<div class="tip"><b>Formula:</b> two people together = ab/(a+b). If together they take T and A alone takes a, then B alone = aT/(a - T).</div>
<p><b>Efficiency:</b> twice as efficient = half the time.</p>
<h3>Men-days</h3>
<p>12 men × 10 days = 120 man-days of work. With 15 men → 120/15 = <b>8 days</b>.</p>
<h2>Pipes and cisterns = same thing</h2>
<p>Inlet pipe = positive work. Outlet/leak = negative work.</p>
<pre class="py">
fill, empty = 6, 9
rate = 1 / fill - 1 / empty
print("Time to fill:", 1 / rate, "hours")
</pre>
`,

'Time, Speed and Distance': `
<h2>The triangle: D = S × T</h2>
<p>Speed = Distance ÷ Time. Time = Distance ÷ Speed.</p>
<div class="tip"><b>Unit change:</b> km/h → m/s: multiply by <b>5/18</b>. m/s → km/h: multiply by <b>18/5</b>.<br>72 km/h = 72 × 5/18 = 20 m/s.</div>
<p><b>Average speed</b> = total distance / total time. For going and coming back at x and y: <b>2xy/(x+y)</b>. 40 and 60 → 48 km/h.</p>
<h2>Relative speed</h2>
<p>Same direction → <b>subtract</b> speeds. Opposite directions → <b>add</b> speeds.</p>
<h2>Trains: what distance does it cover?</h2>
<table><tr><th>Crossing</th><th>Distance</th></tr><tr><td>A pole / a person</td><td>Its own length</td></tr><tr><td>A platform / bridge</td><td>Train length + platform length</td></tr><tr><td>Another train</td><td>Sum of both lengths (at relative speed)</td></tr></table>
<pre class="py">
# 200 m train at 72 km/h crossing a 300 m platform
speed = 72 * 5 / 18
print("Time:", (200 + 300) / speed, "seconds")
</pre>
<h2>Boats and streams</h2>
<p>Downstream = boat + stream. Upstream = boat - stream.</p>
<pre class="py">
down, up = 15, 9
print("Boat:", (down + up) / 2, " Stream:", (down - up) / 2)
</pre>
`,

'Permutations and Combinations': `
<h2>Counting basics</h2>
<ul><li><b>AND</b> (do this then that) → <b>multiply</b>. 3 shirts × 4 pants = 12 outfits.</li><li><b>OR</b> (either this or that) → <b>add</b>.</li></ul>
<h2>Arrangement or selection?</h2>
<div class="tip"><b>Order matters</b> (race podium, passwords, seating) → <b>Permutation nPr</b>.<br><b>Order doesn't matter</b> (picking a team, committee) → <b>Combination nCr</b>.</div>
<pre class="py">
import math
print(math.perm(5, 2))    # 5P2 = 20 ways to give gold and silver
print(math.comb(5, 2))    # 5C2 = 10 ways to pick 2 people
</pre>
<h2>Formulas worth knowing</h2>
<ul><li><b>Letters with repeats:</b> n! ÷ (repeats!). LEVEL: 5!/(2!×2!) = 30.</li>
<li><b>Round table, n people:</b> (n-1)!. 6 people → 120.</li>
<li><b>Handshakes among n:</b> nC2. <b>Diagonals of n-gon:</b> n(n-3)/2 (hexagon = 9).</li>
<li><b>Choose at least one from n:</b> 2<sup>n</sup> - 1.</li>
<li><b>Items that must stay together:</b> glue them as one block, then multiply by their internal arrangements.</li></ul>
<p><b>Example:</b> committee of 2 men from 5 and 3 women from 6 → 5C2 × 6C3 = 10 × 20 = <b>200</b>.</p>
<pre class="py">
import math
print(math.comb(5, 2) * math.comb(6, 3))
</pre>
`,

'Probability': `
<h2>The one formula</h2>
<p><b>Probability = favourable outcomes ÷ total outcomes.</b> Always between 0 (impossible) and 1 (sure).</p>
<ul><li>P(not E) = 1 - P(E).</li><li>"At least one" → use <b>1 - P(none)</b>. (Easier!)</li>
<li>Independent events: <b>AND = multiply</b>. A or B: P(A) + P(B) - P(A and B).</li></ul>
<h2>Things to memorize</h2>
<ul><li><b>Coins:</b> n coins → 2<sup>n</sup> outcomes.</li><li><b>Dice:</b> two dice → 36 outcomes. Sum 7 is the most likely (6 ways).</li>
<li><b>Cards:</b> 52 total; 26 red, 26 black; 4 suits of 13; 12 face cards; 4 aces.</li></ul>
<pre class="py">
from itertools import product
rolls = list(product(range(1, 7), repeat=2))
sum7 = [r for r in rolls if sum(r) == 7]
print(len(sum7), "/", len(rolls))
</pre>
<p><b>Examples:</b> 3 coins, at least one head: 1 - 1/8 = <b>7/8</b>. King or heart: (4 + 13 - 1)/52 = <b>16/52 = 4/13</b> (the king of hearts is counted once).</p>
<p><b>Balls without replacement:</b> 5 red and 3 blue, pick 2, both red = 5C2/8C2 = 10/28 = 5/14.</p>
`,

'Mixtures and Alligation': `
<h2>Alligation = a see-saw for prices</h2>
<p>Mixing cheap and costly to get a middle price. The ratio is the <b>opposite gaps</b>:</p>
<pre>cheaper : dearer = (dearer - mean) : (mean - cheaper)</pre>
<p>Rice Rs 20 and Rs 30, mixture Rs 24: (30 - 24) : (24 - 20) = 6 : 4 = <b>3 : 2</b>.</p>
<pre class="py">
cheap, dear, mean = 20, 30, 24
print(dear - mean, ":", mean - cheap)
</pre>
<h2>Changing a ratio by adding water</h2>
<p>Find the part that <b>doesn't change</b> (milk). 40 L, milk:water = 3:1 → milk 30, water 10. For 3:2 with milk still 30, water must be 20 → <b>add 10 L</b>.</p>
<h2>Replacing again and again</h2>
<div class="tip"><b>Milk left = V × (1 - x/V)<sup>n</sup></b><br>80 L jar, take out 8 L and refill with water, do it twice: 80 × 0.9² = <b>64.8 L</b>.</div>
<pre class="py">
print(80 * (1 - 8 / 80) ** 2)
</pre>
`
};
