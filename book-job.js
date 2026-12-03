BOOKS.push({
  id: 'job', title: 'Final Test: Python Developer Role', short: 'Final Test',
  blurb: 'One 30-question MCQ test matched to a Python Developer (fresher) job description: Python, OOP, exceptions, Pytest, Flask/Django, Git, PyCharm, debugging and reasoning.',
  chapters: [],
  forceShuffle: true,
  final: { title: 'Python Developer Final Test (30 MCQs)', note: 'Medium difficulty. Covers Python fundamentals, OOP, exception handling, Pytest, Flask/Django, Git, PyCharm, debugging and logical reasoning. Aim for 24+ out of 30.', qs: [
    // ---- Python fundamentals (6)
    ['What is printed?', ['[1, 2, 3, 4]', '[1, 2, 3]', '[4]', 'Error'], 0, 'b and a are two names for the same list.', 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)'],
    ['What is printed?', ['-4 1', '-3 1', '-4 -1', '-3 -1'], 0, 'Floor division rounds down; % takes the sign of the divisor.', 'print(-7 // 2, -7 % 2)'],
    ['Which of these can be used as a dictionary key?', ['A tuple like (1, 2)', 'A list like [1, 2]', 'A dict like {1: 2}', 'A set like {1, 2}'], 0, 'Keys must be hashable (immutable). Tuples are; lists, dicts and sets are not.'],
    ['What is printed?', ['[0, 4, 16]', '[0, 1, 4, 9, 16]', '[1, 9]', '[2, 4]'], 0, 'Squares of even numbers only.', 'print([x * x for x in range(5) if x % 2 == 0])'],
    // ---- Functions & control flow (3)
    ['What is printed?', ['[1, 2]', '[2]', '[1]', 'Error'], 0, 'The default list is created once and shared by every call.', 'def add(x, lst=[]):\n    lst.append(x)\n    return lst\n\nadd(1)\nprint(add(2))'],
    ['What does the else block of a for loop do?', ['Runs when the loop finishes without hitting break', 'Runs when the loop hits break', 'Runs only if the loop body is empty', 'Runs before the loop starts'], 0, 'for/else runs the else part only if no break happened.'],
    ['What is printed?', ['2 5', '1 5', '2 4', '(2, 5)'], 0, '*args = (3,), so len(args) is 1 and x + 1 = 2; a + sum(args) = 2 + 3 = 5.', 'def f(a, *args):\n    return len(args), a + sum(args)\n\nx, y = f(2, 3)\nprint(x + 1, y)'],
    // ---- OOP (6)
    ['What is printed?', ['B A', 'A B', 'A', 'B'], 0, 'B.__init__ prints "B " first, then calls super().__init__ which prints "A".', 'class A:\n    def __init__(self):\n        print("A")\nclass B(A):\n    def __init__(self):\n        print("B", end=" ")\n        super().__init__()\n\nB()'],
    ['Which OOP concept is shown when Dog and Cat both define speak() and each gives a different result?', ['Polymorphism', 'Encapsulation', 'Abstraction', 'Composition'], 0, 'Same method name, different behaviour per class.'],
    ['In Python, what does a name like self.__balance (double leading underscore) do?', ['Triggers name mangling to _ClassName__balance', 'Makes it truly private and unreachable', 'Makes it a class variable', 'Makes it read-only'], 0, 'Mangling discourages outside access but does not make it impossible.'],
    ['Which statement about an abstract base class (abc.ABC with @abstractmethod) is correct?', ['It cannot be instantiated until subclasses implement all abstract methods', 'It can be instantiated normally', 'Abstract methods must contain code', 'It cannot have any normal methods'], 0, 'Trying to create it directly raises TypeError.'],
    ['What is printed?', ['1 5 1', '5 5 5', '1 1 1', '5 5 1'], 0, 'a.x = 5 creates an instance attribute on a only; the class and b still see 1.', 'class A:\n    x = 1\n\na = A(); b = A()\na.x = 5\nprint(A.x, a.x, b.x)'],
    ['A Car "has an" Engine object as one of its attributes. This relationship is called:', ['Composition (HAS-A)', 'Inheritance (IS-A)', 'Overloading', 'Polymorphism'], 0, 'HAS-A = composition/aggregation; IS-A = inheritance.'],
    // ---- Exceptions (3)
    ['What is printed?', ['A C', 'A B C', 'B C', 'A'], 0, 'else is skipped when an exception occurs; finally always runs.', 'try:\n    1 / 0\nexcept ZeroDivisionError:\n    print("A", end=" ")\nelse:\n    print("B", end=" ")\nfinally:\n    print("C")'],
    ['Which exception does int("abc") raise?', ['ValueError', 'TypeError', 'KeyError', 'IndexError'], 0, 'The type is right (a string) but the value cannot be converted.'],
    ['What is printed?', ['F 1', '1 F', '1', 'F'], 0, 'finally runs before the returned value reaches print.', 'def f():\n    try:\n        return 1\n    finally:\n        print("F", end=" ")\n\nprint(f())'],
    // ---- Pytest (4)
    ['Which file name will pytest discover by default?', ['test_login.py', 'login_spec.py', 'tests.txt', 'login.py'], 0, 'pytest collects test_*.py and *_test.py.'],
    ['How do you check that a function raises ValueError in pytest?', ['with pytest.raises(ValueError):', 'assert raises ValueError', 'try/except and print', '@pytest.error(ValueError)'], 0, ''],
    ['@pytest.mark.parametrize("x", [1, 2, 3]) on one test function creates how many test cases?', ['3', '1', '2', '6'], 0, 'One test run per value.'],
    ['A pytest fixture whose code after yield cleans up resources runs that cleanup:', ['After the test finishes (teardown)', 'Before the test starts', 'Only when the test fails', 'Never automatically'], 0, ''],
    // ---- Flask / Django (3)
    ['In Flask, what does @app.route("/hello") do?', ['Maps the URL /hello to the function below it', 'Creates a database table', 'Starts the server', 'Imports a template'], 0, ''],
    ['Django follows which architectural pattern?', ['MVT (Model-View-Template)', 'MVC with no templates', 'Microservices only', 'Event sourcing'], 0, 'Models hold data, views hold logic, templates render HTML.'],
    ['Which command creates database tables from Django model changes (after makemigrations)?', ['python manage.py migrate', 'python manage.py runserver', 'python manage.py startapp', 'python manage.py shell'], 0, 'makemigrations writes the migration files; migrate applies them.'],
    // ---- Git (3)
    ['Which command shows which files are modified or staged?', ['git status', 'git log', 'git remote', 'git init'], 0, ''],
    ['What is the usual order to save and publish your work?', ['git add, git commit, git push', 'git push, git add, git commit', 'git commit, git push, git add', 'git clone, git push, git pull'], 0, 'Stage changes, record them, then upload.'],
    ['git pull is effectively:', ['git fetch followed by a merge into your current branch', 'git push in reverse', 'git commit --amend', 'git stash drop'], 0, ''],
    // ---- PyCharm & debugging (2)
    ['In the PyCharm debugger, clicking next to a line number sets a:', ['Breakpoint that pauses execution there', 'Bookmark only', 'Code fold', 'Git commit'], 0, 'Run with Debug (not Run) so execution stops at it and you can inspect variables.'],
    ['Your program crashes with IndexError on a list. What is the best FIRST debugging step?', ['Read the traceback to find the exact line, then inspect the list length and index', 'Rewrite the whole function', 'Wrap everything in try/except pass', 'Restart the IDE'], 0, 'The traceback tells you where and why; hiding errors with except: pass makes it worse.'],
    // ---- Logical reasoning (2)
    ['What comes next in the series 2, 6, 12, 20, 30, ?', ['42', '40', '44', '36'], 0, 'Differences 4, 6, 8, 10, 12.'],
    ['Pointing to a photo, Ravi says, "He is the son of my father\'s only son." Who is in the photo?', ['Ravi\'s son', 'Ravi\'s brother', 'Ravi\'s father', 'Ravi\'s nephew'], 0, 'Father\'s only son is Ravi himself, so the person is Ravi\'s son.'],
  ]},
});
