EASY.cs = {
'OS Basics, Processes and Threads': `
<h2>What is an Operating System (OS)?</h2>
<p>The OS is the <b>manager of your computer</b>. Think of a restaurant manager: customers (programs) want tables (memory), the chef (CPU) and the kitchen (disk). The manager decides who gets what, and when.</p>
<p>The OS does 4 jobs: <b>run programs</b>, <b>share memory</b>, <b>manage files</b>, <b>talk to devices</b> (keyboard, printer).</p>
<div class="tip"><b>Remember:</b> OS = manager. Kernel = the boss part of the OS that always stays in memory.</div>
<h3>Types of OS (one-line each)</h3>
<ul>
<li><b>Batch:</b> jobs wait in a pile, run one by one. Like washing clothes load after load.</li>
<li><b>Multitasking:</b> CPU switches so fast that music, Chrome and WhatsApp all seem to run together.</li>
<li><b>Multiprocessing:</b> more than one CPU core working at once.</li>
<li><b>Real-time:</b> must finish before a deadline. Car airbag = <i>hard</i> real-time. Video streaming = <i>soft</i>.</li></ul>
<p><b>System call:</b> when your program needs something only the OS can do (open a file, make a new process), it politely asks the OS. Examples: <code>fork()</code>, <code>read()</code>, <code>write()</code>, <code>exit()</code>.</p>

<h2>Process = a program that is running</h2>
<p>A program is a recipe on paper. A <b>process</b> is you actually cooking it. Same recipe can be cooked many times = many processes.</p>
<h3>Life of a process (states)</h3>
<pre>New -> Ready -> Running -> Terminated
         ^         |
         |         v  (waits for input/disk)
         +------ Waiting</pre>
<ul><li><b>Ready:</b> standing in the queue for the CPU.</li><li><b>Running:</b> CPU is working on it.</li><li><b>Waiting:</b> needs something slow (like a file) so it steps aside.</li></ul>
<p><b>PCB (Process Control Block):</b> the process's ID card. It stores PID, state, program counter, registers. When the CPU switches from one process to another, the OS saves one ID card and loads the next. That switch is a <b>context switch</b>. It is pure overhead - no real work happens.</p>

<h3>fork() - the copy machine</h3>
<p><code>fork()</code> makes a copy of the running process. The copy is the <b>child</b>. It returns <b>0 to the child</b> and the <b>child's ID to the parent</b>.</p>
<pre class="py">
# fork only works on Linux, so here is the idea as a simulation:
forks = 3
print("Processes after", forks, "forks =", 2 ** forks)
</pre>
<div class="tip"><b>Trick:</b> n forks in a row = <b>2<sup>n</sup></b> processes (each fork doubles everyone). 3 forks = 8.</div>
<p><b>Zombie:</b> child finished, but parent hasn't collected its result yet (a ghost entry). <b>Orphan:</b> parent died first; the system adopts the child.</p>

<h2>Thread = a worker inside a process</h2>
<p>A process is a house. Threads are people living in it. They <b>share</b> the kitchen (code, global data, files) but each has their <b>own bedroom</b> (stack and registers).</p>
<table><tr><th></th><th>Process</th><th>Thread</th></tr>
<tr><td>Creating it</td><td>Slow</td><td>Fast</td></tr><tr><td>Memory</td><td>Own, separate</td><td>Shared</td></tr>
<tr><td>If it crashes</td><td>Only itself</td><td>Can kill the whole process</td></tr></table>
<div class="tip"><b>Remember:</b> threads do NOT share the <b>stack</b>. This is a favourite exam question.</div>
`,

'CPU Scheduling': `
<h2>The problem</h2>
<p>Many processes are ready, but there is one CPU. Who goes first? <b>Scheduling</b> is the rule for choosing. Think of one billing counter and a queue of customers.</p>
<h3>4 words you must know</h3>
<ul><li><b>Burst time (BT):</b> how long the process needs the CPU.</li>
<li><b>Arrival time (AT):</b> when it joined the queue.</li>
<li><b>Turnaround time</b> = Finish time - Arrival time (total time in the system).</li>
<li><b>Waiting time</b> = Turnaround - Burst (time wasted standing in the queue).</li></ul>
<div class="tip"><b>Memory trick:</b> TAT = CT - AT. WT = TAT - BT. Draw the Gantt chart first, always.</div>

<h2>The algorithms, with a shop analogy</h2>
<table><tr><th>Name</th><th>Idea</th><th>Catch</th></tr>
<tr><td><b>FCFS</b></td><td>First come, first served. Normal queue.</td><td>One huge job makes everyone wait (<b>convoy effect</b>).</td></tr>
<tr><td><b>SJF</b></td><td>Shortest job first. "5 items or less" counter.</td><td>Gives the <b>lowest average waiting time</b>. Long jobs may starve.</td></tr>
<tr><td><b>SRTF</b></td><td>SJF but can interrupt a running job if a shorter one arrives.</td><td>Needs to know burst time.</td></tr>
<tr><td><b>Priority</b></td><td>VIP first.</td><td>Low-priority starves. Fix: <b>aging</b> (priority slowly rises while waiting).</td></tr>
<tr><td><b>Round Robin</b></td><td>Everyone gets a small turn (<b>time quantum</b>), then back of the queue.</td><td>Quantum too big = FCFS. Too small = too many switches.</td></tr></table>

<h2>Worked example (do it with me)</h2>
<p>P1 (arrives 0, burst 24), P2 (arrives 0, burst 3), P3 (arrives 0, burst 3).</p>
<p><b>FCFS:</b> P1 runs 0-24, P2 24-27, P3 27-30. Waiting: 0, 24, 27. Average = 51/3 = <b>17</b>.</p>
<p><b>SJF:</b> P2 0-3, P3 3-6, P1 6-30. Waiting: 0, 3, 6 (P2, P3, P1 order) → average = 9/3 = <b>3</b>.</p>
<pre class="py">
# Check the maths yourself
fcfs = [0, 24, 27]
sjf = [0, 3, 6]
print("FCFS average wait:", sum(fcfs) / 3)
print("SJF average wait:", sum(sjf) / 3)
</pre>
<p>See how much better SJF is? Short jobs first wins.</p>
`,

'Synchronization and Deadlocks': `
<h2>Race condition: two people, one bank balance</h2>
<p>You and your friend both withdraw from the same account at the exact same moment. Both see Rs 1000, both take Rs 800... the bank is now wrong. This is a <b>race condition</b>: the result depends on who runs first.</p>
<p>The code touching shared data is the <b>critical section</b>. A good solution gives:</p>
<ol><li><b>Mutual exclusion:</b> only one inside at a time (one person in the changing room).</li>
<li><b>Progress:</b> if the room is empty, someone waiting must be allowed in.</li>
<li><b>Bounded waiting:</b> nobody waits forever.</li></ol>

<h2>Semaphore = a counter with two actions</h2>
<ul><li><code>wait(S)</code> (P): S = S - 1. If S becomes negative, you must wait.</li><li><code>signal(S)</code> (V): S = S + 1. Wakes someone up.</li></ul>
<p>Think of S as the <b>number of free chairs</b>. wait = take a chair. signal = leave a chair.</p>
<pre class="py">
S = 7
S -= 20   # 20 wait operations
S += 15   # 15 signal operations
print("Final value:", S)   # 7 - 20 + 15
</pre>
<div class="tip"><b>Binary semaphore</b> (0 or 1) = a lock. <b>Counting semaphore</b> = several identical resources (like 3 printers).</div>

<h2>Deadlock = everyone waits for everyone</h2>
<p>Two cars meet on a narrow bridge. Each needs the other to reverse. Nobody moves, forever.</p>
<p>Deadlock needs <b>all 4</b> of these (Coffman conditions):</p>
<ol><li><b>Mutual exclusion</b> - resource used by one at a time.</li><li><b>Hold and wait</b> - holding one, asking for another.</li>
<li><b>No preemption</b> - can't forcibly take a resource.</li><li><b>Circular wait</b> - A waits for B, B waits for A.</li></ol>
<div class="tip"><b>Memory trick:</b> "My Hands Never Come (loose)" = Mutual, Hold, No-preempt, Circular.</div>
<h3>What can we do?</h3>
<ul><li><b>Prevent:</b> break one of the 4. Example: number the resources and always ask in increasing order (kills circular wait).</li>
<li><b>Avoid:</b> only say yes if the system stays <b>safe</b>. This is the <b>Banker's algorithm</b> (a bank only gives a loan if it can still serve everyone).</li>
<li><b>Detect and recover:</b> let it happen, then kill a process.</li><li><b>Ignore:</b> Windows and Linux mostly do this!</li></ul>
<p><b>Banker's quick rule:</b> Need = Max - Allocated. Find any process whose Need fits in Available, let it finish, take its resources back, repeat. If everyone finishes, it is safe.</p>
<div class="tip"><b>Shortcut formula:</b> n processes each needing k units: minimum units to be deadlock-free = n(k-1) + 1. Example: 3 processes need 2 each → 3×1 + 1 = 4.</div>
`,

'Memory Management and Virtual Memory': `
<h2>Why memory management?</h2>
<p>RAM is a parking lot. Many programs want space. The OS decides who parks where.</p>
<p>Programs use <b>logical addresses</b> (fake, per-program). A hardware unit (MMU) converts them to <b>physical addresses</b> (real RAM locations).</p>
<h3>Fragmentation = wasted space</h3>
<ul><li><b>Internal:</b> you got a bigger box than needed; the extra inside is wasted (booked a 10-seater for 6 people).</li>
<li><b>External:</b> total free space is enough, but it is in small pieces, not one block.</li></ul>

<h2>Paging: cut everything into equal pieces</h2>
<p>Program is cut into <b>pages</b>. RAM is cut into <b>frames</b> of the same size. A <b>page table</b> says which page sits in which frame. Pieces need not be side by side, so <b>no external fragmentation</b>.</p>
<p>An address = (page number, offset). If the page size is 2<sup>k</sup>, the last k bits are the offset.</p>
<pre class="py">
page_size = 1024          # 1 KB
address = 3000
print("page number:", address // page_size)
print("offset:", address % page_size)
</pre>
<p><b>TLB</b> = a tiny fast cache of the page table (like keeping your favourite contacts on speed dial).</p>
<div class="tip"><b>Formula:</b> Effective access time = hit% × (TLB + mem) + miss% × (TLB + 2×mem).<br>Example: 80% hit, TLB 20ns, mem 100ns → 0.8×120 + 0.2×220 = 140 ns.</div>
<p><b>Segmentation:</b> cut by meaning (code, stack, heap) with different sizes. Suffers external fragmentation.</p>

<h2>Virtual memory: using disk as extra RAM</h2>
<p>Only the pages you need are loaded (<b>demand paging</b>). If the page isn't in RAM = <b>page fault</b>: the OS fetches it from disk. Slow, so we want few faults.</p>
<h3>Which page to throw out?</h3>
<ul><li><b>FIFO:</b> oldest out. Weird side effect: more frames can give <i>more</i> faults (<b>Belady's anomaly</b>).</li>
<li><b>LRU:</b> Least Recently Used out. Good guess, since you probably won't need old stuff soon.</li>
<li><b>Optimal:</b> out the one needed furthest in future. Best, but impossible (can't see the future); used for comparison.</li></ul>
<pre class="py">
# Count FIFO page faults
pages = [7, 0, 1, 2, 0, 3, 0, 4]
frames, faults = [], 0
for p in pages:
    if p not in frames:
        faults += 1
        if len(frames) == 3:
            frames.pop(0)       # throw out the oldest
        frames.append(p)
print("faults:", faults)
</pre>
<p><b>Thrashing:</b> too many programs, too little RAM, so the computer just keeps swapping pages and does no real work. Fix: run fewer programs at once.</p>
`,

'File Systems and Disk Scheduling': `
<h2>Files, the simple view</h2>
<p>A file has a name, type, size, location and permissions. You can read it <b>in order</b> (sequential, like a cassette) or jump anywhere (<b>direct</b>, like a CD). Folders form a tree.</p>
<h3>How are file blocks stored on disk?</h3>
<table><tr><th>Method</th><th>Like...</th><th>Good / Bad</th></tr>
<tr><td><b>Contiguous</b></td><td>Seats booked side by side</td><td>Fast. But hard to grow, wastes gaps.</td></tr>
<tr><td><b>Linked</b></td><td>Treasure hunt - each block points to the next</td><td>Easy to grow. Slow to jump to the middle.</td></tr>
<tr><td><b>Indexed</b></td><td>Book index page lists all block locations</td><td>Fast jump. Needs extra index block. (Unix <b>inode</b> works like this.)</td></tr></table>

<h2>Disk scheduling: move the head less</h2>
<p>A hard disk has a moving arm (head). Moving it takes time (<b>seek time</b>). We pick the order of requests so total movement is small.</p>
<ul><li><b>FCFS:</b> go in request order. Simple, lots of back-and-forth.</li>
<li><b>SSTF:</b> nearest request first. Less movement, but far requests may starve.</li>
<li><b>SCAN (elevator):</b> go one direction serving everything, then reverse. Exactly like a lift.</li>
<li><b>C-SCAN:</b> serve only while going one way, then jump back. Fairer.</li>
<li><b>LOOK:</b> like SCAN but turn around at the last request (not the disk end).</li></ul>
<pre class="py">
head = 50
requests = [82, 170, 43, 140, 24, 16, 190]

# FCFS total movement
pos, total = head, 0
for r in requests:
    total += abs(r - pos)
    pos = r
print("FCFS movement:", total)

# SSTF total movement
left, pos, total = requests[:], head, 0
while left:
    nxt = min(left, key=lambda r: abs(r - pos))
    total += abs(nxt - pos)
    pos = nxt
    left.remove(nxt)
print("SSTF movement:", total)
</pre>
<p><b>RAID (many disks as one):</b> RAID 0 = split for speed (no safety). RAID 1 = mirror (copy). RAID 5 = split + parity (survives 1 disk dying).</p>
`,

'DBMS Basics, ER Model and Keys': `
<h2>Why not just use Excel or files?</h2>
<p>A <b>DBMS</b> (Database Management System) stores lots of data safely. Compared to plain files it avoids duplicate data, allows many users at once, recovers from crashes, and gives you SQL to ask questions.</p>
<h3>Languages inside SQL</h3>
<ul><li><b>DDL</b> - build the structure: CREATE, ALTER, DROP.</li><li><b>DML</b> - play with data: SELECT, INSERT, UPDATE, DELETE.</li>
<li><b>DCL</b> - permissions: GRANT, REVOKE.</li><li><b>TCL</b> - save/undo: COMMIT, ROLLBACK.</li></ul>
<div class="tip"><b>Trick:</b> D-D-L = Design, D-M-L = Modify, D-C-L = Control access, T-C-L = Transactions.</div>
<h3>Data independence</h3>
<ul><li><b>Physical:</b> change how data is stored on disk, apps don't notice.</li><li><b>Logical:</b> change the table design, user views don't break.</li></ul>

<h2>ER diagram = a map of your data</h2>
<p>Example: a college. Entities: <b>Student</b>, <b>Course</b>. Relationship: <b>enrolls in</b>.</p>
<ul><li>Rectangle = entity. Ellipse = attribute. Diamond = relationship.</li>
<li>Double ellipse = multi-valued (phone numbers). Dashed ellipse = derived (age from birth date).</li>
<li><b>Weak entity</b> = can't exist alone (Room needs a Building). Double rectangle.</li></ul>
<p><b>Cardinality:</b> 1:1 (person - passport), 1:N (teacher - students), M:N (students - courses).</p>
<div class="tip">M:N always becomes its <b>own table</b>. So Student + Course + Enrollment = 3 tables.</div>

<h2>Keys: how to point at exactly one row</h2>
<ul><li><b>Super key:</b> any column set that is unique. (RollNo, or RollNo + Name...)</li>
<li><b>Candidate key:</b> the smallest super key (nothing extra). Roll No, Email.</li>
<li><b>Primary key:</b> the candidate you choose. Never NULL.</li>
<li><b>Foreign key:</b> a column that points to another table's primary key (the link).</li></ul>
<p><b>Trick:</b> every candidate key is a super key, but not every super key is a candidate.</p>
<p><b>Super key count:</b> table with n columns and one single-column key → 2<sup>n-1</sup> super keys. Example n=4 → 8.</p>
`,

'Relational Model and SQL': `
<h2>A table, with the right names</h2>
<table><tr><th>RollNo</th><th>Name</th><th>Dept</th></tr><tr><td>1</td><td>Asha</td><td>CS</td></tr><tr><td>2</td><td>Ravi</td><td>EE</td></tr></table>
<ul><li>Table = <b>relation</b>. Row = <b>tuple</b>. Column = <b>attribute</b>.</li>
<li><b>Degree</b> = number of columns (3). <b>Cardinality</b> = number of rows (2).</li></ul>
<p>Rules: primary key can't be NULL (<b>entity integrity</b>); a foreign key must match a real key or be NULL (<b>referential integrity</b>).</p>

<h2>SQL, learn by sentences</h2>
<pre>SELECT dept, COUNT(*)      -- "show me dept and how many"
FROM student               -- "from the student table"
WHERE marks &gt; 40           -- "only rows with marks above 40"
GROUP BY dept              -- "make one group per dept"
HAVING COUNT(*) &gt; 2        -- "keep only groups bigger than 2"
ORDER BY dept;             -- "sort by dept"</pre>
<div class="tip"><b>Order the database really thinks in:</b> FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.<br><b>WHERE</b> filters <i>rows</i>. <b>HAVING</b> filters <i>groups</i>.</div>
<p><b>NULL trap:</b> <code>COUNT(*)</code> counts all rows. <code>COUNT(column)</code> skips NULLs.</p>

<h3>Joins - gluing tables</h3>
<ul><li><b>INNER:</b> only matching rows (both sides).</li><li><b>LEFT:</b> all from left, NULL when no match on right.</li>
<li><b>RIGHT:</b> mirror of LEFT. <b>FULL:</b> everything from both.</li>
<li><b>CROSS:</b> every row with every row. 4 rows × 5 rows = 20.</li><li><b>SELF:</b> table joined to itself (employee and their manager).</li></ul>
<h3>DELETE vs TRUNCATE vs DROP</h3>
<ul><li><b>DELETE</b> - remove chosen rows (can undo).</li><li><b>TRUNCATE</b> - empty the table, keep structure.</li><li><b>DROP</b> - throw the whole table away.</li></ul>
<h3>Interview favourites</h3>
<pre>-- 2nd highest salary
SELECT MAX(salary) FROM emp
WHERE salary &lt; (SELECT MAX(salary) FROM emp);

-- Find duplicate emails
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) &gt; 1;</pre>
<p>Try SQL logic in Python's own database:</p>
<pre class="py">
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE emp(name TEXT, salary INT)")
db.executemany("INSERT INTO emp VALUES(?,?)", [("A", 50), ("B", 90), ("C", 70)])
q = "SELECT MAX(salary) FROM emp WHERE salary &lt; (SELECT MAX(salary) FROM emp)"
print("Second highest:", db.execute(q).fetchone()[0])
</pre>
`,

'Functional Dependencies and Normalization': `
<h2>The problem: messy tables</h2>
<p>Imagine one big table that stores student name <i>and</i> their department head on every row. The head's name is repeated 500 times. Change it and you must fix 500 rows, or the data disagrees. These are called <b>anomalies</b> (insert, delete, update). <b>Normalization</b> cleans the table by splitting it.</p>

<h2>Functional dependency (FD)</h2>
<p><code>A → B</code> means: if you know A, you know exactly one B. RollNo → Name (a roll number gives one name). Not the other way round (two students can share a name).</p>
<h3>Closure: what can I find out from A?</h3>
<p>Start with A. Keep adding anything the FDs let you reach. If you reach <i>all</i> columns, A is a key.</p>
<pre class="py">
# Closure of an attribute set
fds = [("A", "B"), ("B", "C"), ("C", "D"), ("D", "E")]
known = {"B"}
changed = True
while changed:
    changed = False
    for left, right in fds:
        if left in known and right not in known:
            known.add(right)
            changed = True
print("Closure of B:", sorted(known))
</pre>
<div class="tip"><b>Finding keys fast:</b> columns that never appear on the right side of any FD must be in every key. Start with them, then add columns until the closure covers everything.</div>
<p><b>Prime attribute</b> = part of some candidate key. Others are non-prime.</p>

<h2>Normal forms, climb the ladder</h2>
<table><tr><th>Form</th><th>Rule in plain words</th></tr>
<tr><td><b>1NF</b></td><td>One value per cell. No lists like "9876, 1234" in a phone cell.</td></tr>
<tr><td><b>2NF</b></td><td>1NF + no non-key column depends on <i>part</i> of a composite key.</td></tr>
<tr><td><b>3NF</b></td><td>2NF + no "chain" dependency. For every X→Y: X is a super key <b>or</b> Y is prime.</td></tr>
<tr><td><b>BCNF</b></td><td>For every X→Y, X must be a super key. Stricter than 3NF.</td></tr></table>
<div class="tip"><b>Famous line:</b> "Every non-key attribute must depend on <b>the key</b> (1NF), <b>the whole key</b> (2NF), and <b>nothing but the key</b> (3NF/BCNF)."</div>
<p><b>Example:</b> R(A,B,C,D) with A→B, B→C, C→D. Key is A. A single-column key means no partial dependency, so 2NF is OK. But B→C: B is not a key and C is not prime, so it fails 3NF. Answer: <b>2NF</b>.</p>
<p><b>Good decomposition:</b> <b>lossless</b> (you can join the pieces back without fake rows) and <b>dependency-preserving</b>. 3NF can always do both. BCNF is always lossless but may lose a dependency.</p>
`,

'Transactions, Concurrency and Indexing': `
<h2>Transaction = a bundle that must not break in half</h2>
<p>Sending Rs 500: subtract from you, add to friend. If the app crashes after step 1, money vanishes! A <b>transaction</b> makes both steps happen, or neither.</p>
<h3>ACID, say it loud</h3>
<ul><li><b>A</b>tomicity - all or nothing.</li><li><b>C</b>onsistency - rules stay true before and after.</li>
<li><b>I</b>solation - parallel transactions don't see each other's half-done work.</li><li><b>D</b>urability - once committed, it survives a power cut.</li></ul>

<h2>Problems when many users run together</h2>
<ul><li><b>Dirty read:</b> you read data someone hasn't committed yet (and they later undo it).</li>
<li><b>Lost update:</b> two people edit the same value, one overwrites the other.</li>
<li><b>Non-repeatable read:</b> you read a row twice and it changed in between.</li>
<li><b>Phantom read:</b> you run a query twice and new rows appear.</li></ul>
<p><b>Isolation levels</b> (weakest to strongest): Read Uncommitted → Read Committed → Repeatable Read → Serializable.</p>

<h2>Is a schedule safe? (Conflict serializability)</h2>
<p>Two operations <b>conflict</b> if they touch the same item, from different transactions, and at least one is a write.</p>
<p><b>Test:</b> draw an arrow Ti → Tj whenever Ti's conflicting step comes first. <b>If the graph has a cycle, it is NOT serializable. No cycle = safe.</b></p>
<pre>R1(X)  W2(X)  W1(X)
R1 before W2  → T1 → T2
W2 before W1  → T2 → T1     cycle!  Not serializable.</pre>
<h3>Locks</h3>
<p><b>Shared lock (S)</b> = many readers. <b>Exclusive lock (X)</b> = one writer. <b>2-Phase Locking:</b> first only grab locks, then only release. It guarantees safety but <b>deadlock can still happen</b>.</p>

<h2>Indexing = the index page of a book</h2>
<p>Without an index, the DB reads every row (slow). An <b>index</b> jumps straight to the answer.</p>
<ul><li><b>Clustered:</b> the table itself is sorted by this key. Only one per table.</li><li><b>Non-clustered:</b> a separate lookup list. Many allowed.</li>
<li><b>B+ tree:</b> the common index structure. All data is in the leaves, and leaves are linked, so range queries (age between 20 and 30) are fast.</li>
<li><b>Hash index:</b> super fast for "equals", useless for ranges.</li></ul>
`,

'Network Models, Topologies and Devices': `
<h2>Network sizes</h2>
<p><b>PAN</b> (your Bluetooth), <b>LAN</b> (home/office), <b>MAN</b> (a city), <b>WAN</b> (the internet).</p>
<h3>Topologies (shapes)</h3>
<ul><li><b>Bus:</b> one long cable. <b>Star:</b> everyone connects to a central switch (home Wi-Fi style, most common).</li>
<li><b>Ring:</b> a circle. <b>Mesh:</b> everyone connected to everyone.</li></ul>
<pre class="py">
n = 6
print("Links in a full mesh of", n, "=", n * (n - 1) // 2)
</pre>
<p><b>Modes:</b> simplex (one way, TV remote), half-duplex (both ways, one at a time, walkie-talkie), full-duplex (both together, phone call).</p>

<h2>OSI model: 7 layers</h2>
<p>Sending a letter has steps: write it, put in envelope, address it, post office sorts it, truck carries it. The network does the same in layers.</p>
<table><tr><th>#</th><th>Layer</th><th>Job</th><th>Unit</th></tr>
<tr><td>7</td><td>Application</td><td>What apps use (HTTP, email)</td><td>Data</td></tr>
<tr><td>6</td><td>Presentation</td><td>Encrypt, compress, translate</td><td>Data</td></tr>
<tr><td>5</td><td>Session</td><td>Start, keep, end a conversation</td><td>Data</td></tr>
<tr><td>4</td><td>Transport</td><td>Right program, reliable (TCP/UDP)</td><td>Segment</td></tr>
<tr><td>3</td><td>Network</td><td>IP address, choose route</td><td>Packet</td></tr>
<tr><td>2</td><td>Data Link</td><td>MAC address, neighbour to neighbour</td><td>Frame</td></tr>
<tr><td>1</td><td>Physical</td><td>Raw bits on cable/air</td><td>Bit</td></tr></table>
<div class="tip"><b>Memory trick (7 → 1):</b> "All People Seem To Need Data Processing". (Application, Presentation, Session, Transport, Network, Data link, Physical)</div>
<h3>Devices and their layer</h3>
<ul><li><b>Hub / Repeater</b> (L1): shouts the signal to everyone.</li><li><b>Switch / Bridge</b> (L2): sends only to the right device using MAC address.</li>
<li><b>Router</b> (L3): connects different networks using IP address.</li></ul>
<p>Switch splits <i>collision</i> zones. Router splits <i>broadcast</i> zones too.</p>
`,

'Data Link and Network Layer (IP, Subnetting, Routing)': `
<h2>Data link layer: neighbour to neighbour</h2>
<p><b>Error check:</b> parity bit (simple), checksum, <b>CRC</b> (most used).</p>
<h3>Sliding window ideas</h3>
<ul><li><b>Stop-and-wait:</b> send one, wait for ACK. Slow but simple.</li>
<li><b>Go-Back-N:</b> send many; if one is lost, resend from that one onward. Window = 2<sup>m</sup> - 1.</li>
<li><b>Selective Repeat:</b> resend only the lost one. Window = 2<sup>m-1</sup>.</li></ul>
<p><b>MAC address</b> = hardware ID of your network card (48 bits). <b>ARP</b> turns an IP into a MAC.</p>
<p><b>CSMA/CD</b> = Ethernet (listen, detect collision). <b>CSMA/CA</b> = Wi-Fi (avoid collision).</p>

<h2>IP address</h2>
<p>An IPv4 address is 4 numbers (0-255), like <code>192.168.1.10</code>. Like a house address: part tells the <b>area (network)</b>, part tells the <b>house (host)</b>.</p>
<table><tr><th>Class</th><th>First number</th></tr><tr><td>A</td><td>1 - 126</td></tr><tr><td>B</td><td>128 - 191</td></tr><tr><td>C</td><td>192 - 223</td></tr></table>
<p>127.x.x.x = loopback (yourself). Private ranges (your home Wi-Fi): <code>10.x.x.x</code>, <code>172.16-31.x.x</code>, <code>192.168.x.x</code>. <b>NAT</b> converts them to one public IP.</p>

<h3>Subnetting in 3 steps</h3>
<p>/27 means 27 bits for network, so <b>32 - 27 = 5 bits for hosts</b>. Addresses = 2<sup>5</sup> = 32. <b>Usable hosts = 32 - 2 = 30</b> (one for network name, one for broadcast).</p>
<pre class="py">
for prefix in [24, 26, 27, 28, 30]:
    total = 2 ** (32 - prefix)
    print("/" + str(prefix), "block size", total, "usable hosts", total - 2)
</pre>
<div class="tip"><b>Example:</b> 192.168.1.70/26. Block size 64 → subnets start at 0, 64, 128, 192. 70 falls in 64-127. Network = .64, Broadcast = .127.</div>
<p><b>DHCP</b> gives you an IP automatically. <b>ICMP</b> = error messages and ping.</p>

<h2>Routing = choosing the road</h2>
<ul><li><b>Distance vector (RIP):</b> neighbours share their tables. Problem: count-to-infinity.</li>
<li><b>Link state (OSPF):</b> every router learns the whole map and runs Dijkstra.</li>
<li><b>BGP:</b> routing between big networks (ISPs).</li></ul>
`,

'Transport and Application Layer': `
<h2>TCP vs UDP: courier vs postcard</h2>
<table><tr><th></th><th>TCP</th><th>UDP</th></tr>
<tr><td>Style</td><td>Registered courier: confirms delivery, keeps order</td><td>Postcard: send and hope</td></tr>
<tr><td>Speed</td><td>Slower</td><td>Faster</td></tr>
<tr><td>Used for</td><td>Web, email, file transfer</td><td>Video calls, games, DNS</td></tr></table>
<p><b>Ports</b> pick the program on a computer (like flat numbers in a building where the IP is the building address).</p>
<h3>TCP handshake (3 steps)</h3>
<pre>Client → Server : SYN        "Can we talk?"
Server → Client : SYN-ACK    "Yes, can you hear me?"
Client → Server : ACK        "Yes!"</pre>
<p>Closing takes 4 steps (FIN, ACK, FIN, ACK). <b>Congestion control:</b> slow start (window doubles each round), then grows slowly, then halves if packets are lost.</p>

<h2>Important protocols and ports</h2>
<table><tr><th>Protocol</th><th>Port</th><th>Use</th></tr>
<tr><td>HTTP / HTTPS</td><td>80 / 443</td><td>Websites</td></tr><tr><td>FTP</td><td>21</td><td>File transfer</td></tr>
<tr><td>SSH</td><td>22</td><td>Secure remote login</td></tr><tr><td>SMTP</td><td>25</td><td>Send email</td></tr>
<tr><td>DNS</td><td>53</td><td>Name → IP</td></tr><tr><td>POP3 / IMAP</td><td>110 / 143</td><td>Read email</td></tr></table>
<h3>HTTP basics</h3>
<ul><li>Methods: <b>GET</b> read, <b>POST</b> create, <b>PUT</b> replace, <b>DELETE</b> remove.</li>
<li>Status codes: <b>2xx</b> success, <b>3xx</b> redirect, <b>4xx</b> your mistake (404 Not Found, 403 Forbidden), <b>5xx</b> server's mistake.</li></ul>
<div class="tip"><b>DNS = the phone book.</b> You type google.com; DNS finds its IP. Order: your device → root server → .com server → Google's own server.</div>
<h3>What happens when you open a website?</h3>
<ol><li>DNS finds the IP. 2. TCP handshake (+ TLS for https). 3. Browser sends GET. 4. Server sends HTML. 5. Browser loads CSS/JS/images and draws the page.</li></ol>
`,

'Classes, Objects, Encapsulation and Abstraction': `
<h2>Class and object</h2>
<p>A <b>class</b> is a <b>blueprint</b> (design of a car). An <b>object</b> is a real thing built from it (your actual car). One class → many objects.</p>
<pre class="py">
class Dog:
    def __init__(self, name):
        self.name = name          # each dog has its own name
    def speak(self):
        return self.name + " says woof"

a = Dog("Bruno")
b = Dog("Tommy")
print(a.speak())
print(b.speak())
</pre>
<p>The 4 pillars of OOP: <b>Encapsulation, Abstraction, Inheritance, Polymorphism</b>. Easy trick: <b>"A PIE"</b> = Abstraction, Polymorphism, Inheritance, Encapsulation.</p>

<h2>Encapsulation = a medicine capsule</h2>
<p>Data and the code that uses it are packed together, and the data is <b>hidden</b>. You can't set your bank balance to a million directly; you must call <code>deposit()</code>, which checks the rules.</p>
<table><tr><th>Java access</th><th>Who can see it</th></tr>
<tr><td><b>private</b></td><td>Only the same class</td></tr><tr><td><b>default</b></td><td>Same package</td></tr>
<tr><td><b>protected</b></td><td>Same package + child classes</td></tr><tr><td><b>public</b></td><td>Everyone</td></tr></table>
<pre class="py">
class Account:
    def __init__(self):
        self.__balance = 0         # hidden (double underscore)
    def deposit(self, amt):
        if amt &gt; 0:
            self.__balance += amt
    def get_balance(self):
        return self.__balance

acc = Account()
acc.deposit(500)
acc.deposit(-100)                  # ignored - rule protects data
print(acc.get_balance())
</pre>

<h2>Abstraction = the car dashboard</h2>
<p>You press the accelerator without knowing how the engine works. Abstraction shows only <b>what is needed</b> and hides <b>how it works</b>. Done using abstract classes and interfaces.</p>
<div class="tip"><b>Difference:</b> Encapsulation hides <i>data</i>. Abstraction hides <i>complexity</i>.</div>

<h2>Constructor, static, this</h2>
<ul><li><b>Constructor:</b> runs automatically when you create an object. In Java/C++ it has the class name and <b>no return type</b>. (Python: <code>__init__</code>.)</li>
<li><b>static</b> member: one copy shared by <b>all</b> objects (like the school name shared by all students).</li>
<li><b><code>this</code></b> (Java/C++) or <b><code>self</code></b> (Python): "me, the current object".</li></ul>
`,

'Inheritance and Polymorphism': `
<h2>Inheritance = kids get parents' traits</h2>
<p>A child class gets everything from the parent class, and can add its own. <b>IS-A</b> test: a Dog <i>is an</i> Animal (OK). A Car <i>is not an</i> Engine (use HAS-A instead).</p>
<pre class="py">
class Animal:
    def eat(self):
        print("eating")

class Dog(Animal):          # Dog inherits from Animal
    def bark(self):
        print("woof")

d = Dog()
d.eat()      # inherited
d.bark()     # own
</pre>
<ul><li><b>Single:</b> one parent. <b>Multilevel:</b> A → B → C. <b>Hierarchical:</b> one parent, many kids. <b>Multiple:</b> one child, many parents.</li></ul>
<p><b>Diamond problem:</b> B and C both inherit A, and D inherits B and C. Which A does D get? Java avoids it (no multiple class inheritance, only interfaces). Python solves it with <b>MRO</b> order.</p>
<div class="tip"><b>Constructor order:</b> parent first, then child. (You build the foundation before the floor.)</div>
<p><b>HAS-A (composition):</b> a Car <i>has an</i> Engine. Prefer this when it is not truly IS-A.</p>

<h2>Polymorphism = one name, many behaviours</h2>
<p>The word "play" does different things for a guitar, a football and a video. Same name, different result.</p>
<table><tr><th>Compile-time</th><th>Runtime</th></tr>
<tr><td><b>Overloading</b>: same name, <i>different parameters</i>, in one class</td><td><b>Overriding</b>: child replaces the parent's method (same name and parameters)</td></tr>
<tr><td>Decided by the compiler</td><td>Decided while the program runs</td></tr></table>
<pre class="py">
class Animal:
    def sound(self):
        return "..."
class Dog(Animal):
    def sound(self):
        return "Woof"
class Cat(Animal):
    def sound(self):
        return "Meow"

for a in [Dog(), Cat(), Animal()]:
    print(a.sound())      # same call, different answers
</pre>
<div class="tip"><b>Remember:</b> OVERLOAD = change the <b>list</b> of parameters. OVERRIDE = <b>replace</b> the parent's version.</div>
<p>C++ needs the word <code>virtual</code> for runtime polymorphism. Java does it by default.</p>
`,

'Abstract Classes, Interfaces and Design Principles': `
<h2>Abstract class vs interface</h2>
<p><b>Abstract class</b> = a half-built template. Some methods are done, some are left for the child to fill. You <b>cannot create an object</b> of it directly.</p>
<p><b>Interface</b> = a pure promise: "any class that signs this must have these methods". Like a USB port: any device that fits the shape works.</p>
<table><tr><th></th><th>Abstract class</th><th>Interface</th></tr>
<tr><td>Has working code?</td><td>Yes</td><td>Mostly no</td></tr><tr><td>Has constructor?</td><td>Yes</td><td>No</td></tr>
<tr><td>A class can use...</td><td>only one</td><td>many</td></tr></table>
<pre class="py">
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, s):
        self.s = s
    def area(self):
        return self.s * self.s

print(Square(4).area())
# Shape() would give an error - it is abstract
</pre>

<h2>How classes relate</h2>
<ul><li><b>Association:</b> they just know each other (Teacher - Student).</li>
<li><b>Aggregation:</b> weak HAS-A. Part survives alone (Team and Player).</li>
<li><b>Composition:</b> strong HAS-A. Part dies with the whole (House and Room).</li></ul>
<p>Good design = <b>low coupling</b> (classes don't depend heavily on each other) and <b>high cohesion</b> (each class focuses on one job).</p>

<h2>SOLID, one line each</h2>
<ul><li><b>S</b> - one class, one job.</li><li><b>O</b> - open to adding, closed to editing old code.</li>
<li><b>L</b> - a child must work wherever the parent works.</li><li><b>I</b> - many small interfaces beat one giant one.</li>
<li><b>D</b> - depend on abstractions, not concrete classes.</li></ul>
<h2>Three design patterns</h2>
<ul><li><b>Singleton:</b> only one object ever (the app's settings).</li><li><b>Factory:</b> a method decides which object to build for you.</li>
<li><b>Observer:</b> like YouTube subscribers - when the channel posts, everyone gets notified.</li></ul>
<p><b>Shallow copy</b> copies the outer box only (inner items shared). <b>Deep copy</b> copies everything.</p>
`
};
