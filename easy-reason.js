EASY.reason = {
'Number and Letter Series': `
<h2>Number series: ask 4 questions in order</h2>
<ol><li>Is the <b>difference</b> constant or changing? (2, 6, 12, 20 → +4, +6, +8)</li>
<li>Is there a <b>multiplier</b>? (3, 5, 9, 17 → ×2 - 1)</li>
<li>Is it <b>squares, cubes or primes</b>? (1, 8, 27, 64 = cubes)</li>
<li>Still stuck? Look at <b>alternate terms</b> separately.</li></ol>
<pre class="py">
# 2, 6, 12, 20, 30, ?   -> differences go 4, 6, 8, 10, 12
s = [2, 6, 12, 20, 30]
print("Next:", s[-1] + 12)

# 3, 5, 9, 17, 33, ?   -> each is previous x 2 - 1
x = 33
print("Next:", x * 2 - 1)
</pre>
<h2>Letter series</h2>
<p>Turn letters into numbers: A=1, B=2 ... Z=26. Remember <b>E J O T Y = 5, 10, 15, 20, 25</b>.</p>
<pre class="py">
# A, C, F, J, O, ?   -> positions 1, 3, 6, 10, 15 (+2, +3, +4, +5)
pos = 15 + 6
print(chr(ord("A") + pos - 1))
</pre>
<div class="tip"><b>Mirror letter:</b> position from the back = 27 - position. A↔Z, B↔Y, C↔X.</div>
<p><b>Find the wrong term:</b> find the rule that fits most numbers; the one that breaks it is wrong.</p>
`,

'Coding and Decoding': `
<h2>Spot the pattern in 3 steps</h2>
<ol><li>Write the <b>position numbers</b> of the original word's letters.</li><li>Write them for the code.</li><li>Find the <b>difference</b> and check if it repeats.</li></ol>
<table><tr><th>Pattern</th><th>Example</th></tr>
<tr><td>Fixed shift</td><td>CAT → DBU (+1 each)</td></tr><tr><td>Growing shift</td><td>FRIEND → HUMJTK (+2, +3, +4, +5, +6, +7)</td></tr>
<tr><td>Mirror (A↔Z)</td><td>GOD → TLW</td></tr><tr><td>Reverse</td><td>WORD → DROW</td></tr></table>
<pre class="py">
def shift(word, n):
    return "".join(chr((ord(c) - 65 + n) % 26 + 65) for c in word)

print(shift("CAT", 1))        # DBU
print(shift("MANGO", 2))      # OCPIQ

def mirror(word):
    return "".join(chr(155 - ord(c)) for c in word)   # A(65) &lt;-&gt; Z(90)
print(mirror("GOD"))          # TLW
</pre>
<div class="tip"><b>Mirror pairs:</b> A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N.</div>
<h3>Sentence codes</h3>
<p>Find the <b>common word</b> in two sentences and the <b>common code</b> in their codes. "sky is blue" = ta na pa; "blue sea is" = na ri ta. Common words: is, blue → common codes: ta, na. So <b>sky = pa</b>.</p>
`,

'Blood Relations': `
<h2>Always draw a family tree</h2>
<p>Use □ for male, ○ for female, a line between spouses, and vertical lines down to children. Each row is a generation.</p>
<table><tr><th>Phrase</th><th>Meaning</th></tr>
<tr><td>Father's / mother's only son</td><td>Your <b>brother</b> (or you!)</td></tr>
<tr><td>Grandfather's only son</td><td>Your <b>father</b> (if on dad's side)</td></tr>
<tr><td>Sibling's son / daughter</td><td>Nephew / niece</td></tr>
<tr><td>Parent's sibling</td><td>Uncle / aunt</td></tr>
<tr><td>Uncle's or aunt's child</td><td>Cousin</td></tr>
<tr><td>Spouse's brother / sister's husband</td><td>Brother-in-law</td></tr></table>
<p><b>Example:</b> "He is the son of my grandfather's only son." Grandfather's only son = my father. His son = my <b>brother</b>.</p>
<h3>Symbol questions</h3>
<p>If + means "father of", - means "mother of", × means "brother of": decode each symbol one at a time, draw the tree, answer from it.</p>
<div class="tip"><b>Don't guess gender.</b> "Cousin", "sibling" and "child" don't tell you boy or girl.</div>
`,

'Direction Sense': `
<h2>Draw it!</h2>
<pre>            N
      NW    |    NE
  W ------- + ------- E
      SW    |    SE
            S</pre>
<ul><li>Turn <b>right</b> = clockwise 90°. Turn <b>left</b> = anticlockwise 90°.</li>
<li>Facing North: right = East, left = West. Facing South: right = West, left = East.</li>
<li>Add up East/West steps and North/South steps <b>separately</b>.</li>
<li><b>Final distance = √(E-W² + N-S²).</b> Pythagoras triples: 3-4-5, 6-8-10, 5-12-13.</li></ul>
<pre class="py">
import math
# walk 6 km east, turn left, walk 8 km north
print(math.hypot(6, 8))
</pre>
<h2>Shadow questions</h2>
<p>Sun rises in the <b>East</b>, so a <b>morning shadow points West</b>. If your morning shadow falls on your right, West is on your right, so you face <b>South</b>. Evening shadows point East.</p>
<div class="tip"><b>Memory trick:</b> morning shadow = behind you from the sun = West side.</div>
`,

'Syllogisms': `
<h2>The 4 statements, as circles</h2>
<table><tr><th>Statement</th><th>Picture</th></tr>
<tr><td><b>All A are B</b></td><td>A circle fully <b>inside</b> B</td></tr>
<tr><td><b>Some A are B</b></td><td>Circles <b>overlap</b></td></tr>
<tr><td><b>No A is B</b></td><td>Circles <b>apart</b></td></tr>
<tr><td><b>Some A are not B</b></td><td>Part of A sticks <b>outside</b> B</td></tr></table>
<h2>The rule of the game</h2>
<p>A conclusion is accepted only if it is <b>true in every possible picture</b>. If you can draw even one picture where it fails, reject it.</p>
<h3>Combos to memorize</h3>
<ul><li>All + All → <b>All</b> (cats → dogs → birds: all cats are birds).</li>
<li>All + No → <b>No</b>.</li>
<li>Some + All → <b>Some</b>.</li>
<li>Some + Some → <b>nothing definite</b>.</li>
<li>Some + No → <b>Some not</b>.</li></ul>
<div class="tip"><b>Safe conversions:</b> "All A are B" → "Some B are A". "Some A are B" → "Some B are A". "No A is B" → "No B is A". "Some A are not B" has <b>no</b> conversion.</div>
<p><b>Example:</b> All roses are flowers. Some flowers are red. "Some roses are red"? Not certain - the red flowers might not be roses. Reject.</p>
`,

'Seating Arrangement and Ranking': `
<h2>Seating: go step by step</h2>
<ol><li>Draw empty boxes (a row) or a circle.</li><li>Note which way people <b>face</b>. Facing North means your left = your left. Facing South flips it.</li>
<li>Put <b>fixed clues</b> first (ends, middle), then relative ones (next to, left of), then negatives.</li>
<li>If a clue has two cases, draw both and cross out the wrong one.</li></ol>
<p>In a circle facing the centre: your <b>right is anticlockwise</b>, your left is clockwise.</p>
<h2>Ranking formula</h2>
<div class="tip"><b>Total = (rank from left) + (rank from right) - 1.</b></div>
<pre class="py">
total, from_left = 40, 14
print("Rank from right:", total - from_left + 1)
</pre>
<p><b>Queue example:</b> A is 10th from the front. B is 25th from the back, 5 people between them (A ahead). B is 10 + 5 + 1 = 16th from front. Total = 16 + 25 - 1 = <b>40</b>.</p>
`,

'Clocks and Calendars': `
<h2>Clock angle in one formula</h2>
<p>Minute hand moves 6° per minute. Hour hand moves 0.5° per minute.</p>
<div class="tip"><b>Angle = | 30 × H - 5.5 × M |</b> (if it's above 180°, take 360 minus it)</div>
<pre class="py">
def angle(h, m):
    a = abs(30 * h - 5.5 * m)
    return min(a, 360 - a)

print(angle(3, 40))    # 130
print(angle(7, 20))    # 100
</pre>
<p>The hands <b>overlap 22 times a day</b> (11 times in 12 hours), and are opposite 22 times.</p>
<h2>Calendar: odd days</h2>
<p>A week has 7 days, so <b>odd days = leftover after full weeks</b>. Ordinary year = 365 = 52 weeks + <b>1 odd day</b>. Leap year = <b>2 odd days</b>.</p>
<ul><li>Leap year: divisible by 4, but centuries must be divisible by 400 (2000 yes, 1900 no).</li>
<li>Odd days: 100 years → 5, 200 → 3, 300 → 1, 400 → 0.</li></ul>
<pre class="py">
import datetime
print(datetime.date(2024, 8, 15).strftime("%A"))     # check any date!
print(datetime.date(2024, 1, 1).strftime("%A"))
</pre>
<p>Same date next year moves forward by <b>1 day</b> (2 days if a 29 February is in between).</p>
`,

'Analogies and Odd One Out': `
<h2>Analogy = same relationship</h2>
<p>"Doctor : Hospital :: Teacher : ?" First figure out the relationship in the first pair (person → workplace), then copy it. Answer: <b>School</b>.</p>
<p>Common relationships: worker-workplace, tool-user, part-whole, cause-effect, opposite, number tricks (square, cube).</p>
<pre class="py">
print(8 ** 2, "is the pair of 8; so 11 pairs with", 11 ** 2)
</pre>
<p>Letter analogies: ACE : BDF means every letter +1. So GIK : HJL.</p>
<h2>Odd one out</h2>
<p>Look for what <b>all but one</b> share: prime/not prime, square/cube, planet/moon, even/odd.</p>
<pre class="py">
def is_prime(n):
    return n &gt; 1 and all(n % i for i in range(2, int(n ** 0.5) + 1))

nums = [2, 3, 9, 11]
print([n for n in nums if not is_prime(n)])    # the odd one out
</pre>
<div class="tip"><b>If two answers look odd,</b> choose the one that breaks the most specific rule.</div>
`
};
