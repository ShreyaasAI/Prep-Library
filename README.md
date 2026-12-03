# Prep-Library

**Live site: https://shreyaasai.github.io/Prep-Library/**

A self-contained study app for campus placement prep, written in plain language with examples. No build step, no dependencies: just HTML and JavaScript.

## What's inside

| Book | Content |
|---|---|
| **CS Fundamentals** | Operating Systems, DBMS, Computer Networks, OOP. Mini test after each chapter plus a large test |
| **Data Structures and Algorithms** | Complexity, arrays, linked lists, stacks/queues, hashing, trees, heaps, graphs, DP, greedy |
| **Programming and Code Output** | "Predict the output" rules for Python, plus C/C++/Java traps |
| **Python Coding Challenges** | 20 problems, run against test cases in the browser |
| **Python Practice** | DSA in Python, advanced Python, pytest, web scraping (lessons, quizzes, runnable problems) |
| **Quantitative Aptitude** | Formula sheets and practice sets |
| **Logical Reasoning** | Series, coding, blood relations, directions, syllogisms, and more |
| **Final Test: Python Developer Role** | 30 MCQs matched to a fresher Python Developer job description (Python, OOP, exceptions, Pytest, Flask/Django, Git, PyCharm, debugging, reasoning) |

Plus an **AI study buddy** (chat button, bottom right) and a **Python Playground** and a Run button on code examples in lessons. Best scores and solved problems are saved in your browser (localStorage).

## Run it locally

Use a local server instead of double-clicking `index.html`, because the app loads several script files.

```bash
git clone https://github.com/ShreyaasAI/Prep-Library.git
cd Prep-Library
python -m http.server 8000
```

Then open <http://localhost:8000>.

## AI chatbot (optional)

The chat button uses [OpenRouter](https://openrouter.ai). It explains the page you are reading, gives examples and quizzes you.

1. Create a key at <https://openrouter.ai/keys>.
2. Click **Ask AI**, open **Settings**, paste the key and (optionally) change the model. Default model: `nvidia/nemotron-3-ultra-550b-a55b:free`.

The key is stored only in your browser's localStorage. It is never written to a file or sent anywhere except openrouter.ai, so do not hard-code it in the repo.

## Notes

- The Python runner uses [Pyodide](https://pyodide.org) (real CPython in the browser). The first run downloads about 10 MB from a CDN, so internet is needed once.
- Code that needs real network access (`requests`) or your own machine (`pytest`, Playwright) is shown as text, not runnable.

## Project layout

```
index.html        app shell: navigation, quizzes, Python runner
book-*.js         book data: chapters, quiz questions, coding problems (book-job.js = final MCQ test)
easy-*.js         plain-language lesson text for each book
chatbot.js        OpenRouter chat widget
```
