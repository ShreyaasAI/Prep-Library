BOOKS.push({
  id: 'cs', title: 'CS Fundamentals', short: 'CS Fundamentals',
  blurb: 'Operating Systems, DBMS, Computer Networks and OOP at a bachelor’s level. Mini test after every chapter, large test at the end.',
  chapters: [
  // ================= OPERATING SYSTEMS =================
  { part: 'Operating Systems', title: 'OS Basics, Processes and Threads', html: `
<h2>What an OS does</h2>
<p>An operating system sits between users/programs and the hardware. It manages the CPU, memory, storage and I/O devices, and gives programs a clean interface to them. The core part that always stays in memory is the <b>kernel</b>.</p>
<table><tr><th>Type</th><th>Idea</th></tr>
<tr><td>Batch</td><td>Jobs grouped and run one after another, no user interaction.</td></tr>
<tr><td>Multiprogramming</td><td>Several jobs in memory; when one waits for I/O the CPU runs another. Goal: keep CPU busy.</td></tr>
<tr><td>Multitasking / Time-sharing</td><td>CPU switches rapidly between jobs so each user feels the system is responsive.</td></tr>
<tr><td>Multiprocessing</td><td>More than one CPU/core sharing memory.</td></tr>
<tr><td>Real-time</td><td>Strict deadlines. <i>Hard</i> (missing a deadline = failure, e.g. airbag) vs <i>soft</i> (video streaming).</td></tr>
<tr><td>Distributed</td><td>Many networked machines appear as one system.</td></tr></table>
<p><b>Kernel designs:</b> monolithic (everything in kernel space, fast, e.g. Linux), microkernel (only essentials in kernel, rest as user services; more reliable), hybrid (Windows, macOS).</p>
<p><b>User mode vs kernel mode:</b> user programs run with limited privileges. To ask the kernel for something (open a file, create a process) they make a <b>system call</b>, which switches to kernel mode. Examples: <code>fork()</code>, <code>exec()</code>, <code>read()</code>, <code>write()</code>, <code>wait()</code>, <code>exit()</code>.</p>

<h2>Processes</h2>
<p>A <b>process</b> is a program in execution. A program is passive (a file); a process is active (has a program counter, registers, memory).</p>
<p>Memory layout of a process: <b>text</b> (code), <b>data</b> (globals), <b>heap</b> (dynamic memory, grows up), <b>stack</b> (function calls and locals, grows down).</p>
<p>The OS keeps a <b>Process Control Block (PCB)</b> for each process: PID, state, program counter, CPU registers, scheduling info, memory info, list of open files.</p>
<h3>Process states</h3>
<pre>New -> Ready -> Running -> Terminated
            ^       |
            |       v (I/O or event wait)
            +--- Waiting
Running -> Ready  happens on an interrupt / time-slice expiry (preemption)</pre>
<p><b>Context switch:</b> saving the state (PCB) of the running process and loading another's. It is pure overhead — no useful work is done during it.</p>
<p><b>Schedulers:</b> long-term (job scheduler; picks jobs to load into memory, controls the <i>degree of multiprogramming</i>), short-term (CPU scheduler; picks which ready process runs next, runs very often), medium-term (swaps processes out/in of memory). The <b>dispatcher</b> actually gives the CPU to the chosen process.</p>
<h3>fork()</h3>
<p><code>fork()</code> creates a child that is a copy of the parent. It returns <b>0 in the child</b> and the <b>child's PID in the parent</b> (negative on failure). If a program calls <code>fork()</code> n times in a row, there are <b>2<sup>n</sup></b> processes in total (2<sup>n</sup> − 1 children).</p>
<p><b>Zombie:</b> a child that has finished but whose parent has not yet called <code>wait()</code>, so its entry stays in the process table. <b>Orphan:</b> a child whose parent has finished; it is adopted by <code>init</code>/<code>systemd</code>.</p>
<h3>Inter-process communication (IPC)</h3>
<p>Two models: <b>shared memory</b> (fast, needs synchronization) and <b>message passing</b> (send/receive via kernel; pipes, message queues, sockets).</p>

<h2>Threads</h2>
<p>A thread is the smallest unit of CPU scheduling — a "lightweight process". Threads of one process <b>share</b> code, data (globals), heap and open files, but each has its <b>own</b> stack, registers and program counter.</p>
<table><tr><th></th><th>Process</th><th>Thread</th></tr>
<tr><td>Creation / switch cost</td><td>High</td><td>Low</td></tr>
<tr><td>Memory</td><td>Separate address space</td><td>Shares address space</td></tr>
<tr><td>Communication</td><td>Needs IPC</td><td>Through shared memory directly</td></tr>
<tr><td>Crash impact</td><td>Isolated</td><td>Can bring down the whole process</td></tr></table>
<p><b>User-level threads</b> are managed by a library (fast, but one blocking call blocks all). <b>Kernel-level threads</b> are managed by the OS. Mapping models: many-to-one, one-to-one (Linux, Windows), many-to-many.</p>
`, quiz: [
    ['Which of these is NOT shared among threads of the same process?', ['Code section', 'Global data', 'Stack', 'Open files'], 2, 'Each thread has its own stack, registers and program counter.'],
    ['A program calls fork() three times in sequence (no if-conditions). How many processes exist in total, including the original?', ['3', '6', '8', '7'], 2, 'Each fork doubles the count: 2^3 = 8.'],
    ['A process has finished execution but its entry is still in the process table because the parent has not called wait(). It is a:', ['Orphan process', 'Zombie process', 'Daemon process', 'Blocked process'], 1, 'That is the definition of a zombie.'],
    ['A process moves from Running to Ready when:', ['It requests I/O', 'Its time quantum expires (interrupt)', 'Its I/O completes', 'It calls exit()'], 1, 'Preemption by timer interrupt puts it back in the ready queue. Requesting I/O moves it to Waiting.'],
    ['Which scheduler controls the degree of multiprogramming?', ['Short-term scheduler', 'Long-term scheduler', 'Medium-term scheduler', 'Dispatcher'], 1, 'The long-term (job) scheduler decides how many processes are admitted into memory.'],
  ]},
  { part: 'Operating Systems', title: 'CPU Scheduling', html: `
<h2>Key terms</h2>
<ul>
<li><b>Arrival time (AT)</b>, <b>Burst time (BT)</b> — CPU time needed, <b>Completion time (CT)</b></li>
<li><b>Turnaround time</b> TAT = CT − AT</li>
<li><b>Waiting time</b> WT = TAT − BT</li>
<li><b>Response time</b> = time of first run − AT</li>
<li>Goals: maximise CPU utilisation and throughput; minimise TAT, WT and response time.</li>
</ul>
<p><b>Preemptive</b> scheduling can take the CPU away from a running process; <b>non-preemptive</b> lets it run until it blocks or finishes.</p>

<h2>Algorithms</h2>
<table><tr><th>Algorithm</th><th>Type</th><th>Notes</th></tr>
<tr><td>FCFS</td><td>Non-preemptive</td><td>Simple queue. Suffers from the <b>convoy effect</b> (short jobs stuck behind a long one).</td></tr>
<tr><td>SJF</td><td>Non-preemptive</td><td>Shortest burst first. Gives the <b>minimum average waiting time</b>. Needs burst-time prediction; long jobs may starve.</td></tr>
<tr><td>SRTF</td><td>Preemptive SJF</td><td>If a new process has shorter remaining time, it preempts.</td></tr>
<tr><td>Priority</td><td>Either</td><td>Highest priority first. Low-priority starvation is fixed with <b>aging</b> (slowly raise priority of waiting processes).</td></tr>
<tr><td>Round Robin</td><td>Preemptive</td><td>Each process gets a <b>time quantum</b>. Very large quantum ⇒ behaves like FCFS; very small ⇒ too many context switches. Good response time.</td></tr>
<tr><td>Multilevel queue</td><td>—</td><td>Separate queues (system, interactive, batch) with their own algorithms.</td></tr>
<tr><td>Multilevel feedback queue</td><td>—</td><td>Processes can move between queues based on behaviour. Most flexible.</td></tr></table>

<h2>Worked example</h2>
<p>P1 (AT 0, BT 5), P2 (AT 1, BT 3), P3 (AT 2, BT 1).</p>
<p><b>FCFS:</b> Gantt <code>P1 0–5 | P2 5–8 | P3 8–9</code>. TAT = 5, 7, 7. WT = 0, 4, 6. Average WT = 10/3 ≈ 3.33.</p>
<p><b>SJF (non-preemptive):</b> At t=0 only P1 is present so it runs to 5. Then the shortest is P3 (5–6), then P2 (6–9). TAT = 5, 8, 4 → WT = 0, 5, 3. Average WT = 8/3 ≈ 2.67.</p>
<p><b>Round Robin, q = 2:</b> P1 0–2, P2 2–4, P3 4–5, P1 5–7, P2 7–8, P1 8–9.</p>
<div class="note">Exam tip: always draw the Gantt chart first, then compute CT → TAT → WT.</div>
`, quiz: [
    ['Which algorithm gives the minimum average waiting time when all processes arrive together?', ['FCFS', 'SJF', 'Round Robin', 'Priority'], 1, 'SJF is provably optimal for average waiting time.'],
    ['The convoy effect is associated with:', ['Round Robin', 'FCFS', 'SRTF', 'Multilevel feedback queue'], 1, 'Short processes wait behind a long one in FCFS.'],
    ['P1, P2, P3 arrive at time 0 with bursts 24, 3, 3 and run FCFS in that order. Average waiting time?', ['3', '17', '13', '27'], 1, 'WT = 0, 24, 27 → 51/3 = 17.'],
    ['Same processes (bursts 24, 3, 3, all at time 0) with SJF. Average waiting time?', ['3', '6', '17', '9'], 0, 'Order P2, P3, P1 → WT = 0, 3, 6 → 9/3 = 3.'],
    ['If the time quantum in Round Robin is very large, RR behaves like:', ['SJF', 'FCFS', 'Priority', 'SRTF'], 1, 'Every process finishes within one quantum, in arrival order.'],
    ['Starvation in priority scheduling is solved by:', ['Aging', 'Paging', 'Thrashing', 'Swapping'], 0, 'Aging gradually increases the priority of waiting processes.'],
  ]},
  { part: 'Operating Systems', title: 'Synchronization and Deadlocks', html: `
<h2>Race conditions and critical sections</h2>
<p>A <b>race condition</b> happens when the result depends on the order in which processes/threads access shared data. The code that touches shared data is the <b>critical section (CS)</b>. A correct solution must provide:</p>
<ol><li><b>Mutual exclusion</b> — only one process in the CS at a time.</li>
<li><b>Progress</b> — if no one is in the CS, the choice of who enters next cannot be postponed forever.</li>
<li><b>Bounded waiting</b> — there is a limit on how many times others can enter before a waiting process gets its turn.</li></ol>
<p>Solutions: Peterson's algorithm (software, 2 processes), hardware instructions (test-and-set, compare-and-swap), mutex locks, semaphores, monitors.</p>

<h2>Semaphores</h2>
<p>An integer variable accessed only via two atomic operations:</p>
<pre>wait(S)   / P(S):  S = S - 1; if S &lt; 0, block the caller
signal(S) / V(S):  S = S + 1; if someone is blocked, wake one</pre>
<p><b>Binary semaphore</b> (0/1) works like a mutex. <b>Counting semaphore</b> tracks multiple identical resources. Final value after operations = initial − (#P) + (#V).</p>
<p><b>Mutex vs semaphore:</b> a mutex has an owner (only the locker can unlock); a semaphore is a signalling counter that any process can signal.</p>
<p>Classic problems: <b>Producer–Consumer</b> (bounded buffer; uses <code>mutex</code>, <code>empty</code>, <code>full</code>), <b>Readers–Writers</b>, <b>Dining Philosophers</b>.</p>

<h2>Deadlock</h2>
<p>A set of processes is deadlocked when each waits for a resource held by another. Four necessary conditions (Coffman) — <i>all</i> must hold:</p>
<ol><li><b>Mutual exclusion</b></li><li><b>Hold and wait</b></li><li><b>No preemption</b></li><li><b>Circular wait</b></li></ol>
<p><b>Resource allocation graph:</b> if every resource has a single instance, a cycle ⇒ deadlock. With multiple instances a cycle means deadlock is only <i>possible</i>.</p>
<h3>Handling deadlocks</h3>
<ul>
<li><b>Prevention:</b> break one condition, e.g. request all resources at once (no hold-and-wait), or number resources and request in increasing order (no circular wait).</li>
<li><b>Avoidance:</b> only grant requests that keep the system in a <b>safe state</b> — <b>Banker's algorithm</b>.</li>
<li><b>Detection and recovery:</b> let deadlocks happen, detect cycles, then kill or preempt processes.</li>
<li><b>Ignore</b> (ostrich approach) — used by most desktop OSs.</li></ul>
<h3>Banker's algorithm</h3>
<p><code>Need = Max − Allocation</code>. Repeatedly find a process whose Need ≤ Available, pretend it finishes and add its Allocation back to Available. If all can finish, that order is a <b>safe sequence</b>.</p>
<div class="note">Shortcut: n processes each need at most k units of one resource. Minimum units guaranteeing no deadlock = n(k − 1) + 1.</div>
<p><b>Starvation</b> = a process waits indefinitely while others progress (not necessarily a deadlock). <b>Livelock</b> = processes keep changing state but make no progress.</p>
`, quiz: [
    ['Which is NOT a necessary condition for deadlock?', ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'], 2, 'The condition is NO preemption.'],
    ['A counting semaphore is initialised to 7. Then 20 wait (P) and 15 signal (V) operations are performed. Final value?', ['2', '12', '-2', '0'], 0, '7 − 20 + 15 = 2.'],
    ["Banker's algorithm is used for deadlock:", ['Prevention', 'Avoidance', 'Detection', 'Recovery'], 1, 'It avoids unsafe states.'],
    ['"A process waiting to enter its critical section will get in after a limited number of other entries." This requirement is:', ['Mutual exclusion', 'Progress', 'Bounded waiting', 'Atomicity'], 2, 'Bounded waiting limits how long a process can be overtaken.'],
    ['3 processes each need at most 2 units of a resource. Minimum number of units that guarantees no deadlock?', ['3', '4', '5', '6'], 1, 'n(k−1)+1 = 3·1 + 1 = 4.'],
    ['Numbering all resource types and requesting them only in increasing order prevents:', ['Hold and wait', 'Circular wait', 'No preemption', 'Mutual exclusion'], 1, 'A cycle would need some process to request a lower-numbered resource.'],
  ]},
  { part: 'Operating Systems', title: 'Memory Management and Virtual Memory', html: `
<h2>Basics</h2>
<p>The CPU generates <b>logical (virtual) addresses</b>; the <b>MMU</b> translates them to <b>physical addresses</b>.</p>
<h3>Contiguous allocation</h3>
<p>Each process gets one continuous block. Placement strategies: <b>first fit</b> (first hole big enough, fast), <b>best fit</b> (smallest hole that fits), <b>worst fit</b> (largest hole).</p>
<p><b>Internal fragmentation:</b> wasted space <i>inside</i> an allocated block (fixed partitions, paging). <b>External fragmentation:</b> enough total free memory but not contiguous (variable partitions, segmentation). Fix for external: <b>compaction</b> or paging.</p>

<h2>Paging</h2>
<p>Logical memory is split into fixed-size <b>pages</b>, physical memory into <b>frames</b> of the same size. A <b>page table</b> maps page → frame. No external fragmentation; small internal fragmentation in the last page.</p>
<p>Logical address = (page number p, offset d). With a logical address of n bits and page size 2<sup>k</sup>: offset = k bits, page number = n − k bits.</p>
<pre>Example: 32-bit address, 4 KB pages (2^12)
offset = 12 bits, page number = 20 bits -> 2^20 pages</pre>
<p><b>TLB</b> (Translation Lookaside Buffer) is a small fast cache of page-table entries. With TLB time t, memory time m, hit ratio h (single-level table):</p>
<pre>EAT = h(t + m) + (1 - h)(t + 2m)</pre>
<p>Large page tables are handled with multi-level paging, hashed page tables or inverted page tables.</p>

<h2>Segmentation</h2>
<p>Memory divided into logical units of variable size (code, stack, heap…). Segment table holds <b>base</b> and <b>limit</b>. Matches the programmer's view but suffers external fragmentation.</p>

<h2>Virtual memory</h2>
<p>Lets a process run without being fully in RAM. <b>Demand paging</b> loads a page only when accessed. Accessing a page not in memory causes a <b>page fault</b>: the OS finds the page on disk, brings it into a free frame (replacing one if needed), updates the table and restarts the instruction.</p>
<h3>Page replacement</h3>
<table><tr><th>Algorithm</th><th>Rule</th><th>Notes</th></tr>
<tr><td>FIFO</td><td>Replace the oldest loaded page</td><td>Can show <b>Belady's anomaly</b> (more frames ⇒ more faults)</td></tr>
<tr><td>Optimal</td><td>Replace the page not used for the longest time in future</td><td>Fewest faults; impossible in practice (needs future). Used as a benchmark.</td></tr>
<tr><td>LRU</td><td>Replace the least recently used page</td><td>Good approximation of optimal; no Belady's anomaly</td></tr></table>
<p>FIFO, 3 frames, string <code>7 0 1 2 0 3 0 4</code>: faults at 7, 0, 1, 2, 3, 0, 4 → <b>7 faults</b> (only the second 0 is a hit).</p>
<p><b>Thrashing:</b> the system spends more time swapping pages than executing, usually because too many processes are loaded. CPU utilisation drops sharply. Fixes: working-set model, page-fault-frequency control, reduce degree of multiprogramming.</p>
`, quiz: [
    ["Belady's anomaly can occur in:", ['LRU', 'Optimal', 'FIFO', 'All stack algorithms'], 2, 'Only FIFO (not a stack algorithm) shows it.'],
    ['Pure paging suffers from:', ['External fragmentation only', 'Internal fragmentation only', 'Both internal and external fragmentation', 'Neither'], 1, 'Frames are fixed size, so only the last page of a process wastes space.'],
    ['Logical address is 32 bits and page size is 4 KB. How many bits form the page number?', ['12', '20', '22', '10'], 1, '4 KB = 2^12 → offset 12 bits → page number 32 − 12 = 20 bits.'],
    ['TLB hit ratio 80%, TLB access 20 ns, memory access 100 ns, single-level page table. Effective access time?', ['120 ns', '140 ns', '160 ns', '220 ns'], 1, '0.8(120) + 0.2(220) = 96 + 44 = 140 ns.'],
    ['Reference string 1,2,3,4,1,2,5,1,2,3,4,5 with 3 frames and FIFO. Page faults?', ['9', '10', '8', '12'], 0, 'Classic example: 9 faults with 3 frames (and 10 with 4 frames — Belady).'],
    ['Thrashing occurs when:', ['CPU is busy with many compute-bound processes', 'Processes spend more time paging than executing', 'The TLB is too large', 'Page size is too large'], 1, 'Too few frames per process → constant page faults.'],
  ]},
  { part: 'Operating Systems', title: 'File Systems and Disk Scheduling', html: `
<h2>Files and directories</h2>
<p>File attributes: name, type, size, location, protection, timestamps. Access methods: <b>sequential</b>, <b>direct (random)</b>, <b>indexed</b>.</p>
<p>Directory structures: single-level, two-level (per user), tree (most common), acyclic graph (allows shared files via links).</p>
<h3>Allocation methods</h3>
<table><tr><th>Method</th><th>Pros</th><th>Cons</th></tr>
<tr><td>Contiguous</td><td>Fast sequential and direct access</td><td>External fragmentation; hard to grow files</td></tr>
<tr><td>Linked</td><td>No external fragmentation; easy growth</td><td>No efficient direct access; pointer overhead; one broken link loses the rest</td></tr>
<tr><td>Indexed</td><td>Direct access, no external fragmentation</td><td>Index block overhead (UNIX <b>inode</b> uses direct + indirect pointers)</td></tr></table>
<p>Free-space management: bit vector (bitmap), linked free list, grouping, counting.</p>

<h2>Disk scheduling</h2>
<p>Disk access time = <b>seek time</b> (move head to track) + <b>rotational latency</b> + <b>transfer time</b>. Scheduling tries to reduce total seek (head movement).</p>
<table><tr><th>Algorithm</th><th>How it works</th></tr>
<tr><td>FCFS</td><td>In request order. Fair, but lots of movement.</td></tr>
<tr><td>SSTF</td><td>Nearest request next. Less movement but can <b>starve</b> far requests.</td></tr>
<tr><td>SCAN (elevator)</td><td>Move in one direction to the end of the disk serving requests, then reverse.</td></tr>
<tr><td>C-SCAN</td><td>Serve in one direction only; jump back to the start. More uniform wait time.</td></tr>
<tr><td>LOOK / C-LOOK</td><td>Like SCAN / C-SCAN but turn around at the last request instead of the disk end.</td></tr></table>
<p><b>Example:</b> head at 50, requests 82, 170, 43, 140, 24, 16, 190.</p>
<pre>FCFS: 50→82→170→43→140→24→16→190
      32+88+127+97+116+8+174 = 642
SSTF: 50→43→24→16→82→140→170→190
      7+19+8+66+58+30+20 = 208</pre>

<h2>RAID (quick view)</h2>
<p>RAID 0: striping (speed, no redundancy). RAID 1: mirroring. RAID 5: striping with distributed parity (survives one disk failure). RAID 10: mirror + stripe.</p>
`, quiz: [
    ['Which disk scheduling algorithm can cause starvation?', ['FCFS', 'SSTF', 'C-SCAN', 'C-LOOK'], 1, 'Requests far from the head can wait forever if new nearby requests keep arriving.'],
    ['The "elevator algorithm" is another name for:', ['SSTF', 'SCAN', 'FCFS', 'C-LOOK'], 1, 'The head sweeps up and down like an elevator.'],
    ['Head at 53; queue 98, 183, 37, 122, 14, 124, 65, 67. Total head movement with FCFS?', ['640', '236', '208', '299'], 0, '45+85+146+85+108+110+59+2 = 640. (SSTF would give 236.)'],
    ['Which allocation method does NOT support efficient direct access?', ['Contiguous', 'Linked', 'Indexed', 'Inode-based'], 1, 'To reach block k you must follow k pointers.'],
    ['Which RAID level provides pure mirroring?', ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 3'], 1, 'RAID 1 keeps an exact copy on another disk.'],
  ]},

  // ================= DBMS =================
  { part: 'DBMS', title: 'DBMS Basics, ER Model and Keys', html: `
<h2>Why a DBMS?</h2>
<p>Compared with plain files, a DBMS reduces redundancy and inconsistency, supports concurrent access, recovery after crashes, security and integrity constraints, and a query language.</p>
<h3>Three-schema architecture</h3>
<p><b>External</b> (user views) → <b>Conceptual</b> (logical structure of the whole DB) → <b>Internal</b> (physical storage).</p>
<ul><li><b>Logical data independence:</b> change the conceptual schema without changing external views.</li>
<li><b>Physical data independence:</b> change storage without changing the conceptual schema. (Easier to achieve.)</li></ul>
<p>Languages: <b>DDL</b> (CREATE, ALTER, DROP, TRUNCATE), <b>DML</b> (SELECT, INSERT, UPDATE, DELETE), <b>DCL</b> (GRANT, REVOKE), <b>TCL</b> (COMMIT, ROLLBACK, SAVEPOINT).</p>

<h2>ER model</h2>
<table><tr><th>Concept</th><th>Notation</th></tr>
<tr><td>Entity set</td><td>Rectangle</td></tr>
<tr><td>Weak entity set</td><td>Double rectangle (identified through an owner; has a partial key, dashed underline)</td></tr>
<tr><td>Attribute</td><td>Ellipse; key attribute underlined</td></tr>
<tr><td>Multivalued attribute</td><td>Double ellipse</td></tr>
<tr><td>Derived attribute</td><td>Dashed ellipse (e.g. age from DOB)</td></tr>
<tr><td>Relationship</td><td>Diamond; identifying relationship = double diamond</td></tr></table>
<p><b>Cardinality:</b> 1:1, 1:N, M:N. <b>Participation:</b> total (double line, every entity must participate) or partial.</p>
<p><b>ER → tables:</b> each strong entity becomes a table; a 1:N relationship is handled by a foreign key on the N side; an M:N relationship needs its <b>own table</b> holding both keys. So two entities with an M:N relationship need at least 3 tables.</p>

<h2>Keys</h2>
<ul>
<li><b>Super key:</b> any set of attributes that uniquely identifies a row.</li>
<li><b>Candidate key:</b> a <i>minimal</i> super key (no attribute can be removed).</li>
<li><b>Primary key:</b> the candidate key chosen by the designer. Cannot be NULL.</li>
<li><b>Alternate key:</b> candidate keys not chosen as primary.</li>
<li><b>Composite key:</b> key with more than one attribute.</li>
<li><b>Foreign key:</b> attribute referring to the primary key of another (or the same) table.</li></ul>
<div class="note">If a relation has n attributes and a single candidate key made of 1 attribute, the number of super keys = 2<sup>n−1</sup> (that key plus any subset of the rest).</div>
`, quiz: [
    ['A minimal super key is called a:', ['Primary key', 'Candidate key', 'Foreign key', 'Composite key'], 1, 'Every candidate key is a minimal super key; the primary key is just one chosen candidate key.'],
    ['A weak entity set is drawn in an ER diagram as a:', ['Dashed ellipse', 'Double rectangle', 'Diamond', 'Double ellipse'], 1, 'Double ellipse = multivalued attribute; dashed ellipse = derived attribute.'],
    ['Changing the conceptual schema without changing external schemas is:', ['Physical data independence', 'Logical data independence', 'Data abstraction', 'Normalization'], 1, ''],
    ['R(A, B, C, D) has A as its only candidate key. How many super keys does R have?', ['4', '8', '16', '7'], 1, 'A plus any subset of {B, C, D}: 2^3 = 8.'],
    ['GRANT and REVOKE belong to:', ['DDL', 'DML', 'DCL', 'TCL'], 2, 'Data Control Language.'],
    ['Minimum number of tables needed for two entity sets with an M:N relationship between them?', ['1', '2', '3', '4'], 2, 'One per entity and one for the relationship.'],
  ]},
  { part: 'DBMS', title: 'Relational Model and SQL', html: `
<h2>Relational model</h2>
<p>A <b>relation</b> is a table; a <b>tuple</b> is a row; an <b>attribute</b> is a column; a <b>domain</b> is the set of allowed values. <b>Degree</b> = number of columns, <b>cardinality</b> = number of rows.</p>
<p>Integrity constraints: <b>domain</b>, <b>entity integrity</b> (primary key not NULL), <b>referential integrity</b> (foreign key must match an existing key or be NULL).</p>
<h3>Relational algebra</h3>
<table><tr><th>Op</th><th>Meaning</th></tr>
<tr><td>σ (select)</td><td>Filter rows</td></tr><tr><td>π (project)</td><td>Pick columns (removes duplicates)</td></tr>
<tr><td>∪, −, ∩</td><td>Set operations (union-compatible relations)</td></tr>
<tr><td>× (Cartesian product)</td><td>m rows × n rows = m·n rows</td></tr>
<tr><td>⋈ (join)</td><td>Natural join matches on common attribute names</td></tr>
<tr><td>÷ (division)</td><td>"for all" queries</td></tr></table>

<h2>SQL essentials</h2>
<pre>SELECT dept, AVG(salary) AS avg_sal
FROM employee
WHERE joined_year &gt;= 2020
GROUP BY dept
HAVING COUNT(*) &gt; 2
ORDER BY avg_sal DESC;</pre>
<p><b>Logical execution order:</b> FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. That is why WHERE cannot use aggregates — use HAVING.</p>
<p><b>Aggregates:</b> COUNT, SUM, AVG, MIN, MAX. <code>COUNT(*)</code> counts all rows; <code>COUNT(col)</code> skips NULLs. Aggregates other than COUNT(*) ignore NULLs.</p>
<h3>Joins</h3>
<ul><li><b>INNER JOIN:</b> only matching rows.</li>
<li><b>LEFT JOIN:</b> all rows of left table, NULLs where no match on the right.</li>
<li><b>RIGHT JOIN</b>, <b>FULL OUTER JOIN</b>, <b>CROSS JOIN</b> (Cartesian product), <b>SELF JOIN</b> (table joined with itself, e.g. employee–manager).</li></ul>
<h3>DELETE vs TRUNCATE vs DROP</h3>
<table><tr><th></th><th>DELETE</th><th>TRUNCATE</th><th>DROP</th></tr>
<tr><td>Type</td><td>DML</td><td>DDL</td><td>DDL</td></tr>
<tr><td>Removes</td><td>Selected rows (WHERE allowed)</td><td>All rows, keeps structure</td><td>Rows + table structure</td></tr>
<tr><td>Rollback</td><td>Yes</td><td>Usually no</td><td>No</td></tr></table>
<h3>Common interview queries</h3>
<pre>-- Second highest salary
SELECT MAX(salary) FROM emp
WHERE salary &lt; (SELECT MAX(salary) FROM emp);

-- Nth highest (MySQL style)
SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET N-1;

-- Duplicate emails
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) &gt; 1;</pre>
<p><b>Constraints:</b> NOT NULL, UNIQUE (allows one/more NULLs depending on DB), PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT. A <b>view</b> is a stored query acting as a virtual table. A <b>correlated subquery</b> refers to the outer query and runs once per outer row.</p>
`, quiz: [
    ['Which clause filters groups after aggregation?', ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], 1, ''],
    ['Table A has 4 rows and table B has 5 rows. How many rows does A CROSS JOIN B return?', ['9', '20', '4', '5'], 1, '4 × 5 = 20.'],
    ['Column x of table T has values 1, NULL, 3, NULL, 5. What do COUNT(x) and COUNT(*) return?', ['5, 5', '3, 5', '3, 3', '5, 3'], 1, 'COUNT(x) ignores NULLs.'],
    ['Which command removes all rows but keeps the table structure, and usually cannot be rolled back?', ['DELETE', 'DROP', 'TRUNCATE', 'ALTER'], 2, ''],
    ['What does this query return?', ['The highest salary', 'The second highest distinct salary', 'The lowest salary', 'An error'], 1, 'The largest salary strictly below the maximum.', 'SELECT MAX(salary) FROM emp\nWHERE salary < (SELECT MAX(salary) FROM emp);'],
    ['The relational algebra operation that selects columns is:', ['Selection (σ)', 'Projection (π)', 'Join', 'Union'], 1, 'Selection filters rows; projection picks columns.'],
    ['A has 3 rows, B has many rows. Exactly one row of A has exactly one match in B; the others have none. How many rows does A LEFT JOIN B return?', ['1', '3', '4', '0'], 1, 'All 3 rows of A appear; two of them with NULLs on the B side.'],
  ]},
  { part: 'DBMS', title: 'Functional Dependencies and Normalization', html: `
<h2>Why normalize?</h2>
<p>Redundant data causes <b>anomalies</b>: insertion (can't add data without other data), deletion (deleting a row loses other facts), update (same fact stored many times, must change all copies).</p>
<h2>Functional dependency</h2>
<p><code>X → Y</code> means: if two rows agree on X they agree on Y. <b>Armstrong's axioms:</b> reflexivity (if Y ⊆ X then X → Y), augmentation (X → Y ⇒ XZ → YZ), transitivity (X → Y, Y → Z ⇒ X → Z). Derived rules: union, decomposition, pseudo-transitivity.</p>
<h3>Attribute closure X⁺</h3>
<p>Start with X, keep adding the right side of any FD whose left side is already inside. If X⁺ contains all attributes, X is a super key.</p>
<pre>R(A,B,C,D,E), FDs: A→B, B→C, C→D, D→E
B+ = {B, C, D, E}      A+ = {A,B,C,D,E}  → A is a key</pre>
<p><b>Finding candidate keys quickly:</b> attributes that never appear on any right side must be in every key. Start with them, then add attributes until the closure is complete.</p>
<p><b>Prime attribute</b> = part of some candidate key. Non-prime = not part of any.</p>

<h2>Normal forms</h2>
<table><tr><th>NF</th><th>Rule</th></tr>
<tr><td>1NF</td><td>All values atomic (no repeating groups / lists in a cell).</td></tr>
<tr><td>2NF</td><td>1NF + no <b>partial dependency</b>: no non-prime attribute depends on a proper part of a candidate key. (Only an issue with composite keys.)</td></tr>
<tr><td>3NF</td><td>2NF + no <b>transitive dependency</b>. Formally, for every X → Y: X is a super key <b>or</b> Y is prime.</td></tr>
<tr><td>BCNF</td><td>For every non-trivial X → Y, X is a super key.</td></tr></table>
<p>BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF (every BCNF relation is also 3NF, etc.).</p>
<p><b>Example:</b> R(A,B,C,D), A→B, B→C, C→D. Key is A (single attribute, so no partial dependency) → 2NF. B→C has B not a super key and C non-prime → not 3NF. Highest NF = <b>2NF</b>.</p>
<h3>Decomposition properties</h3>
<ul><li><b>Lossless join:</b> R → R1, R2 is lossless if the common attributes form a key of R1 or R2.</li>
<li><b>Dependency preserving:</b> every FD can be checked within a single decomposed table.</li>
<li>3NF decomposition can always be both lossless and dependency preserving; BCNF is always lossless but may <b>not</b> preserve dependencies.</li></ul>
`, quiz: [
    ['R(A, B, C, D), FDs: AB → C, C → D. Candidate key is AB. Highest normal form?', ['1NF', '2NF', '3NF', 'BCNF'], 1, 'No partial dependency, but C → D is transitive with D non-prime → 2NF.'],
    ['R(A, B, C), FDs: AB → C, C → B. Highest normal form?', ['1NF', '2NF', '3NF', 'BCNF'], 2, 'Keys are AB and AC, so every attribute is prime. C → B violates BCNF (C not a super key) but B is prime, so 3NF holds.'],
    ['R(A, B, C, D, E), FDs: A → B, B → C, C → D, D → E. Closure of B?', ['{B, C}', '{B, C, D, E}', '{A, B, C, D, E}', '{B, C, D}'], 1, 'B → C → D → E.'],
    ['A partial dependency violates:', ['1NF', '2NF', '3NF only', 'BCNF only'], 1, '2NF forbids non-prime attributes depending on part of a key.'],
    ['Which normal form can always be reached with a decomposition that is both lossless and dependency preserving?', ['BCNF', '3NF', '4NF', '5NF'], 1, ''],
    ['R(A, B, C, D), FDs: AB → CD, D → A. Candidate keys?', ['AB only', 'AB and BD', 'BD only', 'AB, BD and CD'], 1, 'B never appears on a right side. AB+ = all; BD+ = BDA → all. CD lacks B.'],
  ]},
  { part: 'DBMS', title: 'Transactions, Concurrency and Indexing', html: `
<h2>Transactions and ACID</h2>
<ul><li><b>Atomicity:</b> all or nothing (undo on failure).</li>
<li><b>Consistency:</b> a transaction takes the DB from one valid state to another.</li>
<li><b>Isolation:</b> concurrent transactions do not see each other's partial work.</li>
<li><b>Durability:</b> committed changes survive crashes (logs).</li></ul>
<p>States: Active → Partially committed → Committed, or Active → Failed → Aborted.</p>

<h2>Schedules and serializability</h2>
<p>A <b>serial</b> schedule runs transactions one after another. A concurrent schedule is <b>serializable</b> if it gives the same result as some serial schedule.</p>
<p>Two operations <b>conflict</b> if they are from different transactions, on the same data item, and at least one is a write (R-W, W-R, W-W).</p>
<p><b>Conflict serializability test:</b> draw a precedence graph (edge Ti → Tj when Ti's conflicting op comes first). Schedule is conflict serializable <b>iff the graph is acyclic</b>; a topological order gives the equivalent serial order.</p>
<pre>S: R1(X)  W2(X)  W1(X)
R1(X) before W2(X): T1 → T2
W2(X) before W1(X): T2 → T1   → cycle → NOT conflict serializable</pre>
<p><b>Recoverable:</b> a transaction commits only after every transaction it read from has committed. <b>Cascadeless:</b> transactions only read committed data (avoids cascading rollback).</p>
<h3>Concurrency problems</h3>
<table><tr><th>Problem</th><th>Meaning</th></tr>
<tr><td>Dirty read</td><td>Reading uncommitted data of another transaction</td></tr>
<tr><td>Lost update</td><td>Two writes, one overwrites the other</td></tr>
<tr><td>Unrepeatable read</td><td>Same row read twice gives different values</td></tr>
<tr><td>Phantom read</td><td>Re-running a query returns new rows</td></tr></table>
<p><b>Isolation levels:</b> Read Uncommitted (allows dirty reads) → Read Committed (no dirty reads) → Repeatable Read (no unrepeatable reads) → Serializable (no phantoms).</p>
<h3>Concurrency control</h3>
<ul><li><b>Locks:</b> shared (S, for read) and exclusive (X, for write).</li>
<li><b>Two-Phase Locking (2PL):</b> growing phase (only acquire) then shrinking phase (only release). Guarantees conflict serializability but <b>not</b> freedom from deadlock. <b>Strict 2PL</b> holds X-locks until commit → cascadeless.</li>
<li><b>Timestamp ordering:</b> older transactions get priority; no deadlocks.</li></ul>
<p><b>Recovery:</b> write-ahead logging (log before data), undo/redo, checkpoints.</p>

<h2>Indexing</h2>
<ul><li><b>Primary / clustered index:</b> data file is ordered on the index key (only one per table).</li>
<li><b>Secondary / non-clustered:</b> separate structure pointing to rows; many allowed.</li>
<li><b>Dense index:</b> entry for every search-key value. <b>Sparse:</b> entries for some (e.g. one per block).</li>
<li><b>B-tree:</b> balanced, keys and data in all nodes. <b>B+ tree:</b> data only in leaves, leaves linked → great for range queries; used by most DBs.</li>
<li><b>Hash index:</b> fast equality lookups, useless for ranges.</li></ul>
`, quiz: [
    ['Which ACID property ensures committed changes survive a crash?', ['Atomicity', 'Consistency', 'Isolation', 'Durability'], 3, ''],
    ['A schedule is conflict serializable iff its precedence graph is:', ['Connected', 'Acyclic', 'Complete', 'Cyclic'], 1, ''],
    ['Reading data written by a transaction that has not yet committed is a:', ['Lost update', 'Dirty read', 'Phantom read', 'Unrepeatable read'], 1, ''],
    ['Basic two-phase locking guarantees:', ['Freedom from deadlock', 'Conflict serializability', 'Cascadeless schedules', 'No starvation'], 1, 'Deadlocks can still happen; strict 2PL is needed for cascadeless.'],
    ['Why are B+ trees preferred over B trees for range queries?', ['They are always shorter', 'All keys are in leaves and leaves are linked', 'They never split', 'They store data in internal nodes'], 1, ''],
    ['Two operations conflict when:', ['Both read the same item', 'They belong to the same transaction', 'They are from different transactions, on the same item, and at least one writes', 'Both write different items'], 2, ''],
  ]},

  // ================= NETWORKS =================
  { part: 'Computer Networks', title: 'Network Models, Topologies and Devices', html: `
<h2>Basics</h2>
<p>Network types by size: <b>PAN</b> (Bluetooth), <b>LAN</b> (office), <b>MAN</b> (city), <b>WAN</b> (internet).</p>
<p><b>Topologies:</b> bus (single cable), star (central hub/switch — most common), ring, mesh (every node connected; a full mesh of n nodes needs n(n−1)/2 links), tree, hybrid.</p>
<p><b>Transmission modes:</b> simplex (one way, keyboard), half-duplex (both ways, one at a time, walkie-talkie), full-duplex (both at once, phone).</p>
<p><b>Switching:</b> circuit switching (dedicated path, telephone), packet switching (data split into packets routed independently, internet), message switching.</p>

<h2>OSI model (7 layers)</h2>
<table><tr><th>#</th><th>Layer</th><th>Job</th><th>PDU</th><th>Examples</th></tr>
<tr><td>7</td><td>Application</td><td>Network services to user apps</td><td>Data</td><td>HTTP, FTP, SMTP, DNS</td></tr>
<tr><td>6</td><td>Presentation</td><td>Translation, encryption, compression</td><td>Data</td><td>SSL/TLS, JPEG</td></tr>
<tr><td>5</td><td>Session</td><td>Set up / manage / end sessions, checkpoints</td><td>Data</td><td>RPC, NetBIOS</td></tr>
<tr><td>4</td><td>Transport</td><td>Process-to-process delivery, reliability, flow control</td><td>Segment</td><td>TCP, UDP</td></tr>
<tr><td>3</td><td>Network</td><td>Logical addressing, routing</td><td>Packet</td><td>IP, ICMP</td></tr>
<tr><td>2</td><td>Data Link</td><td>Framing, MAC addressing, error detection, hop-to-hop</td><td>Frame</td><td>Ethernet, PPP</td></tr>
<tr><td>1</td><td>Physical</td><td>Bits over the medium</td><td>Bit</td><td>Cables, signals</td></tr></table>
<p>Mnemonic (top-down): <i>All People Seem To Need Data Processing</i>.</p>
<p><b>TCP/IP model</b> (4 layers): Application (OSI 5–7), Transport, Internet, Network Access (OSI 1–2).</p>

<h2>Devices</h2>
<table><tr><th>Device</th><th>Layer</th><th>Notes</th></tr>
<tr><td>Hub / Repeater</td><td>1</td><td>Repeats bits to all ports. One collision domain.</td></tr>
<tr><td>Switch / Bridge</td><td>2</td><td>Forwards frames by MAC address. Each port is its own collision domain; one broadcast domain.</td></tr>
<tr><td>Router</td><td>3</td><td>Forwards packets by IP. Separates broadcast domains.</td></tr>
<tr><td>Gateway</td><td>All</td><td>Connects networks using different protocols.</td></tr></table>
`, quiz: [
    ['A router operates at which OSI layer?', ['Data Link', 'Network', 'Transport', 'Physical'], 1, ''],
    ['Encryption and compression are responsibilities of which OSI layer?', ['Session', 'Presentation', 'Application', 'Transport'], 1, ''],
    ['How many links are needed for a fully connected mesh of 6 devices?', ['12', '15', '30', '36'], 1, 'n(n−1)/2 = 6·5/2 = 15.'],
    ['The PDU at the transport layer (TCP) is called a:', ['Frame', 'Packet', 'Segment', 'Bit'], 2, ''],
    ['Which device breaks collision domains but not broadcast domains?', ['Hub', 'Switch', 'Router', 'Repeater'], 1, 'Routers break both; hubs break neither.'],
  ]},
  { part: 'Computer Networks', title: 'Data Link and Network Layer (IP, Subnetting, Routing)', html: `
<h2>Data link layer</h2>
<p><b>Error detection:</b> parity bit, checksum, <b>CRC</b> (polynomial division, most used). <b>Error correction:</b> Hamming code.</p>
<p><b>Flow control:</b></p>
<ul><li><b>Stop-and-wait:</b> send one frame, wait for ACK.</li>
<li><b>Go-Back-N:</b> sender window up to 2<sup>m</sup> − 1 (m-bit sequence numbers); on error, resend from the lost frame onward.</li>
<li><b>Selective Repeat:</b> window up to 2<sup>m−1</sup>; only the lost frame is resent.</li></ul>
<p><b>Medium access:</b> Pure ALOHA (max efficiency 18.4%), Slotted ALOHA (36.8%), <b>CSMA/CD</b> (Ethernet, detect collisions), <b>CSMA/CA</b> (Wi-Fi, avoid collisions).</p>
<p><b>MAC address:</b> 48-bit hardware address. <b>ARP</b> finds the MAC for a known IP; <b>RARP</b> the reverse.</p>

<h2>IPv4 addressing</h2>
<p>32 bits written as four octets (e.g. 192.168.1.10).</p>
<table><tr><th>Class</th><th>First octet</th><th>Default mask</th></tr>
<tr><td>A</td><td>1–126</td><td>/8</td></tr><tr><td>B</td><td>128–191</td><td>/16</td></tr>
<tr><td>C</td><td>192–223</td><td>/24</td></tr><tr><td>D</td><td>224–239</td><td>Multicast</td></tr><tr><td>E</td><td>240–255</td><td>Reserved</td></tr></table>
<p>127.x.x.x is loopback. <b>Private ranges:</b> 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 (translated to public IPs by <b>NAT</b>).</p>
<h3>Subnetting with CIDR</h3>
<p>For prefix /n: host bits = 32 − n, total addresses = 2<sup>32−n</sup>, <b>usable hosts = 2<sup>32−n</sup> − 2</b> (network and broadcast addresses excluded).</p>
<pre>192.168.1.0/26  -> block size 64, 62 usable hosts
Subnets: .0-.63   .64-.127   .128-.191   .192-.255
For 192.168.1.70/26: network .64, broadcast .127, hosts .65-.126</pre>
<p>Mask cheat sheet: /24 = 255.255.255.0, /25 = .128, /26 = .192, /27 = .224, /28 = .240, /29 = .248, /30 = .252.</p>
<p>Other protocols: <b>DHCP</b> assigns IPs automatically, <b>ICMP</b> carries errors and ping. <b>IPv6</b> uses 128-bit addresses.</p>

<h2>Routing</h2>
<table><tr><th>Type</th><th>Algorithm</th><th>Protocol</th></tr>
<tr><td>Distance vector</td><td>Bellman-Ford; share tables with neighbours. Problem: <b>count-to-infinity</b></td><td>RIP (hop count, max 15)</td></tr>
<tr><td>Link state</td><td>Dijkstra; each router knows full topology</td><td>OSPF</td></tr>
<tr><td>Path vector</td><td>Between autonomous systems</td><td>BGP</td></tr></table>
`, quiz: [
    ['How many usable hosts are in a /27 subnet?', ['32', '30', '62', '14'], 1, '2^5 − 2 = 30.'],
    ['The IP address 172.16.5.10 belongs to which class?', ['A', 'B', 'C', 'D'], 1, 'First octet 172 is in 128–191.'],
    ['Broadcast address of the subnet containing 192.168.10.64/26?', ['192.168.10.127', '192.168.10.255', '192.168.10.63', '192.168.10.128'], 0, 'Block size 64: 64–127.'],
    ['Which protocol maps an IP address to a MAC address?', ['RARP', 'ARP', 'DNS', 'DHCP'], 1, ''],
    ['OSPF is a:', ['Distance vector protocol', 'Link state protocol', 'Path vector protocol', 'Transport protocol'], 1, ''],
    ['Go-Back-N with 3-bit sequence numbers: maximum sender window size?', ['8', '7', '4', '3'], 1, '2^3 − 1 = 7. (Selective Repeat would be 4.)'],
  ]},
  { part: 'Computer Networks', title: 'Transport and Application Layer', html: `
<h2>Transport layer</h2>
<p>Delivers data <b>process to process</b> using <b>port numbers</b> (0–1023 well-known). Socket = IP + port.</p>
<table><tr><th></th><th>TCP</th><th>UDP</th></tr>
<tr><td>Connection</td><td>Connection-oriented</td><td>Connectionless</td></tr>
<tr><td>Reliability</td><td>Reliable, ordered, retransmits</td><td>Best effort, no ordering</td></tr>
<tr><td>Header</td><td>20–60 bytes</td><td>8 bytes</td></tr>
<tr><td>Control</td><td>Flow + congestion control</td><td>None</td></tr>
<tr><td>Used by</td><td>HTTP, FTP, SMTP, SSH</td><td>DNS, DHCP, VoIP, video streaming, games</td></tr></table>
<h3>TCP connection</h3>
<p><b>3-way handshake:</b> client SYN → server SYN-ACK → client ACK. <b>Termination:</b> FIN, ACK, FIN, ACK (4 steps).</p>
<p><b>Flow control:</b> sliding window based on receiver's advertised window. <b>Congestion control:</b> <i>slow start</i> (cwnd doubles each RTT until threshold), <i>congestion avoidance</i> (linear increase), on loss: multiplicative decrease (AIMD), fast retransmit after 3 duplicate ACKs.</p>

<h2>Application layer</h2>
<table><tr><th>Protocol</th><th>Port</th><th>Purpose</th></tr>
<tr><td>HTTP / HTTPS</td><td>80 / 443</td><td>Web</td></tr><tr><td>FTP</td><td>20 (data), 21 (control)</td><td>File transfer</td></tr>
<tr><td>SSH / Telnet</td><td>22 / 23</td><td>Remote login</td></tr><tr><td>SMTP</td><td>25</td><td>Send email</td></tr>
<tr><td>DNS</td><td>53 (mostly UDP)</td><td>Name → IP</td></tr><tr><td>DHCP</td><td>67/68 (UDP)</td><td>Assign IPs</td></tr>
<tr><td>POP3 / IMAP</td><td>110 / 143</td><td>Retrieve email (IMAP keeps mail on server and syncs)</td></tr></table>
<h3>HTTP</h3>
<p>Stateless request/response protocol (state kept with cookies, sessions, tokens). Methods: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE. GET, PUT and DELETE are idempotent; POST is not.</p>
<p>Status codes: <b>2xx</b> success (200 OK, 201 Created), <b>3xx</b> redirect (301 Moved Permanently, 304 Not Modified), <b>4xx</b> client error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found), <b>5xx</b> server error (500, 503).</p>
<p><b>HTTPS</b> = HTTP over TLS: encryption, integrity and server authentication via certificates.</p>
<h3>DNS</h3>
<p>Resolves names hierarchically: resolver → root server → TLD server (.com) → authoritative server. Records: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (name server).</p>
<h3>What happens when you type a URL?</h3>
<ol><li>Browser checks cache, then DNS resolves the domain to an IP.</li><li>TCP 3-way handshake (and TLS handshake for HTTPS).</li>
<li>Browser sends an HTTP request; server responds with HTML.</li><li>Browser parses HTML, fetches CSS/JS/images, renders the page.</li></ol>
`, quiz: [
    ['DNS queries normally use:', ['TCP port 80', 'UDP port 53', 'UDP port 67', 'TCP port 25'], 1, ''],
    ['Which of these is NOT provided by UDP?', ['Port numbers', 'Checksum', 'Reliable delivery', 'Multiplexing'], 2, ''],
    ['During TCP slow start, the congestion window:', ['Increases linearly', 'Doubles every RTT', 'Stays constant', 'Halves every RTT'], 1, 'Exponential growth until the threshold.'],
    ['HTTP status 404 means:', ['Server error', 'Not found', 'Forbidden', 'Moved permanently'], 1, ''],
    ['Which protocol retrieves email while keeping it on the server and syncing folders across devices?', ['SMTP', 'POP3', 'IMAP', 'SNMP'], 2, ''],
    ['Correct order of the TCP 3-way handshake:', ['SYN, ACK, SYN-ACK', 'SYN, SYN-ACK, ACK', 'SYN-ACK, SYN, ACK', 'ACK, SYN, FIN'], 1, ''],
  ]},

  // ================= OOP =================
  { part: 'Object-Oriented Programming', title: 'Classes, Objects, Encapsulation and Abstraction', html: `
<h2>Procedural vs object-oriented</h2>
<p>Procedural code is organised around functions acting on data. OOP bundles data and behaviour into <b>objects</b>, which makes large programs easier to model, reuse and maintain.</p>
<p>A <b>class</b> is a blueprint; an <b>object</b> is an instance of it with its own state. Four pillars: <b>Encapsulation, Abstraction, Inheritance, Polymorphism</b>.</p>

<h2>Encapsulation</h2>
<p>Bundling data and the methods that operate on it, and restricting direct access to the data (data hiding). Access goes through methods (getters/setters) that can validate input.</p>
<table><tr><th>Modifier (Java)</th><th>Same class</th><th>Same package</th><th>Subclass</th><th>Everywhere</th></tr>
<tr><td>private</td><td>✓</td><td></td><td></td><td></td></tr>
<tr><td>default (none)</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>protected</td><td>✓</td><td>✓</td><td>✓</td><td></td></tr>
<tr><td>public</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table>
<pre>class Account {
    private double balance;              // hidden
    public void deposit(double amt) {
        if (amt &gt; 0) balance += amt;     // controlled access
    }
    public double getBalance() { return balance; }
}</pre>
<p>Python has no enforced private; by convention <code>_x</code> is "internal" and <code>__x</code> gets <b>name-mangled</b> to <code>_ClassName__x</code>.</p>

<h2>Abstraction</h2>
<p>Showing only essential features and hiding implementation details. You call <code>list.sort()</code> without knowing the algorithm. Achieved with <b>abstract classes</b> and <b>interfaces</b>. Encapsulation is about <i>hiding data</i>; abstraction is about <i>hiding complexity</i>.</p>

<h2>Constructors and destructors</h2>
<ul><li>A <b>constructor</b> initialises a new object. In Java/C++ it has the class name and <b>no return type</b>; it is called automatically.</li>
<li>Kinds: default, parameterized, copy constructor (C++). Constructors can be <b>overloaded</b>.</li>
<li>A <b>destructor</b> (C++ <code>~ClassName()</code>) releases resources. Java relies on garbage collection instead.</li>
<li><code>this</code> (Java/C++) / <code>self</code> (Python) refers to the current object.</li></ul>
<h3>Static members</h3>
<p>A <b>static</b> variable belongs to the class — one shared copy for all objects. A static method can be called without an object and cannot use <code>this</code>.</p>
<pre>class Student:
    count = 0                  # class (static) variable
    def __init__(self, name):
        self.name = name       # instance variable
        Student.count += 1</pre>
`, quiz: [
    ['Wrapping data and methods into a single unit and restricting direct access to the data is:', ['Abstraction', 'Encapsulation', 'Polymorphism', 'Inheritance'], 1, ''],
    ['A static data member of a class has:', ['One copy per object', 'One copy shared by all objects of the class', 'A value that can never change', 'Storage on the stack'], 1, ''],
    ['Which statement about constructors in Java/C++ is true?', ['They return void', 'They have the class name and no return type', 'They must be called explicitly', 'They cannot be overloaded'], 1, ''],
    ['In C++, which access specifier makes a member accessible in derived classes but not to unrelated code?', ['private', 'protected', 'public', 'friend'], 1, ''],
    ['Showing only essential features and hiding implementation details is:', ['Encapsulation', 'Abstraction', 'Inheritance', 'Overloading'], 1, ''],
  ]},
  { part: 'Object-Oriented Programming', title: 'Inheritance and Polymorphism', html: `
<h2>Inheritance</h2>
<p>A class (child/derived/subclass) acquires the properties and methods of another (parent/base/superclass). Models an <b>IS-A</b> relationship (Dog IS-A Animal). Promotes reuse.</p>
<p>Types: <b>single</b>, <b>multilevel</b> (A → B → C), <b>hierarchical</b> (one parent, many children), <b>multiple</b> (one child, many parents), <b>hybrid</b>.</p>
<p><b>Diamond problem:</b> B and C inherit from A, D inherits from both B and C — which version of A's method does D get? Java avoids it by <b>not allowing multiple inheritance of classes</b> (interfaces are allowed). C++ allows it and uses <b>virtual inheritance</b>. Python allows it and resolves with the <b>MRO</b> (method resolution order, left to right).</p>
<p><b>Constructor order:</b> base class constructor runs first, then derived. Destructors run in reverse. <code>super</code> calls the parent's constructor/method.</p>
<p><b>HAS-A</b> (composition/aggregation) is the alternative: a Car HAS-A Engine. "Prefer composition over inheritance" when the relationship is not truly IS-A.</p>

<h2>Polymorphism</h2>
<p>"Many forms" — the same interface behaves differently based on the object.</p>
<table><tr><th></th><th>Compile-time (static)</th><th>Runtime (dynamic)</th></tr>
<tr><td>How</td><td>Method overloading, operator overloading</td><td>Method overriding + dynamic dispatch</td></tr>
<tr><td>Decided</td><td>By the compiler from argument types</td><td>At runtime from the actual object type</td></tr></table>
<table><tr><th>Overloading</th><th>Overriding</th></tr>
<tr><td>Same name, <b>different parameter list</b>, same class</td><td>Same signature in a subclass</td></tr>
<tr><td>Return type alone cannot differ</td><td>Needs inheritance</td></tr></table>
<pre>class Animal { void sound() { System.out.print("..."); } }
class Dog extends Animal {
    @Override void sound() { System.out.print("Woof"); }
}
Animal a = new Dog();   // upcasting
a.sound();              // prints Woof  (runtime polymorphism)</pre>
<p>In C++ a method must be declared <code>virtual</code> for runtime dispatch. A <b>pure virtual</b> function (<code>virtual void f() = 0;</code>) makes the class abstract. Java methods are virtual by default (except static, private, final).</p>
`, quiz: [
    ['Runtime polymorphism is achieved through:', ['Method overloading', 'Method overriding', 'Operator overloading', 'Templates'], 1, ''],
    ['Java does not allow multiple inheritance of classes mainly because of:', ['Performance', 'The diamond problem (ambiguity)', 'Memory limits', 'Garbage collection'], 1, ''],
    ['What does this Java code print?', ['C', 'CBA', 'ABC', 'CB'], 2, 'Base constructors run first.', 'class A { A() { System.out.print("A"); } }\nclass B extends A { B() { System.out.print("B"); } }\nclass C extends B { C() { System.out.print("C"); } }\n// in main:\nnew C();'],
    ['What does this Java code print?', ['generic', 'bark', 'Compile error', 'genericbark'], 1, 'Dynamic dispatch uses the actual object (Dog).', 'class Animal { void sound() { System.out.print("generic"); } }\nclass Dog extends Animal { void sound() { System.out.print("bark"); } }\n// in main:\nAnimal a = new Dog();\na.sound();'],
    ['"A Car HAS-A Engine" is an example of:', ['Inheritance', 'Composition', 'Polymorphism', 'Overloading'], 1, ''],
    ['Overloaded methods must differ in their:', ['Return type only', 'Parameter list', 'Access modifier', 'Method body'], 1, ''],
  ]},
  { part: 'Object-Oriented Programming', title: 'Abstract Classes, Interfaces and Design Principles', html: `
<h2>Abstract class vs interface (Java)</h2>
<table><tr><th></th><th>Abstract class</th><th>Interface</th></tr>
<tr><td>Methods</td><td>Abstract and concrete</td><td>Abstract; default/static methods since Java 8</td></tr>
<tr><td>Variables</td><td>Any kind</td><td>Only public static final constants</td></tr>
<tr><td>Constructor</td><td>Yes</td><td>No</td></tr>
<tr><td>Inheritance</td><td>A class extends one</td><td>A class can implement many</td></tr>
<tr><td>Use when</td><td>Related classes share code</td><td>Unrelated classes share a capability (Comparable, Runnable)</td></tr></table>
<p>Neither can be instantiated directly. In Python use <code>abc.ABC</code> and <code>@abstractmethod</code>.</p>

<h2>Relationships between classes</h2>
<ul><li><b>Association:</b> objects use each other (Teacher – Student).</li>
<li><b>Aggregation:</b> weak HAS-A; part can exist alone (Department – Professor).</li>
<li><b>Composition:</b> strong HAS-A; part dies with the whole (House – Room).</li></ul>
<p>Good design has <b>low coupling</b> (classes depend little on each other) and <b>high cohesion</b> (each class does one focused job).</p>

<h2>SOLID principles</h2>
<ul><li><b>S</b>ingle Responsibility — a class should have one reason to change.</li>
<li><b>O</b>pen/Closed — open for extension, closed for modification.</li>
<li><b>L</b>iskov Substitution — subclass objects must be usable wherever the base class is expected.</li>
<li><b>I</b>nterface Segregation — many small specific interfaces beat one fat interface.</li>
<li><b>D</b>ependency Inversion — depend on abstractions, not concrete classes.</li></ul>

<h2>Other common topics</h2>
<ul><li><b>Shallow copy</b> copies references (nested objects shared); <b>deep copy</b> duplicates nested objects too.</li>
<li><b>Friend function</b> (C++): non-member function allowed to access private members.</li>
<li><b>Virtual destructor</b> (C++): needed when deleting a derived object through a base pointer.</li>
<li><b>Python method types:</b> instance method (<code>self</code>), <code>@classmethod</code> (<code>cls</code>, works on the class), <code>@staticmethod</code> (no implicit argument), <code>@property</code> (method accessed like an attribute).</li></ul>
<h3>Basic design patterns</h3>
<ul><li><b>Singleton:</b> only one instance (e.g. config, logger).</li>
<li><b>Factory:</b> a method decides which subclass object to create.</li>
<li><b>Observer:</b> subscribers are notified when a subject changes (event listeners).</li></ul>
`, quiz: [
    ['Can an abstract class be instantiated directly?', ['Yes', 'No', 'Only if it has a constructor', 'Only if all methods are abstract'], 1, 'You instantiate a concrete subclass instead.'],
    ['"Software entities should be open for extension but closed for modification" is:', ['SRP', 'OCP', 'LSP', 'DIP'], 1, 'Open/Closed Principle.'],
    ['A well-designed system aims for:', ['High coupling, low cohesion', 'Low coupling, high cohesion', 'High coupling, high cohesion', 'Low coupling, low cohesion'], 1, ''],
    ['Which pattern ensures a class has only one instance?', ['Factory', 'Observer', 'Singleton', 'Adapter'], 2, ''],
    ['A relationship where the part cannot exist without the whole (Room in a House) is:', ['Aggregation', 'Composition', 'Association', 'Dependency'], 1, ''],
  ]},
  ],
  final: { title: 'Large Test: CS Fundamentals', note: 'Covers OS, DBMS, Networks and OOP. Medium difficulty.', qs: [
    ['Which of the following is a non-preemptive scheduling algorithm?', ['Round Robin', 'SRTF', 'FCFS', 'Multilevel feedback queue'], 2, ''],
    ['A semaphore initialised to 1 and used around a critical section is used for:', ['Counting resources', 'Mutual exclusion', 'Deadlock detection', 'Paging'], 1, ''],
    ['Page size is 1 KB. What are the page number and offset for logical address 3000?', ['2, 952', '3, 0', '2, 976', '1, 1976'], 0, '3000 = 2·1024 + 952.'],
    ['Why is optimal page replacement not used in real systems?', ['It causes too many faults', 'It needs knowledge of future references', "It suffers from Belady's anomaly", 'It needs too much memory'], 1, ''],
    ["Total 10 units of a resource. Allocation: P0=3, P1=2, P2=2. Max: P0=7, P1=4, P2=6. Which is a safe sequence?", ['P0, P1, P2', 'P1, P0, P2', 'P2, P0, P1', 'No safe sequence exists'], 1, 'Available = 3. Need: P0=4, P1=2, P2=4. Only P1 can go first → Available 5 → P0 (need 4) → 8 → P2.'],
    ['Which UNIX system call creates a new process?', ['exec', 'fork', 'wait', 'exit'], 1, 'exec replaces the current program; it does not create a process.'],
    ['The natural join of R(A, B) and S(B, C) is computed on attribute:', ['A', 'B', 'C', 'All attributes'], 1, 'The common attribute.'],
    ['R(A, B, C, D, E), FDs: A → B, BC → E, ED → A. Candidate keys?', ['ACD only', 'ACD, BCD, CDE', 'CD', 'ABCDE only'], 1, 'C and D never appear on the right, so every key contains CD. CD alone is not enough; adding A, B or E each completes the closure.'],
    ['Which isolation level prevents dirty reads but still allows non-repeatable reads?', ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], 1, ''],
    ['What does this query return?', ['All departments', 'Departments having more than 2 employees, with their counts', 'Employees earning more than 2', 'An error'], 1, '', 'SELECT dept, COUNT(*) FROM emp\nGROUP BY dept\nHAVING COUNT(*) > 2;'],
    ['A foreign key enforces:', ['Entity integrity', 'Referential integrity', 'Domain integrity', 'Uniqueness'], 1, ''],
    ['A dense index has:', ['An entry for every search-key value', 'Entries for only some values', 'No entries', 'Entries only in internal nodes'], 0, ''],
    ['A subnet mask of 255.255.255.240 gives how many usable hosts per subnet?', ['16', '14', '30', '6'], 1, '/28 → 2^4 − 2 = 14.'],
    ['Which layer is responsible for end-to-end (process-to-process) reliable delivery?', ['Network', 'Data Link', 'Transport', 'Session'], 2, ''],
    ['Maximum efficiency of pure ALOHA is about:', ['36.8%', '18.4%', '50%', '100%'], 1, 'Slotted ALOHA is 36.8%.'],
    ['Default port for HTTPS:', ['80', '443', '21', '8080'], 1, ''],
    ['The ping command uses:', ['TCP', 'UDP', 'ICMP', 'ARP'], 2, 'Echo request / echo reply messages.'],
    ['Distance vector routing suffers from:', ['Count-to-infinity', 'Needing the full topology', "Belady's anomaly", 'Starvation'], 0, ''],
    ['In C++, a class with at least one pure virtual function is:', ['A final class', 'An abstract class', 'A friend class', 'A template class'], 1, ''],
    ['Function overloading is an example of:', ['Runtime polymorphism', 'Compile-time polymorphism', 'Encapsulation', 'Inheritance'], 1, ''],
    ['What does this Python code print?', ['0', '1', '3', 'Error'], 2, 'count is a class variable incremented by each constructor call.', 'class A:\n    count = 0\n    def __init__(self):\n        A.count += 1\n\na = A(); b = A(); c = A()\nprint(A.count)'],
    ['The Liskov Substitution Principle says:', ['Objects of a subclass should be usable wherever the base class is expected without breaking behaviour', 'A class should have one responsibility', 'Depend on abstractions', 'Use many small interfaces'], 0, ''],
    ['Thrashing can be reduced by:', ['Increasing the degree of multiprogramming', 'Using the working-set model / reducing multiprogramming', 'Switching to FIFO replacement', 'Using smaller TLBs'], 1, ''],
    ['Internal fragmentation occurs in:', ['Paging / fixed-size partitions', 'Variable-size partitions', 'Pure segmentation', 'Compaction'], 0, ''],
    ['Schedule S: R1(X), W2(X), W1(X). S is:', ['Conflict serializable', 'Not conflict serializable', 'A serial schedule', 'Impossible to analyse'], 1, 'Edges T1 → T2 (R1 before W2) and T2 → T1 (W2 before W1) form a cycle.'],
  ]},
});
