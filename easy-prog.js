EASY.prog = {
'Python Basics: Types and Operators': `
<p>"Predict the output" questions test a few small rules. Learn the rules once, then run each example below to <b>see</b> them.</p>
<h2>Division has 3 faces</h2>
<pre class="py">
print(7 / 2)     # 3.5   normal division (always a decimal)
print(7 // 2)    # 3     floor division (drop the decimal)
print(7 % 2)     # 1     remainder
print(-7 // 2)   # -4 !! it rounds DOWN (toward minus infinity)
print(-7 % 2)    # 1  !! remainder takes the sign of the right side
</pre>
<div class="tip"><b>Remember:</b> Python's // always rounds <b>down</b> on the number line. -3.5 goes down to -4, not up to -3. (C and Java round toward zero, so they give -3. Different!)</div>
<h2>Power and rounding surprises</h2>
<pre class="py">
print(2 ** 3 ** 2)     # 512: power goes right-to-left, 3**2 = 9 first
print(-2 ** 2)         # -4: power happens before the minus
print(round(2.5), round(3.5))   # 2 4: ".5" rounds to the nearest EVEN number
print(0.1 + 0.2 == 0.3)         # False: computers store decimals approximately
</pre>
<h2>True/False tricks</h2>
<p><b>Falsy</b> (count as False): <code>0, 0.0, "", [], (), {}, None, False</code>. Everything else is truthy, even <code>"0"</code> and <code>"False"</code>!</p>
<p><code>and</code> / <code>or</code> return <b>one of the values</b>, not just True/False:</p>
<pre class="py">
print(0 or "hi")        # hi    or  -> first truthy one
print(3 and 5)          # 5     and -> first falsy, else the last
print(0 or [] or "x")   # x
print(True + True)      # 2     True is the number 1
print(1 &lt; 3 &gt; 2)         # True  chained: (1&lt;3) and (3&gt;2)
</pre>
<h2>print() options</h2>
<pre class="py">
print(1, 2, 3, sep="-", end="!")
print()
print("a" "b")      # adjacent strings join: ab
</pre>
<p><code>==</code> asks "same value?". <code>is</code> asks "same object?". Use <code>is</code> only for <code>None</code>.</p>
`,

'Strings and Lists': `
<h2>Strings: indexes and slices</h2>
<p>Think of letters sitting in numbered seats: from the front 0, 1, 2... and from the back -1, -2...</p>
<pre>  p  y  t  h  o  n
  0  1  2  3  4  5
 -6 -5 -4 -3 -2 -1</pre>
<pre class="py">
s = "python"
print(s[0], s[-1])      # p n
print(s[1:4])           # yth   (start included, end NOT included)
print(s[::2])           # pto   (every 2nd letter)
print(s[::-1])          # nohtyp (reverse!)
print(s[10:])           # empty - slices never crash
# s[0] = "P"  would fail: strings can't be changed
</pre>
<div class="tip"><b>Slice memory trick:</b> <code>s[a:b]</code> = "from a, stop BEFORE b". Length = b - a.</div>
<pre class="py">
print("a,b,,c".split(","))     # empty parts are kept when you give a separator
print("a  b   c".split())      # no separator: splits on any spaces
print("-".join(["x", "y"]))    # x-y
print("ab" * 3)                # ababab
</pre>
<h2>Lists: changeable boxes</h2>
<pre class="py">
a = [1, 2]
a.append([3, 4])     # adds ONE item (a list inside a list)
a.extend([5, 6])     # adds EACH item
print(a, len(a))

x = [3, 1, 2]
y = x.sort()         # sort() changes x and returns None!
print(x, y)
print(sorted([3, 1, 2]))   # sorted() gives a NEW list
</pre>
<h3>Trap 1: = does not copy</h3>
<pre class="py">
a = [1, 2, 3]
b = a          # same list, two names (like two keys to the same house)
c = a[:]       # a real copy
b.append(4)
print(a)       # changed!
print(c)       # safe
</pre>
<h3>Trap 2: the repeated-row bug</h3>
<pre class="py">
grid = [[0] * 3] * 3          # the SAME row repeated 3 times
grid[0][0] = 1
print(grid)                    # all rows changed!

good = [[0] * 3 for _ in range(3)]   # 3 separate rows
good[0][0] = 1
print(good)
</pre>
`,

'Tuples, Sets, Dictionaries and Comprehensions': `
<h2>Which container when?</h2>
<table><tr><th>Type</th><th>Order</th><th>Changeable</th><th>Duplicates</th><th>Think of it as</th></tr>
<tr><td>list [ ]</td><td>yes</td><td>yes</td><td>yes</td><td>shopping list</td></tr>
<tr><td>tuple ( )</td><td>yes</td><td><b>no</b></td><td>yes</td><td>date of birth (fixed)</td></tr>
<tr><td>set { }</td><td>no</td><td>yes</td><td><b>no</b></td><td>bag of unique stickers</td></tr>
<tr><td>dict {k: v}</td><td>insertion order</td><td>yes</td><td>keys unique</td><td>phone book</td></tr></table>
<h2>Tuples</h2>
<pre class="py">
t = (1)       # NOT a tuple, just the number 1
u = (1,)      # this is a tuple - the comma makes it
print(type(t), type(u))

a, b = 1, 2
a, b = b, a          # swap in one line
print(a, b)

first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)     # middle is a list
</pre>
<h2>Sets</h2>
<pre class="py">
A, B = {1, 2, 3}, {2, 3, 4}
print(A | B)    # union (everything)
print(A &amp; B)    # common
print(A - B)    # only in A
print(A ^ B)    # in one but not both
print(len({1, 2, 2, 3, 3, 3}))   # duplicates vanish: 3
</pre>
<p>Note: <code>{}</code> is an empty <b>dict</b>. For an empty set write <code>set()</code>.</p>
<h2>Dictionaries</h2>
<pre class="py">
d = {"a": 1}
print(d.get("b"))        # None (no crash)
print(d.get("b", 0))     # 0 default
d["b"] = 2
for k, v in d.items():
    print(k, v)

# 1, 1.0 and True are the SAME key
print({1: "a", True: "b", 1.0: "c"})
</pre>
<h2>Comprehensions = compact loops</h2>
<pre class="py">
print([x * x for x in range(5)])                 # squares
print([x * x for x in range(5) if x % 2 == 0])   # only even x
print({x % 3 for x in range(10)})                # set
print({w: len(w) for w in ["hi", "hey"]})        # dict
</pre>
<div class="tip"><b>Read it like English:</b> <code>[x*x for x in range(5) if x%2==0]</code> = "x squared, for each x in 0..4, if x is even".</div>
`,

'Functions, Scope and Closures': `
<h2>Function basics</h2>
<pre class="py">
def f(a, b=2, *args, **kwargs):
    print(a, b, args, kwargs)

f(1)                    # b uses default 2
f(1, 5, 6, 7, x=9)      # *args = extras (tuple), **kwargs = named extras (dict)
</pre>
<p>No <code>return</code>? The function returns <code>None</code>.</p>
<h2>Trap: mutable default argument</h2>
<p>The default <code>[]</code> is created <b>once</b> and reused by every call, like one shared notebook.</p>
<pre class="py">
def add(x, lst=[]):
    lst.append(x)
    return lst

add(1)
print(add(2))      # [1, 2] - surprise!

def add_safe(x, lst=None):
    if lst is None:
        lst = []
    lst.append(x)
    return lst
print(add_safe(1), add_safe(2))
</pre>
<h2>Scope = who can see which name (LEGB)</h2>
<p>Python looks for a name in order: <b>L</b>ocal → <b>E</b>nclosing → <b>G</b>lobal → <b>B</b>uilt-in.</p>
<pre class="py">
x = 10
def g():
    print(x)      # error! x is assigned below, so Python treats it as local
    x = 5
try:
    g()
except UnboundLocalError as e:
    print("Error:", e)
</pre>
<div class="tip">Use <code>global x</code> to change a module-level variable and <code>nonlocal x</code> for an outer function's variable.</div>
<h2>Closures: functions that remember</h2>
<pre class="py">
def outer():
    n = 0
    def inner():
        nonlocal n
        n += 1
        return n
    return inner

c = outer()
c(); c()
print(c())      # 3 - it remembered n
</pre>
<h3>Famous trap: lambdas in a loop</h3>
<pre class="py">
fs = [lambda: i for i in range(3)]
print([f() for f in fs])          # [2, 2, 2] - all see the FINAL i

fs = [lambda i=i: i for i in range(3)]
print([f() for f in fs])          # [0, 1, 2] - default value freezes each i
</pre>
<h2>map / filter / lambda</h2>
<pre class="py">
print(list(map(lambda x: x * 2, [1, 2, 3])))
print(list(filter(lambda x: x &gt; 1, [1, 2, 3])))
</pre>
<p>In Python 3, map/filter give lazy objects; wrap them in <code>list()</code> to see values.</p>
`,

'Classes and Exceptions in Python': `
<h2>Classes</h2>
<pre class="py">
class Dog:
    species = "canine"            # class attribute (shared by all dogs)
    def __init__(self, name):
        self.name = name          # instance attribute (per dog)
    def speak(self):
        return self.name + " says woof"
    def __str__(self):
        return "Dog(" + self.name + ")"

d = Dog("Bruno")
print(d.speak(), d, Dog.species)
</pre>
<h3>Class vs instance attribute trap</h3>
<pre class="py">
class A:
    x = 1

a = A(); b = A()
a.x = 5            # creates a NEW x on a only
print(A.x, a.x, b.x)    # 1 5 1
</pre>
<p><b>Reading</b> looks at the object first, then the class. <b>Assigning</b> always affects just the object.</p>
<h3>Inheritance and super()</h3>
<pre class="py">
class P:
    def show(self):
        return "P"
class C(P):
    def show(self):
        return "C" + super().show()     # call the parent's version
print(C().show())

class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B"
class C2(A):
    def hi(self): return "C"
class D(B, C2):
    pass
print(D().hi(), [k.__name__ for k in D.__mro__])   # MRO: D, B, C2, A
</pre>
<div class="tip">With several parents, Python searches left to right: D → B → C → A (the <b>MRO</b>).</div>
<p><b>Name mangling:</b> <code>self.__v</code> is secretly stored as <code>_ClassName__v</code>, so <code>obj.__v</code> from outside fails.</p>
<h2>Exceptions: try / except</h2>
<pre class="py">
try:
    x = 1 / 0
except ZeroDivisionError:
    print("A: caught it")
else:
    print("B: runs only if NO error")
finally:
    print("C: always runs")
</pre>
<ul><li>First matching <code>except</code> wins. Put specific errors before general ones.</li>
<li><code>finally</code> runs even if <code>try</code> has a <code>return</code>.</li>
<li>Common: ZeroDivisionError, IndexError, KeyError, ValueError (<code>int("abc")</code>), TypeError (<code>"a" + 1</code>), NameError.</li></ul>
<pre class="py">
def f():
    try:
        return 1
    finally:
        print("F runs first")
print(f())
</pre>
`,

'Iterators, Generators and Built-ins': `
<h2>Iterator = a vending machine of values</h2>
<p>You press <code>next()</code> and get one value; when empty it raises <code>StopIteration</code>. <b>Big catch:</b> iterators are used up after one pass (map, filter, zip, generators).</p>
<h2>Generators with yield</h2>
<p><code>yield</code> pauses the function and hands out a value; the next <code>next()</code> continues from where it stopped.</p>
<pre class="py">
def countdown(n):
    while n &gt; 0:
        yield n
        n -= 1

g = countdown(3)
print(next(g), next(g))    # 3 2
print(list(g))             # [1]
print(list(g))             # [] - used up!
print(next(g, "end"))      # default instead of error
</pre>
<pre class="py">
g = (x for x in range(3))
print(sum(g), sum(g))      # 3 0 - second time it is empty
</pre>
<h2>Handy built-ins</h2>
<pre class="py">
print(list(range(10, 0, -3)))          # [10, 7, 4, 1]
print(list(zip([1, 2, 3], "ab")))      # stops at the shortest
print(list(enumerate("ab", 1)))        # numbering from 1
print(sorted(["bb", "a", "ccc"], key=len, reverse=True))
print(all([]), any([]))                # True False
print(divmod(17, 5))                   # (3, 2)
print(ord("A"), chr(97))               # 65 a
print("".join(reversed("abc")))
</pre>
<div class="tip"><b>all([]) is True</b> (nothing breaks the rule); <b>any([]) is False</b> (nothing satisfies it).</div>
<h2>is vs ==</h2>
<pre class="py">
a = [1, 2]; b = [1, 2]; c = a
print(a == b, a is b, a is c)   # True False True
</pre>
<p><code>==</code> = same contents. <code>is</code> = literally the same object.</p>
`,

'C / C++ / Java Output Traps': `
<p>Your placement paper may show C, C++ or Java snippets. These rules decide most of them. (The Python box here just helps you experiment with the arithmetic.)</p>
<h2>1. Integer division chops toward zero</h2>
<p>In C/C++/Java: <code>-7 / 2 = -3</code> and <code>-7 % 2 = -1</code>. <code>5 / 2 = 2</code> (both ints), but <code>5 / 2.0 = 2.5</code>.</p>
<pre class="py">
import math
print("Python floor:", -7 // 2, -7 % 2)
print("C style     :", math.trunc(-7 / 2), math.fmod(-7, 2))
</pre>
<div class="tip"><b>Python vs C:</b> Python rounds -3.5 down to -4. C chops to -3.</div>
<h2>2. i++ vs ++i</h2>
<p><b>i++</b> = "use first, then add". <b>++i</b> = "add first, then use".</p>
<pre>int i = 5;
int a = i++;   // a = 5, i = 6
int b = ++i;   // i = 7, b = 7</pre>
<p>In Java, <code>x += x++ + ++x</code> with x = 10 is evaluated left to right: 10 + (10 + 12) = <b>32</b>. In C/C++, such double-changes are "undefined" - a trick question.</p>
<h2>3. static variable remembers</h2>
<pre>int counter() { static int c = 0; c++; return c; }
// calls give 1, 2, 3 ... c is not reset</pre>
<h2>4. switch without break falls through</h2>
<pre>int x = 2;
switch (x) {
  case 1: printf("A");
  case 2: printf("B");     // starts here...
  case 3: printf("C"); break;   // ...runs this too, then stops
  default: printf("D");
}   // prints BC</pre>
<h2>5. Characters are numbers</h2>
<p><code>'A'</code> is 65. So <code>'A' + 2</code> is 67, which prints as <code>'C'</code> with <code>%c</code>.</p>
<pre class="py">
print(ord("A") + 2, chr(ord("A") + 2))
</pre>
<h2>6. Java strings</h2>
<ul><li><code>==</code> compares <b>addresses</b>, <code>.equals()</code> compares <b>text</b>. <code>new String("hi") == "hi"</code> is false.</li>
<li><code>1 + 2 + "3" + 4 + 5</code> → <b>"3345"</b>: numbers add until the first string, then everything is joined.</li></ul>
<pre class="py">
# Same idea simulated: left to right
result = 1 + 2
result = str(result) + "3"
result = result + str(4) + str(5)
print(result)
</pre>
<h2>7. Passing values</h2>
<p>C passes copies (use pointers to change the original). Java passes object references by value: you can change the object's insides, but reassigning the parameter does nothing outside. In C, any non-zero is true, and <code>if (x = 0)</code> assigns 0 (false), a classic bug.</p>
`
};
