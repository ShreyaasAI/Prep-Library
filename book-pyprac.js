BOOKS.push({
  id: 'pyprac', title: 'Python Practice', short: 'Python Practice',
  blurb: 'Hands-on Python in four sections: DSA problems in Python, advanced Python, testing with pytest, and web scraping. Lessons, quizzes and runnable problems.',
  chapters: [
  // ================= DSA IN PYTHON =================
  { part: 'DSA in Python', title: 'Python Toolkit for DSA', html: `
<p>Most interview problems become short in Python once you know which built-in to reach for — and which operations are secretly slow.</p>
<h2>Cost of common operations</h2>
<table><tr><th>Operation</th><th>Cost</th><th>Note</th></tr>
<tr><td><code>lst.append(x)</code>, <code>lst.pop()</code></td><td>O(1)</td><td>End of list</td></tr>
<tr><td><code>lst.pop(0)</code>, <code>lst.insert(0, x)</code></td><td><b>O(n)</b></td><td>Shifts everything — use <code>deque</code></td></tr>
<tr><td><code>x in lst</code></td><td>O(n)</td><td>Linear scan</td></tr>
<tr><td><code>x in set</code>, <code>d[key]</code></td><td>O(1) average</td><td>Hashing</td></tr>
<tr><td><code>lst[a:b]</code></td><td>O(b − a)</td><td>Slicing copies</td></tr>
<tr><td><code>sorted()</code>, <code>lst.sort()</code></td><td>O(n log n)</td><td>Timsort, stable</td></tr>
<tr><td><code>heapq.heappush/heappop</code></td><td>O(log n)</td><td><code>heapify</code> is O(n)</td></tr>
<tr><td><code>bisect.bisect_left</code></td><td>O(log n)</td><td><code>insort</code> is O(n) because of shifting</td></tr>
<tr><td><code>s += ch</code> in a loop</td><td>can be O(n²)</td><td>Collect in a list, then <code>''.join</code></td></tr></table>

<h2>The collections module</h2>
<pre>from collections import deque, Counter, defaultdict, OrderedDict
q = deque([1, 2]); q.append(3); q.appendleft(0); q.popleft()   # all O(1)
c = Counter("banana")            # Counter({'a': 3, 'n': 2, 'b': 1})
c.most_common(1)                 # [('a', 3)]
g = defaultdict(list)            # missing keys start as []
g["u"].append("v")
od = OrderedDict(); od.move_to_end(key); od.popitem(last=False)   # LRU helpers</pre>

<h2>heapq (min-heap)</h2>
<pre>import heapq
h = []
heapq.heappush(h, (dist, node))   # tuples compare element by element
d, u = heapq.heappop(h)
heapq.heappush(h, -x)              # max-heap: store negatives
heapq.nlargest(k, nums); heapq.nsmallest(k, nums)</pre>

<h2>bisect (binary search on sorted lists)</h2>
<pre>from bisect import bisect_left, bisect_right
a = [1, 2, 2, 2, 5]
bisect_left(a, 2)    # 1  first index where 2 could go
bisect_right(a, 2)   # 4  index after the last 2
# count of 2s = bisect_right - bisect_left = 3</pre>

<h2>Other handy tools</h2>
<pre>from functools import lru_cache       # memoization for recursive DP
@lru_cache(maxsize=None)
def f(i, j): ...

import sys
sys.setrecursionlimit(10**6)          # deep DFS (default limit ~1000)

INF = float('inf')
grid = [[0] * cols for _ in range(rows)]      # never [[0]*cols]*rows
pairs.sort(key=lambda p: (p[1], -p[0]))       # multi-key sort
for i, (a, b) in enumerate(zip(xs, ys)): ...</pre>
`, quiz: [
    ['Time complexity of list.pop(0) on a list of n items?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'Every remaining element shifts left. Use deque.popleft() instead.'],
    ['Best choice for a BFS queue in Python:', ['list with pop(0)', 'collections.deque', 'heapq', 'set'], 1, 'deque gives O(1) at both ends.'],
    ['What is printed?', ['1 4', '1 3', '2 4', '0 4'], 0, 'bisect_left gives the first slot for 2; bisect_right the slot after the last 2.', `from bisect import bisect_left, bisect_right\na = [1, 2, 2, 2, 5]\nprint(bisect_left(a, 2), bisect_right(a, 2))`],
    ['What is printed?', [`[('i', 4), ('s', 4)]`, `[('s', 4), ('i', 4)]`, `[('i', 4), ('p', 2)]`, `[('s', 4), ('p', 2)]`], 0, "i and s both appear 4 times; ties keep first-seen order and 'i' appears first.", `from collections import Counter\nprint(Counter("mississippi").most_common(2))`],
    ['What is printed?', [`(1, 'a')`, `(1, 'z')`, `(2, 'b')`, 'Error'], 0, 'Tuples compare by first item, then the second.', `import heapq\nh = []\nheapq.heappush(h, (2, 'b'))\nheapq.heappush(h, (1, 'z'))\nheapq.heappush(h, (1, 'a'))\nprint(heapq.heappop(h))`],
    ['Average time of "x in s" when s is a set:', ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 0, ''],
  ]},
  { part: 'DSA in Python', title: 'Problem-Solving Patterns with Python Templates', html: `
<p>Most medium problems are one of a dozen patterns. Learn the template, then adapt it.</p>
<h3>Variable sliding window</h3>
<pre>def longest_window(s):
    seen, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1          # shrink past the repeat
        seen[ch] = right
        best = max(best, right - left + 1)
    return best</pre>
<h3>Binary search on the answer</h3>
<p>When the answer is a number and "is X enough?" is monotonic (if X works, X+1 works too).</p>
<pre>def min_capacity(weights, days):
    def ok(cap):
        need, cur = 1, 0
        for w in weights:
            if cur + w > cap: need, cur = need + 1, 0
            cur += w
        return need &lt;= days
    lo, hi = max(weights), sum(weights)
    while lo &lt; hi:
        mid = (lo + hi) // 2
        if ok(mid): hi = mid
        else: lo = mid + 1
    return lo</pre>
<h3>BFS on a grid (shortest path, unweighted)</h3>
<pre>from collections import deque
def bfs(grid, sr, sc):
    R, C = len(grid), len(grid[0])
    dist = {(sr, sc): 0}
    q = deque([(sr, sc)])
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 &lt;= nr &lt; R and 0 &lt;= nc &lt; C and grid[nr][nc] == 0 and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1    # mark when ENQUEUING
                q.append((nr, nc))
    return dist</pre>
<h3>Topological sort (Kahn's algorithm)</h3>
<pre>from collections import deque, defaultdict
def topo(n, edges):
    g, indeg = defaultdict(list), [0] * n
    for u, v in edges:
        g[u].append(v); indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft(); order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order if len(order) == n else None   # None -> cycle</pre>
<h3>Union-Find (Disjoint Set)</h3>
<pre>parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]    # path compression
        x = parent[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb: return False             # already connected (cycle)
    parent[ra] = rb
    return True</pre>
<h3>Dijkstra</h3>
<pre>import heapq
def dijkstra(adj, src):                   # adj[u] = [(v, w), ...]
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float('inf')): continue   # stale entry
        for v, w in adj[u]:
            if d + w &lt; dist.get(v, float('inf')):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return dist</pre>
<h3>Backtracking skeleton</h3>
<pre>def backtrack(path, choices):
    if done(path): result.append(path[:]); return
    for ch in choices:
        if not valid(ch): continue
        path.append(ch)          # choose
        backtrack(path, next_choices)
        path.pop()               # un-choose</pre>
<div class="note">Recognise the pattern from the wording: "contiguous subarray/substring" → sliding window or prefix sum; "sorted" → two pointers / binary search; "minimum steps" → BFS; "prerequisites/order" → topological sort; "connected groups" → DFS or Union-Find; "count ways / min cost" → DP; "top k" → heap.</div>
`, quiz: [
    ['Union-Find with path compression and union by rank costs per operation (amortized):', ['O(n)', 'O(log n) exactly', 'Nearly O(1) (inverse Ackermann)', 'O(n log n)'], 2, ''],
    ["In Kahn's algorithm, if fewer than n nodes end up in the order, the graph:", ['Is disconnected', 'Has a cycle', 'Is a tree', 'Has negative edges'], 1, 'Nodes on a cycle never reach in-degree 0.'],
    ['What is printed?', ['832040', '1346269', '2178309', '514229'], 1, 'f(n) = Fibonacci(n+1) with f(0) = f(1) = 1; Fibonacci(31) = 1346269. lru_cache makes it instant.', `from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef f(n):\n    if n < 2:\n        return 1\n    return f(n - 1) + f(n - 2)\n\nprint(f(30))`],
    ['"Find the minimum ship capacity to deliver all packages within D days" is best solved with:', ['Binary search on the answer', 'Topological sort', 'Union-Find', 'Backtracking'], 0, 'Feasibility is monotonic in the capacity.'],
    ['In grid BFS, why mark a cell visited when it is ENQUEUED rather than when it is dequeued?', ['It makes the code shorter', 'It prevents the same cell being added to the queue many times', 'BFS would otherwise become DFS', 'It is required for recursion'], 1, ''],
  ]},

  // ================= ADVANCED PYTHON =================
  { part: 'Advanced Python', title: 'Iterators, Generators, Decorators and Context Managers', html: `
<h2>The iterator protocol</h2>
<p><code>for x in obj</code> calls <code>iter(obj)</code> (which uses <code>__iter__</code>) and then <code>next()</code> (which uses <code>__next__</code>) until <code>StopIteration</code>.</p>
<pre>class Countdown:
    def __init__(self, n): self.n = n
    def __iter__(self): return self
    def __next__(self):
        if self.n &lt;= 0: raise StopIteration
        self.n -= 1
        return self.n + 1</pre>
<h2>Generators</h2>
<p>A function containing <code>yield</code> returns a generator: lazy, memory-efficient, and single-use.</p>
<pre>def read_big_file(path):
    with open(path) as f:
        for line in f:
            yield line.rstrip()

def chain(*iterables):
    for it in iterables:
        yield from it          # delegate to another iterable

g = (x * x for x in range(10**9))   # generator expression, no huge list</pre>
<p><code>gen.send(value)</code> resumes the generator and makes the paused <code>yield</code> expression evaluate to <code>value</code>.</p>
<h2>Decorators</h2>
<p>A decorator takes a function and returns a replacement. <code>@d</code> above <code>def f</code> means <code>f = d(f)</code>.</p>
<pre>import functools, time
def timer(fn):
    @functools.wraps(fn)                 # keep fn.__name__ and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(fn.__name__, time.perf_counter() - start)
        return result
    return wrapper

def retry(times):                         # decorator WITH arguments: 3 levels
    def deco(fn):
        @functools.wraps(fn)
        def wrapper(*a, **k):
            for attempt in range(times):
                try: return fn(*a, **k)
                except Exception:
                    if attempt == times - 1: raise
        return wrapper
    return deco

@retry(3)
def flaky(): ...</pre>
<p>Stacked decorators apply bottom-up: <code>@a @b def f</code> is <code>f = a(b(f))</code>.</p>
<h2>Context managers</h2>
<p><code>with</code> guarantees cleanup. A class needs <code>__enter__</code> and <code>__exit__(exc_type, exc, tb)</code>; if <code>__exit__</code> returns True, the exception is suppressed.</p>
<pre>from contextlib import contextmanager
@contextmanager
def opened(path):
    f = open(path)
    try:
        yield f            # value bound by "as"
    finally:
        f.close()</pre>
`, quiz: [
    ['What is printed?', ['before hi', 'hi before', 'hi', 'before'], 0, 'The wrapper prints first, then calls the original.', `def deco(f):\n    def w(*a):\n        print("before", end=" ")\n        return f(*a)\n    return w\n\n@deco\ndef hi():\n    print("hi")\n\nhi()`],
    ['Why use functools.wraps inside a decorator?', ['It makes the wrapper faster', "It copies the wrapped function's name, docstring and metadata to the wrapper", 'It is required for decorators to work', 'It caches results'], 1, 'Without it, hi.__name__ would be "w".'],
    ['What is printed (each print on its own line)?', ['1, got 10, 2', '1, 2', '1, got None, 2', '10, 2'], 0, 'send(10) resumes the generator; the paused yield evaluates to 10.', `def gen():\n    x = yield 1\n    print("got", x)\n    yield 2\n\ng = gen()\nprint(next(g))\nprint(g.send(10))`],
    ['What is printed?', ['in out done', 'in out', 'in ValueError', 'in done'], 0, '__exit__ runs and returns True, so the ValueError is suppressed.', `class CM:\n    def __enter__(self):\n        print("in", end=" ")\n        return self\n    def __exit__(self, *exc):\n        print("out", end=" ")\n        return True\n\nwith CM():\n    raise ValueError\nprint("done")`],
    ['What is printed?', ['[0, 1, 2, 9]', '[range(0, 3), 9]', '[9]', '[0, 1, 2]'], 0, 'yield from yields each item of the iterable.', `def g():\n    yield from range(3)\n    yield 9\n\nprint(list(g()))`],
    ['A decorator that takes its own arguments, like @retry(3), is built from how many nested function levels?', ['1', '2', '3', '4'], 2, 'retry(times) → deco(fn) → wrapper(*args).'],
  ]},
  { part: 'Advanced Python', title: 'Advanced OOP: Dunders, Dataclasses, Properties', html: `
<h2>Special (dunder) methods</h2>
<table><tr><th>Method</th><th>Enables</th></tr>
<tr><td><code>__repr__</code> / <code>__str__</code></td><td>Developer view / <code>print()</code> view (str falls back to repr; containers show the repr of their items)</td></tr>
<tr><td><code>__eq__</code>, <code>__lt__</code>, …</td><td>Comparisons, sorting</td></tr>
<tr><td><code>__hash__</code></td><td>Use as dict key / set member. Defining <code>__eq__</code> without <code>__hash__</code> makes instances <b>unhashable</b></td></tr>
<tr><td><code>__len__</code>, <code>__getitem__</code>, <code>__contains__</code></td><td>Sequence behaviour</td></tr>
<tr><td><code>__add__</code>, <code>__mul__</code></td><td>Operator overloading</td></tr>
<tr><td><code>__call__</code></td><td>Calling an instance like a function</td></tr>
<tr><td><code>__enter__</code>, <code>__exit__</code></td><td><code>with</code> statement</td></tr></table>
<h2>Properties</h2>
<pre>class Temp:
    def __init__(self, c): self._c = c
    @property
    def f(self):                 # read like an attribute: t.f
        return self._c * 9 / 5 + 32
    @f.setter
    def f(self, value):          # validation on assignment
        self._c = (value - 32) * 5 / 9</pre>
<h2>Dataclasses</h2>
<pre>from dataclasses import dataclass, field
@dataclass(order=True, frozen=False)
class Point:
    x: int
    y: int = 0
    tags: list = field(default_factory=list)   # never use a bare [] default
# auto-generates __init__, __repr__, __eq__ (and ordering if order=True)
print(Point(1))        # Point(x=1, y=0, tags=[])</pre>
<p><code>frozen=True</code> makes instances immutable (and hashable).</p>
<h2>Other tools</h2>
<ul><li><code>__slots__ = ('x', 'y')</code>: fixed attributes, no per-instance <code>__dict__</code>, less memory.</li>
<li><code>abc.ABC</code> + <code>@abstractmethod</code>: abstract base classes that cannot be instantiated.</li>
<li><code>@classmethod</code> for alternative constructors (<code>Date.from_string("2026-01-01")</code>).</li>
<li><code>super()</code> follows the MRO, which matters for cooperative multiple inheritance.</li>
<li>Metaclasses (<code>class Meta(type)</code>) customise class creation — rarely needed; know that <code>type</code> is the default metaclass.</li></ul>
`, quiz: [
    ['What is printed?', ['True P(x=2, y=0)', 'False P(x=2, y=0)', 'True <P object>', 'Error'], 0, 'dataclass generates __eq__ and __repr__.', `from dataclasses import dataclass\n\n@dataclass\nclass P:\n    x: int\n    y: int = 0\n\nprint(P(1) == P(1, 0), P(2))`],
    ['The main purpose of __slots__ is to:', ['Make the class abstract', 'Fix the allowed attributes and save memory', 'Make attributes private', 'Enable multiple inheritance'], 1, ''],
    ['What is printed?', ['32.0', '0', '32', 'Error: property is not callable'], 0, 'A property is accessed without parentheses; 0 * 9 / 5 + 32 = 32.0.', `class T:\n    def __init__(self):\n        self._c = 0\n    @property\n    def f(self):\n        return self._c * 9 / 5 + 32\n\nt = T()\nprint(t.f)`],
    ['A class defines __eq__ but not __hash__. Adding an instance to a set gives:', ['It works normally', 'TypeError: unhashable type', 'Duplicates are always kept', 'A warning only'], 1, 'Python sets __hash__ to None when __eq__ is overridden.'],
    ['What is printed?', ['S [R]', 'S [S]', 'R [R]', 'R [S]'], 0, 'print uses __str__; a list shows the __repr__ of its items.', `class A:\n    def __repr__(self):\n        return "R"\n    def __str__(self):\n        return "S"\n\nprint(A(), [A()])`],
  ]},
  { part: 'Advanced Python', title: 'Memory Model, functools, itertools and Typing', html: `
<h2>Names, objects and copying</h2>
<ul><li>Variables are names pointing to objects. Assignment never copies.</li>
<li>Arguments are passed by <b>object reference</b>: a function can mutate a list you pass, but rebinding the parameter does not affect the caller.</li>
<li><code>copy.copy</code> (shallow): new outer container, same inner objects. <code>copy.deepcopy</code>: everything duplicated.</li>
<li>CPython frees most objects as soon as their <b>reference count</b> reaches zero; a cyclic garbage collector handles reference cycles.</li></ul>
<h2>functools</h2>
<pre>from functools import lru_cache, cache, partial, reduce, wraps, total_ordering
square_of_2 = partial(pow, 2)         # pow(2, x)
reduce(lambda a, b: a * b, [1, 2, 3, 4])   # 24
@cache                                 # same as lru_cache(maxsize=None), 3.9+
def fib(n): ...</pre>
<h2>itertools</h2>
<pre>from itertools import (accumulate, groupby, chain, combinations,
                       permutations, product, islice, count, zip_longest)
list(accumulate([1, 2, 3, 4]))             # [1, 3, 6, 10] running sums
[(k, len(list(g))) for k, g in groupby("aaabbc")]   # [('a',3),('b',2),('c',1)]
list(combinations("abc", 2))                # [('a','b'),('a','c'),('b','c')]
list(product([0, 1], repeat=2))             # [(0,0),(0,1),(1,0),(1,1)]
list(islice(count(10), 3))                  # [10, 11, 12]</pre>
<p><code>groupby</code> only groups <b>consecutive</b> equal items — sort first if you want global groups.</p>
<h2>Type hints</h2>
<pre>from typing import Optional, Iterable
def mean(xs: list[float]) -> float: ...
def find(name: str) -> Optional[dict]: ...      # same as dict | None
def total(items: Iterable[int]) -> int: ...</pre>
<p>Hints are <b>not enforced at runtime</b>; tools like mypy or your IDE check them.</p>
<h2>Useful idioms</h2>
<pre>first, *middle, last = items
value = d.get(key) or default
with open(p) as f, open(q, "w") as g: ...
if (n := len(data)) > 10: print(n)      # walrus operator
a, b = b, a + b</pre>
`, quiz: [
    ['What is printed?', ['[[1, 9], [2]]', '[[1], [2]]', '[[1, 9], [2], [3]]', '[[1], [2], [3]]'], 0, 'Shallow copy: the inner lists are shared, but appending to b itself does not affect a.', `import copy\na = [[1], [2]]\nb = copy.copy(a)\nb[0].append(9)\nb.append([3])\nprint(a)`],
    ['CPython frees most objects when:', ['The program ends', 'Their reference count drops to zero', 'Every 10 seconds', 'del is called on every name'], 1, 'Plus a cyclic GC for reference cycles.'],
    ['What is printed?', ['32', '25', '10', '7'], 0, 'partial(pow, 2) fixes the first argument: pow(2, 5).', `from functools import partial\np = partial(pow, 2)\nprint(p(5))`],
    ['What is printed?', [`[('a', 3), ('b', 2), ('c', 1)]`, `[('a', 1), ('b', 1), ('c', 1)]`, `{'a': 3, 'b': 2, 'c': 1}`, `['a', 'b', 'c']`], 0, '', `from itertools import groupby\nprint([(k, len(list(g))) for k, g in groupby("aaabbc")])`],
    ['Are Python type hints enforced when the program runs?', ['Yes, always', 'No, they are checked by external tools like mypy', 'Only for function arguments', 'Only with python -O'], 1, ''],
    ['What is printed?', ['[1, 3, 6, 10]', '10', '[1, 2, 3, 4]', '[0, 1, 3, 6]'], 0, '', `from itertools import accumulate\nprint(list(accumulate([1, 2, 3, 4])))`],
  ]},
  { part: 'Advanced Python', title: 'Concurrency: Threads, Processes and asyncio', html: `
<h2>The GIL</h2>
<p>CPython's <b>Global Interpreter Lock</b> lets only one thread execute Python bytecode at a time in a process. So:</p>
<table><tr><th>Workload</th><th>Use</th><th>Why</th></tr>
<tr><td>I/O-bound (network, disk, APIs)</td><td><b>threading</b> or <b>asyncio</b></td><td>Threads release the GIL while waiting on I/O</td></tr>
<tr><td>CPU-bound (math, parsing, image work)</td><td><b>multiprocessing</b></td><td>Each process has its own interpreter and GIL</td></tr></table>
<h2>concurrent.futures (simplest API)</h2>
<pre>from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
with ThreadPoolExecutor(max_workers=8) as ex:
    pages = list(ex.map(fetch, urls))          # I/O-bound

with ProcessPoolExecutor() as ex:
    results = list(ex.map(heavy_compute, data)) # CPU-bound</pre>
<h2>Race conditions</h2>
<p><code>count += 1</code> is not atomic across threads. Protect shared state with a lock (or avoid sharing — use queues).</p>
<pre>import threading
lock = threading.Lock()
def add():
    global count
    with lock:
        count += 1</pre>
<h2>asyncio</h2>
<p>Single-threaded cooperative concurrency: <code>async def</code> defines a coroutine; <code>await</code> pauses it while waiting so others can run.</p>
<pre>import asyncio
async def fetch(i):
    await asyncio.sleep(1)       # never time.sleep inside async code
    return i
async def main():
    results = await asyncio.gather(*(fetch(i) for i in range(10)))
    print(results)               # ~1 second total, results in call order
asyncio.run(main())</pre>
<ul><li>Calling <code>fetch(1)</code> without <code>await</code> only creates a coroutine object; nothing runs.</li>
<li>A blocking call (time.sleep, requests.get) inside a coroutine blocks the whole event loop — use async libraries (aiohttp, httpx).</li></ul>
`, quiz: [
    ['To speed up a CPU-bound task across cores in CPython, use:', ['threading', 'multiprocessing', 'asyncio', 'More decorators'], 1, 'Threads share one GIL.'],
    ['For downloading 500 web pages concurrently, a good choice is:', ['multiprocessing only', 'threading or asyncio', 'A single loop with time.sleep', 'recursion'], 1, 'The work is I/O-bound.'],
    ['The GIL ensures that:', ['Only one process runs at a time', 'Only one thread executes Python bytecode at a time per process', 'Threads cannot share memory', 'Async code is parallel'], 1, ''],
    ['What is printed?', ['[3, 1, 2]', '[1, 2, 3]', '[3, 2, 1]', 'It depends on timing'], 0, 'gather returns results in the order the awaitables were passed, regardless of finish order.', `import asyncio\n\nasync def work(n):\n    await asyncio.sleep(n / 100)\n    return n\n\nasync def main():\n    print(await asyncio.gather(work(3), work(1), work(2)))\n\nasyncio.run(main())`],
    ['Calling an async function without await returns:', ['Its return value', 'None', 'A coroutine object (nothing has run yet)', 'A thread'], 2, ''],
  ]},

  // ================= PYTEST =================
  { part: 'PyTest', title: 'pytest Basics', html: `
<h2>Setup and discovery</h2>
<pre>pip install pytest
project/
    calc.py
    tests/
        test_calc.py</pre>
<p>pytest collects files named <code>test_*.py</code> or <code>*_test.py</code>, functions named <code>test_*</code>, and methods named <code>test_*</code> inside classes named <code>Test*</code> (without an <code>__init__</code>).</p>
<h2>Writing tests</h2>
<pre># calc.py
def divide(a, b):
    if b == 0:
        raise ValueError("b must not be zero")
    return a / b

# tests/test_calc.py
import pytest
from calc import divide

def test_divide():
    assert divide(10, 2) == 5          # plain assert, pytest shows both sides

def test_divide_float():
    assert divide(1, 3) == pytest.approx(0.3333, abs=1e-4)

def test_divide_by_zero():
    with pytest.raises(ValueError, match="zero"):
        divide(1, 0)</pre>
<p>Structure each test as <b>Arrange – Act – Assert</b>. One behaviour per test; name tests after the behaviour (<code>test_empty_cart_total_is_zero</code>).</p>
<h2>Running</h2>
<table><tr><th>Command</th><th>Effect</th></tr>
<tr><td><code>pytest</code></td><td>Run everything discovered</td></tr>
<tr><td><code>pytest -v</code> / <code>-q</code></td><td>Verbose / quiet</td></tr>
<tr><td><code>pytest tests/test_calc.py::test_divide</code></td><td>Run one test</td></tr>
<tr><td><code>pytest -k "divide and not zero"</code></td><td>Select by name expression</td></tr>
<tr><td><code>pytest -x</code></td><td>Stop at the first failure</td></tr>
<tr><td><code>pytest --lf</code></td><td>Re-run only the tests that failed last time</td></tr>
<tr><td><code>pytest -s</code></td><td>Show print() output (disable capturing)</td></tr>
<tr><td><code>pytest -m slow</code></td><td>Run tests with a given mark</td></tr></table>
<p>Outcomes: <b>.</b> passed, <b>F</b> failed (assertion), <b>E</b> error (exception in setup/fixture), <b>s</b> skipped, <b>x</b> expected failure.</p>
`, quiz: [
    ['Which file does pytest collect by default?', ['calc_tests.txt', 'test_calc.py', 'calc.py', 'tests.cfg'], 1, 'test_*.py or *_test.py.'],
    ['How do you assert that a call raises ValueError in pytest?', ['assert raises(ValueError)', 'with pytest.raises(ValueError):', 'try/except and print', '@pytest.error(ValueError)'], 1, ''],
    ['assert 0.1 + 0.2 == 0.3 fails. The pytest fix is:', ['assert 0.1 + 0.2 == pytest.approx(0.3)', 'assert round(0.1 + 0.2) == 0', 'pytest.skip()', 'Use -x'], 0, 'approx compares with a tolerance.'],
    ['Run only tests whose names contain "login":', ['pytest -m login', 'pytest -k login', 'pytest --only login', 'pytest login'], 1, '-k selects by name expression; -m selects by mark.'],
    ['Which option stops the run at the first failure?', ['-s', '-x', '-q', '--lf'], 1, ''],
    ['Your print() output does not appear when tests pass. Which option shows it?', ['-v', '-s', '-k', '-x'], 1, 'pytest captures output by default.'],
  ]},
  { part: 'PyTest', title: 'Fixtures, Parametrize, Marks and Mocking', html: `
<h2>Fixtures</h2>
<p>Reusable setup, injected by naming the fixture as a test parameter.</p>
<pre>import pytest

@pytest.fixture
def cart():
    return Cart()                 # fresh object for every test (scope="function")

@pytest.fixture(scope="module")
def db():
    conn = connect_test_db()
    yield conn                    # test runs here
    conn.close()                  # teardown after the yield

def test_add_item(cart):
    cart.add("pen", 10)
    assert cart.total() == 10</pre>
<ul><li>Scopes: <code>function</code> (default), <code>class</code>, <code>module</code>, <code>package</code>, <code>session</code>.</li>
<li>Fixtures can use other fixtures. <code>autouse=True</code> applies a fixture to every test automatically.</li>
<li>Put shared fixtures in <b><code>conftest.py</code></b> — pytest finds them without imports.</li></ul>
<h3>Useful built-in fixtures</h3>
<table><tr><th>Fixture</th><th>Use</th></tr>
<tr><td><code>tmp_path</code></td><td>A fresh temporary directory (pathlib.Path)</td></tr>
<tr><td><code>monkeypatch</code></td><td>Temporarily replace attributes, env vars, dict items</td></tr>
<tr><td><code>capsys</code></td><td>Capture stdout/stderr: <code>capsys.readouterr().out</code></td></tr></table>
<h2>Parametrize</h2>
<pre>@pytest.mark.parametrize("text, expected", [
    ("racecar", True),
    ("hello", False),
    ("", True),
])
def test_is_palindrome(text, expected):
    assert is_palindrome(text) == expected      # 3 separate tests</pre>
<p>Stacking two parametrize decorators produces every combination (2 × 3 = 6 tests).</p>
<h2>Marks</h2>
<pre>@pytest.mark.skip(reason="not implemented")
@pytest.mark.skipif(sys.platform == "win32", reason="POSIX only")
@pytest.mark.xfail(reason="known bug #12")     # expected to fail
@pytest.mark.slow                               # custom: register in pytest.ini</pre>
<h2>Mocking</h2>
<p>Replace slow or external dependencies (network, time, random) so tests are fast and deterministic.</p>
<pre>from unittest.mock import patch, MagicMock

def test_get_price(monkeypatch):
    monkeypatch.setattr("shop.fetch_rate", lambda cur: 80.0)
    assert shop.get_price_in_inr(2) == 160.0

@patch("shop.requests.get")
def test_api(mock_get):
    mock_get.return_value.json.return_value = {"price": 5}
    assert shop.latest_price() == 5
    mock_get.assert_called_once()</pre>
<p>Patch the name <b>where it is used</b> (<code>shop.requests.get</code>), not where it is defined.</p>
<h2>Coverage</h2>
<pre>pip install pytest-cov
pytest --cov=myapp --cov-report=term-missing</pre>
`, quiz: [
    ['Default scope of a pytest fixture:', ['session', 'module', 'class', 'function'], 3, 'A new instance for each test.'],
    ['In a fixture that uses yield, the code after yield runs:', ['Before the test', 'After the test, as teardown', 'Only if the test fails', 'Never'], 1, ''],
    ['How many tests does this generate?', ['5', '6', '2', '3'], 1, 'Stacked parametrize gives all combinations: 2 × 3.', `@pytest.mark.parametrize("x", [1, 2])\n@pytest.mark.parametrize("y", ["a", "b", "c"])\ndef test_combo(x, y):\n    assert x`],
    ['Where should fixtures shared across many test files go?', ['__init__.py', 'conftest.py', 'setup.py', 'fixtures.txt'], 1, ''],
    ['Which built-in fixture gives you a fresh temporary directory?', ['tmpdir_factory only', 'tmp_path', 'capsys', 'monkeypatch'], 1, ''],
    ['A test is expected to fail because of a known, unfixed bug. Mark it with:', ['skip', 'xfail', 'parametrize', 'usefixtures'], 1, 'xfail runs it and reports "x" instead of a failure.'],
  ]},

  // ================= WEB SCRAPING =================
  { part: 'Web Scraping', title: 'HTTP, requests and Scraping Responsibly', html: `
<h2>What scraping is</h2>
<p>Fetching web pages with code and extracting structured data from the HTML. Typical stack: <b>requests</b> (download) + <b>BeautifulSoup</b> (parse) + <b>csv/json/pandas</b> (store).</p>
<h2>HTTP essentials</h2>
<ul><li>A request has a method (GET/POST), URL, headers and maybe a body. A response has a status code, headers and body.</li>
<li>Status codes that matter: 200 OK, 301/302 redirect, 403 forbidden, 404 not found, <b>429 too many requests</b> (slow down), 5xx server errors (retry later).</li>
<li>Query strings: <code>?q=python+books&amp;page=2</code> — build them with <code>params=</code>, not by hand.</li></ul>
<h2>requests</h2>
<pre>import requests
headers = {"User-Agent": "my-study-scraper/1.0 (contact: you@example.com)"}
r = requests.get("https://example.com/search",
                 params={"q": "python books", "page": 2},
                 headers=headers, timeout=10)      # ALWAYS set a timeout
r.raise_for_status()          # raise for 4xx / 5xx
html = r.text                 # decoded text
data = r.json()               # if the response is JSON
r.status_code, r.url, r.headers["Content-Type"]

s = requests.Session()        # reuses connections and keeps cookies
s.headers.update(headers)
r = s.get(url, timeout=10)</pre>
<p>Without <code>timeout</code>, requests can wait forever on a dead server.</p>
<h2>Scraping responsibly</h2>
<ul><li>Prefer an official <b>API</b> if one exists.</li>
<li>Read <code>/robots.txt</code> and the site's terms of service; don't scrape what they disallow.</li>
<li>Rate-limit yourself (<code>time.sleep</code> between requests), cache pages you already fetched, and scrape off-peak.</li>
<li>Identify your scraper with an honest User-Agent.</li>
<li>Don't collect personal data or content behind logins you aren't entitled to; respect copyright.</li></ul>
<pre>from urllib.robotparser import RobotFileParser
rp = RobotFileParser("https://example.com/robots.txt"); rp.read()
rp.can_fetch("my-study-scraper", "https://example.com/products")</pre>
`, quiz: [
    ['A server responds with status 429. What should your scraper do?', ['Retry immediately in a tight loop', 'Slow down and retry later (back off)', 'Treat the page as empty', 'Switch to POST'], 1, '429 means Too Many Requests.'],
    ['Where does a site state which paths crawlers may visit?', ['sitemap.css', 'robots.txt', 'index.html', 'favicon.ico'], 1, ''],
    ['Why should you always pass timeout= to requests.get?', ['It makes requests faster', 'requests has no default timeout and can hang forever', 'It is required by HTTP', 'It enables HTTPS'], 1, ''],
    ['For a response whose body is JSON, the parsed Python object is:', ['r.text', 'r.json()', 'r.content', 'r.headers'], 1, ''],
    ['Main benefit of requests.Session():', ['Runs requests in parallel', 'Reuses connections and keeps cookies/headers across requests', 'Bypasses robots.txt', 'Parses HTML'], 1, ''],
  ]},
  { part: 'Web Scraping', title: 'Parsing HTML with BeautifulSoup', html: `
<h2>Getting started</h2>
<pre>pip install beautifulsoup4 requests
from bs4 import BeautifulSoup
soup = BeautifulSoup(html, "html.parser")   # or "lxml" (faster, extra install)</pre>
<h2>Finding elements</h2>
<table><tr><th>Call</th><th>Returns</th></tr>
<tr><td><code>soup.find("a")</code></td><td>First match or <code>None</code></td></tr>
<tr><td><code>soup.find_all("a", class_="nav")</code></td><td>List of matches (possibly empty)</td></tr>
<tr><td><code>soup.find("div", id="main")</code></td><td>Search by attribute</td></tr>
<tr><td><code>soup.select("div.product &gt; h2")</code></td><td>List, CSS selector</td></tr>
<tr><td><code>soup.select_one("#price")</code></td><td>First match or None, CSS selector</td></tr></table>
<p>CSS selectors: <code>tag</code>, <code>.class</code>, <code>#id</code>, <code>a[href]</code>, <code>a[href^="https"]</code>, <code>div p</code> (descendant), <code>div &gt; p</code> (direct child), <code>li:nth-of-type(2)</code>.</p>
<h2>Reading data</h2>
<pre>tag.get_text(strip=True)     # all text inside, including children
tag.text                     # same, unstripped
tag.string                   # only if the tag has exactly one text child, else None
tag["href"]                  # attribute (KeyError if missing)
tag.get("href")              # attribute or None
tag.attrs                    # dict of all attributes</pre>
<h2>A complete scraper</h2>
<pre>import csv, time, requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin

BASE = "https://books.toscrape.com/"          # a site built for practice
rows, url = [], BASE
while url and len(rows) &lt; 100:
    r = requests.get(url, timeout=10); r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")
    for card in soup.select("article.product_pod"):
        title = card.h3.a["title"]
        price = float(card.select_one(".price_color").get_text().lstrip("£Â"))
        rows.append({"title": title, "price": price})
    nxt = soup.select_one("li.next a")
    url = urljoin(url, nxt["href"]) if nxt else None   # relative -> absolute
    time.sleep(1)                                        # be polite

with open("books.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["title", "price"])
    w.writeheader(); w.writerows(rows)</pre>
<h2>Cleaning tips</h2>
<ul><li>Strip whitespace and currency symbols, remove thousands separators before <code>float()</code>.</li>
<li>Guard against missing elements: <code>el.get_text() if el else None</code>.</li>
<li>Use <code>urljoin(page_url, href)</code> for relative links like <code>/page/2</code> or <code>../item</code>.</li>
<li>Tables: loop over <code>tr</code>, then <code>th</code>/<code>td</code> in each row (or <code>pandas.read_html</code>).</li>
<li>Regex (<code>re</code>) is fine for small patterns inside text (emails, prices), not for parsing whole HTML documents.</li></ul>
`, quiz: [
    ['soup.find("table") when the page has no table returns:', ['An empty list', 'None', 'An empty Tag', 'It raises an exception'], 1, 'find_all would return an empty list.'],
    ['What is printed?', [`['A', 'C']`, `['A', 'B', 'C']`, `['A']`, `[]`], 0, 'select("li.x") matches the li elements with class x.', `from bs4 import BeautifulSoup\nhtml = '<ul><li class="x">A</li><li>B</li><li class="x">C</li></ul>'\nsoup = BeautifulSoup(html, "html.parser")\nprint([li.text for li in soup.select("li.x")])`],
    ['Which reads an attribute safely, returning None if it is missing?', ['tag["href"]', 'tag.get("href")', 'tag.href', 'tag.string'], 1, 'tag["href"] raises KeyError when it is missing.'],
    ['What is printed?', ['Hi there', 'Hi', 'None', '<p>Hi <b>there</b></p>'], 0, 'get_text joins all nested text. (.string would be None here.)', `from bs4 import BeautifulSoup\nsoup = BeautifulSoup('<p>Hi <b>there</b></p>', 'html.parser')\nprint(soup.p.get_text())`],
    ['CSS selector for the element with id "main":', ['.main', '#main', 'main#', '@main'], 1, ''],
    ['A link has href="/page/2" on https://site.com/list. To get the absolute URL use:', ['base + href', 'urllib.parse.urljoin(base, href)', 'href.absolute()', 'requests.join(href)'], 1, 'urljoin handles /, ../ and full URLs correctly.'],
  ]},
  { part: 'Web Scraping', title: 'Dynamic Pages, Robustness and Scaling Up', html: `
<h2>When requests sees no data</h2>
<p>Many sites load data with JavaScript after the page arrives, so <code>requests</code> gets an almost empty HTML shell.</p>
<ol><li><b>Check the Network tab</b> (DevTools → Network → Fetch/XHR) while the page loads. Often the data comes from a JSON API you can call directly with requests — faster and cleaner than parsing HTML.</li>
<li>Look for JSON embedded in a <code>&lt;script&gt;</code> tag.</li>
<li>Otherwise use a real browser driven by code: <b>Playwright</b> or <b>Selenium</b>.</li></ol>
<pre>from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("https://example.com/products")
    page.wait_for_selector(".product")
    names = page.locator(".product h2").all_inner_texts()
    browser.close()</pre>
<h2>Making scrapers robust</h2>
<ul><li>Retry transient failures (timeouts, 429, 5xx) with <b>exponential backoff</b> (wait 1s, 2s, 4s…), and give up after a few tries.</li>
<li>Never retry 404 or 403 blindly.</li>
<li>Log failures and keep going; save progress so a crash doesn't lose everything.</li>
<li>Selectors break when sites change — keep them in one place and test them.</li>
<li>Validate data (types, required fields) before saving.</li></ul>
<pre>import time, requests
def get_with_retry(url, tries=4):
    for i in range(tries):
        try:
            r = requests.get(url, timeout=10)
            if r.status_code in (429, 500, 502, 503, 504):
                raise requests.HTTPError(r.status_code)
            r.raise_for_status()
            return r
        except (requests.Timeout, requests.ConnectionError, requests.HTTPError):
            if i == tries - 1: raise
            time.sleep(2 ** i)</pre>
<h2>Scaling up</h2>
<ul><li><b>Scrapy</b>: a framework for large crawls — concurrent requests, built-in throttling (AutoThrottle), robots.txt support, item pipelines and export to CSV/JSON.</li>
<li>Concurrency for many pages: thread pool, or asyncio with httpx/aiohttp — but keep the per-site rate low.</li>
<li>Storage: CSV/JSON for small jobs, SQLite or a database for larger ones; <code>pandas</code> for cleaning.</li></ul>
<h2>Good practice checklist</h2>
<p>Use the API if there is one · respect robots.txt and terms · throttle and cache · honest User-Agent · no personal data · handle errors · store raw HTML when debugging.</p>
`, quiz: [
    ['A page shows products in the browser, but requests.get returns HTML without them. What should you check first?', ["The site's CSS files", 'The Network tab for the JSON/XHR request that loads the data', 'The favicon', 'Your Python version'], 1, 'Calling the underlying API is simpler than driving a browser.'],
    ['Which tools drive a real browser from Python?', ['BeautifulSoup and lxml', 'Selenium and Playwright', 'csv and json', 'pytest and mock'], 1, ''],
    ['Scrapy is best described as:', ['An HTML parser only', 'A framework for building crawlers with concurrency, throttling and pipelines', 'A browser', 'A database'], 1, ''],
    ['Exponential backoff retries are appropriate for:', ['404 Not Found', 'Transient errors like timeouts, 429 and 503', 'Pages with no products', 'Successful 200 responses'], 1, ''],
    ['Which of these is NOT good scraping practice?', ['Respecting robots.txt', 'Adding delays between requests', 'Identifying your scraper with a User-Agent', "Ignoring the site's terms to collect users' personal data"], 3, ''],
  ]},
  ],
  final: { title: 'Python Practice Mixed Test', note: 'Random questions across DSA in Python, advanced Python, pytest and scraping — different each time.', random: 25 },

  challenges: [
  // ---------- DSA in Python ----------
  { section: 'DSA in Python', title: 'Group Anagrams', level: 'Medium', fn: 'group_anagrams',
    desc: '<p>Group words that are anagrams of each other. Return a list of groups where each group is sorted alphabetically and the list of groups is sorted too (so the answer is unique).</p>',
    starter: 'def group_anagrams(words):\n    pass\n',
    tests: [[[['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]], [[['']], [['']]], [[['a']], [['a']]], [[['ab', 'ba', 'abc', 'cab', 'xyz']], [['ab', 'ba'], ['abc', 'cab'], ['xyz']]]],
    hint: 'Use defaultdict(list) keyed by "".join(sorted(word)). Then sort each group and sort the groups.',
    sol: 'from collections import defaultdict\n\ndef group_anagrams(words):\n    g = defaultdict(list)\n    for w in words:\n        g["".join(sorted(w))].append(w)\n    return sorted(sorted(v) for v in g.values())\n' },
  { section: 'DSA in Python', title: 'Top K Frequent Elements', level: 'Medium', fn: 'top_k_frequent',
    desc: '<p>Return the <code>k</code> most frequent numbers in <code>nums</code>, sorted in ascending order. The answer is guaranteed to be unique.</p>',
    starter: 'def top_k_frequent(nums, k):\n    pass\n',
    tests: [[[[1, 1, 1, 2, 2, 3], 2], [1, 2]], [[[1], 1], [1]], [[[4, 4, 5, 5, 5, 6, 7, 7, 7, 7], 2], [5, 7]]],
    hint: 'Counter(nums).most_common(k) gives (value, count) pairs.',
    sol: 'from collections import Counter\n\ndef top_k_frequent(nums, k):\n    return sorted(v for v, _ in Counter(nums).most_common(k))\n' },
  { section: 'DSA in Python', title: 'Kth Largest Element', level: 'Medium', fn: 'kth_largest',
    desc: '<p>Return the k-th largest element (counting duplicates). Try a min-heap of size k for O(n log k).</p>',
    starter: 'def kth_largest(nums, k):\n    pass\n',
    tests: [[[[3, 2, 1, 5, 6, 4], 2], 5], [[[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], 4], [[[1], 1], 1], [[[-1, -1], 2], -1]],
    hint: 'Push each number onto a heap; if the heap grows past k, pop the smallest. The top is the answer.',
    sol: 'import heapq\n\ndef kth_largest(nums, k):\n    h = []\n    for x in nums:\n        heapq.heappush(h, x)\n        if len(h) > k:\n            heapq.heappop(h)\n    return h[0]\n' },
  { section: 'DSA in Python', title: 'Merge Intervals', level: 'Medium', fn: 'merge_intervals',
    desc: '<p>Merge all overlapping intervals (touching ones like [1,4] and [4,5] count as overlapping) and return them sorted by start.</p>',
    starter: 'def merge_intervals(intervals):\n    pass\n',
    tests: [[[[[1, 3], [2, 6], [8, 10], [15, 18]]], [[1, 6], [8, 10], [15, 18]]], [[[[1, 4], [4, 5]]], [[1, 5]]], [[[[5, 6], [1, 2]]], [[1, 2], [5, 6]]], [[[[1, 10], [2, 3]]], [[1, 10]]]],
    hint: 'Sort by start. Extend the last merged interval if the next one starts at or before its end.',
    sol: 'def merge_intervals(intervals):\n    out = []\n    for s, e in sorted(intervals):\n        if out and s <= out[-1][1]:\n            out[-1][1] = max(out[-1][1], e)\n        else:\n            out.append([s, e])\n    return out\n' },
  { section: 'DSA in Python', title: 'Daily Temperatures', level: 'Medium', fn: 'daily_temperatures',
    desc: '<p>For each day, return how many days you must wait for a warmer temperature (0 if never). Aim for O(n).</p>',
    starter: 'def daily_temperatures(temps):\n    pass\n',
    tests: [[[[73, 74, 75, 71, 69, 72, 76, 73]], [1, 1, 4, 2, 1, 1, 0, 0]], [[[30, 40, 50, 60]], [1, 1, 1, 0]], [[[30, 60, 90]], [1, 1, 0]], [[[50, 40, 30]], [0, 0, 0]]],
    hint: 'Monotonic stack of indices with decreasing temperatures; pop while the current day is warmer.',
    sol: 'def daily_temperatures(temps):\n    res = [0] * len(temps)\n    st = []\n    for i, t in enumerate(temps):\n        while st and temps[st[-1]] < t:\n            j = st.pop()\n            res[j] = i - j\n        st.append(i)\n    return res\n' },
  { section: 'DSA in Python', title: 'Course Schedule (Cycle Detection)', level: 'Medium', fn: 'can_finish',
    desc: '<p>There are <code>n</code> courses (0..n−1). Each pair <code>[a, b]</code> means you must take b before a. Return <code>True</code> if all courses can be finished.</p>',
    starter: 'def can_finish(n, prerequisites):\n    pass\n',
    tests: [[[2, [[1, 0]]], true], [[2, [[1, 0], [0, 1]]], false], [[4, [[1, 0], [2, 1], [3, 2]]], true], [[3, [[0, 1], [1, 2], [2, 0]]], false], [[3, []], true]],
    hint: "Kahn's algorithm: count in-degrees, process nodes with in-degree 0, and check whether every node got processed.",
    sol: 'from collections import deque, defaultdict\n\ndef can_finish(n, prerequisites):\n    g = defaultdict(list)\n    indeg = [0] * n\n    for a, b in prerequisites:\n        g[b].append(a)\n        indeg[a] += 1\n    q = deque(i for i in range(n) if indeg[i] == 0)\n    done = 0\n    while q:\n        u = q.popleft()\n        done += 1\n        for v in g[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return done == n\n' },
  { section: 'DSA in Python', title: 'Shortest Path in a Grid', level: 'Medium', fn: 'shortest_path',
    desc: '<p><code>grid</code> has 0 (open) and 1 (wall). Return the minimum number of moves (up/down/left/right) from the top-left to the bottom-right cell, or -1 if impossible (including when the start or end is a wall).</p>',
    starter: 'def shortest_path(grid):\n    pass\n',
    tests: [[[[[0, 0, 0], [1, 1, 0], [0, 0, 0]]], 4], [[[[0, 1], [1, 0]]], -1], [[[[0]]], 0], [[[[1, 0], [0, 0]]], -1], [[[[0, 0, 0, 0], [1, 1, 1, 0], [0, 0, 0, 0], [0, 1, 1, 1], [0, 0, 0, 0]]], 13]],
    hint: 'BFS from (0, 0) with a deque, storing the distance with each cell.',
    sol: 'from collections import deque\n\ndef shortest_path(grid):\n    R, C = len(grid), len(grid[0])\n    if grid[0][0] or grid[R - 1][C - 1]:\n        return -1\n    q = deque([(0, 0, 0)])\n    seen = {(0, 0)}\n    while q:\n        r, c, d = q.popleft()\n        if (r, c) == (R - 1, C - 1):\n            return d\n        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 0 and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                q.append((nr, nc, d + 1))\n    return -1\n' },
  { section: 'DSA in Python', title: 'LRU Cache Simulator', level: 'Medium', fn: 'lru_simulate',
    desc: '<p>Simulate an LRU cache of size <code>capacity</code>. <code>ops</code> is a list of <code>["put", key, value]</code> or <code>["get", key]</code>. A get returns the value (or -1) and marks the key as recently used; a put inserts/updates and marks it used, evicting the least recently used key when over capacity. Return the list of all get results.</p>',
    starter: 'def lru_simulate(capacity, ops):\n    pass\n',
    tests: [[[2, [['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['put', 4, 4], ['get', 1], ['get', 3], ['get', 4]]], [1, -1, -1, 3, 4]], [[1, [['put', 1, 1], ['put', 2, 2], ['get', 1], ['get', 2]]], [-1, 2]], [[2, [['put', 1, 1], ['put', 2, 2], ['put', 1, 10], ['put', 3, 3], ['get', 1], ['get', 2]]], [10, -1]]],
    hint: 'collections.OrderedDict: move_to_end(key) on use, popitem(last=False) to evict.',
    sol: 'from collections import OrderedDict\n\ndef lru_simulate(capacity, ops):\n    cache = OrderedDict()\n    out = []\n    for op in ops:\n        if op[0] == "get":\n            k = op[1]\n            if k in cache:\n                cache.move_to_end(k)\n                out.append(cache[k])\n            else:\n                out.append(-1)\n        else:\n            _, k, v = op\n            cache[k] = v\n            cache.move_to_end(k)\n            if len(cache) > capacity:\n                cache.popitem(last=False)\n    return out\n' },
  { section: 'DSA in Python', title: 'Longest Common Subsequence', level: 'Medium', fn: 'lcs_length',
    desc: '<p>Return the length of the longest common subsequence of strings <code>a</code> and <code>b</code>.</p>',
    starter: 'def lcs_length(a, b):\n    pass\n',
    tests: [[['abcde', 'ace'], 3], [['abc', 'def'], 0], [['ABCBDAB', 'BDCABA'], 4], [['', 'abc'], 0]],
    hint: 'dp[i][j] = dp[i-1][j-1] + 1 if chars match, else max(dp[i-1][j], dp[i][j-1]).',
    sol: 'def lcs_length(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[-1][-1]\n' },
  { section: 'DSA in Python', title: "Dijkstra's Shortest Paths", level: 'Medium', fn: 'dijkstra',
    desc: '<p>Directed graph with <code>n</code> nodes and edges <code>[u, v, w]</code> (w ≥ 0). Return a list of shortest distances from <code>src</code> to every node, using -1 for unreachable nodes.</p>',
    starter: 'def dijkstra(n, edges, src):\n    pass\n',
    tests: [[[4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], 0], [0, 3, 1, 4]], [[3, [[0, 1, 1]], 0], [0, 1, -1]], [[1, [], 0], [0]], [[3, [[1, 0, 2], [1, 2, 3]], 1], [2, 0, 3]]],
    hint: 'Adjacency list + heapq of (distance, node); skip stale heap entries.',
    sol: 'import heapq\n\ndef dijkstra(n, edges, src):\n    adj = [[] for _ in range(n)]\n    for u, v, w in edges:\n        adj[u].append((v, w))\n    INF = float("inf")\n    dist = [INF] * n\n    dist[src] = 0\n    pq = [(0, src)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]:\n            continue\n        for v, w in adj[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                heapq.heappush(pq, (d + w, v))\n    return [d if d != INF else -1 for d in dist]\n' },

  // ---------- Advanced Python ----------
  { section: 'Advanced Python', title: 'Flatten a Nested List', level: 'Medium', fn: 'flatten',
    desc: '<p>Flatten a list nested to any depth. Strings are values, not lists. Try writing it as a recursive generator with <code>yield from</code>.</p>',
    starter: 'def flatten(nested):\n    pass\n',
    tests: [[[[1, [2, [3, [4]], 5]]], [1, 2, 3, 4, 5]], [[[]], []], [[[[[]]]], []], [[[1, [2], [[3]], 'ab']], [1, 2, 3, 'ab']]],
    hint: 'def gen(x): for item in x: if isinstance(item, list): yield from gen(item) else: yield item',
    sol: 'def flatten(nested):\n    def gen(xs):\n        for x in xs:\n            if isinstance(x, list):\n                yield from gen(x)\n            else:\n                yield x\n    return list(gen(nested))\n' },
  { section: 'Advanced Python', title: 'Chunk a List', level: 'Easy', fn: 'chunk',
    desc: '<p>Split <code>items</code> into consecutive chunks of size <code>n</code>; the last chunk may be shorter.</p>',
    starter: 'def chunk(items, n):\n    pass\n',
    tests: [[[[1, 2, 3, 4, 5], 2], [[1, 2], [3, 4], [5]]], [[[], 3], []], [[[1, 2, 3], 3], [[1, 2, 3]]], [[['a', 'b', 'c', 'd'], 1], [['a'], ['b'], ['c'], ['d']]]],
    hint: 'A list comprehension over range(0, len(items), n) with slicing.',
    sol: 'def chunk(items, n):\n    return [items[i:i + n] for i in range(0, len(items), n)]\n' },
  { section: 'Advanced Python', title: 'Top Words', level: 'Medium', fn: 'top_words',
    desc: '<p>Lowercase the text, treat runs of letters a–z as words, and return the <code>k</code> most common as <code>[word, count]</code> pairs, sorted by count (high first) and then alphabetically.</p>',
    starter: 'def top_words(text, k):\n    pass\n',
    tests: [[['the cat and the hat. The end!', 2], [['the', 3], ['and', 1]]], [['a b c a b a', 3], [['a', 3], ['b', 2], ['c', 1]]], [['', 2], []], [["Don't stop", 5], [['don', 1], ['stop', 1], ['t', 1]]]],
    hint: 're.findall("[a-z]+", text.lower()), then Counter, then sorted with key=lambda p: (-p[1], p[0]).',
    sol: String.raw`import re
from collections import Counter

def top_words(text, k):
    counts = Counter(re.findall("[a-z]+", text.lower()))
    return sorted(counts.items(), key=lambda p: (-p[1], p[0]))[:k]
` },
  { section: 'Advanced Python', title: 'Deep Merge Dictionaries', level: 'Medium', fn: 'deep_merge',
    desc: '<p>Return a new dict combining <code>a</code> and <code>b</code>. Values from <code>b</code> win, except when both values are dicts — then merge them recursively. Do not modify the inputs.</p>',
    starter: 'def deep_merge(a, b):\n    pass\n',
    tests: [[[{ a: 1, b: { x: 1, y: 2 } }, { b: { y: 3, z: 4 }, c: 5 }], { a: 1, b: { x: 1, y: 3, z: 4 }, c: 5 }], [[{}, { a: 1 }], { a: 1 }], [[{ a: { b: 1 } }, { a: 2 }], { a: 2 }], [[{ a: { b: { c: 1 } } }, { a: { b: { d: 2 } } }], { a: { b: { c: 1, d: 2 } } }]],
    hint: 'Start from dict(a); for each key in b, recurse if both sides are dicts, otherwise overwrite.',
    sol: 'def deep_merge(a, b):\n    out = dict(a)\n    for k, v in b.items():\n        if isinstance(out.get(k), dict) and isinstance(v, dict):\n            out[k] = deep_merge(out[k], v)\n        else:\n            out[k] = v\n    return out\n' },
  { section: 'Advanced Python', title: 'Run-Length Encoding', level: 'Easy', fn: 'rle',
    desc: '<p>Encode consecutive runs: <code>"aaabbc"</code> → <code>"a3b2c1"</code>. Try <code>itertools.groupby</code>.</p>',
    starter: 'def rle(s):\n    pass\n',
    tests: [[['aaabbc'], 'a3b2c1'], [[''], ''], [['abc'], 'a1b1c1'], [['zzzzzzzzzzzz'], 'z12'], [['aabaa'], 'a2b1a2']],
    hint: '"".join(f"{k}{len(list(g))}" for k, g in groupby(s))',
    sol: 'from itertools import groupby\n\ndef rle(s):\n    return "".join(f"{k}{len(list(g))}" for k, g in groupby(s))\n' },
  { section: 'Advanced Python', title: 'Group Records by Key', level: 'Easy', fn: 'group_by',
    desc: '<p>Given a list of dicts and a key name, return a dict mapping each value of that key to the list of records having it (original order). Records missing the key are skipped.</p>',
    starter: 'def group_by(records, key):\n    pass\n',
    tests: [[[[{ dept: 'cs', name: 'A' }, { dept: 'ee', name: 'B' }, { dept: 'cs', name: 'C' }], 'dept'], { cs: [{ dept: 'cs', name: 'A' }, { dept: 'cs', name: 'C' }], ee: [{ dept: 'ee', name: 'B' }] }], [[[], 'x'], {}], [[[{ a: 'x' }, { b: 2 }], 'a'], { x: [{ a: 'x' }] }]],
    hint: 'defaultdict(list); convert to a normal dict at the end.',
    sol: 'from collections import defaultdict\n\ndef group_by(records, key):\n    out = defaultdict(list)\n    for r in records:\n        if key in r:\n            out[r[key]].append(r)\n    return dict(out)\n' },

  // ---------- Web Scraping ----------
  { section: 'Web Scraping', title: 'Extract Links', level: 'Easy', fn: 'extract_links', packages: ['beautifulsoup4'],
    desc: '<p>Given an HTML string, return the <code>href</code> of every <code>&lt;a&gt;</code> tag that has one, in document order. Use BeautifulSoup.</p>',
    starter: 'from bs4 import BeautifulSoup\n\ndef extract_links(html):\n    pass\n',
    tests: [[['<p><a href="/a">A</a> <a>no link</a> <a href="https://x.com">X</a></p>'], ['/a', 'https://x.com']], [[''], []], [['<div><a href="#top">Top</a><span><a href="b.html">B</a></span></div>'], ['#top', 'b.html']]],
    hint: 'soup.find_all("a", href=True) only returns anchors that have an href.',
    sol: 'from bs4 import BeautifulSoup\n\ndef extract_links(html):\n    soup = BeautifulSoup(html, "html.parser")\n    return [a["href"] for a in soup.find_all("a", href=True)]\n' },
  { section: 'Web Scraping', title: 'Scrape an HTML Table', level: 'Medium', fn: 'extract_table', packages: ['beautifulsoup4'],
    desc: '<p>Return the first table as a list of rows; each row is a list of the stripped text of its <code>th</code>/<code>td</code> cells. Return [] if there is no table.</p>',
    starter: 'from bs4 import BeautifulSoup\n\ndef extract_table(html):\n    pass\n',
    tests: [[['<table><tr><th>Name</th><th>Age</th></tr><tr><td> Asha </td><td>21</td></tr><tr><td>Ravi</td><td>23</td></tr></table>'], [['Name', 'Age'], ['Asha', '21'], ['Ravi', '23']]], [['<p>no table here</p>'], []], [['<table><tr><td><b>Total</b></td><td>9</td></tr></table><table><tr><td>x</td></tr></table>'], [['Total', '9']]]],
    hint: 'table = soup.find("table"); for tr in table.find_all("tr"): [c.get_text(strip=True) for c in tr.find_all(["th", "td"])]',
    sol: 'from bs4 import BeautifulSoup\n\ndef extract_table(html):\n    table = BeautifulSoup(html, "html.parser").find("table")\n    if table is None:\n        return []\n    return [[c.get_text(strip=True) for c in tr.find_all(["th", "td"])]\n            for tr in table.find_all("tr")]\n' },
  { section: 'Web Scraping', title: 'Parse Product Cards', level: 'Medium', fn: 'parse_products', packages: ['beautifulsoup4'],
    desc: '<p>Each product is a <code>div.product</code> with an <code>h2</code> name and an optional <code>span.price</code> like <code>"Rs. 1,299.00"</code>. Return <code>[name, price]</code> for each product, with price as a float (remove "Rs.", commas and spaces) or <code>None</code> if the price is missing.</p>',
    starter: 'from bs4 import BeautifulSoup\n\ndef parse_products(html):\n    pass\n',
    tests: [[['<div class="product"><h2>Pen</h2><span class="price">Rs. 10.50</span></div><div class="product"><h2> Bag </h2><span class="price">Rs. 1,299.00</span></div><div class="product"><h2>Cap</h2></div><div class="ad"><h2>Ignore</h2></div>'], [['Pen', 10.5], ['Bag', 1299.0], ['Cap', null]]], [[''], []]],
    hint: 'soup.select("div.product"); inside each, card.select_one("span.price"). Clean the text with replace() before float().',
    sol: 'from bs4 import BeautifulSoup\n\ndef parse_products(html):\n    out = []\n    for card in BeautifulSoup(html, "html.parser").select("div.product"):\n        name = card.h2.get_text(strip=True)\n        p = card.select_one("span.price")\n        price = None\n        if p:\n            price = float(p.get_text().replace("Rs.", "").replace(",", "").strip())\n        out.append([name, price])\n    return out\n' },
  { section: 'Web Scraping', title: 'Absolute Links', level: 'Medium', fn: 'absolute_links', packages: ['beautifulsoup4'],
    desc: '<p>Given the page URL <code>base</code> and its HTML, return every link as an absolute URL using <code>urllib.parse.urljoin</code>. Skip hrefs that start with <code>#</code> and remove duplicates while keeping first-seen order.</p>',
    starter: 'from bs4 import BeautifulSoup\nfrom urllib.parse import urljoin\n\ndef absolute_links(base, html):\n    pass\n',
    tests: [[['https://example.com/blog/', '<a href="post1">1</a><a href="/about">About</a><a href="https://other.org/x">X</a><a href="post1">again</a><a href="#top">top</a>'], ['https://example.com/blog/post1', 'https://example.com/about', 'https://other.org/x']], [['https://site.com/a/b/page.html', '<a href="../c.html">c</a>'], ['https://site.com/a/c.html']]],
    hint: 'Keep a set of seen URLs alongside the result list.',
    sol: 'from bs4 import BeautifulSoup\nfrom urllib.parse import urljoin\n\ndef absolute_links(base, html):\n    seen, out = set(), []\n    for a in BeautifulSoup(html, "html.parser").find_all("a", href=True):\n        href = a["href"]\n        if href.startswith("#"):\n            continue\n        url = urljoin(base, href)\n        if url not in seen:\n            seen.add(url)\n            out.append(url)\n    return out\n' },
  { section: 'Web Scraping', title: 'Extract Emails with Regex', level: 'Easy', fn: 'extract_emails',
    desc: '<p>Find all email addresses in a block of text. Return them lowercased, unique and sorted. Use the <code>re</code> module.</p>',
    starter: 'import re\n\ndef extract_emails(text):\n    pass\n',
    tests: [[['Contact: Sales@Shop.com, help@shop.co.in or sales@shop.com.'], ['help@shop.co.in', 'sales@shop.com']], [['no emails here'], []], [['a.b+tag@mail-server.org; x_y@z.io'], ['a.b+tag@mail-server.org', 'x_y@z.io']]],
    hint: 'A pattern like [\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+ — the (?:...) group must be non-capturing so findall returns whole matches.',
    sol: String.raw`import re

def extract_emails(text):
    found = re.findall(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", text)
    return sorted({e.lower() for e in found})
` },
  { section: 'Web Scraping', title: 'Build a Search URL', level: 'Easy', fn: 'build_url',
    desc: '<p>Return <code>base</code> with the <code>params</code> dict encoded as a query string (spaces become <code>+</code>). With no params, return <code>base</code> unchanged.</p>',
    starter: 'from urllib.parse import urlencode\n\ndef build_url(base, params):\n    pass\n',
    tests: [[['https://shop.com/search', { q: 'python books', page: 2 }], 'https://shop.com/search?q=python+books&page=2'], [['https://shop.com/search', {}], 'https://shop.com/search'], [['https://x.org/find', { name: 'A&B', city: 'Pune' }], 'https://x.org/find?name=A%26B&city=Pune']],
    hint: 'urlencode(params) escapes special characters like & for you.',
    sol: 'from urllib.parse import urlencode\n\ndef build_url(base, params):\n    return base + "?" + urlencode(params) if params else base\n' },
  ],
});
