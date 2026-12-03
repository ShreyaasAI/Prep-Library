EASY.pyprac = {
'Python Toolkit for DSA': `
<h2>Know which Python tool is fast</h2>
<table><tr><th>Operation</th><th>Speed</th><th>Plain English</th></tr>
<tr><td><code>lst.append(x)</code>, <code>lst.pop()</code></td><td>O(1)</td><td>Work at the end of a list: instant</td></tr>
<tr><td><code>lst.pop(0)</code>, <code>lst.insert(0, x)</code></td><td><b>O(n)</b></td><td>Everyone shifts: slow!</td></tr>
<tr><td><code>x in list</code></td><td>O(n)</td><td>Checks one by one</td></tr>
<tr><td><code>x in set</code>, <code>dict[key]</code></td><td>O(1)</td><td>Jumps straight there</td></tr>
<tr><td><code>sorted()</code></td><td>O(n log n)</td><td>Fast sort (Timsort)</td></tr></table>
<div class="tip"><b>Rule:</b> need to ask "is it there?" many times? Put the data in a <b>set</b> or <b>dict</b>, not a list.</div>
<h2>collections: the 3 you'll use daily</h2>
<pre class="py">
from collections import deque, Counter, defaultdict

q = deque([1, 2])
q.append(3); q.appendleft(0)
print(q.popleft(), list(q))        # fast at BOTH ends

print(Counter("banana").most_common(2))   # count things

g = defaultdict(list)              # missing key starts as []
g["fruit"].append("apple")
g["fruit"].append("mango")
print(dict(g))
</pre>
<h2>heapq: always gives you the smallest</h2>
<pre class="py">
import heapq
h = []
for x in [5, 1, 3]:
    heapq.heappush(h, x)
print(heapq.heappop(h))            # 1
pairs = []
heapq.heappush(pairs, (2, "b")); heapq.heappush(pairs, (1, "a"))
print(heapq.heappop(pairs))        # (1, 'a') - tuples compare item by item
print(heapq.nlargest(2, [4, 9, 1, 7]))
</pre>
<p>Need the <b>biggest</b>? Push negative numbers.</p>
<h2>bisect: binary search for free</h2>
<pre class="py">
from bisect import bisect_left, bisect_right
a = [1, 2, 2, 2, 5]
print(bisect_left(a, 2), bisect_right(a, 2))   # 1 4
print("count of 2 =", bisect_right(a, 2) - bisect_left(a, 2))
</pre>
<h2>Other helpers</h2>
<pre class="py">
from functools import lru_cache

@lru_cache(maxsize=None)       # remembers answers: instant recursion
def f(n):
    return 1 if n &lt; 2 else f(n - 1) + f(n - 2)
print(f(30))

grid = [[0] * 3 for _ in range(2)]   # correct 2x3 grid
print(grid)
</pre>
<p>Deep recursion crashes at about 1000 levels. Raise it with <code>sys.setrecursionlimit(10**6)</code>.</p>
`,

'Problem-Solving Patterns with Python Templates': `
<p>Most interview problems are one of a few <b>patterns</b>. Spot the clue words, then use the template.</p>
<table><tr><th>Clue in the question</th><th>Pattern</th></tr>
<tr><td>"longest/shortest substring or subarray"</td><td>Sliding window</td></tr><tr><td>"sorted array", "pair with sum"</td><td>Two pointers / binary search</td></tr>
<tr><td>"minimum steps" in a grid or graph</td><td>BFS</td></tr><tr><td>"order of tasks", "prerequisites"</td><td>Topological sort</td></tr>
<tr><td>"connected groups"</td><td>DFS or Union-Find</td></tr><tr><td>"minimum cost", "number of ways"</td><td>DP</td></tr><tr><td>"top k"</td><td>Heap</td></tr><tr><td>"all combinations"</td><td>Backtracking</td></tr></table>
<h2>Sliding window template</h2>
<pre class="py">
def longest_unique(s):
    last, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] &gt;= left:
            left = last[ch] + 1        # jump past the repeat
        last[ch] = right
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"))
</pre>
<h2>BFS on a grid (shortest path)</h2>
<pre class="py">
from collections import deque

grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]     # 1 = wall
R, C = 3, 3
dist = {(0, 0): 0}
q = deque([(0, 0)])
while q:
    r, c = q.popleft()
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 &lt;= nr &lt; R and 0 &lt;= nc &lt; C and grid[nr][nc] == 0 and (nr, nc) not in dist:
            dist[(nr, nc)] = dist[(r, c)] + 1    # mark when you ADD to the queue
            q.append((nr, nc))
print("Steps to bottom-right:", dist.get((2, 2)))
</pre>
<h2>Topological sort (Kahn)</h2>
<pre class="py">
from collections import deque, defaultdict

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
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else None   # None = cycle

print(topo(4, [(0, 1), (1, 2), (0, 3)]))
print(topo(2, [(0, 1), (1, 0)]))
</pre>
<h2>Union-Find (who is in my group?)</h2>
<pre class="py">
parent = list(range(5))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # shortcut (path compression)
        x = parent[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return False        # already together: this edge makes a cycle
    parent[ra] = rb
    return True

print(union(0, 1), union(1, 2), union(0, 2))
</pre>
<h2>Dijkstra (shortest path with weights)</h2>
<pre class="py">
import heapq
adj = {0: [(1, 4), (2, 1)], 2: [(1, 2)], 1: []}
dist = {0: 0}
pq = [(0, 0)]
while pq:
    d, u = heapq.heappop(pq)
    if d &gt; dist.get(u, 1e9):
        continue
    for v, w in adj[u]:
        if d + w &lt; dist.get(v, 1e9):
            dist[v] = d + w
            heapq.heappush(pq, (d + w, v))
print(dist)
</pre>
<h2>Binary search on the answer</h2>
<p>When the answer is a number and "is this enough?" flips from No to Yes exactly once (like ship capacity), binary search the number itself.</p>
`,

'Iterators, Generators, Decorators and Context Managers': `
<h2>Generators: values on demand</h2>
<p>A normal function returns once. A generator <b>pauses at each yield</b> and continues later. It never builds the whole list, so it saves memory (reading a 10 GB file line by line).</p>
<pre class="py">
def squares(n):
    for i in range(n):
        yield i * i

g = squares(4)
print(next(g), next(g))
print(list(g))

def chain(*lists):
    for l in lists:
        yield from l          # hand over each item of another iterable
print(list(chain([1, 2], [3])))

def gen():
    x = yield 1
    print("got", x)
    yield 2
g = gen()
print(next(g))
print(g.send(10))              # send a value into the paused yield
</pre>
<h2>Decorators: gift wrapping for functions</h2>
<p>A decorator takes a function, wraps extra behaviour around it, and returns the new function. <code>@deco</code> above a function means <code>f = deco(f)</code>.</p>
<pre class="py">
import functools, time

def timer(fn):
    @functools.wraps(fn)           # keeps the original name and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(fn.__name__, "took", round(time.perf_counter() - start, 4), "s")
        return result
    return wrapper

@timer
def work():
    return sum(range(1000000))

print(work())
</pre>
<div class="tip"><b>Decorator with arguments</b> like <code>@retry(3)</code> = <b>3 nested functions</b>: retry(times) → deco(fn) → wrapper(*args). Stacked decorators apply bottom-up.</div>
<h2>Context managers: automatic clean-up</h2>
<p><code>with</code> makes sure cleanup happens even if an error occurs (closing a file, releasing a lock).</p>
<pre class="py">
class CM:
    def __enter__(self):
        print("start")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("cleanup")
        return True                 # True = swallow the error

with CM():
    raise ValueError
print("program continues")

from contextlib import contextmanager
@contextmanager
def tag(name):
    print("&lt;" + name + "&gt;")
    yield
    print("&lt;/" + name + "&gt;")
with tag("b"):
    print("hello")
</pre>
`,

'Advanced OOP: Dunders, Dataclasses, Properties': `
<h2>Dunder methods = special powers</h2>
<p>Names with double underscores let your class behave like built-in types.</p>
<table><tr><th>Method</th><th>What it enables</th></tr>
<tr><td><code>__str__</code> / <code>__repr__</code></td><td>What print() shows / the developer view</td></tr>
<tr><td><code>__len__</code>, <code>__getitem__</code></td><td><code>len(obj)</code>, <code>obj[0]</code></td></tr>
<tr><td><code>__add__</code>, <code>__eq__</code>, <code>__lt__</code></td><td><code>+</code>, <code>==</code>, <code>&lt;</code></td></tr>
<tr><td><code>__call__</code></td><td>Use the object like a function</td></tr>
<tr><td><code>__hash__</code></td><td>Use as dict key or in a set</td></tr></table>
<pre class="py">
class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, other):
        return Vec(self.x + other.x, self.y + other.y)
    def __repr__(self):
        return "Vec(" + str(self.x) + ", " + str(self.y) + ")"

print(Vec(1, 2) + Vec(3, 4))

class A:
    def __repr__(self): return "R"
    def __str__(self):  return "S"
print(A(), [A()])       # print uses __str__, lists use __repr__
</pre>
<div class="tip"><b>Trap:</b> if you define <code>__eq__</code> but not <code>__hash__</code>, your objects become unhashable (can't go in a set).</div>
<h2>Properties: methods that look like attributes</h2>
<pre class="py">
class Temp:
    def __init__(self, c):
        self._c = c
    @property
    def f(self):                 # use as t.f  (no brackets!)
        return self._c * 9 / 5 + 32
    @f.setter
    def f(self, value):          # runs on t.f = 100
        self._c = (value - 32) * 5 / 9

t = Temp(0)
print(t.f)
t.f = 212
print(t._c)
</pre>
<h2>Dataclasses: skip the boilerplate</h2>
<pre class="py">
from dataclasses import dataclass, field

@dataclass
class P:
    x: int
    y: int = 0
    tags: list = field(default_factory=list)   # never use [] directly as default

print(P(1), P(1) == P(1, 0))
</pre>
<p>Writes <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for you. <code>frozen=True</code> makes it unchangeable.</p>
<p><b>Also know:</b> <code>__slots__</code> saves memory by fixing the allowed attributes. <code>abc.ABC</code> + <code>@abstractmethod</code> makes abstract classes.</p>
`,

'Memory Model, functools, itertools and Typing': `
<h2>Names are labels, not boxes</h2>
<p><code>a = [1, 2]</code> sticks the label "a" on a list. <code>b = a</code> puts a second label on the <b>same</b> list. Assignment never copies.</p>
<pre class="py">
import copy
a = [[1], [2]]
b = copy.copy(a)        # shallow: new outer list, SAME inner lists
c = copy.deepcopy(a)    # deep: everything copied
b[0].append(9)
print(a)    # inner list shared - changed!
print(c)    # untouched
</pre>
<p>Python frees an object when <b>nobody is pointing at it</b> (reference count zero). Functions receive references: they can change a list you pass, but reassigning the parameter doesn't affect the caller.</p>
<h2>functools</h2>
<pre class="py">
from functools import partial, reduce
p = partial(pow, 2)         # pow(2, ?) with 2 fixed
print(p(5))
print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))
</pre>
<h2>itertools: loops made short</h2>
<pre class="py">
from itertools import accumulate, groupby, combinations, product, islice, count

print(list(accumulate([1, 2, 3, 4])))                       # running total
print([(k, len(list(g))) for k, g in groupby("aaabbc")])    # consecutive groups
print(list(combinations("abc", 2)))
print(list(product([0, 1], repeat=2)))
print(list(islice(count(10), 3)))
</pre>
<div class="tip"><b>groupby</b> only groups items that are <b>next to each other</b>. Sort first if you want global groups.</div>
<h2>Type hints: labels for humans and tools</h2>
<pre class="py">
def mean(xs: list[float]) -> float:
    return sum(xs) / len(xs)

print(mean([1, 2, 3]))
print(mean(["a"] if False else [4, 6]))
</pre>
<p>Hints are <b>not enforced</b> when the program runs; tools like mypy check them.</p>
<h2>Nice idioms</h2>
<pre class="py">
first, *rest = [1, 2, 3]
if (n := len(rest)) &gt; 1:        # walrus: assign inside a condition
    print("rest has", n)
a, b = 0, 1
a, b = b, a + b
print(a, b)
</pre>
`,

'Concurrency: Threads, Processes and asyncio': `
<h2>Why this matters: the GIL</h2>
<p>CPython has a <b>Global Interpreter Lock</b>: only <b>one thread runs Python code at a time</b>. Think of one microphone in a room - many people, one talks at once.</p>
<table><tr><th>Kind of work</th><th>Use</th><th>Why</th></tr>
<tr><td><b>I/O-bound</b> (waiting for network, files)</td><td>threads or asyncio</td><td>While one waits, another runs</td></tr>
<tr><td><b>CPU-bound</b> (heavy maths)</td><td>multiprocessing</td><td>Each process has its own GIL = real parallel</td></tr></table>
<div class="tip"><b>Chef analogy:</b> I/O-bound = one chef juggling dishes while waiting for water to boil (async works). CPU-bound = chopping 100 onions; you need more chefs (processes).</div>
<h2>Threads with a lock</h2>
<pre class="py">
import threading
count = 0
lock = threading.Lock()

def add():
    global count
    for _ in range(1000):
        with lock:          # only one thread changes count at a time
            count += 1

ts = [threading.Thread(target=add) for _ in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print(count)
</pre>
<p><code>count += 1</code> is <b>not</b> atomic, so shared data needs a lock (or use a queue).</p>
<h2>asyncio: cooperative multitasking</h2>
<pre class="py">
import asyncio

async def work(n):
    await asyncio.sleep(n / 100)    # pause here; others can run
    return n

async def main():
    results = await asyncio.gather(work(3), work(1), work(2))
    print(results)       # order of the CALLS, not who finished first

await main()
</pre>
<ul><li><code>async def</code> makes a coroutine. Calling it without <code>await</code> just creates an object; nothing runs.</li>
<li>Never use <code>time.sleep()</code> inside async code; it freezes everything.</li>
<li>Download many pages? Use threads or asyncio (httpx/aiohttp). Crunch numbers? <code>ProcessPoolExecutor</code>.</li></ul>
`,

'pytest Basics': `
<h2>Why test?</h2>
<p>A test is a small program that checks your code. When you change something later, tests tell you instantly if you broke it. Like a smoke alarm for code.</p>
<h2>Your first test</h2>
<p>Install: <code>pip install pytest</code>. Files must be named <code>test_*.py</code> and test functions <code>test_*</code>.</p>
<pre># calc.py
def divide(a, b):
    if b == 0:
        raise ValueError("b must not be zero")
    return a / b

# test_calc.py
import pytest
from calc import divide

def test_divide():
    assert divide(10, 2) == 5

def test_float():
    assert divide(1, 3) == pytest.approx(0.3333, abs=1e-4)

def test_zero():
    with pytest.raises(ValueError):
        divide(1, 0)</pre>
<p>Run in your terminal: <code>pytest</code>. Pytest uses the plain <code>assert</code> keyword and shows both sides if it fails.</p>
<p><b>Try the idea here</b> (this mini runner is not pytest, but the thinking is the same):</p>
<pre class="py">
def divide(a, b):
    if b == 0:
        raise ValueError("zero")
    return a / b

def test_divide():
    assert divide(10, 2) == 5

def test_zero():
    try:
        divide(1, 0)
        assert False, "should have raised"
    except ValueError:
        pass

for t in (test_divide, test_zero):
    t()
    print(t.__name__, "passed")
</pre>
<div class="tip"><b>Floats:</b> <code>0.1 + 0.2 == 0.3</code> is False. Use <code>pytest.approx(0.3)</code>.</div>
<h2>Useful commands</h2>
<table><tr><th>Command</th><th>Meaning</th></tr>
<tr><td><code>pytest -v</code></td><td>Verbose: show each test name</td></tr><tr><td><code>pytest -x</code></td><td>Stop at the first failure</td></tr>
<tr><td><code>pytest -k login</code></td><td>Run tests whose name contains "login"</td></tr><tr><td><code>pytest -s</code></td><td>Show print() output</td></tr>
<tr><td><code>pytest --lf</code></td><td>Re-run only last failures</td></tr><tr><td><code>pytest -m slow</code></td><td>Run tests marked "slow"</td></tr></table>
<p>Result letters: <b>.</b> pass, <b>F</b> fail, <b>E</b> error, <b>s</b> skipped, <b>x</b> expected failure.</p>
<p><b>Good test habit:</b> Arrange (set up) → Act (call) → Assert (check). One idea per test.</p>
`,

'Fixtures, Parametrize, Marks and Mocking': `
<h2>Fixtures = setup you can reuse</h2>
<p>Instead of repeating setup code in every test, write it once as a <b>fixture</b>. Any test that lists the fixture name as a parameter receives it.</p>
<pre>import pytest

@pytest.fixture
def cart():
    return Cart()              # fresh cart for every test

@pytest.fixture(scope="module")
def db():
    conn = connect_test_db()
    yield conn                 # test runs here
    conn.close()               # cleanup after yield

def test_add(cart):
    cart.add("pen", 10)
    assert cart.total() == 10</pre>
<ul><li>Scopes: function (default), class, module, package, session.</li>
<li>Share fixtures across files in <b>conftest.py</b>.</li>
<li>Built-ins: <code>tmp_path</code> (temp folder), <code>monkeypatch</code> (temporarily change things), <code>capsys</code> (capture print).</li></ul>
<h2>Parametrize = one test, many inputs</h2>
<pre>@pytest.mark.parametrize("text, expected", [
    ("racecar", True),
    ("hello", False),
    ("", True),
])
def test_palindrome(text, expected):
    assert is_palindrome(text) == expected   # runs 3 times</pre>
<p>Stack two parametrize decorators and you get <b>every combination</b> (2 × 3 = 6 tests).</p>
<h2>Marks</h2>
<pre>@pytest.mark.skip(reason="not ready")
@pytest.mark.skipif(sys.platform == "win32", reason="Linux only")
@pytest.mark.xfail(reason="known bug")   # expected to fail
@pytest.mark.slow                        # custom label</pre>
<h2>Mocking = a stunt double for slow things</h2>
<p>Real network calls are slow and unpredictable. Replace them with fake ones so tests are fast and repeatable.</p>
<pre>from unittest.mock import patch

@patch("shop.requests.get")
def test_api(mock_get):
    mock_get.return_value.json.return_value = {"price": 5}
    assert shop.latest_price() == 5
    mock_get.assert_called_once()</pre>
<div class="tip"><b>Patch where it is USED</b> (<code>shop.requests.get</code>), not where it is defined.</div>
<p>Coverage: <code>pip install pytest-cov</code>, then <code>pytest --cov=myapp</code> shows which lines your tests touch.</p>
`,

'HTTP, requests and Scraping Responsibly': `
<h2>What is web scraping?</h2>
<p>Using code to open web pages and pull out the data you want, like copying prices from a shop page automatically. The standard kit: <b>requests</b> (download) + <b>BeautifulSoup</b> (read the HTML) + <b>csv / json</b> (save).</p>
<h2>HTTP in 30 seconds</h2>
<p>You send a <b>request</b> (method + URL + headers); the server sends a <b>response</b> (status code + body).</p>
<ul><li><b>200</b> OK. <b>404</b> not found. <b>403</b> forbidden. <b>429 too many requests (slow down!)</b>. <b>5xx</b> server problem.</li>
<li>Search words go in the URL after <code>?</code>: <code>?q=python+books&amp;page=2</code>.</li></ul>
<h2>requests</h2>
<pre>import requests
headers = {"User-Agent": "my-study-scraper/1.0"}
r = requests.get("https://example.com/search",
                 params={"q": "python books", "page": 2},
                 headers=headers,
                 timeout=10)          # ALWAYS set a timeout
r.raise_for_status()                  # error for 4xx / 5xx
html = r.text                         # page as text
data = r.json()                       # if the answer is JSON</pre>
<div class="tip"><b>Always use timeout.</b> requests waits <i>forever</i> by default, and your program hangs.</div>
<p><b>requests.Session()</b> reuses the connection and cookies, so many requests to one site are faster.</p>
<p><i>(requests needs a real network, so the code above is for your own computer, not this page.)</i></p>
<h2>Scrape politely (important!)</h2>
<ul><li>Use an official <b>API</b> if one exists.</li><li>Read <code>/robots.txt</code> and the site's terms; don't scrape what is forbidden.</li>
<li>Wait between requests (<code>time.sleep(1)</code>). Don't hammer the server.</li>
<li>Use an honest User-Agent. Don't collect personal data.</li></ul>
<pre class="py">
from urllib.robotparser import RobotFileParser
rp = RobotFileParser()
rp.parse(["User-agent: *", "Disallow: /private"])
print(rp.can_fetch("mybot", "https://site.com/products"))
print(rp.can_fetch("mybot", "https://site.com/private/data"))
</pre>
`,

'Parsing HTML with BeautifulSoup': `
<h2>HTML is a tree</h2>
<p>A page is tags inside tags. BeautifulSoup turns that text into something you can search. Install: <code>pip install beautifulsoup4</code>. (It already works in the boxes below.)</p>
<pre class="py">
from bs4 import BeautifulSoup

html = """
&lt;div class="product"&gt;&lt;h2&gt;Pen&lt;/h2&gt;&lt;span class="price"&gt;Rs. 10&lt;/span&gt;&lt;/div&gt;
&lt;div class="product"&gt;&lt;h2&gt;Bag&lt;/h2&gt;&lt;span class="price"&gt;Rs. 1,299&lt;/span&gt;&lt;/div&gt;
"""
soup = BeautifulSoup(html, "html.parser")

for card in soup.select("div.product"):
    name = card.h2.get_text(strip=True)
    price = card.select_one(".price").get_text()
    print(name, "-", price)
</pre>
<h2>Finding things</h2>
<table><tr><th>Call</th><th>Gives you</th></tr>
<tr><td><code>soup.find("a")</code></td><td>first match, or <b>None</b></td></tr>
<tr><td><code>soup.find_all("a")</code></td><td>list of all (maybe empty)</td></tr>
<tr><td><code>soup.select("div.product")</code></td><td>list using a CSS selector</td></tr>
<tr><td><code>soup.select_one("#price")</code></td><td>first match using CSS</td></tr></table>
<p><b>CSS selector cheats:</b> <code>tag</code>, <code>.class</code>, <code>#id</code>, <code>a[href]</code>, <code>div p</code> (any depth inside), <code>div &gt; p</code> (direct child).</p>
<h2>Getting the data out</h2>
<pre class="py">
from bs4 import BeautifulSoup
soup = BeautifulSoup('&lt;p&gt;Hi &lt;b&gt;there&lt;/b&gt; &lt;a href="/x"&gt;link&lt;/a&gt;&lt;/p&gt;', "html.parser")
print(soup.p.get_text())          # all text inside: Hi there link
print(soup.a["href"])             # an attribute
print(soup.a.get("title"))        # missing attribute: None, no crash
print(soup.find("table"))         # not found: None
</pre>
<div class="tip"><b>Safe vs risky:</b> <code>tag["href"]</code> crashes if missing. <code>tag.get("href")</code> returns None.</div>
<h2>Relative links</h2>
<pre class="py">
from urllib.parse import urljoin
print(urljoin("https://site.com/list/", "page2"))
print(urljoin("https://site.com/list/", "/about"))
</pre>
<h2>Whole scraper outline (run on your own machine)</h2>
<pre>for page in pages:
    r = requests.get(url, timeout=10); r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")
    rows += [parse(card) for card in soup.select("article.product_pod")]
    time.sleep(1)                       # be polite
# then save rows with csv.DictWriter</pre>
<p><b>Cleaning:</b> strip spaces and currency symbols before <code>float()</code>; guard against missing elements; use regex for small patterns (emails, prices), not for whole pages.</p>
`,

'Dynamic Pages, Robustness and Scaling Up': `
<h2>"My scraper got an empty page!"</h2>
<p>Many sites load their data with JavaScript <i>after</i> the page opens. <code>requests</code> only sees the empty shell. What to do, in order:</p>
<ol><li>Open browser <b>DevTools → Network → Fetch/XHR</b>. Often the data comes from a hidden <b>JSON API</b>. Call that directly with requests. Easiest and fastest.</li>
<li>Look for JSON inside a <code>&lt;script&gt;</code> tag.</li>
<li>Otherwise drive a real browser with <b>Playwright</b> or <b>Selenium</b>.</li></ol>
<pre>from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("https://example.com/products")
    page.wait_for_selector(".product")
    print(page.locator(".product h2").all_inner_texts())
    browser.close()</pre>
<h2>Make it robust</h2>
<ul><li><b>Retry</b> temporary failures (timeouts, 429, 503) with <b>exponential backoff</b>: wait 1 s, 2 s, 4 s...</li>
<li>Don't retry 404 or 403 (they won't magically work).</li><li>Log errors, keep going, save progress.</li>
<li>Check data before saving (types, required fields). Sites change; keep selectors in one place.</li></ul>
<pre class="py">
import time

def get_with_retry(fetch, tries=4):
    for i in range(tries):
        try:
            return fetch(i)
        except RuntimeError as e:
            print("attempt", i + 1, "failed:", e)
            if i == tries - 1:
                raise
            time.sleep(2 ** i * 0.01)     # backoff: 1, 2, 4 ... (tiny here)

def flaky(i):
    if i &lt; 2:
        raise RuntimeError("503")
    return "page content"

print(get_with_retry(flaky))
</pre>
<h2>Scaling up</h2>
<ul><li><b>Scrapy:</b> a full crawling framework with concurrency, throttling, robots.txt support and export pipelines.</li>
<li>Many pages: thread pool or asyncio, but keep the speed per site low.</li>
<li>Store results in CSV/JSON for small jobs, SQLite or a database for bigger ones.</li></ul>
<div class="tip"><b>Good scraper checklist:</b> API first · robots.txt · delays · honest User-Agent · no personal data · handle errors.</div>
`
};
