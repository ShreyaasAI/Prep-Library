BOOKS.push({
  id: 'reason', title: 'Logical Reasoning', short: 'Reasoning',
  blurb: 'Methods and practice sets for series, coding, blood relations, directions, syllogisms, arrangements, clocks and calendars.',
  testWord: 'Practice set',
  chapters: [
  { title: 'Number and Letter Series', html: `
<h2>How to attack a number series</h2>
<ol><li>Check <b>differences</b> between terms; if not constant, check differences of differences.</li>
<li>Check <b>ratios</b> (×2, ×1.5, ×3 …) and mixed operations (×2 + 1, ×2 − 1).</li>
<li>Look for <b>squares, cubes, primes</b>, or n² ± 1, n(n + 1).</li>
<li>If nothing fits, try <b>alternate terms</b> as two interleaved series.</li></ol>
<pre>2, 6, 12, 20, 30, ?   differences 4, 6, 8, 10, 12  -> 42   (n(n+1))
3, 5, 9, 17, 33, ?    each ×2 − 1                 -> 65
1, 4, 9, 16, 25, ?    squares                      -> 36
2, 3, 5, 7, 11, ?     primes                       -> 13</pre>
<h2>Letter series</h2>
<p>Convert letters to positions: A=1 … Z=26. Memorise <b>EJOTY</b> = 5, 10, 15, 20, 25. Reverse position (Z=1) = 27 − position.</p>
<pre>A, C, F, J, O, ?   positions 1, 3, 6, 10, 15  (+2, +3, +4, +5)  -> 21 = U</pre>
<p><b>Wrong-term questions:</b> find the rule that fits most terms, then the one that breaks it.</p>
`, quiz: [
    ['2, 6, 12, 20, 30, ?', ['40', '42', '44', '36'], 1, 'n(n+1): 6 × 7.'],
    ['3, 5, 9, 17, 33, ?', ['49', '65', '66', '64'], 1, 'Each term ×2 − 1.'],
    ['1, 8, 27, 64, ?', ['100', '125', '81', '216'], 1, 'Cubes.'],
    ['A, C, F, J, O, ?', ['T', 'U', 'V', 'S'], 1, '+2, +3, +4, +5, +6 → 15 + 6 = 21.'],
    ['4, 6, 9, 13.5, ?', ['18', '20.25', '19.5', '27'], 1, 'Each term × 1.5.'],
    ['Find the wrong term: 2, 5, 10, 17, 26, 38, 50', ['17', '26', '38', '50'], 2, 'n² + 1 gives 37, not 38.'],
  ]},
  { title: 'Coding and Decoding', html: `
<h2>Common patterns</h2>
<table><tr><th>Pattern</th><th>Example</th></tr>
<tr><td>Fixed shift</td><td>CAT → DBU (each +1)</td></tr>
<tr><td>Increasing shift</td><td>FRIEND → HUMJTK (+2, +3, +4, +5, +6, +7)</td></tr>
<tr><td>Opposite letters (A↔Z, B↔Y)</td><td>Position p → 27 − p. GOD → TLW</td></tr>
<tr><td>Reversal</td><td>WORD → DROW, possibly with a shift</td></tr>
<tr><td>Number coding</td><td>Letters replaced by positions or sums</td></tr>
<tr><td>Sentence coding</td><td>Compare sentences; the common word gets the common code</td></tr></table>
<h2>Method</h2>
<ol><li>Write positions under each letter of the word and its code.</li><li>Find the difference for each letter and look for a pattern.</li><li>Apply the same rule to the new word.</li></ol>
<p>Pairs worth memorising (opposites): A–Z, B–Y, C–X, D–W, E–V, F–U, G–T, H–S, I–R, J–Q, K–P, L–O, M–N.</p>
`, quiz: [
    ['If CAT is coded as DBU, how is DOG coded?', ['EPH', 'EOH', 'DPH', 'EPG'], 0, 'Each letter +1.'],
    ['If MANGO is coded as OCPIQ, how is APPLE coded?', ['CRRNG', 'CQQNG', 'BRRMF', 'CRRMG'], 0, 'Each letter +2.'],
    ['If each letter is replaced by its opposite (A↔Z, B↔Y, …), GOD becomes:', ['TLW', 'TMW', 'SLW', 'TLV'], 0, 'G(7)→T(20), O(15)→L(12), D(4)→W(23).'],
    ["In a code, 'sky is blue' is 'ta na pa' and 'blue sea is' is 'na ri ta'. What is the code for 'sky'?", ['ta', 'na', 'pa', 'ri'], 2, "'is' and 'blue' share 'ta' and 'na', so 'sky' = 'pa'."],
    ['If FRIEND is coded as HUMJTK, how is CANDLE coded?', ['EDRIRL', 'EDRJRL', 'DCQHQK', 'EDRIQL'], 0, 'Shifts +2, +3, +4, +5, +6, +7.'],
  ]},
  { title: 'Blood Relations', html: `
<h2>Method</h2>
<p>Draw a family tree: <b>generations</b> as rows, use symbols (□ male, ○ female, — married, | child). Start from the person who is mentioned most and work outward. Don't assume a gender unless it is stated or implied (son, wife, he).</p>
<h2>Key relations</h2>
<table><tr><th>Relation</th><th>Meaning</th></tr>
<tr><td>Father's / mother's only son</td><td>Father / your uncle — or yourself if you are the only son</td></tr>
<tr><td>Grandfather's only son</td><td>Your father (if the grandfather is paternal)</td></tr>
<tr><td>Sibling's son / daughter</td><td>Nephew / niece</td></tr>
<tr><td>Spouse's brother / sister's husband</td><td>Brother-in-law</td></tr>
<tr><td>Parent's sibling</td><td>Uncle / aunt</td></tr>
<tr><td>Uncle's / aunt's child</td><td>Cousin</td></tr></table>
<h2>Coded relations</h2>
<p>Questions may define symbols, e.g. P + Q: P is the father of Q; P − Q: P is the mother of Q; P × Q: P is the brother of Q. Decode one symbol at a time from left to right and draw the tree.</p>
`, quiz: [
    ['Pointing to a man, Riya says, "He is the son of my grandfather\'s only son." The man is Riya\'s:', ['Cousin', 'Brother', 'Uncle', 'Father'], 1, "Grandfather's only son is Riya's father; his son is her brother."],
    ["A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?", ['Granddaughter', 'Daughter', 'Great-granddaughter', 'Niece'], 0, 'A is a daughter of C, and C is a child of D.'],
    ['P + Q: P is the father of Q; P − Q: P is the mother of Q; P × Q: P is the brother of Q. In A + B × C − D, how is A related to D?', ['Father', 'Grandfather', 'Uncle', 'Brother'], 1, 'A is father of B and C; C is the mother of D.'],
    ['Introducing a woman, Ram says, "Her mother is the only daughter of my mother." The woman is Ram\'s:', ['Sister', 'Niece', 'Cousin', 'Daughter'], 1, "The only daughter of Ram's mother is Ram's sister; her daughter is Ram's niece."],
    ['M is the brother of N. N is the daughter of O. O is the wife of P. How is M related to P?', ['Brother', 'Son', 'Nephew', 'Son-in-law'], 1, 'M and N are children of O and P.'],
  ]},
  { title: 'Direction Sense', html: `
<h2>Basics</h2>
<pre>            N
      NW         NE
   W        +        E
      SW         SE
            S</pre>
<ul><li>A <b>right</b> turn is 90° clockwise; a <b>left</b> turn is 90° anticlockwise.</li>
<li>Facing North: right → East, left → West. Facing South: right → West, left → East.</li>
<li>Draw every movement on paper; add east/west and north/south displacements separately.</li>
<li>Shortest distance = √(net E–W² + net N–S²) (Pythagoras). Common triples: 3-4-5, 6-8-10, 5-12-13.</li></ul>
<h2>Shadows</h2>
<p>The sun rises in the <b>east</b> (morning shadows fall to the <b>west</b>) and sets in the west (evening shadows fall to the east). At noon there is practically no shadow.</p>
<p>Example: in the morning your shadow falls to your right → west is on your right → you face <b>south</b>.</p>
`, quiz: [
    ['A man walks 10 m north, turns right and walks 10 m, then turns right again and walks 10 m. Where is he from the start?', ['10 m West', '10 m East', '20 m East', 'At the start'], 1, 'North, then east, then south cancels the north part.'],
    ['Ravi walks 6 km east, turns left and walks 8 km. Shortest distance from the start?', ['14 km', '10 km', '12 km', '2 km'], 1, '6-8-10 triangle.'],
    ['A person faces north, turns 90° clockwise, then 135° anticlockwise. Which direction does he face now?', ['North-East', 'North-West', 'South-West', 'West'], 1, 'East, then 135° anticlockwise from east = north-west.'],
    ["One morning after sunrise, A's shadow falls exactly to his right. Which direction is A facing?", ['North', 'South', 'East', 'West'], 1, 'Morning shadows point west; west on his right means he faces south.'],
    ['Walk 5 km south, turn left and walk 3 km, turn left and walk 5 km. Where are you relative to the start?', ['3 km West', '3 km East', '5 km North', '3 km South'], 1, 'Left from south is east; left from east is north.'],
  ]},
  { title: 'Syllogisms', html: `
<h2>Four statement types</h2>
<table><tr><th>Statement</th><th>Venn picture</th><th>Valid conversion</th></tr>
<tr><td>All A are B</td><td>A circle inside B</td><td>Some B are A</td></tr>
<tr><td>Some A are B</td><td>Overlapping circles</td><td>Some B are A</td></tr>
<tr><td>No A is B</td><td>Separate circles</td><td>No B is A</td></tr>
<tr><td>Some A are not B</td><td>Part of A outside B</td><td>(none)</td></tr></table>
<h2>Method</h2>
<ol><li>Draw the <b>least overlapping</b> Venn diagram that satisfies every statement.</li>
<li>A conclusion <b>follows</b> only if it is true in <i>every</i> possible diagram.</li>
<li>Test doubtful conclusions by trying a diagram that makes them false.</li></ol>
<h2>Quick rules</h2>
<ul><li>All + All → All (All A are B, All B are C ⇒ All A are C).</li>
<li>All + No → No (All A are B, No B is C ⇒ No A is C).</li>
<li>Some + All → Some (Some A are B, All B are C ⇒ Some A are C).</li>
<li>Some + Some → <b>no definite conclusion</b>.</li>
<li>Some + No → Some not (Some A are B, No B is C ⇒ Some A are not C).</li></ul>
`, quiz: [
    ['Statements: All cats are dogs. All dogs are birds. Conclusions: I. All cats are birds. II. Some birds are cats.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'All + All → All; and its conversion gives II.'],
    ['Statements: Some pens are books. No book is a bag. Conclusions: I. Some pens are not bags. II. No pen is a bag.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 0, 'Some + No → Some not. II is only possible.'],
    ['Statements: All roses are flowers. Some flowers are red. Conclusions: I. Some roses are red. II. All red things are flowers.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 3, 'The red flowers may not be roses; nothing says all red things are flowers.'],
    ['Statements: No man is a tree. All trees are green. Conclusions: I. Some green things are not men. II. No man is green.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 0, 'The green trees are not men. Men could still be green.'],
    ['Statements: Some A are B. Some B are C. Conclusions: I. Some A are C. II. Some C are B.', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 1, 'Some + Some gives nothing; II is just the conversion of "Some B are C".'],
  ]},
  { title: 'Seating Arrangement and Ranking', html: `
<h2>Linear arrangement</h2>
<ul><li>Draw numbered positions. Note which way people face — if they face <b>north</b>, their left is your left; if they face <b>south</b>, it is reversed.</li>
<li>Place the <b>definite</b> clues first (ends, middle, exact positions), then relative ones ("immediately left of"), then negative ones ("not adjacent").</li>
<li>When a clue allows two cases, draw both and eliminate.</li></ul>
<h2>Circular arrangement</h2>
<p>Facing the centre: a person's right is anticlockwise, left is clockwise. In a circle of n, the person opposite is n/2 seats away.</p>
<h2>Ranking formulas</h2>
<pre>Total = (position from left) + (position from right) - 1
Position from right = Total - (position from left) + 1</pre>
<p>Example: 40 students, Ravi is 14th from the left → 40 − 14 + 1 = <b>27th</b> from the right.</p>
`, quiz: [
    ['A, B, C, D, E sit in a row facing north. C is in the middle. A is immediately left of C. E is at the right end. B is not next to E. Who is at the left end?', ['A', 'B', 'D', 'C'], 1, 'Positions: B A C D E.'],
    ['In the same arrangement (B A C D E), who sits between C and E?', ['A', 'B', 'D', 'Nobody'], 2, ''],
    ['Six people sit in a row facing north. O is at the left end. N is third from the left. P is second from the right. Q is between O and N. R is to the right of P. Who is fourth from the left?', ['M', 'P', 'Q', 'R'], 0, 'Order: O Q N M P R.'],
    ['In a row of 40 students, Ravi is 14th from the left. His position from the right is:', ['26th', '27th', '28th', '25th'], 1, '40 − 14 + 1.'],
    ['In a queue, A is 10th from the front and B is 25th from the back. There are 5 people between them and A is ahead of B. How many people are in the queue?', ['40', '39', '41', '35'], 0, 'B is 16th from the front; 16 + 25 − 1 = 40.'],
  ]},
  { title: 'Clocks and Calendars', html: `
<h2>Clocks</h2>
<ul><li>Minute hand moves 6° per minute; hour hand moves 0.5° per minute (30° per hour).</li>
<li><b>Angle between hands at H:M</b> = |30H − 5.5M| (if more than 180°, subtract from 360°).</li>
<li>Hands coincide every 65 5/11 minutes → <b>11 times in 12 hours, 22 times a day</b>.</li>
<li>Hands are at right angles 44 times a day and opposite (180°) 22 times a day.</li></ul>
<pre>3:40 -> |90 - 220| = 130°
7:20 -> |210 - 110| = 100°</pre>
<h2>Calendars</h2>
<ul><li><b>Odd days</b> = days left over after complete weeks. Ordinary year = 365 days = 52 weeks + 1 odd day; leap year = 2 odd days.</li>
<li><b>Leap year:</b> divisible by 4, but century years must be divisible by 400 (2000 is leap, 1900 is not).</li>
<li>Odd days in 100 years = 5, 200 years = 3, 300 years = 1, 400 years = 0.</li>
<li>Moving one year forward shifts the same date by 1 day (2 if a 29 February is crossed).</li></ul>
<p>Example: 1 Jan 2024 is a Monday. 15 Aug 2024 is day 228 of the leap year (31 + 29 + 31 + 30 + 31 + 30 + 31 + 15). (228 − 1) mod 7 = 3 → Monday + 3 = <b>Thursday</b>.</p>
`, quiz: [
    ['Angle between the hands of a clock at 3:40?', ['120°', '130°', '140°', '125°'], 1, '|90 − 220|.'],
    ['Angle between the hands of a clock at 7:20?', ['100°', '90°', '110°', '120°'], 0, '|210 − 110|.'],
    ['How many times do the hour and minute hands coincide in a day?', ['24', '22', '23', '12'], 1, '11 times every 12 hours.'],
    ['If 1 January 2023 was a Sunday, what day was 1 January 2024?', ['Sunday', 'Monday', 'Tuesday', 'Saturday'], 1, '2023 is not a leap year → 1 odd day.'],
    ['How many odd days are there in 100 years?', ['5', '4', '2', '0'], 0, '76 ordinary + 24 leap years → 76 + 48 = 124 → 124 mod 7 = 5.'],
    ['1 January 2024 was a Monday. What day was 15 August 2024?', ['Wednesday', 'Thursday', 'Friday', 'Tuesday'], 1, 'Day 228; 227 mod 7 = 3.'],
  ]},
  { title: 'Analogies and Odd One Out', html: `
<h2>Analogies</h2>
<p>Find the exact relationship in the first pair and apply it to the second. Common relationships:</p>
<ul><li>Worker : workplace (Doctor : Hospital), tool : user (Pen : Writer)</li>
<li>Part : whole, cause : effect, synonym/antonym, product : raw material</li>
<li>Number relations: square, cube, n² + 1, multiples</li>
<li>Letter relations: same shift in each position (ACE : BDF is +1 each)</li></ul>
<h2>Odd one out</h2>
<p>Look for the property shared by all but one: prime/composite, even/odd, perfect squares/cubes, category (planet vs satellite), vowel patterns. If two answers seem odd, choose the one that breaks the <b>most specific</b> rule.</p>
`, quiz: [
    ['Doctor : Hospital :: Teacher : ?', ['Student', 'School', 'Book', 'Class test'], 1, 'Workplace relation.'],
    ['8 : 64 :: 11 : ?', ['121', '132', '1331', '110'], 0, 'Square.'],
    ['Odd one out: 27, 64, 125, 144, 216', ['27', '64', '144', '216'], 2, 'All others are perfect cubes.'],
    ['Odd one out: Mercury, Venus, Moon, Mars', ['Mercury', 'Venus', 'Moon', 'Mars'], 2, 'The Moon is a satellite, not a planet.'],
    ['ACE : BDF :: GIK : ?', ['HJL', 'HIJ', 'IKM', 'GHI'], 0, 'Each letter +1.'],
    ['Odd one out: 2, 3, 5, 9, 11', ['2', '3', '9', '11'], 2, '9 is not prime.'],
  ]},
  ],
  final: { title: 'Mixed Reasoning Test', note: 'Random questions drawn from all practice sets — different each time.', random: 20 },
});
