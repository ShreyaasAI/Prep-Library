BOOKS.push({
  id: 'dsa', title: 'Data Structures and Algorithms', short: 'DSA',
  blurb: 'Complexity, core data structures and the standard algorithm patterns asked in placements. Examples in Python.',
  chapters: [
  { part: 'Foundations', title: 'Time and Space Complexity', html: `
<h2>Asymptotic notation</h2>
<ul><li><b>Big-O</b> O(f(n)): upper bound (worst-case growth).</li>
<li><b>Big-Omega</b> Ω(f(n)): lower bound.</li>
<li><b>Big-Theta</b> Θ(f(n)): tight bound (both).</li></ul>
<p>Common orders, slowest-growing first:</p>
<pre>O(1) &lt; O(log n) &lt; O(sqrt n) &lt; O(n) &lt; O(n log n) &lt; O(n^2) &lt; O(n^3) &lt; O(2^n) &lt; O(n!)</pre>
<h3>Rules of thumb</h3>
<ul><li>Drop constants and lower-order terms: 3n² + 5n + 2 → O(n²).</li>
<li>Sequential blocks add; nested loops multiply.</li>
<li>A loop variable that is multiplied/divided by a constant each step → O(log n).</li>
<li>Recursion: count calls × work per call. Space includes the recursion stack.</li></ul>
<pre>i = 1
while i &lt; n:        # O(log n): i = 1, 2, 4, 8, ...
    i *= 2

for i in range(n):          # O(n^2): n + (n-1) + ... + 1 = n(n+1)/2
    for j in range(i, n):
        pass</pre>
<h2>Master theorem</h2>
<p>For T(n) = aT(n/b) + f(n), compare f(n) with n<sup>log_b a</sup>:</p>
<ul><li>f(n) smaller → T(n) = Θ(n<sup>log_b a</sup>)</li>
<li>Equal → T(n) = Θ(n<sup>log_b a</sup> log n)</li>
<li>f(n) larger → T(n) = Θ(f(n))</li></ul>
<table><tr><th>Recurrence</th><th>Result</th><th>Example</th></tr>
<tr><td>T(n) = T(n/2) + 1</td><td>O(log n)</td><td>Binary search</td></tr>
<tr><td>T(n) = 2T(n/2) + n</td><td>O(n log n)</td><td>Merge sort</td></tr>
<tr><td>T(n) = T(n−1) + 1</td><td>O(n)</td><td>Linear recursion</td></tr>
<tr><td>T(n) = T(n−1) + n</td><td>O(n²)</td><td>Selection-sort style</td></tr>
<tr><td>T(n) = 2T(n−1) + 1</td><td>O(2ⁿ)</td><td>Tower of Hanoi</td></tr></table>
<p><b>Amortized analysis:</b> average cost per operation over a sequence. Appending to a dynamic array (Python list) is O(1) amortized even though an occasional resize costs O(n).</p>
`, quiz: [
    ['Time complexity of this code?', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], 1, 'Outer loop n times, inner loop log n times.', 'for i in range(n):\n    j = 1\n    while j < n:\n        j *= 2'],
    ['T(n) = 2T(n/2) + n solves to:', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], 1, 'Master theorem, equal case.'],
    ['T(n) = T(n/2) + 1 solves to:', ['O(n)', 'O(n log n)', 'O(1)', 'O(log n)'], 3, 'That is binary search.'],
    ['Time complexity of this code?', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(n^3)'], 2, 'n + (n−1) + ... + 1 = n(n+1)/2.', 'for i in range(n):\n    for j in range(i, n):\n        print(i, j)'],
    ['Which function grows fastest asymptotically?', ['n^3', '2^n', 'n log n', 'n^2 log n'], 1, 'Any exponential beats any polynomial.'],
    ['Amortized time to append to a Python list:', ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], 0, ''],
  ]},
  { part: 'Linear Structures', title: 'Arrays and Strings', html: `
<h2>Arrays</h2>
<p>Contiguous memory. Access by index O(1); insert/delete in the middle O(n) (shifting); search O(n) unsorted, O(log n) sorted.</p>
<h2>Core patterns</h2>
<h3>1. Two pointers</h3>
<pre>def pair_with_sum(a, target):      # a is sorted
    i, j = 0, len(a) - 1
    while i &lt; j:
        s = a[i] + a[j]
        if s == target: return (i, j)
        if s &lt; target: i += 1
        else: j -= 1
    return None                    # O(n) time, O(1) space</pre>
<p>Also used for reversing, removing duplicates from a sorted array, merging, and partitioning (Dutch national flag: sort 0s, 1s, 2s in one pass).</p>
<h3>2. Sliding window</h3>
<pre>def max_sum_k(a, k):                # fixed window
    s = best = sum(a[:k])
    for i in range(k, len(a)):
        s += a[i] - a[i - k]
        best = max(best, s)
    return best</pre>
<p>Variable windows (grow right, shrink left) solve "longest substring without repeating characters", "smallest subarray with sum ≥ S".</p>
<h3>3. Prefix sums</h3>
<p>P[0] = 0, P[i+1] = P[i] + a[i]. Then sum of a[l..r] = <b>P[r+1] − P[l]</b> in O(1).</p>
<h3>4. Kadane's algorithm (maximum subarray sum)</h3>
<pre>def kadane(a):
    best = cur = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)   # extend or restart
        best = max(best, cur)
    return best
# [-2,1,-3,4,-1,2,1,-5,4] -> 6  (subarray 4,-1,2,1)</pre>
<h3>5. Rotation by reversal</h3>
<p>Rotate right by k: reverse whole array, reverse first k, reverse the rest. O(n) time, O(1) space.</p>
<h2>Strings</h2>
<p>Strings are immutable in Python and Java — building with <code>+=</code> in a loop can be O(n²); use a list and <code>''.join()</code>.</p>
<ul><li><b>Palindrome:</b> two pointers from both ends.</li>
<li><b>Anagram:</b> compare character counts (dict / array of 26) — O(n).</li>
<li><b>Frequency problems:</b> first non-repeating character, most frequent character → hash map.</li></ul>
`, quiz: [
    ["Kadane's algorithm on [-2, 1, -3, 4, -1, 2, 1, -5, 4] returns:", ['4', '6', '7', '5'], 1, 'Subarray [4, -1, 2, 1].'],
    ['Best technique for "longest substring without repeating characters" in O(n):', ['Sorting', 'Sliding window with a set/map', 'Binary search', 'Plain recursion'], 1, ''],
    ['With prefix array P where P[0] = 0 and P[i+1] = P[i] + a[i], the sum of a[l..r] (inclusive) is:', ['P[r] − P[l]', 'P[r+1] − P[l]', 'P[r+1] − P[l+1]', 'P[r] − P[l−1]'], 1, ''],
    ['Time to find a pair with a given sum in a SORTED array using two pointers:', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(1)'], 0, ''],
    ['Extra space used by the reversal algorithm to rotate an array by k:', ['O(1)', 'O(k)', 'O(n)', 'O(nk)'], 0, 'Three in-place reversals.'],
  ]},
  { part: 'Linear Structures', title: 'Linked Lists', html: `
<h2>Types</h2>
<p><b>Singly</b> (next pointer), <b>doubly</b> (next + prev), <b>circular</b> (last points to first).</p>
<table><tr><th>Operation</th><th>Array</th><th>Linked list</th></tr>
<tr><td>Access k-th</td><td>O(1)</td><td>O(k)</td></tr>
<tr><td>Insert/delete at head</td><td>O(n)</td><td>O(1)</td></tr>
<tr><td>Insert/delete given the node (doubly) </td><td>O(n)</td><td>O(1)</td></tr>
<tr><td>Memory</td><td>Compact, cache friendly</td><td>Extra pointer per node</td></tr></table>
<pre>class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next</pre>
<h2>Must-know techniques</h2>
<h3>Reverse a list (iterative)</h3>
<pre>def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev          # new head</pre>
<h3>Fast and slow pointers</h3>
<pre>def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow          # 1-2-3-4-5 -> 3 ; 1-2-3-4 -> 3

def has_cycle(head):     # Floyd's algorithm
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast: return True
    return False</pre>
<h3>Other classics</h3>
<ul><li><b>Merge two sorted lists:</b> use a dummy head, attach the smaller node each time.</li>
<li><b>Remove n-th node from end:</b> move one pointer n steps ahead, then move both together.</li>
<li><b>Intersection of two lists:</b> two pointers that switch to the other list's head when they reach the end.</li>
<li><b>Dummy node</b> trick avoids special cases for the head.</li></ul>
`, quiz: [
    ["Floyd's cycle detection uses:", ['Hashing', 'Two pointers moving at different speeds', 'A stack', 'Sorting'], 1, ''],
    ['Time to access the k-th element of a singly linked list:', ['O(1)', 'O(k)', 'O(log k)', 'O(k^2)'], 1, ''],
    ['In this reversal code, what should be returned as the new head?', ['head', 'cur', 'prev', 'nxt'], 2, 'When the loop ends cur is None and prev is the old tail.', 'prev, cur = None, head\nwhile cur:\n    nxt = cur.next\n    cur.next = prev\n    prev, cur = cur, nxt\nreturn ???'],
    ['For list 1→2→3→4→5, the slow/fast middle function (while fast and fast.next) returns the node with value:', ['2', '3', '4', '5'], 1, ''],
    ['Main advantage of a doubly linked list over a singly linked list:', ['Uses less memory', 'Can traverse backwards and delete a given node in O(1)', 'Faster search', 'Random access'], 1, ''],
  ]},
  { part: 'Linear Structures', title: 'Stacks and Queues', html: `
<h2>Stack (LIFO)</h2>
<p>push, pop, peek — all O(1). In Python use a list: <code>append()</code> / <code>pop()</code>.</p>
<p>Uses: function call stack, undo, browser back, balanced parentheses, expression conversion/evaluation, DFS, <b>monotonic stack</b> (next greater element in O(n)).</p>
<pre>def next_greater(a):
    res, st = [-1] * len(a), []      # st holds indices
    for i, x in enumerate(a):
        while st and a[st[-1]] &lt; x:
            res[st.pop()] = x
        st.append(i)
    return res          # [4,5,2,25] -> [5,25,25,-1]</pre>
<h3>Infix, prefix, postfix</h3>
<p>Postfix (Reverse Polish) needs no brackets: <code>A + B * C</code> → <code>A B C * +</code>; <code>(A + B) * C</code> → <code>A B + C *</code>.</p>
<p><b>Evaluating postfix:</b> scan left to right; push operands; on an operator pop two (second popped is the left operand), apply, push result.</p>
<pre>2 3 1 * + 9 -   ->  3*1=3, 2+3=5, 5-9 = -4</pre>

<h2>Queue (FIFO)</h2>
<p>enqueue at rear, dequeue at front — O(1). In Python use <code>collections.deque</code> (<code>append</code>, <code>popleft</code>); <code>list.pop(0)</code> is O(n).</p>
<ul><li><b>Circular queue:</b> array with wrap-around indices <code>(i + 1) % n</code>.</li>
<li><b>Deque:</b> insert/delete at both ends; used for sliding window maximum.</li>
<li><b>Priority queue:</b> removes the highest/lowest priority element first — implemented with a heap.</li></ul>
<p>Uses: BFS, scheduling, buffers, printer queues.</p>
<h3>Classic conversions</h3>
<p><b>Queue using two stacks:</b> push to <code>in</code>; to dequeue, if <code>out</code> is empty move everything from <code>in</code> to <code>out</code>, then pop <code>out</code>. Each element moves at most twice → O(1) amortized.</p>
`, quiz: [
    ['Evaluate the postfix expression: 6 2 3 + - 3 8 2 / + *', ['7', '49', '1', '8'], 0, '2+3=5; 6−5=1; 8/2=4; 3+4=7; 1·7=7.'],
    ['Postfix form of A + B * C:', ['A B + C *', 'A B C * +', '+ A * B C', 'A B C + *'], 1, '* has higher precedence.'],
    ['Push 1, 2, 3, 4 onto a stack, pop twice, push 5, pop once. The popped values in order are:', ['4 3 5', '1 2 5', '4 3 4', '3 4 5'], 0, ''],
    ['"Next greater element" for every element in O(n) is solved with a:', ['Queue', 'Monotonic stack', 'Heap', 'BST'], 1, ''],
    ['Amortized cost of dequeue in a queue built from two stacks:', ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], 0, ''],
    ['BFS uses which data structure?', ['Stack', 'Queue', 'Heap', 'Tree'], 1, ''],
  ]},
  { part: 'Linear Structures', title: 'Hashing', html: `
<h2>Hash tables</h2>
<p>A hash function maps a key to a slot index. Average O(1) insert, delete and search; worst case O(n) when many keys collide.</p>
<p><b>Load factor</b> α = n / m (keys / slots). When α gets large, the table is resized and keys are <b>rehashed</b>.</p>
<h3>Collision handling</h3>
<ul><li><b>Chaining:</b> each slot holds a list of keys.</li>
<li><b>Open addressing:</b> find another slot in the table.
<ul><li><b>Linear probing:</b> try h, h+1, h+2, … — suffers from <b>primary clustering</b>.</li>
<li><b>Quadratic probing:</b> h + 1², h + 2², … — secondary clustering.</li>
<li><b>Double hashing:</b> step size from a second hash function.</li></ul></li></ul>
<pre>Table size 10, h(k) = k % 10, linear probing
insert 12 -> slot 2
insert 22 -> slot 2 taken -> slot 3
insert 32 -> 2, 3 taken -> slot 4</pre>
<h2>In Python</h2>
<p><code>dict</code> and <code>set</code> are hash tables. Keys must be hashable (immutable): int, str, tuple — not list. Useful helpers: <code>collections.Counter</code>, <code>collections.defaultdict</code>.</p>
<h2>Classic problems</h2>
<pre>def two_sum(nums, target):            # O(n)
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i

def subarray_sum_k(nums, k):           # count subarrays with sum k
    count, s, freq = 0, 0, {0: 1}
    for x in nums:
        s += x
        count += freq.get(s - k, 0)
        freq[s] = freq.get(s, 0) + 1
    return count</pre>
<p>Other uses: detecting duplicates, grouping anagrams (key = sorted word), longest consecutive sequence, caching (memoization).</p>
`, quiz: [
    ['Keys 12, 22, 32 are inserted into a table of size 10 with h(k) = k % 10 and linear probing. Which slot holds 32?', ['2', '3', '4', '5'], 2, ''],
    ['Worst-case search time in a hash table with chaining:', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'All keys may land in one chain.'],
    ['With n keys and m slots, the load factor is:', ['m / n', 'n / m', 'n · m', '1 / n'], 1, ''],
    ['Best average time to solve two-sum in an UNSORTED array:', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], 0, 'One pass with a hash map.'],
    ['Primary clustering is a problem of:', ['Chaining', 'Linear probing', 'Double hashing', 'Perfect hashing'], 1, ''],
  ]},
  { part: 'Algorithm Techniques', title: 'Recursion and Backtracking', html: `
<h2>Recursion</h2>
<p>A function that calls itself on a smaller input. Needs a <b>base case</b> (stops) and a <b>recursive case</b> (moves toward the base). Each call uses stack space; too deep → stack overflow (Python default limit ≈ 1000).</p>
<pre>def fact(n):
    return 1 if n &lt;= 1 else n * fact(n - 1)        # O(n)

def fib(n):                                       # O(2^n) - recomputes
    return n if n &lt;= 1 else fib(n - 1) + fib(n - 2)

def power(x, n):                                  # O(log n)
    if n == 0: return 1
    half = power(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x</pre>
<p><b>Tower of Hanoi</b> with n disks needs 2<sup>n</sup> − 1 moves.</p>
<p>Tip for tracing output questions: draw the recursion tree, or write each call and return value on paper.</p>

<h2>Backtracking</h2>
<p>Build a solution step by step; if a partial solution cannot lead to a valid answer, undo the last step (<i>choose → explore → unchoose</i>).</p>
<pre>def subsets(nums):                    # 2^n subsets
    res, cur = [], []
    def go(i):
        if i == len(nums):
            res.append(cur[:]); return
        cur.append(nums[i]); go(i + 1)   # include
        cur.pop();           go(i + 1)   # exclude
    go(0)
    return res

def permutations(nums):               # n! permutations
    res = []
    def go(cur, rest):
        if not rest: res.append(cur); return
        for i in range(len(rest)):
            go(cur + [rest[i]], rest[:i] + rest[i+1:])
    go([], nums)
    return res</pre>
<p>Classic backtracking problems: N-Queens, Sudoku, rat in a maze, combination sum, word search.</p>
`, quiz: [
    ['How many moves are needed for Tower of Hanoi with 5 disks?', ['31', '32', '25', '63'], 0, '2^5 − 1.'],
    ['What does this print?', ['5', '8', '13', '6'], 1, 'Fibonacci: 0 1 1 2 3 5 8 → f(6) = 8.', 'def f(n):\n    if n <= 1:\n        return n\n    return f(n - 1) + f(n - 2)\n\nprint(f(6))'],
    ['Time complexity of the naive recursive Fibonacci above:', ['O(n)', 'O(2^n)', 'O(n^2)', 'O(log n)'], 1, ''],
    ['How many subsets does a set of 5 elements have?', ['25', '32', '10', '120'], 1, '2^5 (including the empty set).'],
    ['What does this print?', ['10', '4', '1234', '24'], 0, 'Sum of digits: 4+3+2+1.', 'def g(n):\n    if n == 0:\n        return 0\n    return n % 10 + g(n // 10)\n\nprint(g(1234))'],
  ]},
  { part: 'Algorithm Techniques', title: 'Sorting and Searching', html: `
<h2>Sorting algorithms</h2>
<table><tr><th>Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th></tr>
<tr><td>Bubble</td><td>O(n)*</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Yes</td></tr>
<tr><td>Selection</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>No</td></tr>
<tr><td>Insertion</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Yes</td></tr>
<tr><td>Merge</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>Yes</td></tr>
<tr><td>Quick</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>No</td></tr>
<tr><td>Heap</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>No</td></tr>
<tr><td>Counting</td><td colspan="3">O(n + k), k = value range</td><td>O(k)</td><td>Yes</td></tr></table>
<p>* with the "no swaps → stop" optimisation.</p>
<ul><li><b>Stable</b> = equal elements keep their original order.</li>
<li><b>Insertion sort</b> is best for small or nearly sorted data.</li>
<li><b>Selection sort</b> does the fewest swaps (at most n − 1).</li>
<li><b>Quick sort</b> worst case happens when the pivot is always the smallest/largest, e.g. first-element pivot on already sorted input.</li>
<li>Any comparison sort needs Ω(n log n) comparisons in the worst case.</li>
<li>Python's <code>sorted()</code> uses <b>Timsort</b> (stable, O(n log n)).</li></ul>
<pre>def merge_sort(a):
    if len(a) &lt;= 1: return a
    m = len(a) // 2
    L, R = merge_sort(a[:m]), merge_sort(a[m:])
    res, i, j = [], 0, 0
    while i &lt; len(L) and j &lt; len(R):
        if L[i] &lt;= R[j]: res.append(L[i]); i += 1
        else:            res.append(R[j]); j += 1
    return res + L[i:] + R[j:]</pre>

<h2>Binary search</h2>
<pre>def binary_search(a, x):
    lo, hi = 0, len(a) - 1
    while lo &lt;= hi:
        mid = (lo + hi) // 2
        if a[mid] == x: return mid
        if a[mid] &lt; x: lo = mid + 1
        else: hi = mid - 1
    return -1</pre>
<p>O(log n). Max comparisons for n elements ≈ ⌊log₂ n⌋ + 1. Variants: first/last occurrence, lower bound, search in a rotated sorted array, and <b>binary search on the answer</b> (e.g. minimum capacity to ship packages in D days).</p>
`, quiz: [
    ['Which of these sorts is stable?', ['Quick sort', 'Heap sort', 'Merge sort', 'Selection sort'], 2, ''],
    ['Best choice for nearly sorted data:', ['Insertion sort', 'Selection sort', 'Heap sort', 'Quick sort with first-element pivot'], 0, 'It runs close to O(n).'],
    ['With the first element as pivot, quick sort hits its worst case when the array is:', ['Random', 'Already sorted', 'All distinct', 'Of size power of 2'], 1, 'Partitions become 0 and n−1.'],
    ['Maximum comparisons binary search needs on 1024 sorted elements:', ['10', '11', '512', '1024'], 1, '⌊log₂ 1024⌋ + 1 = 11.'],
    ['Which sort makes the minimum number of swaps in the worst case?', ['Bubble', 'Insertion', 'Selection', 'Quick'], 2, 'At most n − 1 swaps.'],
    ['Array after the FIRST pass of ascending bubble sort on [5, 1, 4, 2, 8]:', ['[1, 4, 2, 5, 8]', '[1, 5, 4, 2, 8]', '[1, 2, 4, 5, 8]', '[5, 1, 4, 2, 8]'], 0, 'The largest element bubbles to the end.'],
  ]},
  { part: 'Non-linear Structures', title: 'Trees and Binary Search Trees', html: `
<h2>Terminology</h2>
<p>Root, parent, child, leaf (no children), sibling. <b>Depth</b> of a node = edges from root. <b>Height</b> of a tree = edges on the longest root-to-leaf path.</p>
<h3>Binary tree facts</h3>
<ul><li>Max nodes at level L (root level 0) = 2<sup>L</sup>.</li>
<li>Max nodes in a tree of height h = 2<sup>h+1</sup> − 1.</li>
<li>A tree with n nodes has n − 1 edges.</li>
<li>Leaves = (nodes with 2 children) + 1.</li>
<li>Minimum height with n nodes = ⌊log₂ n⌋.</li>
<li>Number of structurally different binary trees with n nodes = Catalan number (1, 1, 2, 5, 14, …).</li></ul>
<p>Types: <b>full</b> (0 or 2 children), <b>complete</b> (all levels full except last, filled left to right), <b>perfect</b>, <b>balanced</b>, <b>skewed</b>.</p>
<h2>Traversals</h2>
<pre>def inorder(r):   # Left, Node, Right
    if r: inorder(r.left); print(r.val); inorder(r.right)
# preorder: Node, Left, Right     postorder: Left, Right, Node
# level order: BFS with a queue</pre>
<pre>        1
       / \\
      2   3        Pre:  1 2 4 5 3
     / \\           In:   4 2 5 1 3
    4   5          Post: 4 5 2 3 1     Level: 1 2 3 4 5</pre>
<p>A unique tree can be built from inorder + preorder or inorder + postorder (not from preorder + postorder alone).</p>
<pre>def height(r):
    return -1 if r is None else 1 + max(height(r.left), height(r.right))</pre>

<h2>Binary Search Tree</h2>
<p>For every node: left subtree keys &lt; node &lt; right subtree keys. <b>Inorder traversal gives sorted order.</b></p>
<ul><li>Search/insert/delete: O(h). Balanced → O(log n); skewed (inserting sorted data) → O(n).</li>
<li>Delete a node with two children: replace with its <b>inorder successor</b> (smallest in right subtree) or predecessor.</li>
<li>LCA in a BST: walk from root; if both keys smaller go left, both larger go right, otherwise current node.</li></ul>
<h3>Balanced BSTs</h3>
<p><b>AVL tree:</b> balance factor (height(left) − height(right)) ∈ {−1, 0, 1}; fixed with LL, RR, LR, RL rotations. <b>Red-Black tree:</b> looser balance, fewer rotations; used in Java TreeMap and C++ map.</p>
`, quiz: [
    ['Inorder traversal of a BST gives keys in:', ['Reverse order', 'Sorted order', 'Level order', 'Random order'], 1, ''],
    ['Preorder is 1 2 4 5 3 and inorder is 4 2 5 1 3. Postorder?', ['4 5 2 3 1', '4 2 5 3 1', '5 4 2 3 1', '4 5 3 2 1'], 0, 'Root 1; left subtree 2 with children 4, 5; right child 3.'],
    ['A binary tree has 10 leaves. How many nodes have exactly two children?', ['9', '10', '11', '20'], 0, 'Leaves = (degree-2 nodes) + 1.'],
    ['Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST. Height of the tree (in edges)?', ['2', '3', '6', '7'], 0, 'It forms a perfect tree with 3 levels.'],
    ['Worst-case search time in a BST with n nodes:', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 1, 'A skewed tree behaves like a linked list.'],
    ['Allowed balance factors in an AVL tree:', ['{−1, 0, 1}', '{0, 1}', '{−2, …, 2}', 'Any integer'], 0, ''],
  ]},
  { part: 'Non-linear Structures', title: 'Heaps and Priority Queues', html: `
<h2>Binary heap</h2>
<p>A <b>complete binary tree</b> with the heap property: in a <b>min-heap</b> every parent ≤ its children (root is the minimum); in a <b>max-heap</b> every parent ≥ its children.</p>
<p>Stored in an array (0-indexed): children of i are <b>2i + 1</b> and <b>2i + 2</b>; parent of i is <b>(i − 1) // 2</b>.</p>
<table><tr><th>Operation</th><th>Time</th></tr>
<tr><td>Peek min/max</td><td>O(1)</td></tr><tr><td>Insert (sift up)</td><td>O(log n)</td></tr>
<tr><td>Extract min/max (sift down)</td><td>O(log n)</td></tr><tr><td>Build heap from array</td><td><b>O(n)</b></td></tr>
<tr><td>Heap sort</td><td>O(n log n)</td></tr></table>
<h2>Python heapq (min-heap)</h2>
<pre>import heapq
h = []
heapq.heappush(h, 5); heapq.heappush(h, 1); heapq.heappush(h, 3)
heapq.heappop(h)          # 1
heapq.heapify(arr)        # O(n) in place
heapq.nlargest(3, arr)    # top 3
# Max-heap trick: push -x and negate when popping</pre>
<h2>Classic uses</h2>
<ul><li><b>K largest elements:</b> keep a <b>min-heap of size k</b>; if a new element is bigger than the top, replace it. O(n log k).</li>
<li><b>K-th smallest:</b> max-heap of size k.</li>
<li><b>Merge k sorted lists:</b> heap of the current head of each list.</li>
<li><b>Median of a stream:</b> max-heap for the lower half + min-heap for the upper half.</li>
<li>Dijkstra's and Prim's algorithms, task scheduling.</li></ul>
`, quiz: [
    ['Time to build a heap from n elements (heapify):', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'], 0, 'Bottom-up heapify is linear.'],
    ['In a 0-indexed array heap, the children of index i are at:', ['2i and 2i+1', '2i+1 and 2i+2', 'i+1 and i+2', 'i/2 and i/2+1'], 1, ''],
    ['To find the k largest of n elements efficiently, maintain a:', ['Max-heap of size k', 'Min-heap of size k', 'Stack of size k', 'Queue of size k'], 1, 'The min at the top is the smallest of the current top-k; evict it when something bigger arrives.'],
    ['Is [10, 8, 9, 4, 7, 5, 3] a valid max-heap?', ['Yes', 'No, because 8 < 9', 'No, because 4 < 7', 'No, it is not complete'], 0, 'Every parent is ≥ its children; siblings have no order.'],
    ['What does this print?', ['1', '2', '3', '5'], 1, 'First pop removes 1, second pop returns 2.', 'import heapq\nh = []\nfor x in [5, 1, 8, 3, 2]:\n    heapq.heappush(h, x)\nheapq.heappop(h)\nprint(heapq.heappop(h))'],
  ]},
  { part: 'Non-linear Structures', title: 'Graphs', html: `
<h2>Basics</h2>
<p>G = (V, E). Directed or undirected, weighted or unweighted, cyclic or acyclic. A simple undirected graph has at most V(V−1)/2 edges. A tree is a connected acyclic graph with V − 1 edges.</p>
<table><tr><th>Representation</th><th>Space</th><th>Edge check</th><th>Good for</th></tr>
<tr><td>Adjacency matrix</td><td>O(V²)</td><td>O(1)</td><td>Dense graphs</td></tr>
<tr><td>Adjacency list</td><td>O(V + E)</td><td>O(degree)</td><td>Sparse graphs (most problems)</td></tr></table>
<h2>Traversals — O(V + E)</h2>
<pre>from collections import deque
def bfs(graph, s):
    seen, order, q = {s}, [], deque([s])
    while q:
        u = q.popleft(); order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v); q.append(v)
    return order

def dfs(graph, u, seen=None):
    seen = seen if seen is not None else set()
    seen.add(u)
    for v in graph[u]:
        if v not in seen: dfs(graph, v, seen)
    return seen</pre>
<ul><li><b>BFS</b> (queue): level by level; gives <b>shortest paths in unweighted graphs</b>.</li>
<li><b>DFS</b> (stack/recursion): connected components, cycle detection, topological sort, path finding.</li>
<li><b>Cycle detection:</b> undirected — DFS finding a visited node that is not the parent (or Union-Find); directed — DFS with a recursion stack (white/grey/black colours).</li></ul>
<h2>Topological sort</h2>
<p>Linear order of a <b>DAG</b> where every edge u → v puts u before v. Kahn's algorithm: repeatedly take nodes with in-degree 0. Used for course prerequisites and build order.</p>
<h2>Shortest paths</h2>
<table><tr><th>Algorithm</th><th>Works with</th><th>Time</th></tr>
<tr><td>BFS</td><td>Unweighted</td><td>O(V + E)</td></tr>
<tr><td>Dijkstra</td><td>Non-negative weights</td><td>O((V + E) log V) with heap</td></tr>
<tr><td>Bellman-Ford</td><td>Negative weights; detects negative cycles</td><td>O(VE)</td></tr>
<tr><td>Floyd-Warshall</td><td>All pairs</td><td>O(V³)</td></tr></table>
<h2>Minimum Spanning Tree</h2>
<p>Connects all vertices with minimum total weight (V − 1 edges).</p>
<ul><li><b>Kruskal:</b> sort edges, add the smallest that does not form a cycle (checked with <b>Union-Find / Disjoint Set</b>). O(E log E).</li>
<li><b>Prim:</b> grow the tree from a vertex using a min-heap of crossing edges. O(E log V).</li></ul>
`, quiz: [
    ['Shortest path in an unweighted graph is found with:', ['DFS', 'BFS', 'Prim', 'Kruskal'], 1, ''],
    ["Dijkstra's algorithm can give wrong answers when the graph has:", ['Cycles', 'Negative edge weights', 'Disconnected parts', 'Undirected edges'], 1, ''],
    ['Topological sort is possible only for:', ['Undirected graphs', 'Directed acyclic graphs', 'Complete graphs', 'Weighted graphs'], 1, ''],
    ["Kruskal's algorithm detects cycles efficiently using:", ['A stack', 'Disjoint Set (Union-Find)', 'A queue', 'Binary search'], 1, ''],
    ['Maximum number of edges in a simple undirected graph with 8 vertices:', ['56', '28', '64', '7'], 1, '8·7/2 = 28.'],
    ['Graph edges: A-B, A-C, B-D, C-D, D-E. BFS from A, visiting neighbours alphabetically. Order?', ['A B C D E', 'A B D C E', 'A C B D E', 'A B D E C'], 0, 'Level 0: A; level 1: B, C; level 2: D; level 3: E.'],
  ]},
  { part: 'Advanced Techniques', title: 'Dynamic Programming', html: `
<h2>When to use DP</h2>
<p>When a problem has <b>overlapping subproblems</b> (same sub-answer needed many times) and <b>optimal substructure</b> (optimal answer built from optimal sub-answers).</p>
<ul><li><b>Memoization (top-down):</b> recursion + cache.</li>
<li><b>Tabulation (bottom-up):</b> fill a table from the smallest subproblems.</li></ul>
<pre>from functools import lru_cache
@lru_cache(None)
def fib(n):                      # O(n) instead of O(2^n)
    return n if n &lt; 2 else fib(n-1) + fib(n-2)</pre>
<h3>Recipe</h3>
<ol><li>Define the state: what does dp[i] (or dp[i][j]) mean?</li><li>Write the transition (recurrence).</li>
<li>Set base cases.</li><li>Decide the fill order and where the answer is.</li></ol>
<h2>Classic problems</h2>
<table><tr><th>Problem</th><th>Recurrence</th><th>Time</th></tr>
<tr><td>Climbing stairs (1 or 2 steps)</td><td>dp[i] = dp[i−1] + dp[i−2]</td><td>O(n)</td></tr>
<tr><td>0/1 Knapsack</td><td>dp[i][w] = max(dp[i−1][w], val[i] + dp[i−1][w − wt[i]])</td><td>O(nW)</td></tr>
<tr><td>LCS</td><td>match: dp[i−1][j−1] + 1, else max(dp[i−1][j], dp[i][j−1])</td><td>O(mn)</td></tr>
<tr><td>LIS</td><td>dp[i] = 1 + max(dp[j]) for j &lt; i, a[j] &lt; a[i]</td><td>O(n²) (O(n log n) possible)</td></tr>
<tr><td>Coin change (min coins)</td><td>dp[x] = 1 + min(dp[x − c])</td><td>O(n · amount)</td></tr>
<tr><td>Edit distance</td><td>match: dp[i−1][j−1], else 1 + min(insert, delete, replace)</td><td>O(mn)</td></tr></table>
<pre>def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1
            else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]

def min_coins(coins, amount):
    INF = float('inf')
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        for c in coins:
            if c &lt;= x: dp[x] = min(dp[x], dp[x - c] + 1)
    return dp[amount] if dp[amount] != INF else -1</pre>
`, quiz: [
    ['Length of the LCS of "ABCBDAB" and "BDCABA":', ['3', '4', '5', '6'], 1, 'For example "BCBA".'],
    ['Number of ways to climb 5 stairs taking 1 or 2 steps at a time:', ['5', '8', '13', '10'], 1, '1, 2, 3, 5, 8.'],
    ['Minimum coins to make 11 using coins {1, 5, 6, 9}:', ['2', '3', '4', '1'], 0, '5 + 6. Greedy would pick 9 + 1 + 1 = 3 coins.'],
    ['Time complexity of the 0/1 knapsack DP with n items and capacity W:', ['O(n)', 'O(2^n)', 'O(nW)', 'O(n log n)'], 2, ''],
    ['Memoization is:', ['Bottom-up tabulation', 'Top-down recursion with caching', 'A greedy strategy', 'Divide and conquer without overlap'], 1, ''],
    ['Length of the longest increasing subsequence of [10, 9, 2, 5, 3, 7, 101, 18]:', ['3', '4', '5', '6'], 1, 'For example 2, 3, 7, 101.'],
  ]},
  { part: 'Advanced Techniques', title: 'Greedy and Divide and Conquer', html: `
<h2>Greedy</h2>
<p>Make the locally best choice at each step and never undo it. Works only when the problem has the <b>greedy choice property</b> and optimal substructure — you should be able to argue why.</p>
<table><tr><th>Problem</th><th>Greedy rule</th></tr>
<tr><td>Activity selection</td><td>Sort by <b>finish time</b>; pick each activity that starts after the last chosen one ends.</td></tr>
<tr><td>Fractional knapsack</td><td>Sort by value/weight ratio; take greedily, split the last item.</td></tr>
<tr><td>Huffman coding</td><td>Repeatedly merge the two least frequent symbols → optimal prefix-free codes.</td></tr>
<tr><td>Minimum platforms / meeting rooms</td><td>Sort start and end times, sweep.</td></tr>
<tr><td>Dijkstra, Prim, Kruskal</td><td>Greedy graph algorithms.</td></tr></table>
<p>Greedy <b>fails</b> for 0/1 knapsack and for coin change with arbitrary coins (e.g. {1, 3, 4} for 6: greedy 4+1+1, optimal 3+3) — use DP there.</p>
<pre>Fractional knapsack, capacity 50
items (value, weight): (60,10) (100,20) (120,30)
ratios: 6, 5, 4  -> take all of item 1 and 2 (weight 30, value 160)
remaining 20 of item 3 -> 20/30 * 120 = 80   total = 240</pre>

<h2>Divide and conquer</h2>
<p>Split into independent subproblems, solve recursively, combine. Examples: merge sort, quick sort, binary search, fast power, closest pair of points, Strassen's matrix multiplication.</p>
<table><tr><th></th><th>Divide and conquer</th><th>Dynamic programming</th><th>Greedy</th></tr>
<tr><td>Subproblems</td><td>Independent</td><td>Overlapping</td><td>One choice per step</td></tr>
<tr><td>Guarantee</td><td>Correct by construction</td><td>Optimal</td><td>Optimal only if property holds</td></tr></table>
`, quiz: [
    ['In activity selection, activities are sorted by:', ['Start time', 'Finish time', 'Duration', 'Profit'], 1, ''],
    ['Fractional knapsack, capacity 50, items (value, weight): (60, 10), (100, 20), (120, 30). Maximum value?', ['220', '240', '180', '260'], 1, '60 + 100 + (20/30)·120 = 240.'],
    ['Greedy is NOT guaranteed optimal for:', ['Fractional knapsack', '0/1 knapsack', 'Activity selection', 'Huffman coding'], 1, ''],
    ['Huffman coding produces:', ['Fixed-length codes', 'Prefix-free variable-length codes', 'Hash codes', 'Encrypted codes'], 1, ''],
    ['Merge sort follows which paradigm?', ['Greedy', 'Divide and conquer', 'Dynamic programming', 'Backtracking'], 1, ''],
  ]},
  ],
  final: { title: 'Large Test: Data Structures and Algorithms', note: 'Mixed questions across all chapters.', qs: [
    ['Which data structure naturally supports an undo feature?', ['Queue', 'Stack', 'Heap', 'Graph'], 1, ''],
    ['Search time in a balanced BST with n nodes:', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 0, ''],
    ['Which algorithm finds shortest paths between ALL pairs of vertices?', ['Dijkstra', 'Floyd-Warshall', 'Prim', 'Kruskal'], 1, ''],
    ['Recurrence for binary search:', ['T(n) = 2T(n/2) + 1', 'T(n) = T(n/2) + 1', 'T(n) = T(n−1) + 1', 'T(n) = 2T(n−1)'], 1, ''],
    ['Height (in edges) of a complete binary tree with 15 nodes:', ['3', '4', '7', '14'], 0, 'It is perfect: 1 + 2 + 4 + 8.'],
    ['Recursion is implemented by the system using a:', ['Queue', 'Stack', 'Heap', 'Hash table'], 1, ''],
    ['Which sort has O(n log n) worst case AND O(1) extra space?', ['Merge sort', 'Quick sort', 'Heap sort', 'Insertion sort'], 2, ''],
    ['Minimum number of stacks needed to implement a queue:', ['1', '2', '3', '4'], 1, ''],
    ['What does this print?', ['1', '5', '3', '-1'], 0, '1 is the first value seen twice.', 'def f(arr):\n    s = set()\n    for x in arr:\n        if x in s:\n            return x\n        s.add(x)\n    return -1\n\nprint(f([3, 1, 4, 1, 5, 9, 2, 6, 5]))'],
    ['A BST has preorder 8 5 1 7 10 12. Its postorder is:', ['1 7 5 12 10 8', '1 5 7 10 12 8', '7 1 5 12 10 8', '1 7 5 10 12 8'], 0, 'Root 8; left subtree 5 (1, 7); right subtree 10 → 12.'],
    ["Dijkstra's algorithm with a binary heap runs in:", ['O(V^2 E)', 'O((V + E) log V)', 'O(VE)', 'O(V^3)'], 1, ''],
    ['Edit distance between "kitten" and "sitting":', ['2', '3', '4', '5'], 1, 'k→s, e→i, insert g.'],
    ['Cycle detection in a DIRECTED graph is typically done with:', ['BFS level numbers only', 'DFS with a recursion stack (colours)', "Prim's algorithm", 'Binary search'], 1, ''],
    ['Time to merge two sorted arrays of sizes m and n:', ['O(m + n)', 'O(mn)', 'O(m log n)', 'O(1)'], 0, ''],
    ['Number of structurally different binary trees with 3 nodes:', ['3', '5', '6', '9'], 1, 'Catalan number C3 = 5.'],
    ['Which traversal uses LIFO order?', ['BFS', 'DFS', 'Level order', "Dijkstra's"], 1, ''],
    ['Inserting into a min-heap of n elements takes:', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 0, ''],
    ['Maximum of every window of size k in O(n) total uses a:', ['Deque', 'Heap', 'Stack', 'BST'], 0, 'Monotonic deque of indices.'],
    ['Best-case time of insertion sort:', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(1)'], 0, 'Already sorted input.'],
    ['What does this print?', ['[0, 2, 3, 4]', '[0, 1, 2, 3, 4]', '[2, 3, 4, 0]', '[1, 2, 3, 0]'], 0, '', 'from collections import deque\nq = deque([1, 2, 3])\nq.append(4)\nq.popleft()\nq.appendleft(0)\nprint(list(q))'],
  ]},
});
