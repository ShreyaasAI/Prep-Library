EASY.dsa = {
'Time and Space Complexity': `
<h2>What is complexity?</h2>
<p>It answers: <b>"If the input gets 10 times bigger, how much slower does my code get?"</b> We don't measure seconds (that depends on your laptop). We count <b>steps</b> as a function of n.</p>
<p><b>Big-O</b> = the worst-case growth. Ignore small stuff: 3n² + 5n + 2 is just <b>O(n²)</b>.</p>
<h3>The speed ladder (fast → slow)</h3>
<pre>O(1)  &lt;  O(log n)  &lt;  O(n)  &lt;  O(n log n)  &lt;  O(n²)  &lt;  O(2ⁿ)  &lt;  O(n!)</pre>
<ul><li><b>O(1)</b> - one step. Open a locker by number.</li>
<li><b>O(log n)</b> - halve each time. Guess a number 1-1000 in 10 tries.</li>
<li><b>O(n)</b> - check everything once. Read every page.</li>
<li><b>O(n²)</b> - loop inside loop. Every student shakes hands with every other.</li></ul>
<h3>How to read code</h3>
<ul><li>One loop of n → O(n). Loop inside loop → multiply → O(n²).</li>
<li>Variable doubles/halves each step → O(log n).</li>
<li>Two blocks one after another → add, keep the bigger.</li></ul>
<pre class="py">
def count_steps(n):
    steps = 0
    i = 1
    while i &lt; n:
        i *= 2          # doubles: log n steps
        steps += 1
    return steps

for n in [10, 1000, 1000000]:
    print("n =", n, "-> steps:", count_steps(n))
</pre>
<p>A million items, only 20 steps. That is the power of log n.</p>
<h2>Recurrence cheat sheet</h2>
<table><tr><th>Recurrence</th><th>Answer</th><th>Example</th></tr>
<tr><td>T(n) = T(n/2) + 1</td><td>O(log n)</td><td>Binary search</td></tr>
<tr><td>T(n) = 2T(n/2) + n</td><td>O(n log n)</td><td>Merge sort</td></tr>
<tr><td>T(n) = T(n-1) + 1</td><td>O(n)</td><td>Simple recursion</td></tr>
<tr><td>T(n) = T(n-1) + n</td><td>O(n²)</td><td>Selection sort style</td></tr>
<tr><td>T(n) = 2T(n-1) + 1</td><td>O(2ⁿ)</td><td>Tower of Hanoi</td></tr></table>
<div class="tip"><b>Amortized:</b> appending to a Python list is O(1) on average, even though it sometimes needs a big copy.</div>
<p><b>Space complexity</b> = extra memory used. Recursion also uses memory (the call stack).</p>
`,

'Arrays and Strings': `
<h2>Array = a row of lockers</h2>
<p>Locker numbers start at 0. Jumping to locker k is instant (O(1)). Inserting in the middle means shifting everyone (O(n)).</p>
<h2>5 patterns that solve most array questions</h2>
<h3>1. Two pointers</h3>
<p>One finger at the start, one at the end, move them inward. Works on sorted arrays.</p>
<pre class="py">
def pair_with_sum(a, target):
    i, j = 0, len(a) - 1
    while i &lt; j:
        s = a[i] + a[j]
        if s == target:
            return (i, j)
        if s &lt; target:
            i += 1        # need bigger sum
        else:
            j -= 1        # need smaller sum
    return None

print(pair_with_sum([1, 3, 4, 6, 9], 10))
</pre>
<h3>2. Sliding window</h3>
<p>A window of size k slides along. Add the new element, remove the old one. Don't recompute everything!</p>
<pre class="py">
a = [2, 1, 5, 1, 3, 2]
k = 3
window = sum(a[:k])
best = window
for i in range(k, len(a)):
    window += a[i] - a[i - k]
    best = max(best, window)
print("Best sum of 3 in a row:", best)
</pre>
<h3>3. Prefix sums</h3>
<p>Store running totals once. Then any range sum is <b>P[r+1] - P[l]</b> in one step.</p>
<pre class="py">
a = [3, 1, 4, 1, 5]
P = [0]
for x in a:
    P.append(P[-1] + x)
print("sum of a[1..3] =", P[4] - P[1])
</pre>
<h3>4. Kadane (best subarray sum)</h3>
<p>At each number: either <b>start fresh</b> or <b>continue</b> the running sum, whichever is bigger.</p>
<pre class="py">
a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
cur = best = a[0]
for x in a[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)
print(best)
</pre>
<h3>5. Rotate with 3 reversals</h3>
<p>Reverse all, reverse the first k, reverse the rest. O(1) extra space.</p>
<h2>Strings</h2>
<ul><li>Strings can't be changed in Python. Building with <code>+=</code> in a loop is slow; use <code>"".join(list)</code>.</li>
<li><b>Anagram?</b> Compare letter counts. <b>Palindrome?</b> Two pointers from both ends.</li></ul>
`,

'Linked Lists': `
<h2>Linked list = a treasure hunt</h2>
<p>Each node holds a value and a note saying <b>where the next node is</b>. No lockers side by side, so you can't jump to the 5th one; you must follow the notes.</p>
<table><tr><th></th><th>Array</th><th>Linked list</th></tr>
<tr><td>Get k-th</td><td>O(1)</td><td>O(k)</td></tr><tr><td>Insert at start</td><td>O(n)</td><td>O(1)</td></tr></table>
<p>Types: <b>singly</b> (next only), <b>doubly</b> (next + previous), <b>circular</b> (last points to first).</p>
<pre class="py">
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

# build 1 -> 2 -> 3
head = Node(1, Node(2, Node(3)))
cur = head
while cur:
    print(cur.val, end=" -> ")
    cur = cur.next
print("None")
</pre>
<h2>Reverse a list: flip each arrow</h2>
<pre class="py">
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next      # remember the next one
        cur.next = prev     # flip the arrow
        prev, cur = cur, nxt
    return prev             # prev is the new head

head = reverse(Node(1, Node(2, Node(3))))
while head:
    print(head.val, end=" ")
    head = head.next
</pre>
<h2>Slow and fast pointers (tortoise and hare)</h2>
<ul><li><b>Find the middle:</b> fast moves 2 steps, slow moves 1. When fast reaches the end, slow is at the middle.</li>
<li><b>Detect a cycle (Floyd):</b> on a circular track the fast runner eventually laps the slow runner. If they meet → cycle.</li></ul>
<div class="tip"><b>More tricks:</b> use a <b>dummy node</b> at the start to avoid special cases. To remove the n-th from the end, send one pointer n steps ahead, then move both.</div>
`,

'Stacks and Queues': `
<h2>Stack = a pile of plates (LIFO)</h2>
<p><b>Last In, First Out.</b> You only add or remove from the top. Real uses: undo button, browser back, checking brackets.</p>
<pre class="py">
stack = []
stack.append(1)    # push
stack.append(2)
stack.append(3)
print(stack.pop())   # 3  (last in, first out)
print(stack)
</pre>
<h3>Checking brackets</h3>
<p>Push every opening bracket. For each closing bracket, the top must be its partner.</p>
<h3>Next greater element (monotonic stack)</h3>
<pre class="py">
a = [4, 5, 2, 25]
res = [-1] * len(a)
st = []                      # stores indices
for i, x in enumerate(a):
    while st and a[st[-1]] &lt; x:
        res[st.pop()] = x     # x is the next greater for those
    st.append(i)
print(res)
</pre>
<h3>Infix → postfix</h3>
<p><code>A + B * C</code> becomes <code>A B C * +</code> (multiplication first, so it comes first). <b>Evaluate postfix:</b> read left to right; numbers go on the stack; an operator takes the top two, calculates, pushes back.</p>
<pre class="py">
tokens = "2 3 1 * + 9 -".split()
st = []
for t in tokens:
    if t in "+-*/":
        b, a = st.pop(), st.pop()      # note the order!
        st.append(a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else a / b)
    else:
        st.append(int(t))
print(st[0])
</pre>

<h2>Queue = a ticket line (FIFO)</h2>
<p><b>First In, First Out.</b> Join at the back, leave from the front. Used in BFS, printers, scheduling.</p>
<pre class="py">
from collections import deque
q = deque()
q.append("A")
q.append("B")
q.append("C")
print(q.popleft())   # A comes out first
print(list(q))
</pre>
<div class="tip">Never use <code>list.pop(0)</code> for a queue: it is O(n). Use <code>deque.popleft()</code> (O(1)).</div>
<p><b>Priority queue</b> = whoever has top priority leaves first (made with a heap). <b>Queue from two stacks:</b> push into stack 1; when you need to remove, pour stack 1 into stack 2 (this reverses the order).</p>
`,

'Hashing': `
<h2>Hash table = a magic cupboard</h2>
<p>A <b>hash function</b> turns a key (like a name) into a slot number. So finding something takes <b>one step</b> instead of scanning. Average O(1) for insert, delete and search.</p>
<p>Python's <code>dict</code> and <code>set</code> are hash tables. Keys must be unchangeable (int, str, tuple - not list).</p>
<pre class="py">
marks = {"Asha": 90, "Ravi": 75}
marks["Meena"] = 82
print(marks["Ravi"])
print("Asha" in marks)     # fast lookup
</pre>
<h3>Collision: two keys, same slot</h3>
<ul><li><b>Chaining:</b> each slot holds a small list.</li>
<li><b>Open addressing:</b> find another slot. <b>Linear probing</b>: try next, next, next (causes clusters). Also quadratic probing and double hashing.</li></ul>
<pre class="py">
# Linear probing, table size 10, h(k) = k % 10
table = [None] * 10
for k in [12, 22, 32]:
    i = k % 10
    while table[i] is not None:
        i = (i + 1) % 10
    table[i] = k
print(table)
</pre>
<p><b>Load factor</b> = keys / slots. When too full, the table grows and everything is re-hashed. <b>Worst case</b> (everything collides) is O(n).</p>
<h2>The 2 classic hash problems</h2>
<pre class="py">
# Two Sum in one pass: "have I seen the partner already?"
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i

print(two_sum([2, 7, 11, 15], 9))

# Count letters
from collections import Counter
print(Counter("banana"))
</pre>
<p>Also used for: finding duplicates, grouping anagrams, caching results (memoization).</p>
`,

'Recursion and Backtracking': `
<h2>Recursion = Russian dolls</h2>
<p>A function that calls <b>itself</b> on a smaller problem. Every recursion needs:</p>
<ol><li><b>Base case</b> - the smallest doll, where it stops.</li><li><b>Recursive case</b> - open the doll, go smaller.</li></ol>
<pre class="py">
def fact(n):
    if n &lt;= 1:           # base case
        return 1
    return n * fact(n - 1)   # smaller problem

print(fact(5))   # 5*4*3*2*1
</pre>
<div class="tip"><b>Tracing trick:</b> write each call on paper: fact(3) = 3 × fact(2) = 3 × 2 × fact(1) = 3 × 2 × 1 = 6.</div>
<pre class="py">
def fib(n):
    return n if n &lt;= 1 else fib(n - 1) + fib(n - 2)   # slow: O(2^n)
print([fib(i) for i in range(10)])

def power(x, n):                  # fast: O(log n)
    if n == 0:
        return 1
    half = power(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x
print(power(2, 10))
</pre>
<p><b>Tower of Hanoi</b> with n disks takes 2<sup>n</sup> - 1 moves (5 disks = 31).</p>

<h2>Backtracking = a maze with an undo button</h2>
<p>Try a choice. If it leads to a dead end, <b>undo</b> and try the next. Pattern: <b>choose → explore → un-choose.</b></p>
<pre class="py">
def subsets(nums):
    res, cur = [], []
    def go(i):
        if i == len(nums):
            res.append(cur[:])
            return
        cur.append(nums[i]); go(i + 1)    # include it
        cur.pop();           go(i + 1)    # skip it
    go(0)
    return res

print(subsets([1, 2, 3]))      # 2^3 = 8 subsets
</pre>
<p>Famous backtracking problems: N-Queens, Sudoku, rat in a maze, permutations (n! of them).</p>
`,

'Sorting and Searching': `
<h2>Sorting at a glance</h2>
<table><tr><th>Sort</th><th>Idea (card game)</th><th>Time</th><th>Stable?</th></tr>
<tr><td><b>Bubble</b></td><td>Swap neighbours; biggest bubbles to the end</td><td>O(n²)</td><td>Yes</td></tr>
<tr><td><b>Selection</b></td><td>Pick the smallest, put it first</td><td>O(n²)</td><td>No</td></tr>
<tr><td><b>Insertion</b></td><td>Sort cards in your hand one at a time</td><td>O(n²), best O(n)</td><td>Yes</td></tr>
<tr><td><b>Merge</b></td><td>Split in half, sort each, merge</td><td>O(n log n)</td><td>Yes</td></tr>
<tr><td><b>Quick</b></td><td>Pick a pivot; smaller left, bigger right</td><td>avg O(n log n), worst O(n²)</td><td>No</td></tr>
<tr><td><b>Heap</b></td><td>Build a heap, pull out max repeatedly</td><td>O(n log n)</td><td>No</td></tr></table>
<ul><li><b>Stable</b> = equal items keep their original order.</li>
<li>Insertion sort is best for nearly-sorted data. Selection sort does the fewest swaps.</li>
<li>Quick sort worst case: pivot is always smallest/largest (e.g. first element on already-sorted data).</li>
<li>Merge sort needs extra O(n) space; heap sort needs O(1).</li></ul>
<pre class="py">
def merge_sort(a):
    if len(a) &lt;= 1:
        return a
    m = len(a) // 2
    L, R = merge_sort(a[:m]), merge_sort(a[m:])
    res, i, j = [], 0, 0
    while i &lt; len(L) and j &lt; len(R):
        if L[i] &lt;= R[j]:
            res.append(L[i]); i += 1
        else:
            res.append(R[j]); j += 1
    return res + L[i:] + R[j:]

print(merge_sort([5, 2, 9, 1, 7]))
</pre>
<h2>Binary search = the guessing game</h2>
<p>List must be <b>sorted</b>. Look at the middle: too big? throw the right half away. Too small? throw the left half away. Each step halves the list → <b>O(log n)</b>. 1024 items need at most 11 looks.</p>
<pre class="py">
def binary_search(a, x):
    lo, hi = 0, len(a) - 1
    while lo &lt;= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[mid] &lt; x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9, 11], 7))
</pre>
`,

'Trees and Binary Search Trees': `
<h2>Tree = a family tree</h2>
<p>Root at top, each node has children, nodes with no children are <b>leaves</b>. A <b>binary tree</b> has at most 2 children per node. <b>Height</b> = number of edges on the longest root-to-leaf path.</p>
<h3>Facts to memorize</h3>
<ul><li>Max nodes at level L = 2<sup>L</sup>. Max nodes in height h = 2<sup>h+1</sup> - 1.</li>
<li>Tree with n nodes has n - 1 edges.</li>
<li>Leaves = (nodes with 2 children) + 1.</li></ul>
<h2>Traversals (visiting order)</h2>
<pre>        1
       / \\
      2   3
     / \\
    4   5</pre>
<ul><li><b>Preorder</b> (Node, Left, Right): 1 2 4 5 3</li><li><b>Inorder</b> (Left, Node, Right): 4 2 5 1 3</li>
<li><b>Postorder</b> (Left, Right, Node): 4 5 2 3 1</li><li><b>Level order</b> (BFS, row by row): 1 2 3 4 5</li></ul>
<div class="tip"><b>Trick:</b> the word tells you where the <b>Node</b> goes: PRE = first, IN = middle, POST = last.</div>
<pre class="py">
class T:
    def __init__(self, v, l=None, r=None):
        self.v, self.l, self.r = v, l, r

root = T(1, T(2, T(4), T(5)), T(3))

def inorder(n):
    return inorder(n.l) + [n.v] + inorder(n.r) if n else []
def preorder(n):
    return [n.v] + preorder(n.l) + preorder(n.r) if n else []
def postorder(n):
    return postorder(n.l) + postorder(n.r) + [n.v] if n else []
print(preorder(root), inorder(root), postorder(root))
</pre>
<h2>Binary Search Tree (BST)</h2>
<p>Rule: <b>left is smaller, right is bigger</b>, for every node. So <b>inorder traversal gives sorted order</b>. Search/insert take O(height): O(log n) if balanced, O(n) if the tree is a stick (inserting sorted data).</p>
<p>Deleting a node with two children: replace it with its <b>inorder successor</b> (smallest on the right).</p>
<p><b>AVL tree</b> = self-balancing BST. Balance factor is always -1, 0 or 1; it fixes itself with rotations.</p>
`,

'Heaps and Priority Queues': `
<h2>Heap = a tournament pyramid</h2>
<p>A <b>complete binary tree</b> where the boss is always at the top.</p>
<ul><li><b>Min-heap:</b> every parent ≤ children, so the <b>smallest is on top</b>.</li><li><b>Max-heap:</b> every parent ≥ children, so the <b>biggest is on top</b>.</li></ul>
<p>Stored in an array: children of index i are <b>2i+1</b> and <b>2i+2</b>; parent is <b>(i-1)//2</b>. Siblings are not ordered.</p>
<table><tr><th>Operation</th><th>Time</th></tr><tr><td>Peek top</td><td>O(1)</td></tr><tr><td>Insert</td><td>O(log n)</td></tr><tr><td>Remove top</td><td>O(log n)</td></tr><tr><td>Build from array (heapify)</td><td><b>O(n)</b></td></tr></table>
<h2>Python's heapq (always a min-heap)</h2>
<pre class="py">
import heapq
h = []
for x in [5, 1, 8, 3, 2]:
    heapq.heappush(h, x)
print(heapq.heappop(h))   # smallest: 1
print(heapq.heappop(h))   # next: 2

# Need a max-heap? store negative numbers
m = []
for x in [5, 1, 8]:
    heapq.heappush(m, -x)
print(-heapq.heappop(m))  # 8
</pre>
<h2>Where heaps shine</h2>
<ul><li><b>K largest numbers:</b> keep a <b>min-heap of size k</b>. A new number bigger than the top replaces it. O(n log k).</li>
<li><b>Median of a stream:</b> one max-heap (lower half) + one min-heap (upper half).</li>
<li><b>Merge k sorted lists</b>, Dijkstra, task scheduling.</li></ul>
<div class="tip"><b>Why min-heap for the top-k LARGEST?</b> The top of that heap is the <i>weakest</i> of the current winners; it is the first to be kicked out.</div>
`,

'Graphs': `
<h2>Graph = a map of connections</h2>
<p>Dots = <b>vertices</b> (cities / people). Lines = <b>edges</b> (roads / friendships). Can be directed (one-way) or undirected, weighted (with distances) or not.</p>
<p>An undirected graph with V vertices has at most <b>V(V-1)/2</b> edges. 8 vertices → 28.</p>
<table><tr><th>Stored as</th><th>Space</th><th>Best for</th></tr><tr><td>Adjacency matrix (grid)</td><td>V²</td><td>dense graphs, instant edge check</td></tr>
<tr><td>Adjacency list (dict of lists)</td><td>V + E</td><td>most problems</td></tr></table>
<pre class="py">
graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"]}
print("Friends of D:", graph["D"])
</pre>
<h2>BFS vs DFS</h2>
<ul><li><b>BFS</b> (uses a <b>queue</b>): ripples in a pond, level by level. Finds the <b>shortest path</b> when edges are unweighted.</li>
<li><b>DFS</b> (uses a <b>stack</b>/recursion): go as deep as possible, then backtrack. Good for cycles, components, topological sort.</li></ul>
<pre class="py">
from collections import deque
graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["E"], "E": []}

def bfs(start):
    seen, order, q = {start}, [], deque([start])
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return order

def dfs(u, seen=None):
    seen = seen or set()
    seen.add(u)
    for v in graph[u]:
        if v not in seen:
            dfs(v, seen)
    return seen

print("BFS:", bfs("A"))
print("DFS visited:", sorted(dfs("A")))
</pre>
<h2>Algorithms to know (one line each)</h2>
<ul><li><b>Topological sort:</b> ordering tasks with prerequisites. Only for <b>DAGs</b> (directed, no cycles).</li>
<li><b>Dijkstra:</b> shortest path with non-negative weights (heap). Fails with negative edges.</li>
<li><b>Bellman-Ford:</b> handles negative edges. <b>Floyd-Warshall:</b> all pairs, O(V³).</li>
<li><b>MST</b> (cheapest network connecting everything): <b>Kruskal</b> (sort edges, skip ones that make a cycle, using Union-Find) or <b>Prim</b> (grow from one vertex).</li></ul>
`,

'Dynamic Programming': `
<h2>DP = don't solve the same thing twice</h2>
<p>Computing Fibonacci recursively repeats the same calculations thousands of times. DP <b>remembers answers</b> (like writing results on a notepad).</p>
<p>Use DP when you see: <b>overlapping subproblems</b> (same smaller problem again) + <b>optimal substructure</b> (best answer built from best smaller answers). Clue words: "minimum", "maximum", "number of ways".</p>
<ul><li><b>Memoization (top-down):</b> recursion + a cache.</li><li><b>Tabulation (bottom-up):</b> fill a table from small to big.</li></ul>
<pre class="py">
from functools import lru_cache

@lru_cache(None)
def fib(n):
    return n if n &lt; 2 else fib(n - 1) + fib(n - 2)

print(fib(80))    # instant! plain recursion would take forever
</pre>
<h3>4-step recipe</h3>
<ol><li>Say what <code>dp[i]</code> means in words.</li><li>Write the formula linking it to smaller ones.</li><li>Set the base cases.</li><li>Decide the order; find where the answer is.</li></ol>
<h2>Classic problems</h2>
<p><b>Climbing stairs</b> (1 or 2 steps): ways(n) = ways(n-1) + ways(n-2).</p>
<p><b>Coin change</b>: dp[x] = 1 + min(dp[x - coin]). Greedy would be wrong here!</p>
<pre class="py">
def min_coins(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        for c in coins:
            if c &lt;= x:
                dp[x] = min(dp[x], dp[x - c] + 1)
    return dp[amount] if dp[amount] != INF else -1

print(min_coins([1, 5, 6, 9], 11))     # 5 + 6 = 2 coins
</pre>
<p><b>LCS (longest common subsequence):</b> if letters match, 1 + diagonal; else the max of left and up.</p>
<pre class="py">
def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[-1][-1]

print(lcs("ABCBDAB", "BDCABA"))
</pre>
<p>Others: <b>0/1 knapsack</b> O(nW), <b>LIS</b> (longest increasing subsequence), <b>edit distance</b> (min inserts/deletes/replaces).</p>
`,

'Greedy and Divide and Conquer': `
<h2>Greedy = always grab the best-looking option now</h2>
<p>Like choosing the biggest note first when giving change. Fast and simple, but it only works when the problem allows it. You must be able to say why.</p>
<table><tr><th>Problem</th><th>Greedy rule</th></tr>
<tr><td>Activity selection (max meetings in one room)</td><td>Sort by <b>finish time</b>, pick whatever ends first and doesn't clash</td></tr>
<tr><td>Fractional knapsack (you may cut items)</td><td>Highest <b>value/weight</b> first</td></tr>
<tr><td>Huffman coding</td><td>Keep merging the 2 least frequent symbols</td></tr></table>
<pre class="py">
# Fractional knapsack: capacity 50
items = [(60, 10), (100, 20), (120, 30)]    # (value, weight)
items.sort(key=lambda it: it[0] / it[1], reverse=True)
cap, total = 50, 0
for v, w in items:
    take = min(w, cap)
    total += v * take / w
    cap -= take
print("Max value:", total)
</pre>
<div class="tip"><b>Greedy FAILS</b> for 0/1 knapsack and for coin change with odd coins. Coins {1, 3, 4}, make 6: greedy gives 4+1+1 (3 coins) but best is 3+3 (2 coins). Use DP there.</div>

<h2>Divide and conquer = break, solve, combine</h2>
<p>Split the problem into <b>independent</b> halves, solve each, join the answers. Examples: merge sort, quick sort, binary search, fast power.</p>
<table><tr><th></th><th>Divide &amp; Conquer</th><th>DP</th><th>Greedy</th></tr>
<tr><td>Sub-problems</td><td>Independent</td><td>Overlapping</td><td>One choice at a time</td></tr>
<tr><td>Result</td><td>Correct</td><td>Optimal</td><td>Optimal only if property holds</td></tr></table>
`
};
