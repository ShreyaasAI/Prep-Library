BOOKS.push({
  id: 'prog', title: 'Programming and Code Output', short: 'Code Output',
  blurb: 'Python language rules that "predict the output" questions test, plus common C/Java traps. Every test is output-based.',
  testWord: 'Output test',
  chapters: [
  { part: 'Python', title: 'Python Basics: Types and Operators', html: `
<h2>Types</h2>
<p>Python is dynamically typed: variables are names bound to objects. Core types: <code>int</code> (unlimited size), <code>float</code>, <code>complex</code>, <code>bool</code> (a subclass of int: True == 1, False == 0), <code>str</code>, <code>NoneType</code>.</p>
<pre>print(type(7 / 2))      # &lt;class 'float'&gt;
print(True + True)      # 2
print(int("42") + 1)    # 43
print(int(3.99))        # 3   (truncates toward zero)
print(int(-3.99))       # -3</pre>
<h2>Arithmetic rules that trap people</h2>
<table><tr><th>Expression</th><th>Result</th><th>Why</th></tr>
<tr><td><code>7 / 2</code></td><td>3.5</td><td>/ always returns float</td></tr>
<tr><td><code>7 // 2</code></td><td>3</td><td>floor division</td></tr>
<tr><td><code>-7 // 2</code></td><td>-4</td><td>floors toward −∞, not toward 0</td></tr>
<tr><td><code>-7 % 2</code></td><td>1</td><td>result takes the sign of the divisor; a == (a//b)*b + a%b</td></tr>
<tr><td><code>7 % -3</code></td><td>-2</td><td>sign of divisor</td></tr>
<tr><td><code>2 ** 3 ** 2</code></td><td>512</td><td>** is right-associative: 2 ** 9</td></tr>
<tr><td><code>-2 ** 2</code></td><td>-4</td><td>** binds tighter than unary minus</td></tr>
<tr><td><code>round(2.5)</code>, <code>round(3.5)</code></td><td>2, 4</td><td>banker's rounding (to even)</td></tr>
<tr><td><code>0.1 + 0.2 == 0.3</code></td><td>False</td><td>binary floating point</td></tr></table>
<h2>Logic operators return operands</h2>
<p><code>and</code> / <code>or</code> short-circuit and return one of the operands, not necessarily True/False.</p>
<pre>print(0 or "x")        # x      (first truthy, or the last value)
print(3 and 5)         # 5      (first falsy, or the last value)
print([] and 1/0)      # []     (1/0 never evaluated)
print(not "")          # True</pre>
<p><b>Falsy values:</b> <code>False, None, 0, 0.0, '', [], (), {}, set(), range(0)</code>. Everything else is truthy — including <code>"0"</code>, <code>"False"</code> and <code>[0]</code>.</p>
<h2>Comparisons</h2>
<p>Chaining: <code>1 &lt; x &lt; 5</code> means <code>1 &lt; x and x &lt; 5</code>. So <code>1 &lt; 3 &gt; 2</code> is True. <code>==</code> compares values; <code>is</code> compares identity (same object) — use <code>is</code> only with <code>None</code>.</p>
<h2>print()</h2>
<pre>print(1, 2, 3, sep="-", end="!")   # 1-2-3!
print("a" "b")                       # ab  (adjacent literals join)</pre>
`, quiz: [
    ['What is printed?', ['-3 -1', '-4 1', '-4 -1', '-3 1'], 1, '// floors toward −∞; % takes the divisor’s sign.', `print(-7 // 2, -7 % 2)`],
    ['What is printed?', ['64', '512', '36', 'Error'], 1, 'Right-associative: 2 ** 9.', `print(2 ** 3 ** 2)`],
    ['What is printed?', ['0', '[]', 'hi', '5'], 2, 'or returns the first truthy operand.', `print(0 or [] or "hi" or 5)`],
    ['What is printed?', ['3', 'TrueTrue1', 'Error', '2'], 0, 'True is 1.', `print(True + True + 1)`],
    ['What is printed?', ['3 4', '2 4', '2 3', '3 3'], 1, 'Round half to even.', `print(round(2.5), round(3.5))`],
    ['What is printed?', ['1 2 3!', '1-2-3!', '1-2-3-!', '123!'], 1, '', `print(1, 2, 3, sep="-", end="!")`],
  ]},
  { part: 'Python', title: 'Strings and Lists', html: `
<h2>Strings</h2>
<p>Immutable sequences. Indexing from 0, negative indices from the end. Slicing <code>s[start:stop:step]</code> excludes <code>stop</code> and never raises IndexError.</p>
<pre>s = "python"
s[0], s[-1]      # 'p', 'n'
s[1:4]           # 'yth'
s[::2]           # 'pto'
s[::-1]          # 'nohtyp'
s[10:]           # ''  (no error)
s[0] = "P"       # TypeError: strings are immutable</pre>
<table><tr><th>Method</th><th>Note</th></tr>
<tr><td><code>split(sep)</code></td><td>With no argument splits on any whitespace and drops empties; with a separator keeps empty strings: <code>"a,,b".split(",")</code> → <code>['a', '', 'b']</code></td></tr>
<tr><td><code>"-".join(list)</code></td><td>Items must be strings</td></tr>
<tr><td><code>find</code> vs <code>index</code></td><td>find returns −1 if missing; index raises ValueError</td></tr>
<tr><td><code>strip, upper, lower, replace, count, startswith, isdigit</code></td><td>All return new strings/values</td></tr></table>
<pre>print("ab" * 3)          # ababab
print("a" &lt; "b" &lt; "c")   # True (lexicographic)
print("Z" &lt; "a")         # True (uppercase codes are smaller)
print(f"{7/2:.2f}")      # 3.50</pre>

<h2>Lists</h2>
<p>Mutable, ordered, can mix types.</p>
<pre>a = [1, 2]
a.append([3, 4])     # [1, 2, [3, 4]]       adds ONE item
a.extend([5, 6])     # [1, 2, [3, 4], 5, 6] adds each item
a.insert(0, 0)       # insert at index
a.pop()              # removes and returns last
a.remove(2)          # removes first value 2
x = a.sort()         # sorts in place, returns None!
y = sorted(a)        # returns new list</pre>
<h3>Aliasing and copying</h3>
<pre>a = [1, 2, 3]
b = a          # same object
c = a[:]       # shallow copy (also list(a), a.copy())
b.append(4)
print(a, c)    # [1, 2, 3, 4] [1, 2, 3]</pre>
<p>A shallow copy still shares nested lists; use <code>copy.deepcopy</code> for full independence.</p>
<h3>The multiplication trap</h3>
<pre>grid = [[0] * 3] * 3       # 3 references to the SAME row
grid[0][0] = 1
print(grid)                # [[1, 0, 0], [1, 0, 0], [1, 0, 0]]
grid = [[0] * 3 for _ in range(3)]   # correct</pre>
<p><code>+=</code> on a list mutates it in place (like extend); <code>a = a + b</code> creates a new list.</p>
`, quiz: [
    ['What is printed?', ['yh on', 'yt on', 'yh no', 'pt on'], 0, 's[1:5:2] takes indices 1 and 3.', `s = "python"\nprint(s[1:5:2], s[-2:])`],
    ['What is printed?', ['[1, 2, 3]', '[1, 2, 3, 4]', 'Error', '[4]'], 1, 'b is another name for the same list.', `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)`],
    ['What is printed?', ['[[1, 0, 0], [0, 0, 0], [0, 0, 0]]', '[[1, 0, 0], [1, 0, 0], [1, 0, 0]]', '[[1, 1, 1], [0, 0, 0], [0, 0, 0]]', 'Error'], 1, 'All three rows are the same list object.', `grid = [[0] * 3] * 3\ngrid[0][0] = 1\nprint(grid)`],
    ['What is printed?', ['[1, 2, 3]', '[3, 1, 2]', 'None', 'Error'], 2, 'list.sort() returns None.', `x = [3, 1, 2]\ny = x.sort()\nprint(y)`],
    ['What is printed?', ['6', '5', '4', '3'], 1, 'append adds the list as one item: [1, 2, [3, 4], 5, 6].', `a = [1, 2]\na.append([3, 4])\na.extend([5, 6])\nprint(len(a))`],
    ['What is printed?', [`['a', 'b', '', 'c']`, `['a', 'b', 'c']`, `['a,b,,c']`, `['a', 'b', ',', 'c']`], 0, 'An explicit separator keeps empty fields.', `print("a,b,,c".split(","))`],
  ]},
  { part: 'Python', title: 'Tuples, Sets, Dictionaries and Comprehensions', html: `
<h2>Tuples</h2>
<p>Immutable sequences. The comma makes the tuple, not the brackets: <code>(1)</code> is an int, <code>(1,)</code> is a tuple.</p>
<pre>a, b = 1, 2
a, b = b, a           # swap
first, *rest = [1, 2, 3, 4]    # first=1, rest=[2, 3, 4] (a list)
t = (1, [2, 3])
t[1].append(4)        # allowed: the list inside is mutable
t[0] = 9              # TypeError</pre>
<h2>Sets</h2>
<p>Unordered, unique, hashable elements. <code>{}</code> is an empty <b>dict</b>; use <code>set()</code> for an empty set.</p>
<pre>A, B = {1, 2, 3}, {2, 3, 4}
A | B   # {1, 2, 3, 4} union
A &amp; B   # {2, 3}       intersection
A - B   # {1}          difference
A ^ B   # {1, 4}       symmetric difference</pre>
<h2>Dictionaries</h2>
<p>Key → value maps; keys must be hashable. Insertion order is preserved (Python 3.7+). Keys that are equal and hash the same collapse into one: <code>1</code>, <code>1.0</code> and <code>True</code> are the same key (the first key object is kept, the last value wins).</p>
<pre>d = {"a": 1}
d["b"]             # KeyError
d.get("b")         # None
d.get("b", 0)      # 0
d.setdefault("c", []).append(5)
for k, v in d.items(): ...
from collections import Counter, defaultdict
Counter("banana")        # Counter({'a': 3, 'n': 2, 'b': 1})</pre>
<h2>Comprehensions</h2>
<pre>[x * x for x in range(5) if x % 2 == 0]   # [0, 4, 16]
{x % 3 for x in range(10)}                # {0, 1, 2}
{w: len(w) for w in ["hi", "hey"]}        # {'hi': 2, 'hey': 3}
(x for x in range(3))                     # generator (lazy)
[(i, j) for i in range(2) for j in range(2)]  # [(0,0),(0,1),(1,0),(1,1)]</pre>
<p><code>zip(a, b)</code> pairs elements and stops at the shortest; <code>enumerate(seq, start=0)</code> yields (index, item).</p>
`, quiz: [
    ['What is printed?', [`<class 'int'>`, `<class 'tuple'>`, `<class 'list'>`, 'Error'], 0, 'Parentheses alone do not make a tuple.', `t = (1)\nprint(type(t))`],
    ['What is printed?', [`{1: 'a', True: 'b', 1.0: 'c'}`, `{1: 'c'}`, `{True: 'c'}`, `{1: 'a'}`], 1, '1, True and 1.0 are equal keys; first key kept, last value wins.', `d = {1: 'a', True: 'b', 1.0: 'c'}\nprint(d)`],
    ['What is printed?', ['[2, 3, 4]', '(2, 3, 4)', '2', '[2, 3, 4, 5]'], 0, 'Starred target collects the middle into a list.', `a, *b, c = [1, 2, 3, 4, 5]\nprint(b)`],
    ['What is printed?', ['{1, 4}', '{2, 3}', '{1, 2, 3, 4}', '{4}'], 0, 'Symmetric difference.', `print({1, 2, 3} ^ {2, 3, 4})`],
    ['What is printed?', ['[0, 4, 16]', '[1, 9]', '[1, 4, 9]', '[0, 1, 4, 9, 16]'], 1, 'x % 2 is truthy for odd x: 1 and 3.', `print([x * x for x in range(5) if x % 2])`],
    ['What is printed?', ['1', 'KeyError', '0', 'None'], 0, 'get returns the default 0, plus d["a"] = 1.', `d = {'a': 1}\nprint(d.get('b', 0) + d['a'])`],
  ]},
  { part: 'Python', title: 'Functions, Scope and Closures', html: `
<h2>Arguments</h2>
<pre>def f(a, b=2, *args, c=10, **kwargs):
    print(a, b, args, c, kwargs)
f(1, 5, 6, 7, c=3, x=9)   # 1 5 (6, 7) 3 {'x': 9}</pre>
<p>A function without <code>return</code> returns <code>None</code>.</p>
<h3>Mutable default argument trap</h3>
<p>Default values are evaluated <b>once</b>, when the function is defined.</p>
<pre>def add(x, lst=[]):
    lst.append(x)
    return lst
add(1); print(add(2))     # [1, 2]   same list reused!

def add(x, lst=None):     # correct pattern
    if lst is None: lst = []
    lst.append(x); return lst</pre>
<h2>Scope (LEGB)</h2>
<p>Names are looked up in <b>L</b>ocal → <b>E</b>nclosing → <b>G</b>lobal → <b>B</b>uilt-in. If a function <i>assigns</i> to a name anywhere in its body, that name is local for the whole function:</p>
<pre>x = 10
def g():
    print(x)   # UnboundLocalError: x is local because of the next line
    x = 5</pre>
<p>Use <code>global x</code> to assign to a module variable, <code>nonlocal x</code> to assign to an enclosing function's variable.</p>
<h2>Closures</h2>
<p>An inner function remembers variables of the enclosing function. Variables are looked up when the inner function <b>runs</b>, not when it is created (late binding):</p>
<pre>fs = [lambda: i for i in range(3)]
print([f() for f in fs])          # [2, 2, 2]
fs = [lambda i=i: i for i in range(3)]
print([f() for f in fs])          # [0, 1, 2]  default captures current i</pre>
<h2>Lambda, map, filter</h2>
<pre>sq = lambda x: x * x
list(map(sq, [1, 2, 3]))                     # [1, 4, 9]
list(filter(lambda x: x &gt; 1, [1, 2, 3]))     # [2, 3]
from functools import reduce
reduce(lambda a, b: a + b, [1, 2, 3, 4])      # 10</pre>
<p>In Python 3, <code>map</code> and <code>filter</code> return lazy iterators — printing one shows <code>&lt;map object ...&gt;</code>, so wrap with <code>list()</code>.</p>
<h2>Decorators (basic)</h2>
<pre>def shout(fn):
    def wrapper(*a):
        return fn(*a).upper()
    return wrapper

@shout
def greet(n): return "hi " + n
print(greet("sam"))    # HI SAM</pre>
`, quiz: [
    ['What is printed?', ['[2]', '[1, 2]', '[2, 1]', 'Error'], 1, 'The default list is shared across calls.', `def f(x, lst=[]):\n    lst.append(x)\n    return lst\n\nf(1)\nprint(f(2))`],
    ['What happens?', ['Prints 10', 'Prints 5', 'UnboundLocalError', 'Prints None'], 2, 'x is local to g because it is assigned in g.', `x = 10\ndef g():\n    print(x)\n    x = 5\n\ng()`],
    ['What is printed?', ['[0, 1, 2]', '[2, 2, 2]', '[0, 0, 0]', 'Error'], 1, 'Late binding: all lambdas see the final i.', `fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])`],
    ['What is printed?', ['2 3', '5 0', '2 5', '3 2'], 0, 'Two positional args, three keyword args.', `def h(*args, **kwargs):\n    print(len(args), len(kwargs))\n\nh(1, 2, a=3, b=4, c=5)`],
    ['What is printed?', ['[6, 8]', '[2, 4, 6, 8]', '[3, 4]', '<map object>'], 0, 'Filter keeps 3 and 4, map doubles them.', `print(list(map(lambda x: x * 2, filter(lambda x: x > 2, [1, 2, 3, 4]))))`],
    ['What is printed?', ['1', '3', '0', 'Error'], 1, 'n persists in the closure across calls.', `def outer():\n    n = 0\n    def inner():\n        nonlocal n\n        n += 1\n        return n\n    return inner\n\nc = outer()\nc(); c()\nprint(c())`],
  ]},
  { part: 'Python', title: 'Classes and Exceptions in Python', html: `
<h2>Classes</h2>
<pre>class Dog:
    species = "canine"            # class attribute (shared)
    def __init__(self, name):
        self.name = name          # instance attribute
    def speak(self):
        return self.name + " says woof"
    @classmethod
    def make(cls, name): return cls(name)
    @staticmethod
    def info(): return "dogs bark"
    def __str__(self): return "Dog(" + self.name + ")"</pre>
<p><b>Class vs instance attributes:</b> reading <code>obj.x</code> looks in the instance first, then the class. <b>Assigning</b> <code>obj.x = …</code> always creates/updates an instance attribute and shadows the class one only for that object.</p>
<p><b>Inheritance:</b> <code>class B(A)</code>; call the parent with <code>super().method()</code>. With multiple inheritance Python follows the <b>MRO</b> (<code>D.__mro__</code>): left-to-right, depth-first, each class once — for <code>class D(B, C)</code> it is D, B, C, A, object.</p>
<p><b>Dunder methods:</b> <code>__init__</code>, <code>__str__</code> (print), <code>__repr__</code>, <code>__len__</code>, <code>__eq__</code>, <code>__lt__</code>, <code>__add__</code>, <code>__getitem__</code>, <code>__call__</code> (makes objects callable).</p>
<p><b>Name mangling:</b> <code>self.__v</code> is stored as <code>_ClassName__v</code>, so <code>obj.__v</code> outside the class raises AttributeError.</p>

<h2>Exceptions</h2>
<pre>try:
    risky()
except (ValueError, TypeError) as e:
    print("bad value", e)
except Exception:
    print("something else")
else:
    print("runs only if no exception")
finally:
    print("always runs")</pre>
<ul><li>The first matching <code>except</code> wins, so put specific exceptions before general ones.</li>
<li><code>finally</code> runs even if the <code>try</code> block executes <code>return</code>. If <code>finally</code> itself returns, that value overrides.</li>
<li><code>raise ValueError("msg")</code> to throw; custom exceptions subclass <code>Exception</code>.</li>
<li>Common ones: ZeroDivisionError, IndexError, KeyError, ValueError (<code>int("abc")</code>), TypeError (<code>"a" + 1</code>), AttributeError, NameError.</li></ul>
`, quiz: [
    ['What is printed?', ['1 5 1', '5 5 5', '1 5 5', '5 5 1'], 0, 'a.x = 5 creates an instance attribute only on a.', `class A:\n    x = 1\n\na = A(); b = A()\na.x = 5\nprint(A.x, a.x, b.x)`],
    ['What is printed?', ['CP', 'PC', 'C', 'P'], 0, '', `class P:\n    def show(self):\n        return "P"\n\nclass C(P):\n    def show(self):\n        return "C" + super().show()\n\nprint(C().show())`],
    ['What is printed?', ['1', 'F 1', '1 F', 'F'], 1, 'finally runs before the return value reaches print.', `def f():\n    try:\n        return 1\n    finally:\n        print("F", end=" ")\n\nprint(f())`],
    ['What is printed?', ['AC', 'ABC', 'BC', 'A'], 0, 'else is skipped when an exception occurred; finally always runs.', `try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print("A", end="")\nelse:\n    print("B", end="")\nfinally:\n    print("C", end="")`],
    ['What happens?', ['Prints 1', 'AttributeError', 'Prints None', 'Prints 0'], 1, 'Name mangling stores it as _A__v.', `class A:\n    def __init__(self):\n        self.__v = 1\n\na = A()\nprint(a.__v)`],
    ['What is printed?', ['A', 'B', 'C', 'Error'], 1, 'MRO is D, B, C, A.', `class A:\n    def hi(self): return "A"\nclass B(A):\n    def hi(self): return "B"\nclass C(A):\n    def hi(self): return "C"\nclass D(B, C):\n    pass\n\nprint(D().hi())`],
  ]},
  { part: 'Python', title: 'Iterators, Generators and Built-ins', html: `
<h2>Iterables and iterators</h2>
<p>An <b>iterable</b> can be looped over (list, str, dict, range). An <b>iterator</b> produces values one at a time via <code>next()</code> and raises <code>StopIteration</code> when done. <code>iter(x)</code> gets an iterator from an iterable.</p>
<p>Iterators are <b>exhausted</b> after one pass: map, filter, zip, generator objects and file handles can only be consumed once.</p>
<h2>Generators</h2>
<pre>def countdown(n):
    while n &gt; 0:
        yield n          # pauses here, resumes on next()
        n -= 1
g = countdown(3)
print(next(g), next(g))  # 3 2
print(list(g))           # [1]
print(list(g))           # []  exhausted
print(next(g, "end"))    # end  (default instead of StopIteration)</pre>
<p>Generator expressions <code>(x*x for x in data)</code> are lazy and use O(1) memory.</p>
<h2>Built-ins worth knowing</h2>
<table><tr><th>Call</th><th>Result</th></tr>
<tr><td><code>list(range(10, 0, -3))</code></td><td>[10, 7, 4, 1]</td></tr>
<tr><td><code>list(zip([1, 2, 3], "ab"))</code></td><td>[(1, 'a'), (2, 'b')]</td></tr>
<tr><td><code>list(enumerate("ab", 1))</code></td><td>[(1, 'a'), (2, 'b')]</td></tr>
<tr><td><code>sorted(words, key=len, reverse=True)</code></td><td>Sort by length, descending (stable)</td></tr>
<tr><td><code>all([])</code>, <code>any([])</code></td><td>True, False</td></tr>
<tr><td><code>max("apple")</code></td><td>'p'</td></tr>
<tr><td><code>sum([[1], [2]], [])</code></td><td>[1, 2]</td></tr>
<tr><td><code>divmod(17, 5)</code></td><td>(3, 2)</td></tr>
<tr><td><code>ord("A")</code>, <code>chr(97)</code></td><td>65, 'a'</td></tr>
<tr><td><code>"".join(reversed("abc"))</code></td><td>'cba'</td></tr></table>
<h2>Identity vs equality</h2>
<pre>a = [1, 2]; b = [1, 2]
print(a == b, a is b)   # True False  (equal values, different objects)
c = a
print(c is a)           # True</pre>
<p>Small integers and some strings are cached by CPython, so <code>is</code> may <i>seem</i> to work on them — never rely on it.</p>
`, quiz: [
    ['What is printed?', ['3 3', '3 0', '0 3', '3 None'], 1, 'The generator is exhausted after the first sum.', `g = (x for x in range(3))\nprint(sum(g), sum(g))`],
    ['What is printed?', ['1 2 done', '1 2 None', 'StopIteration error', '1 2 3'], 0, 'next(it, default) returns the default instead of raising.', `def gen():\n    yield 1\n    yield 2\n\nit = gen()\nprint(next(it), next(it), next(it, 'done'))`],
    ['What is printed?', [`[(1, 'a'), (2, 'b')]`, `[(1, 'a'), (2, 'b'), (3, None)]`, 'Error', `[(1, 'a'), (2, 'b'), (3, '')]`], 0, 'zip stops at the shortest input.', `print(list(zip([1, 2, 3], 'ab')))`],
    ['What is printed?', [`['ccc', 'bb', 'a']`, `['a', 'bb', 'ccc']`, `['bb', 'a', 'ccc']`, `['ccc', 'a', 'bb']`], 0, '', `print(sorted(["bb", "a", "ccc"], key=len, reverse=True))`],
    ['What is printed?', ['True False', 'False False', 'True True', 'False True'], 0, 'all of nothing is vacuously True; any of nothing is False.', `print(all([]), any([]))`],
    ['What is printed?', ['True False', 'True True', 'False False', 'False True'], 0, '', `a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b)`],
  ]},
  { part: 'C, C++ and Java', title: 'C / C++ / Java Output Traps', html: `
<p>Many placement tests include C or Java snippets. These are the rules that decide most of them.</p>
<h2>Integer arithmetic</h2>
<ul><li>Integer division <b>truncates toward zero</b> in C, C++ and Java: <code>-7 / 2 == -3</code>, <code>-7 % 2 == -1</code> (sign follows the dividend). This differs from Python!</li>
<li><code>5 / 2</code> is 2 (both ints); <code>5 / 2.0</code> is 2.5.</li>
<li>Integer overflow: <code>int</code> is usually 32-bit (max 2,147,483,647). In Java it wraps around; in C signed overflow is undefined behaviour.</li>
<li><code>char</code> is a small integer: <code>'A' + 2</code> is 67, printed with <code>%c</code> as <code>C</code>.</li></ul>
<h2>Increment operators</h2>
<pre>int i = 5;
int a = i++;   // a = 5, then i = 6   (post-increment: use, then add)
int b = ++i;   // i = 7, then b = 7   (pre-increment: add, then use)</pre>
<p>In C/C++, modifying a variable twice in one expression without a sequence point (<code>i = i++ + ++i</code>) is <b>undefined behaviour</b>. In Java it is well defined: operands are evaluated left to right.</p>
<pre>// Java
int x = 10;
x += x++ + ++x;   // x = 10 + (10 + 12) = 32</pre>
<h2>static locals (C)</h2>
<pre>int counter() { static int c = 0; c++; return c; }
// counter() returns 1, 2, 3, ... - c keeps its value between calls</pre>
<h2>switch fall-through</h2>
<p>Without <code>break</code>, execution continues into the next case labels.</p>
<h2>Java strings</h2>
<ul><li><code>==</code> compares references; <code>.equals()</code> compares content.</li>
<li>String literals are interned in the string pool, so <code>"hi" == "hi"</code> is true, but <code>new String("hi") == "hi"</code> is false.</li>
<li>String concatenation is evaluated left to right: <code>1 + 2 + "3"</code> → <code>"33"</code>, but <code>"1" + 2 + 3</code> → <code>"123"</code>.</li></ul>
<h2>Other quick rules</h2>
<ul><li>C passes arguments by value; to modify the caller's variable pass a pointer.</li>
<li>Java passes object <i>references</i> by value: you can mutate the object but reassigning the parameter does not affect the caller.</li>
<li><code>sizeof(int)</code> is typically 4; <code>sizeof(char)</code> is always 1.</li>
<li>In C, any non-zero value is true. <code>if (x = 0)</code> assigns 0 and is false.</li></ul>
`, quiz: [
    ['What does this C code print?', ['6 5', '5 6', '6 6', '5 5'], 0, 'j gets the old value, then i is incremented.', `int i = 5;\nint j = i++;\nprintf("%d %d", i, j);`],
    ['What does this C program print?', ['1', '3', '0', '2'], 1, 'The static variable keeps its value across calls.', `int f() {\n    static int c = 0;\n    c++;\n    return c;\n}\nint main() {\n    f(); f();\n    printf("%d", f());\n    return 0;\n}`],
    ['What does this Java code print?', ['false true', 'true true', 'true false', 'false false'], 0, 'new String creates a different object; equals compares content.', `String a = "hi";\nString b = new String("hi");\nSystem.out.println((a == b) + " " + a.equals(b));`],
    ['What does this C code print?', ['-3 -1', '-4 1', '-3 1', '-4 -1'], 0, 'C truncates toward zero; remainder takes the dividend’s sign.', `printf("%d %d", -7 / 2, -7 % 2);`],
    ['What does this C code print?', ['B', 'BC', 'BCD', 'ABC'], 1, 'Falls through from case 2 into case 3, then break.', `int x = 2;\nswitch (x) {\n    case 1: printf("A");\n    case 2: printf("B");\n    case 3: printf("C"); break;\n    default: printf("D");\n}`],
    ['What does this Java code print?', ['12345', '3345', '15', '339'], 1, '1 + 2 = 3 (numbers), then string concatenation: "3" + "3" + "4" + "5".', `System.out.println(1 + 2 + "3" + 4 + 5);`],
    ['What does this C code print?', ['C', '67', 'A2', 'B'], 0, "'A' is 65; 65 + 2 = 67 = 'C'.", `char c = 'A' + 2;\nprintf("%c", c);`],
  ]},
  ],
  final: { title: 'Large Test: Code Output', note: 'Mostly Python with a few Java questions.', qs: [
    ['What is printed?', [`<class 'float'>`, `<class 'int'>`, '3.0', '3'], 0, '/ always produces a float.', `print(type(3 / 1))`],
    ['What is printed?', ['abcabcd', 'abcdabcd', 'abc2d', 'Error'], 0, '* binds tighter than +.', `print("abc" * 2 + "d")`],
    ['What is printed?', ['9', '1', 'Error', 'None'], 1, 'x[:] is a copy.', `x = [1, 2, 3]\ny = x[:]\ny[0] = 9\nprint(x[0])`],
    ['What is printed?', ['10', '9', '12', '3'], 0, '(10 // 3) * 3 + 10 % 3 = 9 + 1.', `print(10 // 3 * 3 + 10 % 3)`],
    ['What is printed?', ['8', '13', '21', '7'], 1, 'Fibonacci(7) = 13.', `def f(n):\n    return n if n < 2 else f(n - 1) + f(n - 2)\n\nprint(f(7))`],
    ['What is printed?', ['True False', 'False False', 'True True', 'False True'], 0, 'Any non-empty string is truthy.', `print(bool("False"), bool(0.0))`],
    ['What is printed?', ['2 3 -1', '2 2 -1', '3 3 -1', '2 3 Error'], 0, 'find returns −1 when not found.', `s = "hello"\nprint(s.find("l"), s.rfind("l"), s.find("z"))`],
    ['What is printed?', [`{'b': 1, 'a': 3, 'n': 2}`, `{'a': 3, 'b': 1, 'n': 2}`, `{'b': 1, 'a': 1, 'n': 1}`, `{'b': 1, 'n': 2, 'a': 3}`], 0, 'Dicts keep insertion order.', `d = {}\nfor ch in "banana":\n    d[ch] = d.get(ch, 0) + 1\nprint(d)`],
    ['What is printed?', ['[0, 3, 6, 9]', '[0, 3, 6]', '[3, 6, 9]', '[0, 1, 2]'], 0, '', `print([i for i in range(10)][::3])`],
    ['What is printed?', ['5', '6', '7', 'Error'], 2, 'global lets f modify a.', `a = 5\ndef f():\n    global a\n    a += 1\n\nf(); f()\nprint(a)`],
    ['What does this Java code print?', ['32', '33', '31', '34'], 0, 'x = 10 + (10 + 12). Java evaluates left to right.', `int x = 10;\nx += x++ + ++x;\nSystem.out.println(x);`],
    ['What is printed?', ['6', '3', '4', 'Error'], 1, 'A set keeps unique values.', `print(len({1, 2, 2, 3, 3, 3}))`],
    ['What is printed?', ['0', '2', '3', 'Error'], 1, '__call__ makes the object callable.', `class Counter:\n    def __init__(self):\n        self.n = 0\n    def __call__(self):\n        self.n += 1\n        return self.n\n\nc = Counter()\nc(); c()\nprint(c.n)`],
    ['What is printed?', ['[10, 7, 4, 1]', '[10, 7, 4]', '[10, 7, 4, 1, -2]', '[]'], 0, '', `print(list(range(10, 0, -3)))`],
    ['What is printed?', ['V', 'E', 'VE', 'Nothing'], 0, 'Only the first matching except block runs.', `try:\n    int("12a")\nexcept ValueError:\n    print("V")\nexcept Exception:\n    print("E")`],
  ]},
});
