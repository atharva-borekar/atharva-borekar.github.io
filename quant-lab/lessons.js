const lessons = [
 {
  "title": "Streaming trades",
  "concept": "A generator pauses at yield and keeps its local state. Each call to next consumes one event. If you loop over trades and call next on a second generator reading those same trades, both advance the same cursor. Loop over the transformed stream alone.\nA min-heap of size k holds the largest k values seen so far. Its smallest value is the admission threshold. Once full, reject anything at or below that threshold. Replacing the root with a larger value preserves the top k.",
  "task": "Read (price, quantity) pairs once. Return the k largest trade values (price × quantity), descending. Keep duplicates. Return [] for k ≤ 0. Use O(k) extra space.",
  "hint": "Push until the heap fills. Compare each new value to heap[0]. A heap is only partially ordered, so sort the survivors. The scan costs O(n log(k + 1)).",
  "stretch": "Add a symbol and timestamp. Use a dictionary of deques to report each symbol’s VWAP over (t − 60, t]. Subtract expired price × quantity and quantity before dividing. Test an event exactly 60 seconds old.",
  "tests": [
   [
    "solve(iter([(10,2),(8,5),(12,1),(7,6)]),2)",
    "[42, 40]"
   ],
   [
    "solve(iter([(5,4),(10,2),(2,1)]),2)",
    "[20, 20]"
   ],
   [
    "solve(iter([]),3)",
    "[]"
   ],
   [
    "solve(iter([(8,2)]),0)",
    "[]"
   ],
   [
    "solve(iter([(8,2)]),4)",
    "[16]"
   ],
   [
    "solve(iter([(100,3),(4,2),(20,4)]),1)",
    "[300]"
   ]
  ],
  "starter": "def solve(trades, k):\n    # Your code here\n    pass\n\nprint(solve(iter([(10,2),(8,5),(12,1),(7,6)]),2))",
  "ref": "def solve(trades, k):\n    import heapq\n    if k <= 0:\n        return []\n    heap = []\n    for price, qty in trades:\n        value = price * qty\n        if len(heap) < k:\n            heapq.heappush(heap, value)\n        elif value > heap[0]:\n            heapq.heapreplace(heap, value)\n    return sorted(heap, reverse=True)\n\nprint(solve(iter([(10,2),(8,5),(12,1),(7,6)]),2))",
  "demo": "def running_vwap(trades):\n    value = volume = 0\n    for price, qty in trades:\n        value += price * qty\n        volume += qty\n        yield round(value / volume, 3)\n\nfeed = iter([(10,2),(8,5),(12,1),(7,6)])\nprint(list(running_vwap(feed)))\nprint(list(feed))  # already consumed"
 },
 {
  "title": "Median in motion",
  "concept": "Keep the lower half in a max-heap and the upper half in a min-heap. Their roots bracket the median. Negating values implements a max-heap using heapq. A single outlier can move an average dramatically while the middle rank stays stable.",
  "task": "Return every prefix median for the price stream, averaging the two middle values for even lengths.",
  "hint": "Maintain len(lo) equal to len(hi) or one larger. Each update costs O(log n).",
  "stretch": "Implement lazy deletion to track the last five prices. Test repeated prices.",
  "tests": [
   [
    "solve([10,30,20,40])",
    "[10, 20.0, 20, 25.0]"
   ],
   [
    "solve([9,9,0])",
    "[9, 9.0, 9]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([-4,-8])",
    "[-4, -6.0]"
   ]
  ],
  "starter": "def solve(prices):\n    # Your code here\n    pass\n\nprint(solve([10,30,20,40]))",
  "ref": "def solve(prices):\n    import heapq as h\n    lo, hi, out = [], [], []\n    for x in prices:\n        h.heappush(hi, -h.heappushpop(lo, -x))\n        if len(lo) < len(hi):\n            h.heappush(lo, -h.heappop(hi))\n        out.append(-lo[0] if len(lo)>len(hi) else (hi[0]-lo[0])/2)\n    return out\n\nprint(solve([10,30,20,40]))",
  "demo": "import heapq\nlo = [-x for x in [2,7,1]]\nheapq.heapify(lo)\nprint(-lo[0], sorted(-x for x in lo))"
 },
 {
  "title": "Latency decorators",
  "concept": "A decorator wraps a function and can capture per-function samples in a closure. A percentile describes tail behaviour that an average can hide. Nearest rank uses ceil(p × n) with ranks starting at one.",
  "task": "Return the nearest-rank p99 latency in microseconds or None for empty input.",
  "hint": "Convert the rank to a zero-based index only once. Sorting is O(n log n).",
  "stretch": "Build a decorator using perf_counter_ns and functools.wraps. Measure a generator during iteration, including the final exhaustion check.",
  "tests": [
   [
    "solve([9,1,2,4])",
    "9"
   ],
   [
    "solve(list(range(1,101)))",
    "99"
   ],
   [
    "solve([])",
    "None"
   ]
  ],
  "starter": "def solve(samples):\n    # Your code here\n    pass\n\nprint(solve([9,1,2,4]))",
  "ref": "def solve(samples):\n    import math\n    if samples:\n        return sorted(samples)[math.ceil(.99*len(samples))-1]\n\nprint(solve([9,1,2,4]))",
  "demo": "from time import perf_counter_ns\ndef timed(fn):\n    def run(*args):\n        t = perf_counter_ns()\n        result = fn(*args)\n        print(perf_counter_ns()-t, \"ns\")\n        return result\n    return run\nprint(timed(sum)(range(10000)))"
 },
 {
  "title": "Quotes in time",
  "concept": "Binary search on sorted timestamps is a predecessor query. Matching a trade with a later quote would leak future information. Equal timestamps here follow arrival order.",
  "task": "Given sorted (time, bid) pairs and time t, return the last bid at or before t, or None.",
  "hint": "bisect_right returns the position after all equals. Guard index 0. O(log n).",
  "stretch": "Implement predecessor on a binary search tree. Compare a balanced tree with a chain.",
  "tests": [
   [
    "solve([(1,4),(5,6),(5,7)],5)",
    "7"
   ],
   [
    "solve([(3,7)],1)",
    "None"
   ],
   [
    "solve([(1,3),(7,4)],6)",
    "3"
   ],
   [
    "solve([],2)",
    "None"
   ]
  ],
  "starter": "def solve(quotes, t):\n    # Your code here\n    pass\n\nprint(solve([(1,4),(5,6),(5,7)],5))",
  "ref": "def solve(quotes, t):\n    from bisect import bisect_right\n    i = bisect_right(quotes,t,key=lambda q:q[0])\n    return quotes[i-1][1] if i else None\n\nprint(solve([(1,4),(5,6),(5,7)],5))",
  "demo": "from bisect import bisect_left, bisect_right\ntimes = [2,4,4,7]\nprint(bisect_left(times,4), bisect_right(times,4))"
 },
 {
  "title": "Price trees",
  "concept": "In a binary search tree every larger price is in the right subtree. Reverse in-order DFS visits bids from best to worst. BFS visits by depth, useful for checking tree shape.",
  "task": "A node is (price, left, right) or None. Return all prices in descending order using tree traversal.",
  "hint": "Visit right, node, left. Use O(height) stack plus output.",
  "stretch": "Replace recursion with an explicit stack. Stop at k bids. Implement BFS using deque.",
  "tests": [
   [
    "solve((5,(2,None,None),(8,None,None)))",
    "[8, 5, 2]"
   ],
   [
    "solve(None)",
    "[]"
   ],
   [
    "solve((1,None,(3,(2,None,None),None)))",
    "[3, 2, 1]"
   ]
  ],
  "starter": "def solve(root):\n    # Your code here\n    pass\n\nprint(solve((5,(2,None,None),(8,None,None))))",
  "ref": "def solve(root):\n    out = []\n    def visit(node):\n        if node:\n            price, left, right = node\n            visit(right)\n            out.append(price)\n            visit(left)\n    visit(root)\n    return out\n\nprint(solve((5,(2,None,None),(8,None,None))))",
  "demo": "from collections import deque\nq = deque([(5,(2,None,None),(8,None,None))])\nwhile q:\n    x,l,r = q.popleft()\n    print(x)\n    q.extend(n for n in (l,r) if n)"
 },
 {
  "title": "Currency paths",
  "concept": "With a hop limit, dynamic programming can maximise a product even when a conversion cycle improves it. For each round read the previous best values and write a copy. In-place writes can accidentally take several hops per round.",
  "task": "Each edge is (source, destination, multiplier). Starting with one unit of A, maximise C after at most k exchanges. Return 0 if unreachable.",
  "hint": "One relaxation per edge per round plus a vertex copy. O(k(V + E)).",
  "stretch": "Use Dijkstra for nonnegative route delays. Explain why applying it to −log(rate) can fail when rates exceed one.",
  "tests": [
   [
    "solve([(\"A\",\"B\",2),(\"B\",\"C\",3),(\"A\",\"C\",4)],2)",
    "6"
   ],
   [
    "solve([(\"A\",\"B\",2),(\"B\",\"C\",3)],1)",
    "0"
   ],
   [
    "solve([],0)",
    "0"
   ]
  ],
  "starter": "def solve(edges, k):\n    # Your code here\n    pass\n\nprint(solve([(\"A\",\"B\",2),(\"B\",\"C\",3),(\"A\",\"C\",4)],2))",
  "ref": "def solve(edges, k):\n    best = {\"A\":1}\n    for _ in range(k):\n        nxt = best.copy()\n        for a,b,r in edges:\n            nxt[b] = max(nxt.get(b,0),best.get(a,0)*r)\n        best = nxt\n    return best.get(\"C\",0)\n\nprint(solve([(\"A\",\"B\",2),(\"B\",\"C\",3),(\"A\",\"C\",4)],2))",
  "demo": "edges, k = ([(\"A\",\"B\",2),(\"B\",\"C\",3),(\"A\",\"C\",4)],2)\nprint(edges, k)"
 },
 {
  "title": "Review · rolling tape",
  "concept": "A time window has variable length. A deque expires old events from the left while running totals avoid scanning the window again. Each event enters and exits at most once.",
  "task": "Timed test. For ordered (second, price, quantity) triples with positive size return each VWAP over (t − 60, t], rounded to two decimals.",
  "hint": "Budget 25 minutes. Include the new event and evict through the left boundary. O(n) total.",
  "stretch": "Explain why a sliding median needs more state. Rebuild Day 2 from memory and test against a sorted baseline.",
  "tests": [
   [
    "solve([(0,10,1),(59,20,2),(60,30,1)])",
    "[10.0, 16.67, 23.33]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([(4,8,1),(4,6,3),(90,9,1)])",
    "[8.0, 6.5, 9.0]"
   ]
  ],
  "starter": "def solve(events):\n    # Your code here\n    pass\n\nprint(solve([(0,10,1),(59,20,2),(60,30,1)]))",
  "ref": "def solve(events):\n    from collections import deque\n    q = deque()\n    v = n = 0\n    out = []\n    for t,p,s in events:\n        q.append((t,p,s))\n        v += p*s\n        n += s\n        while q[0][0] <= t-60:\n            _,a,b = q.popleft()\n            v -= a*b\n            n -= b\n        out.append(round(v/n,2))\n    return out\n\nprint(solve([(0,10,1),(59,20,2),(60,30,1)]))",
  "demo": "events = [(0,10,1),(59,20,2),(60,30,1)]\nprint(events)"
 },
 {
  "title": "NumPy memory views",
  "concept": "A NumPy array maps indices to bytes using shape and strides. Basic slicing usually shares storage, while advanced indexing copies. An unnoticed shared view can mutate market history.",
  "task": "Use NumPy to double every other value starting at index zero in a copy. Return the new list.",
  "hint": "Use a[::2] for a strided view. Copying all values costs O(n).",
  "stretch": "Compare a[:,0] and a[[0,1]]. Use shares_memory and inspect strides before and after transpose.",
  "tests": [
   [
    "solve([3,4,5,6,7])",
    "[6, 4, 10, 6, 14]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([2])",
    "[4]"
   ]
  ],
  "starter": "def solve(prices):\n    # Your code here\n    pass\n\nprint(solve([3,4,5,6,7]))",
  "ref": "def solve(prices):\n    import numpy as np\n    a = np.array(prices,copy=True)\n    a[::2] *= 2\n    return a.tolist()\n\nprint(solve([3,4,5,6,7]))",
  "demo": "import numpy as np\na = np.arange(12).reshape(4,3)\nb = a[:,0]\nprint(a.shape, b.strides)\nprint(np.shares_memory(a,b))\nb[1] = 99\nprint(a)"
 },
 {
  "title": "Weighted returns",
  "concept": "Broadcasting aligns trailing axes. A matrix with days as rows and assets as columns can be multiplied by one weight vector. Sum over assets to get a daily portfolio series.",
  "task": "Compute the daily weighted sums using NumPy. Round each to six decimals.",
  "hint": "Check that the inner dimensions match. Matrix-vector multiplication costs O(days × assets).",
  "stretch": "Compute sample covariance and compare wᵀΣw with sample variance of portfolio returns.",
  "tests": [
   [
    "solve([[.1,.2],[-.1,.3]],[.75,.25])",
    "[0.125, -0.0]"
   ],
   [
    "solve([[.01,.01]],[1,-1])",
    "[0.0]"
   ],
   [
    "solve([[2],[3]],[.5])",
    "[1.0, 1.5]"
   ]
  ],
  "starter": "def solve(returns, weights):\n    # Your code here\n    pass\n\nprint(solve([[.1,.2],[-.1,.3]],[.75,.25]))",
  "ref": "def solve(returns, weights):\n    import numpy as np\n    return np.round(np.asarray(returns) @ weights,6).tolist()\n\nprint(solve([[.1,.2],[-.1,.3]],[.75,.25]))",
  "demo": "import numpy as np\nr = np.array([[.1,.2],[-.1,.3]])\nw = np.array([.75,.25])\nprint(r*w)\nprint((r*w).sum(axis=1))"
 },
 {
  "title": "Monte Carlo uncertainty",
  "concept": "Repeated independent simulations estimate an expectation. The sample standard deviation measures outcome dispersion. Dividing it by √n estimates uncertainty in the mean. With finite variance the central limit theorem motivates a large-sample normal interval.",
  "task": "Given at least two simulated outcomes, return the approximate 95% confidence interval for the mean using 1.96 and sample standard deviation. Round both limits to four decimals as a list.",
  "hint": "ddof=1 gives the sample variance denominator n − 1. Two passes are O(n).",
  "stretch": "Simulate 1,000 paths of 250 returns. Find each path’s worst drawdown with maximum.accumulate. Explain why correlated paths can invalidate the interval.",
  "tests": [
   [
    "solve([1,2,3,4,5])",
    "[1.6141, 4.3859]"
   ],
   [
    "solve([7,7,7])",
    "[7.0, 7.0]"
   ],
   [
    "solve([-2,0,2])",
    "[-2.2632, 2.2632]"
   ]
  ],
  "starter": "def solve(x):\n    # Your code here\n    pass\n\nprint(solve([1,2,3,4,5]))",
  "ref": "def solve(x):\n    import numpy as np\n    m = np.mean(x)\n    h = 1.96*np.std(x,ddof=1)/np.sqrt(len(x))\n    return np.round([m-h,m+h],4).tolist()\n\nprint(solve([1,2,3,4,5]))",
  "demo": "import numpy as np\nrng = np.random.default_rng(42)\nfor n in (100, 10000):\n    x = rng.normal(0,1,n)\n    print(n, round(x.mean(),4), round(x.std()/n**.5,4))"
 },
 {
  "title": "Group by symbol",
  "concept": "The grouping key plays the role of your dictionary key. Aggregate traded value and volume separately. Averaging prices directly gives small trades too much influence.",
  "task": "Use pandas to return {symbol: VWAP} rounded to two decimals for (symbol, price, size) rows with positive sizes.",
  "hint": "Create a notional column before grouping. Hash aggregation is typically linear plus any key sorting.",
  "stretch": "Compare groupby transform with aggregation. Attach a group VWAP to every trade and explain when this would leak information.",
  "tests": [
   [
    "solve([(\"A\",10,2),(\"B\",5,1),(\"A\",20,1)])",
    "{'A': 13.33, 'B': 5.0}"
   ],
   [
    "solve([])",
    "{}"
   ],
   [
    "solve([(\"Z\",4,5)])",
    "{'Z': 4.0}"
   ]
  ],
  "starter": "def solve(rows):\n    # Your code here\n    pass\n\nprint(solve([(\"A\",10,2),(\"B\",5,1),(\"A\",20,1)]))",
  "ref": "def solve(rows):\n    import pandas as pd\n    if not rows: return {}\n    df = pd.DataFrame(rows,columns=[\"sym\",\"p\",\"q\"])\n    df[\"v\"] = df.p * df.q\n    tot = df.groupby(\"sym\").sum()\n    return (tot.v/tot.q).round(2).to_dict()\n\nprint(solve([(\"A\",10,2),(\"B\",5,1),(\"A\",20,1)]))",
  "demo": "import pandas as pd\ndf = pd.DataFrame({\"sym\":[\"A\",\"B\",\"A\"],\"q\":[2,4,1]})\nprint(df.groupby(\"sym\").q.sum())"
 },
 {
  "title": "As-of joins",
  "concept": "Trades and quotes arrive asynchronously. A backward as-of join finds the last observable quote. A tolerance prevents stale quotes surviving indefinitely.",
  "task": "Using pandas, match sorted trade seconds to sorted (second, bid) pairs no older than two seconds. Use −1 for missing bids. Both inputs are nonempty.",
  "hint": "Both keys must be sorted. A merge scan is O(n + m) after sorting.",
  "stretch": "Repeat per symbol and compute a 60-second trailing average. Compare closed=\"left\" with closed=\"right\".",
  "tests": [
   [
    "solve([1,2,4,5],[(2,10)])",
    "[-1, 10, 10, -1]"
   ],
   [
    "solve([3,7],[(1,10),(3,20),(6,40)])",
    "[20, 40]"
   ]
  ],
  "starter": "def solve(times, quotes):\n    # Your code here\n    pass\n\nprint(solve([1,2,4,5],[(2,10)]))",
  "ref": "def solve(times, quotes):\n    import pandas as pd\n    t = pd.DataFrame({\"t\":times})\n    q = pd.DataFrame(quotes,columns=[\"t\",\"bid\"])\n    a = pd.merge_asof(t,q,on=\"t\",direction=\"backward\",tolerance=2)\n    return a.bid.fillna(-1).astype(int).tolist()\n\nprint(solve([1,2,4,5],[(2,10)]))",
  "demo": "import pandas as pd\ns = pd.Series([2,4,6],index=pd.to_timedelta([0,2,5],unit=\"s\"))\nprint(s.rolling(\"3s\").mean())"
 },
 {
  "title": "Polars query plans",
  "concept": "Polars can defer a query until collect(). In pl.scan_parquet(\"ticks.parquet\").filter(pl.col(\"q\") >= 5).select(\"p\").collect(), the engine can push filters and column selection into the scan. This browser exercise models that plan in plain Python.",
  "task": "Project price from (price, size) pairs where size ≥ 5. Preserve order.",
  "hint": "Filter while iterating to avoid an intermediate list. O(n) time.",
  "stretch": "Translate to Polars lazy expressions locally. Compare explain() before and after adding a group_by. Contrast this pipeline with a C++20 range filter.",
  "tests": [
   [
    "solve([(2,4),(3,5),(4,8)])",
    "[3, 4]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([(7,2)])",
    "[]"
   ]
  ],
  "starter": "def solve(rows):\n    # Your code here\n    pass\n\nprint(solve([(2,4),(3,5),(4,8)]))",
  "ref": "def solve(rows):\n    return [p for p,q in rows if q>=5]\n\nprint(solve([(2,4),(3,5),(4,8)]))",
  "demo": "rows = [(2,4),(3,5),(4,8)]\nprint(rows)"
 },
 {
  "title": "Review · downside risk",
  "concept": "Drawdown measures the decline from the running peak. Using a future peak would overstate historical losses. A cumulative maximum produces one peak per time step.",
  "task": "Timed test. Return the worst fractional drawdown as a nonnegative number for positive equity values. Empty input gives 0.",
  "hint": "Budget 20 minutes. Track a peak, then maximise 1 − current/peak. O(n).",
  "stretch": "Implement with constant extra space and compare against NumPy on 100 seeded paths.",
  "tests": [
   [
    "solve([100,120,90,108])",
    "0.25"
   ],
   [
    "solve([])",
    "0"
   ],
   [
    "solve([1,2,3])",
    "0.0"
   ],
   [
    "solve([100,60,90,50])",
    "0.5"
   ]
  ],
  "starter": "def solve(x):\n    # Your code here\n    pass\n\nprint(solve([100,120,90,108]))",
  "ref": "def solve(x):\n    import numpy as np\n    if not x: return 0\n    return float(np.max(1-np.array(x)/np.maximum.accumulate(x)))\n\nprint(solve([100,120,90,108]))",
  "demo": "x = [100,120,90,108]\nprint(x)"
 },
 {
  "title": "C++20 · price ticks",
  "cpp": true,
  "concept": "Integer ticks avoid rounding in price comparisons. A vector owns contiguous storage. A const reference borrows it without copying. Initialise the accumulator wide enough before multiplying.",
  "task": "Sum alternating price and size pairs into total traded value. Input length is even.",
  "hint": "Widen the first operand. O(n) time, O(1) space.",
  "stretch": "Represent a trade as a struct. Measure sizeof and explain padding.",
  "tests": [
   [
    "solve({10,3,20,4})",
    "110"
   ],
   [
    "solve({100000,100000})",
    "10000000000"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({10,3,20,4}) << '\\n';\n    cout << solve({100000,100000}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    long long value = 0;\n    for (size_t i=0; i<x.size(); i+=2)\n        value += 1LL*x[i]*x[i+1];\n    return value;\n}\n\nint main() {\n    cout << solve({10,3,20,4}) << '\\n';\n    cout << solve({100000,100000}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> x = {10,3,20,4};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Borrowed spans",
  "cpp": true,
  "concept": "A span stores a pointer and a count. It does not own the vector. A view into deallocated or reallocated storage dangles.",
  "task": "Use span to sum the last three sizes, or all if fewer.",
  "hint": "Bound the count before calling last(). This scan has constant cost.",
  "stretch": "Write an equivalent pointer and length API. Identify which lifetime guarantees both versions need.",
  "tests": [
   [
    "solve({9,2,3,4})",
    "9"
   ],
   [
    "solve({5,6})",
    "11"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <span>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({9,2,3,4}) << '\\n';\n    cout << solve({5,6}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <span>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    span<const int> view{x};\n    long long sum = 0;\n    for (int q : view.last(min(size_t(3),view.size()))) sum+=q;\n    return sum;\n}\n\nint main() {\n    cout << solve({9,2,3,4}) << '\\n';\n    cout << solve({5,6}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <span>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {9,2,3,4};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "RAII and ownership",
  "cpp": true,
  "concept": "RAII ties resource release to object lifetime. A unique_ptr owns one allocation and frees it on scope exit. Moving transfers ownership, copying is disabled.",
  "task": "Create an owned copy with make_unique<int[]> and sum the copied values in reverse order.",
  "hint": "Avoid unsigned i >= 0. O(n) time and extra space. Output tests cannot verify ownership choices.",
  "stretch": "Transfer the buffer with std::move. Explain why a vector is usually simpler.",
  "tests": [
   [
    "solve({2,3,-1})",
    "4"
   ],
   [
    "solve({9})",
    "9"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <memory>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({2,3,-1}) << '\\n';\n    cout << solve({9}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <memory>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    auto buf = make_unique<int[]>(x.size());\n    copy(x.begin(),x.end(),buf.get());\n    long long sum=0;\n    for (size_t i=x.size();i>0;--i) sum+=buf[i-1];\n    return sum;\n}\n\nint main() {\n    cout << solve({2,3,-1}) << '\\n';\n    cout << solve({9}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <memory>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {2,3,-1};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Capacity and allocation",
  "cpp": true,
  "concept": "Repeated vector growth can trigger allocations and invalidate references. Model a policy that starts at capacity one on the first insertion and doubles only when full. Actual growth policies vary.",
  "task": "Return the number of allocations for appending each item under this policy.",
  "hint": "Simulate the capacity separately from size. O(n) simulation.",
  "stretch": "Count how many existing elements get copied. Compare with reserve(n).",
  "tests": [
   [
    "solve({1,2,3,4,5})",
    "4"
   ],
   [
    "solve({7})",
    "1"
   ],
   [
    "solve({})",
    "0"
   ],
   [
    "solve({2,2,2,2})",
    "3"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({1,2,3,4,5}) << '\\n';\n    cout << solve({7}) << '\\n';\n    cout << solve({}) << '\\n';\n    cout << solve({2,2,2,2}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    size_t cap=0;\n    int count=0;\n    for(size_t i=0;i<x.size();++i) {\n        if(i==cap){ cap=cap?cap*2:1; ++count; }\n    }\n    return count;\n}\n\nint main() {\n    cout << solve({1,2,3,4,5}) << '\\n';\n    cout << solve({7}) << '\\n';\n    cout << solve({}) << '\\n';\n    cout << solve({2,2,2,2}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> x = {1,2,3,4,5};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Struct layout",
  "cpp": true,
  "concept": "Alignment places each field at a multiple of its alignment. Padding also rounds total size up to the largest alignment. This model assumes size equals alignment.",
  "task": "Return padded byte size for fields of widths 1, 2, 4 or 8, in order. Return 0 for empty.",
  "hint": "Round up before each field and once at the end. O(n).",
  "stretch": "Reorder the fields. Compare the model with sizeof on your target machine.",
  "tests": [
   [
    "solve({1,8,1})",
    "24"
   ],
   [
    "solve({8,1,1})",
    "16"
   ],
   [
    "solve({4,4,2})",
    "12"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({1,8,1}) << '\\n';\n    cout << solve({8,1,1}) << '\\n';\n    cout << solve({4,4,2}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    long long offset=0, a=1;\n    for(long long w:x){\n        a=max(a,w);\n        offset=(offset+w-1)/w*w+w;\n    }\n    return (offset+a-1)/a*a;\n}\n\nint main() {\n    cout << solve({1,8,1}) << '\\n';\n    cout << solve({8,1,1}) << '\\n';\n    cout << solve({4,4,2}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {1,8,1};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Circular buffers",
  "cpp": true,
  "concept": "A fixed ring reuses slots by wrapping the write index. Full rings must define whether to overwrite or reject. Here a new tick overwrites the oldest.",
  "task": "Track the latest four prices and return their sum. Use a four-slot array.",
  "hint": "Subtract the outgoing slot first. O(1) per event.",
  "stretch": "Maintain an average during warm-up. Explain when a bit mask can replace modulo.",
  "tests": [
   [
    "solve({1,2,3,4,5,6})",
    "18"
   ],
   [
    "solve({3,4})",
    "7"
   ],
   [
    "solve({})",
    "0"
   ],
   [
    "solve({-3,2,4,0,1})",
    "7"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <array>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({1,2,3,4,5,6}) << '\\n';\n    cout << solve({3,4}) << '\\n';\n    cout << solve({}) << '\\n';\n    cout << solve({-3,2,4,0,1}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <array>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    array<int,4> a{};\n    size_t i=0;\n    long long s=0;\n    for(int v:x){\n        s+=1LL*v-a[i];\n        a[i]=v;\n        i=(i+1)%4;\n    }\n    return s;\n}\n\nint main() {\n    cout << solve({1,2,3,4,5,6}) << '\\n';\n    cout << solve({3,4}) << '\\n';\n    cout << solve({}) << '\\n';\n    cout << solve({-3,2,4,0,1}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <array>\nusing namespace std;\n\nint main() {\n    vector<int> x = {1,2,3,4,5,6};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Review · rolling peak",
  "cpp": true,
  "concept": "A monotonic deque stores only candidates for the maximum. A newer, larger price outlives any older smaller price.",
  "task": "Timed test. Sum the maximum price of every complete three-tick window.",
  "hint": "Store indices. Each enters and exits once. O(n).",
  "stretch": "Generalise to a runtime width and compare with a brute-force oracle.",
  "tests": [
   [
    "solve({2,4,1,7,3})",
    "18"
   ],
   [
    "solve({4,4,4})",
    "4"
   ],
   [
    "solve({1,2})",
    "0"
   ],
   [
    "solve({-3,-1,-2})",
    "-1"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <deque>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({2,4,1,7,3}) << '\\n';\n    cout << solve({4,4,4}) << '\\n';\n    cout << solve({1,2}) << '\\n';\n    cout << solve({-3,-1,-2}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <deque>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    deque<size_t> q;\n    long long s=0;\n    for(size_t i=0;i<x.size();++i){\n        while(!q.empty() && q.front()+3<=i) q.pop_front();\n        while(!q.empty() && x[q.back()]<=x[i]) q.pop_back();\n        q.push_back(i);\n        if(i>=2) s+=x[q.front()];\n    }\n    return s;\n}\n\nint main() {\n    cout << solve({2,4,1,7,3}) << '\\n';\n    cout << solve({4,4,4}) << '\\n';\n    cout << solve({1,2}) << '\\n';\n    cout << solve({-3,-1,-2}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <deque>\nusing namespace std;\n\nint main() {\n    vector<int> x = {2,4,1,7,3};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Inside market",
  "cpp": true,
  "concept": "Positive prices encode bids and negative prices encode asks by magnitude. The spread is best ask minus best bid. A negative spread signals crossed prices in this snapshot.",
  "task": "Return spread, or −999 if either side is absent. Prices are 1 through 10000.",
  "hint": "Track a maximum and minimum in O(n).",
  "stretch": "Retain sizes at the best prices. Compute the size-weighted microprice.",
  "tests": [
   [
    "solve({99,101,-103,-105})",
    "2"
   ],
   [
    "solve({100})",
    "-999"
   ],
   [
    "solve({102,-100})",
    "-2"
   ],
   [
    "solve({})",
    "-999"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({99,101,-103,-105}) << '\\n';\n    cout << solve({100}) << '\\n';\n    cout << solve({102,-100}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    int bid=0,ask=10001;\n    for(int p:x){\n        if(p>0) bid=max(bid,p);\n        if(p<0) ask=min(ask,-p);\n    }\n    return !bid || ask==10001 ? -999 : ask-bid;\n}\n\nint main() {\n    cout << solve({99,101,-103,-105}) << '\\n';\n    cout << solve({100}) << '\\n';\n    cout << solve({102,-100}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {99,101,-103,-105};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Price levels",
  "cpp": true,
  "concept": "Orders sharing a price contribute to one aggregate level. An ordered map keeps prices sorted and gives logarithmic updates.",
  "task": "Given alternating positive bid price and quantity, return total quantity at the highest price. Empty gives 0.",
  "hint": "The reverse iterator starts at the largest key. O(n log levels).",
  "stretch": "Subtract cancellations and erase zero levels. Discuss an array for a dense tick range.",
  "tests": [
   [
    "solve({9,3,10,2,10,7})",
    "9"
   ],
   [
    "solve({5,1})",
    "1"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({9,3,10,2,10,7}) << '\\n';\n    cout << solve({5,1}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    map<int,long long> levels;\n    for(size_t i=0;i<x.size();i+=2) levels[x[i]]+=x[i+1];\n    return levels.empty()?0:levels.rbegin()->second;\n}\n\nint main() {\n    cout << solve({9,3,10,2,10,7}) << '\\n';\n    cout << solve({5,1}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nint main() {\n    vector<int> x = {9,3,10,2,10,7};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "FIFO priority",
  "cpp": true,
  "concept": "Within a price level, the oldest order receives fills first. Removing a partially executed order would lose its remaining quantity.",
  "task": "Positive sizes join a FIFO queue. Negative sizes consume from its front, dropping any excess demand. Return the oldest remaining size or zero.",
  "hint": "Fill min(need, remaining). O(events + fills).",
  "stretch": "Assign increasing IDs and emit a trade log with maker ID and fill size.",
  "tests": [
   [
    "solve({5,4,-7})",
    "2"
   ],
   [
    "solve({3,-4})",
    "0"
   ],
   [
    "solve({8,2,-1})",
    "7"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <deque>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({5,4,-7}) << '\\n';\n    cout << solve({3,-4}) << '\\n';\n    cout << solve({8,2,-1}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <deque>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    deque<int> q;\n    for(int a:x){\n        if(a>0) q.push_back(a);\n        int need=-a;\n        while(need>0 && !q.empty()){\n            int n=min(need,q.front());\n            need-=n;\n            q.front()-=n;\n            if(!q.front()) q.pop_front();\n        }\n    }\n    return q.empty()?0:q.front();\n}\n\nint main() {\n    cout << solve({5,4,-7}) << '\\n';\n    cout << solve({3,-4}) << '\\n';\n    cout << solve({8,2,-1}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <deque>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {5,4,-7};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Cancel by ID",
  "cpp": true,
  "concept": "An ID index avoids scanning resting orders. A hash set offers average constant time lookup, with slower worst cases.",
  "task": "Positive order IDs add an order once. Negative IDs cancel if live. Count successful cancellations.",
  "hint": "erase(key) returns how many keys it removed. Expected O(n).",
  "stretch": "Combine a list of orders with a map from ID to stable iterator.",
  "tests": [
   [
    "solve({1,2,-1,-1,-2})",
    "2"
   ],
   [
    "solve({5,5,-5})",
    "1"
   ],
   [
    "solve({-3,2})",
    "0"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({1,2,-1,-1,-2}) << '\\n';\n    cout << solve({5,5,-5}) << '\\n';\n    cout << solve({-3,2}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    unordered_set<int> live;\n    long long n=0;\n    for(int id:x){\n        if(id>0) live.insert(id);\n        else n+=live.erase(-id);\n    }\n    return n;\n}\n\nint main() {\n    cout << solve({1,2,-1,-1,-2}) << '\\n';\n    cout << solve({5,5,-5}) << '\\n';\n    cout << solve({-3,2}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nint main() {\n    vector<int> x = {1,2,-1,-1,-2};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Sweep the asks",
  "cpp": true,
  "concept": "An aggressive buy consumes the cheapest sell level first. A sweep may cross several levels. Unfilled quantity incurs no execution cost.",
  "task": "Each number is a one-unit ask price. Return total cost to buy up to three units.",
  "hint": "Heapify in O(n), then pop at most three times.",
  "stretch": "Add a limit price and compare execution VWAP to the initial best ask.",
  "tests": [
   [
    "solve({102,99,101,98})",
    "298"
   ],
   [
    "solve({4,3})",
    "7"
   ],
   [
    "solve({5,5,5,1})",
    "11"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <queue>\n#include <functional>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({102,99,101,98}) << '\\n';\n    cout << solve({4,3}) << '\\n';\n    cout << solve({5,5,5,1}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <queue>\n#include <functional>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    priority_queue<int,vector<int>,greater<int>> asks(x.begin(),x.end());\n    long long cost=0;\n    for(int i=0;i<3 && !asks.empty();i++){\n        cost+=asks.top();\n        asks.pop();\n    }\n    return cost;\n}\n\nint main() {\n    cout << solve({102,99,101,98}) << '\\n';\n    cout << solve({4,3}) << '\\n';\n    cout << solve({5,5,5,1}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <queue>\n#include <functional>\nusing namespace std;\n\nint main() {\n    vector<int> x = {102,99,101,98};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Book imbalance",
  "cpp": true,
  "concept": "Signed sizes represent depth at the best bid and ask. Normalising the difference by total volume puts snapshots on the same scale.",
  "task": "Return 100 × (bid size − ask size) / total size, truncating toward zero. Positive sizes are bids. Empty depth gives zero.",
  "hint": "Use signed arithmetic and guard a zero denominator. O(n).",
  "stretch": "Build a five-level weighted imbalance and explain why it is only a feature.",
  "tests": [
   [
    "solve({2,3,-2})",
    "42"
   ],
   [
    "solve({-5,1})",
    "-66"
   ],
   [
    "solve({4,-4})",
    "0"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({2,3,-2}) << '\\n';\n    cout << solve({-5,1}) << '\\n';\n    cout << solve({4,-4}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    long long delta=0,total=0;\n    for(long long n:x){delta+=n; total+=n<0?-n:n;}\n    return total?100*delta/total:0;\n}\n\nint main() {\n    cout << solve({2,3,-2}) << '\\n';\n    cout << solve({-5,1}) << '\\n';\n    cout << solve({4,-4}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> x = {2,3,-2};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Review · limit fills",
  "cpp": true,
  "concept": "A buy limit specifies a maximum acceptable execution price. Price priority requires skipping expensive levels only after considering every cheaper ask.",
  "task": "First two entries are limit and desired size. Remaining entries are (ask, quantity) pairs. Return executed notional.",
  "hint": "Budget 30 minutes. Aggregate identical levels before sweeping. O(n log n).",
  "stretch": "Add partial fill reports and verify original size equals filled plus remaining.",
  "tests": [
   [
    "solve({101,4,101,4,99,2})",
    "400"
   ],
   [
    "solve({98,2,99,1})",
    "0"
   ],
   [
    "solve({100,8,99,3})",
    "297"
   ],
   [
    "solve({100,2})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({101,4,101,4,99,2}) << '\\n';\n    cout << solve({98,2,99,1}) << '\\n';\n    cout << solve({100,8,99,3}) << '\\n';\n    cout << solve({100,2}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    map<int,long long> asks;\n    for(size_t i=2;i<x.size();i+=2) asks[x[i]]+=x[i+1];\n    long long cost=0,left=x[1];\n    for(auto [p,q]:asks){\n        if(p>x[0] || !left) break;\n        auto take=min(left,q);\n        cost+=p*take;\n        left-=take;\n    }\n    return cost;\n}\n\nint main() {\n    cout << solve({101,4,101,4,99,2}) << '\\n';\n    cout << solve({98,2,99,1}) << '\\n';\n    cout << solve({100,8,99,3}) << '\\n';\n    cout << solve({100,2}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {101,4,101,4,99,2};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Counting paths",
  "concept": "Each sequence of n up or down moves with k ups is a choice of k indices. Distinct paths can have the same terminal price.",
  "task": "Count paths with exactly k ups in n moves. Invalid k gives 0.",
  "hint": "Use n choose k. A direct product needs O(min(k,n−k)) factors.",
  "stretch": "Derive Pascal’s recurrence by conditioning on the last move.",
  "tests": [
   [
    "solve(5,2)",
    "10"
   ],
   [
    "solve(0,0)",
    "1"
   ],
   [
    "solve(4,5)",
    "0"
   ],
   [
    "solve(3,-1)",
    "0"
   ]
  ],
  "starter": "def solve(n, k):\n    # Your code here\n    pass\n\nprint(solve(5,2))",
  "ref": "def solve(n, k):\n    from math import comb\n    return comb(n,k) if 0<=k<=n else 0\n\nprint(solve(5,2))",
  "demo": "n, k = (5,2)\nprint(n, k)"
 },
 {
  "title": "Conditional fills",
  "concept": "Bayes’ rule reweights regimes by the likelihood of the event actually observed. Total probability supplies the denominator.",
  "task": "Given prior fast probability p and fill probabilities a if fast and b otherwise, return P(fast given fill), or None for an impossible fill.",
  "hint": "The joint probability of fast and fill is p × a. O(1).",
  "stretch": "Update the posterior for two conditionally independent fills.",
  "tests": [
   [
    "solve(.2,.8,.1)",
    "0.6666666666666666"
   ],
   [
    "solve(.5,.3,.3)",
    "0.5"
   ],
   [
    "solve(.8,0,0)",
    "None"
   ]
  ],
  "starter": "def solve(p, a, b):\n    # Your code here\n    pass\n\nprint(solve(.2,.8,.1))",
  "ref": "def solve(p, a, b):\n    z=p*a+(1-p)*b\n    return p*a/z if z else None\n\nprint(solve(.2,.8,.1))",
  "demo": "p, a, b = (.2,.8,.1)\nprint(p, a, b)"
 },
 {
  "title": "Waiting times",
  "concept": "For independent attempts with fixed success probability p, missing k attempts has probability (1 − p) to the power k.",
  "task": "Return probability of a first fill by attempt k inclusive.",
  "hint": "Take the complement. Avoid summing all success times.",
  "stretch": "Derive the expected waiting time by conditioning on attempt one.",
  "tests": [
   [
    "solve(.25,3)",
    "0.578125"
   ],
   [
    "solve(0,7)",
    "0"
   ],
   [
    "solve(1,0)",
    "0"
   ],
   [
    "solve(1,1)",
    "1"
   ]
  ],
  "starter": "def solve(p, k):\n    # Your code here\n    pass\n\nprint(solve(.25,3))",
  "ref": "def solve(p, k):\n    return 1-(1-p)**k\n\nprint(solve(.25,3))",
  "demo": "p, k = (.25,3)\nprint(p, k)"
 },
 {
  "title": "Expected edge",
  "concept": "A weighted average of outcomes is an expectation. A fixed fee is paid in every scenario, including losses.",
  "task": "Compute expected net ticks for (probability, gross ticks) pairs and fixed fee.",
  "hint": "Sum probability times payoff in O(n).",
  "stretch": "Solve for the break-even win probability with gains of 3 and losses of 2.",
  "tests": [
   [
    "solve([(.6,2),(.4,-3)],.2)",
    "-0.20000000000000023"
   ],
   [
    "solve([(1,5)],1)",
    "4"
   ],
   [
    "solve([(.5,3),(.5,-1)],1)",
    "0.0"
   ]
  ],
  "starter": "def solve(outcomes, fee):\n    # Your code here\n    pass\n\nprint(solve([(.6,2),(.4,-3)],.2))",
  "ref": "def solve(outcomes, fee):\n    return sum(p*x for p,x in outcomes)-fee\n\nprint(solve([(.6,2),(.4,-3)],.2))",
  "demo": "outcomes, fee = ([(.6,2),(.4,-3)],.2)\nprint(outcomes, fee)"
 },
 {
  "title": "Without replacement",
  "concept": "Sampling from a finite queue changes the next draw. A hypergeometric probability counts subsets of both categories and divides by all possible subsets.",
  "task": "For g good and b bad items, draw n uniformly without replacement. Return probability of exactly k good. Assume 0 ≤ n ≤ g + b.",
  "hint": "Choose k of g and n−k of b. Account for impossible counts.",
  "stretch": "Compare with a binomial model as the population grows.",
  "tests": [
   [
    "solve(3,2,2,1)",
    "0.6"
   ],
   [
    "solve(2,3,3,3)",
    "0"
   ],
   [
    "solve(2,2,0,0)",
    "1.0"
   ]
  ],
  "starter": "def solve(g, b, n, k):\n    # Your code here\n    pass\n\nprint(solve(3,2,2,1))",
  "ref": "def solve(g, b, n, k):\n    from math import comb\n    if not 0<=k<=g or not 0<=n-k<=b: return 0\n    return comb(g,k)*comb(b,n-k)/comb(g+b,n)\n\nprint(solve(3,2,2,1))",
  "demo": "g, b, n, k = (3,2,2,1)\nprint(g, b, n, k)"
 },
 {
  "title": "Barrier probability",
  "concept": "A probability tree recombines at equal positions. Dynamic programming merges their mass. Discard paths as soon as they hit the upper barrier.",
  "task": "For a fair walk starting at 0, return probability of reaching positive level h by step n.",
  "hint": "Track surviving mass in O(n²) time and O(n) space.",
  "stretch": "Allow unequal up and down probabilities. Verify by enumerating small trees.",
  "tests": [
   [
    "solve(3,1)",
    "0.625"
   ],
   [
    "solve(2,2)",
    "0.25"
   ],
   [
    "solve(0,1)",
    "0.0"
   ],
   [
    "solve(5,8)",
    "0.0"
   ]
  ],
  "starter": "def solve(n, h):\n    # Your code here\n    pass\n\nprint(solve(3,1))",
  "ref": "def solve(n, h):\n    mass={0:1.0}\n    for _ in range(n):\n        nxt={}\n        for i,p in mass.items():\n            for j in [i-1,i+1]:\n                if j<h: nxt[j]=nxt.get(j,0)+p/2\n        mass=nxt\n    return 1-sum(mass.values())\n\nprint(solve(3,1))",
  "demo": "n, h = (3,1)\nprint(n, h)"
 },
 {
  "title": "Review · bet sizing",
  "concept": "A binomial count can price a terminal payoff by weighting each possible state. Only the final number of up moves matters for this payoff.",
  "task": "Return expected max(2k − n − strike, 0) when k counts successes in n independent trials of probability p.",
  "hint": "Budget 25 minutes. Sum n+1 states instead of enumerating all paths.",
  "stretch": "Compute the same expectation using dynamic programming.",
  "tests": [
   [
    "solve(2,.5,0)",
    "0.5"
   ],
   [
    "solve(3,1,1)",
    "2"
   ],
   [
    "solve(0,.5,0)",
    "0.0"
   ],
   [
    "solve(4,.25,1)",
    "0.05859375"
   ]
  ],
  "starter": "def solve(n, p, strike):\n    # Your code here\n    pass\n\nprint(solve(2,.5,0))",
  "ref": "def solve(n, p, strike):\n    from math import comb\n    return sum(max(2*k-n-strike,0)*comb(n,k)*p**k*(1-p)**(n-k) for k in range(n+1))\n\nprint(solve(2,.5,0))",
  "demo": "n, p, strike = (2,.5,0)\nprint(n, p, strike)"
 },
 {
  "title": "Stable variance",
  "concept": "Welford’s algorithm updates a mean and sum of squared deviations without subtracting two large, nearly equal raw moments.",
  "task": "Return sample variance from a single pass, or None for fewer than two values.",
  "hint": "Multiply the differences from the old and new means. O(n), O(1) space.",
  "stretch": "Combine summaries from two partitions without rereading their events.",
  "tests": [
   [
    "solve(iter([1,2,3]))",
    "1.0"
   ],
   [
    "solve([1000000001,1000000003])",
    "2.0"
   ],
   [
    "solve([4])",
    "None"
   ],
   [
    "solve([])",
    "None"
   ]
  ],
  "starter": "def solve(xs):\n    # Your code here\n    pass\n\nprint(solve(iter([1,2,3])))",
  "ref": "def solve(xs):\n    n=m=s=0\n    for v in xs:\n        n+=1\n        d=v-m\n        m+=d/n\n        s+=d*(v-m)\n    return s/(n-1) if n>1 else None\n\nprint(solve(iter([1,2,3])))",
  "demo": "xs = iter([1,2,3])\nprint(xs)"
 },
 {
  "title": "Co-movement",
  "concept": "Covariance uses paired deviations from the two means. Its sign reflects whether positive deviations tend to occur together.",
  "task": "Compute sample covariance for two equally sized lists with at least two entries.",
  "hint": "Extract an off-diagonal entry. O(n).",
  "stretch": "Standardise to correlation and handle a constant series.",
  "tests": [
   [
    "solve([1,2,3],[3,2,1])",
    "-1.0"
   ],
   [
    "solve([3,3],[1,2])",
    "0.0"
   ],
   [
    "solve([0,1],[0,2])",
    "1.0"
   ]
  ],
  "starter": "def solve(x, y):\n    # Your code here\n    pass\n\nprint(solve([1,2,3],[3,2,1]))",
  "ref": "def solve(x, y):\n    import numpy as np\n    return float(np.cov(x,y,ddof=1)[0,1])\n\nprint(solve([1,2,3],[3,2,1]))",
  "demo": "x, y = ([1,2,3],[3,2,1])\nprint(x, y)"
 },
 {
  "title": "Linear exposure",
  "concept": "With an intercept, a least squares slope equals covariance divided by predictor variance. A flat predictor makes the slope unidentified.",
  "task": "Return the regression slope of y on x, or None when all x are equal. Nonempty paired lists.",
  "hint": "Centre both vectors before taking dot products. O(n).",
  "stretch": "Compute the intercept and show that residuals sum to approximately zero.",
  "tests": [
   [
    "solve([1,2,3],[4,6,8])",
    "2.0"
   ],
   [
    "solve([1,1],[3,4])",
    "None"
   ],
   [
    "solve([0,1],[2,1])",
    "-1.0"
   ]
  ],
  "starter": "def solve(x, y):\n    # Your code here\n    pass\n\nprint(solve([1,2,3],[4,6,8]))",
  "ref": "def solve(x, y):\n    import numpy as np\n    a=np.array(x)-np.mean(x)\n    return float(a@(np.array(y)-np.mean(y))/(a@a)) if a@a else None\n\nprint(solve([1,2,3],[4,6,8]))",
  "demo": "x, y = ([1,2,3],[4,6,8])\nprint(x, y)"
 },
 {
  "title": "Bootstrap samples",
  "concept": "A bootstrap replicates a statistic on resampled observations with replacement. Repeated indices represent repeated draws and must be kept.",
  "task": "Return each resample mean given nonempty lists of zero-based draw indices. Round to four decimals.",
  "hint": "Loop over all drawn indices. Time scales with total draws.",
  "stretch": "Generate 1,000 seeded replicates and find percentile limits. Try blocks for serial data.",
  "tests": [
   [
    "solve([1,3,8],[[0,0,1],[2,1,0]])",
    "[1.6667, 4.0]"
   ],
   [
    "solve([2],[[0]])",
    "[2.0]"
   ],
   [
    "solve([1],[])",
    "[]"
   ]
  ],
  "starter": "def solve(x, draws):\n    # Your code here\n    pass\n\nprint(solve([1,3,8],[[0,0,1],[2,1,0]]))",
  "ref": "def solve(x, draws):\n    return [round(sum(x[i] for i in d)/len(d),4) for d in draws]\n\nprint(solve([1,3,8],[[0,0,1],[2,1,0]]))",
  "demo": "x, draws = ([1,3,8],[[0,0,1],[2,1,0]])\nprint(x, draws)"
 },
 {
  "title": "Variance reduction",
  "concept": "An antithetic estimator pairs noise z with −z. Averaging reduces variance when paired payoffs are negatively correlated.",
  "task": "For each supplied shock z, average max(s+z−k,0) with max(s−z−k,0). Return the mean of pair averages. Shocks are nonempty.",
  "hint": "Each pair has weight 1/n. O(n).",
  "stretch": "Compare standard errors at equal payoff evaluation counts.",
  "tests": [
   [
    "solve([1,2],100,100)",
    "0.75"
   ],
   [
    "solve([2,4],90,100)",
    "0.0"
   ],
   [
    "solve([0],8,5)",
    "3.0"
   ]
  ],
  "starter": "def solve(shocks, s, k):\n    # Your code here\n    pass\n\nprint(solve([1,2],100,100))",
  "ref": "def solve(shocks, s, k):\n    return sum(max(s+z-k,0)+max(s-z-k,0) for z in shocks)/(2*len(shocks))\n\nprint(solve([1,2],100,100))",
  "demo": "shocks, s, k = ([1,2],100,100)\nprint(shocks, s, k)"
 },
 {
  "title": "Time dependence",
  "concept": "Lag-one autocorrelation compares each centred return with its predecessor. Dependence can invalidate an independent-samples confidence interval.",
  "task": "Return sum of adjacent centred products divided by sum of all squared deviations. Return None for zero variance. Nonempty input.",
  "hint": "Use one global mean. O(n).",
  "stretch": "Build a seeded AR(1) process and estimate coefficients from growing samples.",
  "tests": [
   [
    "solve([1,2,1,2])",
    "-0.75"
   ],
   [
    "solve([1,2,3])",
    "0.0"
   ],
   [
    "solve([5,5])",
    "None"
   ]
  ],
  "starter": "def solve(x):\n    # Your code here\n    pass\n\nprint(solve([1,2,1,2]))",
  "ref": "def solve(x):\n    m=sum(x)/len(x)\n    a=[v-m for v in x]\n    d=sum(v*v for v in a)\n    return sum(u*v for u,v in zip(a,a[1:]))/d if d else None\n\nprint(solve([1,2,1,2]))",
  "demo": "x = [1,2,1,2]\nprint(x)"
 },
 {
  "title": "Review · moving z-score",
  "concept": "A surprise score should compare a value with previously known history. Including the target dilutes large surprises.",
  "task": "Use the last value as target and all previous values as reference. Return z using sample deviation or None if undefined.",
  "hint": "Budget 15 minutes. Split off the target first. O(n).",
  "stretch": "Compute a rolling version on simulated data. Explain the effect of outliers.",
  "tests": [
   [
    "solve([1,2,3,4])",
    "2.0"
   ],
   [
    "solve([1,1,2])",
    "None"
   ],
   [
    "solve([4])",
    "None"
   ],
   [
    "solve([0,2,1])",
    "0.0"
   ]
  ],
  "starter": "def solve(x):\n    # Your code here\n    pass\n\nprint(solve([1,2,3,4]))",
  "ref": "def solve(x):\n    from statistics import mean,stdev\n    if len(x)<3: return None\n    s=stdev(x[:-1])\n    return (x[-1]-mean(x[:-1]))/s if s else None\n\nprint(solve([1,2,3,4]))",
  "demo": "x = [1,2,3,4]\nprint(x)"
 },
 {
  "title": "Virtual memory",
  "concept": "A virtual page number is an address divided by page size, rounded down. The remainder gives the offset. Distinct pages approximate the page working set.",
  "task": "Count distinct 4096-byte virtual pages touched by nonnegative byte addresses.",
  "hint": "Hash page numbers. Expected O(n).",
  "stretch": "On Linux compare first-touch and repeat timings. Browser exercises model hardware and cannot inspect host page faults.",
  "tests": [
   [
    "solve([0,1,4095,4096,8200])",
    "3"
   ],
   [
    "solve([])",
    "0"
   ],
   [
    "solve([8192,8193])",
    "1"
   ]
  ],
  "starter": "def solve(addresses):\n    # Your code here\n    pass\n\nprint(solve([0,1,4095,4096,8200]))",
  "ref": "def solve(addresses):\n    return len({a//4096 for a in addresses})\n\nprint(solve([0,1,4095,4096,8200]))",
  "demo": "addresses = [0,1,4095,4096,8200]\nprint(addresses)"
 },
 {
  "title": "Cache lines",
  "concept": "Several adjacent records can share one cache line. Counting unique lines describes the footprint, while hit rate also depends on access order and capacity.",
  "task": "Count distinct 64-byte lines touched by the first byte of each 8-byte element at the supplied indices. Base address is aligned.",
  "hint": "Multiply index by element width. Expected O(n).",
  "stretch": "Change the base offset by 32 bytes and predict which accesses split across lines.",
  "tests": [
   [
    "solve([0,1,7,8])",
    "2"
   ],
   [
    "solve([0,8,16,24])",
    "4"
   ],
   [
    "solve([])",
    "0"
   ]
  ],
  "starter": "def solve(indices):\n    # Your code here\n    pass\n\nprint(solve([0,1,7,8]))",
  "ref": "def solve(indices):\n    return len({i*8//64 for i in indices})\n\nprint(solve([0,1,7,8]))",
  "demo": "indices = [0,1,7,8]\nprint(indices)"
 },
 {
  "title": "Cache replacement",
  "concept": "A fully associative LRU cache evicts the least recently used line. Every hit moves a line to the newest end.",
  "task": "Return misses for a two-line cold LRU cache on this line-ID trace.",
  "hint": "Track recency separately from membership. Expected O(n).",
  "stretch": "Generalise to four sets of two lines each.",
  "tests": [
   [
    "solve([1,2,1,3,2])",
    "4"
   ],
   [
    "solve([])",
    "0"
   ],
   [
    "solve([1,1,1])",
    "1"
   ],
   [
    "solve([1,2,2,1])",
    "2"
   ]
  ],
  "starter": "def solve(trace):\n    # Your code here\n    pass\n\nprint(solve([1,2,1,3,2]))",
  "ref": "def solve(trace):\n    from collections import OrderedDict\n    q=OrderedDict()\n    miss=0\n    for x in trace:\n        if x in q: q.move_to_end(x)\n        else:\n            miss+=1\n            q[x]=1\n            if len(q)>2: q.popitem(last=False)\n    return miss\n\nprint(solve([1,2,1,3,2]))",
  "demo": "trace = [1,2,1,3,2]\nprint(trace)"
 },
 {
  "title": "Branch prediction",
  "concept": "A simple one-bit predictor predicts the last observed outcome. This toy model isolates the effect of ordering while real CPUs use more history.",
  "task": "Count prediction errors for a sequence of 0 and 1 outcomes, predicting 0 initially.",
  "hint": "Count transitions including the first prediction. O(n).",
  "stretch": "Implement a saturating two-bit counter and compare alternating inputs.",
  "tests": [
   [
    "solve([0,1,1,0])",
    "2"
   ],
   [
    "solve([1,0,1,0])",
    "4"
   ],
   [
    "solve([])",
    "0"
   ]
  ],
  "starter": "def solve(bits):\n    # Your code here\n    pass\n\nprint(solve([0,1,1,0]))",
  "ref": "def solve(bits):\n    return sum(a!=b for a,b in zip([0]+bits,bits))\n\nprint(solve([0,1,1,0]))",
  "demo": "bits = [0,1,1,0]\nprint(bits)"
 },
 {
  "title": "System call batching",
  "concept": "Crossing a kernel boundary has a fixed component. Batching amortises it while adding queueing delay for early arrivals.",
  "task": "Given n messages and capacity k > 0, return total microseconds for 5 per nonempty batch plus 2 per message.",
  "hint": "Round batch count up. O(1).",
  "stretch": "Add a timeout and simulate bursty arrivals. Compare throughput and tail latency.",
  "tests": [
   [
    "solve(10,4)",
    "35"
   ],
   [
    "solve(0,3)",
    "0"
   ],
   [
    "solve(1,100)",
    "7"
   ]
  ],
  "starter": "def solve(n, k):\n    # Your code here\n    pass\n\nprint(solve(10,4))",
  "ref": "def solve(n, k):\n    return ((n+k-1)//k)*5+2*n\n\nprint(solve(10,4))",
  "demo": "n, k = (10,4)\nprint(n, k)"
 },
 {
  "title": "Profiling hot paths",
  "concept": "Sampling profilers observe stacks. Counting leaf frames approximates exclusive time. Counting every frame measures inclusive presence instead.",
  "task": "Stacks run outermost to innermost. Return a dictionary of leaf counts, skipping empty stacks.",
  "hint": "Read the last frame of each nonempty sample. O(samples).",
  "stretch": "On your own Linux machine compare perf stat and perf record on a compiled loop. Explain sampling bias.",
  "tests": [
   [
    "solve([[\"main\",\"parse\"],[\"main\",\"parse\"],[\"main\",\"send\"],[]])",
    "{'parse': 2, 'send': 1}"
   ],
   [
    "solve([])",
    "{}"
   ],
   [
    "solve([[\"loop\"]])",
    "{'loop': 1}"
   ]
  ],
  "starter": "def solve(stacks):\n    # Your code here\n    pass\n\nprint(solve([[\"main\",\"parse\"],[\"main\",\"parse\"],[\"main\",\"send\"],[]]))",
  "ref": "def solve(stacks):\n    from collections import Counter\n    return dict(Counter(s[-1] for s in stacks if s))\n\nprint(solve([[\"main\",\"parse\"],[\"main\",\"parse\"],[\"main\",\"send\"],[]]))",
  "demo": "stacks = [[\"main\",\"parse\"],[\"main\",\"parse\"],[\"main\",\"send\"],[]]\nprint(stacks)"
 },
 {
  "title": "Review · speedup limits",
  "concept": "Amdahl’s law splits total time into unchanged and accelerated parts. Optimising a rare path caps total benefit.",
  "task": "Return overall speedup if fraction f of baseline time gets r times faster, r positive.",
  "hint": "Normalise baseline duration to one. O(1).",
  "stretch": "Given 70% in parsing, can parser work alone yield 4× overall? Justify using a limit.",
  "tests": [
   [
    "solve(.8,4)",
    "2.5"
   ],
   [
    "solve(0,50)",
    "1.0"
   ],
   [
    "solve(1,3)",
    "3.0"
   ],
   [
    "solve(.25,2)",
    "1.1428571428571428"
   ]
  ],
  "starter": "def solve(f, r):\n    # Your code here\n    pass\n\nprint(solve(.8,4))",
  "ref": "def solve(f, r):\n    return 1/(1-f+f/r)\n\nprint(solve(.8,4))",
  "demo": "f, r = (.8,4)\nprint(f, r)"
 },
 {
  "title": "Queue pressure",
  "concept": "A bounded queue must specify overflow behaviour. A producer can outrun a consumer even with equal long-run average rates.",
  "task": "Positive counts enqueue up to capacity, negative counts dequeue available items. Count dropped arrivals.",
  "hint": "Clamp occupancy after each event. O(n).",
  "stretch": "Compare blocking, dropping newest and dropping oldest on the same trace.",
  "tests": [
   [
    "solve([4,-1,5],5)",
    "3"
   ],
   [
    "solve([-5,1],1)",
    "0"
   ],
   [
    "solve([5],0)",
    "5"
   ],
   [
    "solve([],2)",
    "0"
   ]
  ],
  "starter": "def solve(events, cap):\n    # Your code here\n    pass\n\nprint(solve([4,-1,5],5))",
  "ref": "def solve(events, cap):\n    q=lost=0\n    for v in events:\n        lost+=max(q+v-cap,0)\n        q=max(0,min(cap,q+v))\n    return lost\n\nprint(solve([4,-1,5],5))",
  "demo": "events, cap = ([4,-1,5],5)\nprint(events, cap)"
 },
 {
  "title": "Publication order",
  "concept": "A producer must initialise data before publishing readiness. An acquire that observes a release can establish visibility. A trace model checks intended order only.",
  "task": "Events W, P and R mean write, publish and read. Each cycle must be WPR. Allow incomplete valid prefixes. Return a boolean.",
  "hint": "Use a three-state machine. O(n).",
  "stretch": "Sketch a C++ single-producer single-consumer queue with acquire and release. Explain how slot reuse is synchronised.",
  "tests": [
   [
    "solve(\"WPRWP\")",
    "True"
   ],
   [
    "solve(\"PR\")",
    "False"
   ],
   [
    "solve(\"WR\")",
    "False"
   ],
   [
    "solve(\"\")",
    "True"
   ]
  ],
  "starter": "def solve(events):\n    # Your code here\n    pass\n\nprint(solve(\"WPRWP\"))",
  "ref": "def solve(events):\n    return all(e==\"WPR\"[i%3] for i,e in enumerate(events))\n\nprint(solve(\"WPRWP\"))",
  "demo": "events = \"WPRWP\"\nprint(events)"
 },
 {
  "title": "False sharing",
  "concept": "Threads writing different words in one cache line can still transfer ownership. Count potential sharing rather than measured invalidations.",
  "task": "Given (thread ID, byte address) writes, count 64-byte lines written by more than one thread.",
  "hint": "Group writer sets by line. Expected O(n).",
  "stretch": "Separate head and tail counters onto aligned lines and design a native benchmark.",
  "tests": [
   [
    "solve([(1,0),(2,8),(1,64)])",
    "1"
   ],
   [
    "solve([(1,1),(1,2)])",
    "0"
   ],
   [
    "solve([])",
    "0"
   ]
  ],
  "starter": "def solve(writes):\n    # Your code here\n    pass\n\nprint(solve([(1,0),(2,8),(1,64)]))",
  "ref": "def solve(writes):\n    d={}\n    for t,a in writes: d.setdefault(a//64,set()).add(t)\n    return sum(len(s)>1 for s in d.values())\n\nprint(solve([(1,0),(2,8),(1,64)]))",
  "demo": "writes = [(1,0),(2,8),(1,64)]\nprint(writes)"
 },
 {
  "title": "Network byte order",
  "concept": "A network protocol often encodes integers most significant byte first. Explicit widths avoid machine-dependent padding.",
  "task": "Decode each consecutive unsigned two-byte big-endian integer. Reject odd length with None.",
  "hint": "The high byte contributes 256 times its value. O(n).",
  "stretch": "Implement the inverse and test every boundary including 65535.",
  "tests": [
   [
    "solve([1,0,0,5,255,255])",
    "[256, 5, 65535]"
   ],
   [
    "solve([1])",
    "None"
   ],
   [
    "solve([])",
    "[]"
   ]
  ],
  "starter": "def solve(data):\n    # Your code here\n    pass\n\nprint(solve([1,0,0,5,255,255]))",
  "ref": "def solve(data):\n    if len(data)%2: return None\n    return [int.from_bytes(bytes(data[i:i+2]),\"big\") for i in range(0,len(data),2)]\n\nprint(solve([1,0,0,5,255,255]))",
  "demo": "data = [1,0,0,5,255,255]\nprint(data)"
 },
 {
  "title": "TCP framing",
  "concept": "TCP is a byte stream. A read may contain a partial message or several messages. A length prefix tells a decoder how many payload bytes to wait for.",
  "task": "Flatten byte chunks. Each frame starts with one size byte. Return complete payloads as lists and ignore an unfinished tail.",
  "hint": "Read the length before advancing. O(bytes).",
  "stretch": "Write an incremental parser that retains an unfinished suffix between reads.",
  "tests": [
   [
    "solve([[2,8],[9,1,3,4]])",
    "[[8, 9], [3]]"
   ],
   [
    "solve([[0,1],[2]])",
    "[[], [2]]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([[2,4]])",
    "[]"
   ]
  ],
  "starter": "def solve(chunks):\n    # Your code here\n    pass\n\nprint(solve([[2,8],[9,1,3,4]]))",
  "ref": "def solve(chunks):\n    a=[b for chunk in chunks for b in chunk]\n    i=0\n    out=[]\n    while i<len(a) and i+1+a[i]<=len(a):\n        n=a[i]\n        out.append(a[i+1:i+1+n])\n        i+=n+1\n    return out\n\nprint(solve([[2,8],[9,1,3,4]]))",
  "demo": "chunks = [[2,8],[9,1,3,4]]\nprint(chunks)"
 },
 {
  "title": "UDP sequence gaps",
  "concept": "Datagrams may arrive out of order or more than once. A temporary sequence gap can disappear after later packets arrive.",
  "task": "Return missing positive sequence numbers from 1 through the largest received ID. No wraparound.",
  "hint": "Use a set to deduplicate. O(n + max ID).",
  "stretch": "Design a bounded reorder window for a feed with 32-bit sequence numbers.",
  "tests": [
   [
    "solve([1,4,4,2])",
    "[3]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([3,1,2])",
    "[]"
   ],
   [
    "solve([4])",
    "[1, 2, 3]"
   ]
  ],
  "starter": "def solve(seq):\n    # Your code here\n    pass\n\nprint(solve([1,4,4,2]))",
  "ref": "def solve(seq):\n    seen=set(seq)\n    return [i for i in range(1,max(seen,default=0)+1) if i not in seen]\n\nprint(solve([1,4,4,2]))",
  "demo": "seq = [1,4,4,2]\nprint(seq)"
 },
 {
  "title": "Review · tail latency",
  "concept": "A single worker serves jobs in arrival order. Queueing accumulates during bursts. End-to-end latency includes service plus waiting.",
  "task": "Given sorted (arrival, service time) pairs, return the worst completion latency. Empty gives 0.",
  "hint": "Start each job after arrival and previous completion. O(n).",
  "stretch": "Implement a k-server simulation using a heap. Report p50 and p99 for 1, 2 and 4 workers.",
  "tests": [
   [
    "solve([(0,4),(1,3),(2,1)])",
    "6"
   ],
   [
    "solve([])",
    "0"
   ],
   [
    "solve([(1,2),(8,2)])",
    "2"
   ]
  ],
  "starter": "def solve(jobs):\n    # Your code here\n    pass\n\nprint(solve([(0,4),(1,3),(2,1)]))",
  "ref": "def solve(jobs):\n    end=worst=0\n    for a,s in jobs:\n        end=max(end,a)+s\n        worst=max(worst,end-a)\n    return worst\n\nprint(solve([(0,4),(1,3),(2,1)]))",
  "demo": "jobs = [(0,4),(1,3),(2,1)]\nprint(jobs)"
 },
 {
  "title": "Signal timing",
  "concept": "An end-of-day signal becomes usable for the next interval. Multiplying it by the return that generated it introduces look-ahead bias.",
  "task": "Given equal length period returns and end-of-period signals, return per-period strategy returns with zero initial exposure. Round to six decimals.",
  "hint": "Shift the signal one step before multiplication. O(n).",
  "stretch": "Add a configurable execution delay and verify the first eligible return.",
  "tests": [
   [
    "solve([.1,-.2,.3],[1,-1,1])",
    "[0.0, -0.2, -0.3]"
   ],
   [
    "solve([.3],[1])",
    "[0.0]"
   ],
   [
    "solve([],[])",
    "[]"
   ]
  ],
  "starter": "def solve(r, signal):\n    # Your code here\n    pass\n\nprint(solve([.1,-.2,.3],[1,-1,1]))",
  "ref": "def solve(r, signal):\n    return [round(x*s,6) for x,s in zip(r,[0]+signal)]\n\nprint(solve([.1,-.2,.3],[1,-1,1]))",
  "demo": "r, signal = ([.1,-.2,.3],[1,-1,1])\nprint(r, signal)"
 },
 {
  "title": "Turnover costs",
  "concept": "Trading fees depend on changes in position. Flipping from short one to long one trades two units.",
  "task": "Given target positions, starting flat, return total cost at fee per traded unit. Leave the final position open.",
  "hint": "Accumulate absolute differences. O(n).",
  "stretch": "Separate spread, commission and a quadratic impact term. Compare slow and fast signals.",
  "tests": [
   [
    "solve([1,1,-1,0],.5)",
    "2.0"
   ],
   [
    "solve([],2)",
    "0"
   ],
   [
    "solve([-2,2],1)",
    "6"
   ]
  ],
  "starter": "def solve(pos, fee):\n    # Your code here\n    pass\n\nprint(solve([1,1,-1,0],.5))",
  "ref": "def solve(pos, fee):\n    return fee*sum(abs(a-b) for a,b in zip([0]+pos,pos))\n\nprint(solve([1,1,-1,0],.5))",
  "demo": "pos, fee = ([1,1,-1,0],.5)\nprint(pos, fee)"
 },
 {
  "title": "Cash and inventory",
  "concept": "Buying reduces cash and raises inventory. Selling reverses both. Marking inventory at the final price gives total equity relative to starting cash.",
  "task": "Start flat with no cash. Process (price, signed buy quantity) trades. Return final equity at mark.",
  "hint": "Revalue every fill at the same mark. O(n).",
  "stretch": "Track realised and unrealised P&L separately with FIFO lots.",
  "tests": [
   [
    "solve([(10,5),(12,-2)],11)",
    "7"
   ],
   [
    "solve([(8,-3)],10)",
    "-6"
   ],
   [
    "solve([],20)",
    "0"
   ]
  ],
  "starter": "def solve(trades, mark):\n    # Your code here\n    pass\n\nprint(solve([(10,5),(12,-2)],11))",
  "ref": "def solve(trades, mark):\n    return sum((mark-p)*q for p,q in trades)\n\nprint(solve([(10,5),(12,-2)],11))",
  "demo": "trades, mark = ([(10,5),(12,-2)],11)\nprint(trades, mark)"
 },
 {
  "title": "Execution shortfall",
  "concept": "A buyer pays a cost when fills exceed the decision price. For a seller the sign reverses. Quantity weighting captures partial fills.",
  "task": "Return total signed cost for fills (price, size), decision price d and side +1 for buy or −1 for sell.",
  "hint": "Use size times signed price difference. O(n).",
  "stretch": "Account for unfilled quantity at the end-of-window mark.",
  "tests": [
   [
    "solve([(101,2),(99,1)],100,1)",
    "1"
   ],
   [
    "solve([(99,5)],100,-1)",
    "5"
   ],
   [
    "solve([],90,1)",
    "0"
   ]
  ],
  "starter": "def solve(fills, d, side):\n    # Your code here\n    pass\n\nprint(solve([(101,2),(99,1)],100,1))",
  "ref": "def solve(fills, d, side):\n    return side*sum((p-d)*q for p,q in fills)\n\nprint(solve([(101,2),(99,1)],100,1))",
  "demo": "fills, d, side = ([(101,2),(99,1)],100,1)\nprint(fills, d, side)"
 },
 {
  "title": "Walk-forward testing",
  "concept": "Chronological splits preserve the order of information. Fitting a scaler on all rows before splitting leaks test-set information.",
  "task": "Return [train_start, test_start, test_end] for every full rolling train and test window. Start at 0 and step by test length. End is exclusive. Lengths are positive.",
  "hint": "Require the full test window to fit. O(windows).",
  "stretch": "Add a gap between training and evaluation for overlapping labels.",
  "tests": [
   [
    "solve(10,4,2)",
    "[[0, 4, 6], [2, 6, 8], [4, 8, 10]]"
   ],
   [
    "solve(5,4,2)",
    "[]"
   ],
   [
    "solve(8,3,2)",
    "[[0, 3, 5], [2, 5, 7]]"
   ]
  ],
  "starter": "def solve(n, train, test):\n    # Your code here\n    pass\n\nprint(solve(10,4,2))",
  "ref": "def solve(n, train, test):\n    return [[i,i+train,i+train+test] for i in range(0,n-train-test+1,test)]\n\nprint(solve(10,4,2))",
  "demo": "n, train, test = (10,4,2)\nprint(n, train, test)"
 },
 {
  "title": "Risk-adjusted returns",
  "concept": "With zero risk-free return, a simple annualised Sharpe estimate scales mean daily excess return by √252 over sample volatility. Serial dependence complicates this scaling.",
  "task": "Return that estimate or None for fewer than two observations or zero deviation.",
  "hint": "Use sample standard deviation. O(n).",
  "stretch": "Compare a strategy with its net-of-fee version and report drawdown too.",
  "tests": [
   [
    "solve([.01,.02,-.01])",
    "6.92820323027551"
   ],
   [
    "solve([1,1])",
    "None"
   ],
   [
    "solve([])",
    "None"
   ],
   [
    "solve([-1,0,1])",
    "0.0"
   ]
  ],
  "starter": "def solve(returns):\n    # Your code here\n    pass\n\nprint(solve([.01,.02,-.01]))",
  "ref": "def solve(returns):\n    from statistics import mean,stdev\n    if len(returns)<2: return None\n    s=stdev(returns)\n    return 252**.5*mean(returns)/s if s else None\n\nprint(solve([.01,.02,-.01]))",
  "demo": "returns = [.01,.02,-.01]\nprint(returns)"
 },
 {
  "title": "Review · strategy replay",
  "concept": "A backtest needs an explicit event clock. Here the position held before a price change earns that change, then rebalancing incurs fees.",
  "task": "Given equal length prices and targets, return net final P&L starting flat. Trade each target at its current price, pay fee per changed unit, and leave the last position open.",
  "hint": "Budget 25 minutes. Earn P&L before changing exposure. O(n).",
  "stretch": "Cross-check a cash ledger with a vectorised implementation on 100 random tapes.",
  "tests": [
   [
    "solve([100,103,102],[1,-1,0],.5)",
    "2.0"
   ],
   [
    "solve([100],[2],1)",
    "-2"
   ],
   [
    "solve([],[],1)",
    "0"
   ]
  ],
  "starter": "def solve(prices, targets, fee):\n    # Your code here\n    pass\n\nprint(solve([100,103,102],[1,-1,0],.5))",
  "ref": "def solve(prices, targets, fee):\n    pos=pnl=0\n    for i,(p,t) in enumerate(zip(prices,targets)):\n        if i: pnl+=pos*(p-prices[i-1])\n        pnl-=fee*abs(t-pos)\n        pos=t\n    return pnl\n\nprint(solve([100,103,102],[1,-1,0],.5))",
  "demo": "prices, targets, fee = ([100,103,102],[1,-1,0],.5)\nprint(prices, targets, fee)"
 },
 {
  "title": "Engine · event validation",
  "cpp": true,
  "concept": "An event log needs a deterministic replay order. A strictly increasing sequence allows gaps while rejecting duplicates and reordering.",
  "task": "Return the zero-based index of the first non-increasing sequence number, or −1.",
  "hint": "Scan adjacent pairs once. O(n).",
  "stretch": "Support bounded reordering and report unresolved gaps.",
  "tests": [
   [
    "solve({1,2,4,4})",
    "3"
   ],
   [
    "solve({5,3})",
    "1"
   ],
   [
    "solve({1,3,5})",
    "-1"
   ],
   [
    "solve({})",
    "-1"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({1,2,4,4}) << '\\n';\n    cout << solve({5,3}) << '\\n';\n    cout << solve({1,3,5}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    for(size_t i=1;i<x.size();++i)\n        if(x[i]<=x[i-1]) return i;\n    return -1;\n}\n\nint main() {\n    cout << solve({1,2,4,4}) << '\\n';\n    cout << solve({5,3}) << '\\n';\n    cout << solve({1,3,5}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> x = {1,2,4,4};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Engine · order routing",
  "cpp": true,
  "concept": "A price-time engine maintains a FIFO per price and an index over prices. Selecting the correct resting order is independent of how the order was stored.",
  "task": "Given alternating ask price and unique order ID, return the oldest ID at the cheapest price. Empty gives −1.",
  "hint": "Append IDs in arrival order. O(n log levels).",
  "stretch": "Extend to routed buy and sell orders. Maintain per-order quantity.",
  "tests": [
   [
    "solve({102,4,101,8,101,3})",
    "8"
   ],
   [
    "solve({90,5})",
    "5"
   ],
   [
    "solve({})",
    "-1"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <map>\n#include <deque>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({102,4,101,8,101,3}) << '\\n';\n    cout << solve({90,5}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <map>\n#include <deque>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    map<int,deque<int>> asks;\n    for(size_t i=0;i<x.size();i+=2) asks[x[i]].push_back(x[i+1]);\n    return asks.empty()?-1:asks.begin()->second.front();\n}\n\nint main() {\n    cout << solve({102,4,101,8,101,3}) << '\\n';\n    cout << solve({90,5}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <map>\n#include <deque>\nusing namespace std;\n\nint main() {\n    vector<int> x = {102,4,101,8,101,3};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Engine · resting prices",
  "cpp": true,
  "concept": "When an incoming order crosses the book, this model trades at the resting order’s price. Signed prices encode one unit per order.",
  "task": "Positive limit orders buy and negative orders sell at absolute price. Match whenever possible, otherwise rest. Return total traded value.",
  "hint": "Use a multiset per side. Erase by iterator so equal prices survive. O(n log n).",
  "stretch": "Log maker and taker IDs. Show how reversing input order changes execution value.",
  "tests": [
   [
    "solve({101,-99})",
    "101"
   ],
   [
    "solve({-99,101})",
    "99"
   ],
   [
    "solve({-102,-100,101,105})",
    "202"
   ],
   [
    "solve({90,-110})",
    "0"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <set>\n#include <iterator>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({101,-99}) << '\\n';\n    cout << solve({-99,101}) << '\\n';\n    cout << solve({-102,-100,101,105}) << '\\n';\n    cout << solve({90,-110}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <set>\n#include <iterator>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    multiset<int> bids,asks;\n    long long value=0;\n    for(int p:x){\n        if(p>0){\n            if(!asks.empty() && *asks.begin()<=p){\n                value+=*asks.begin(); asks.erase(asks.begin());\n            }else bids.insert(p);\n        }else{\n            if(!bids.empty() && *bids.rbegin()>=-p){\n                auto it=prev(bids.end());\n                value+=*it; bids.erase(it);\n            }else asks.insert(-p);\n        }\n    }\n    return value;\n}\n\nint main() {\n    cout << solve({101,-99}) << '\\n';\n    cout << solve({-99,101}) << '\\n';\n    cout << solve({-102,-100,101,105}) << '\\n';\n    cout << solve({90,-110}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <set>\n#include <iterator>\nusing namespace std;\n\nint main() {\n    vector<int> x = {101,-99};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Engine · conservation",
  "cpp": true,
  "concept": "A fill removes the same quantity from both sides. For an always-crossing single price, matched size is limited by the smaller cumulative side.",
  "task": "Positive quantities buy and negative quantities sell at a single price. Return total units matched, counted once.",
  "hint": "Track two totals in O(n) time with constant space.",
  "stretch": "Use this result as a property test for a FIFO matching engine with arbitrary quantities.",
  "tests": [
   [
    "solve({5,-3,-6,2})",
    "7"
   ],
   [
    "solve({8,3})",
    "0"
   ],
   [
    "solve({2,-2})",
    "2"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({5,-3,-6,2}) << '\\n';\n    cout << solve({8,3}) << '\\n';\n    cout << solve({2,-2}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    long long b=0,s=0;\n    for(long long q:x) if(q>0) b+=q; else s-=q;\n    return min(b,s);\n}\n\nint main() {\n    cout << solve({5,-3,-6,2}) << '\\n';\n    cout << solve({8,3}) << '\\n';\n    cout << solve({2,-2}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {5,-3,-6,2};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Mock · optimal execution",
  "concept": "A dynamic program can minimise cost when each time slot has a nonlinear price schedule. State is the exact quantity already filled.",
  "task": "Each row lists costs for 0, 1, … units in one slot. Choose one entry per row to buy exactly k units at minimum cost. Return None if impossible.",
  "hint": "Budget 25 minutes. Keep current and next states separate. O(slots × k × choices).",
  "stretch": "Return the actual schedule using parent pointers. Discuss ties.",
  "tests": [
   [
    "solve([[0,5,13],[0,6,14]],2)",
    "11"
   ],
   [
    "solve([[0,1]],3)",
    "None"
   ],
   [
    "solve([],0)",
    "0"
   ],
   [
    "solve([[0,3,4],[0,8]],2)",
    "4"
   ]
  ],
  "starter": "def solve(rows, k):\n    # Your code here\n    pass\n\nprint(solve([[0,5,13],[0,6,14]],2))",
  "ref": "def solve(rows, k):\n    dp={0:0}\n    for row in rows:\n        nxt={}\n        for q,v in dp.items():\n            for i,c in enumerate(row):\n                if i+q<=k: nxt[i+q]=min(nxt.get(i+q,float(\"inf\")),v+c)\n        dp=nxt\n    return dp.get(k)\n\nprint(solve([[0,5,13],[0,6,14]],2))",
  "demo": "rows, k = ([[0,5,13],[0,6,14]],2)\nprint(rows, k)"
 },
 {
  "title": "Mock · feed merger",
  "concept": "Independent feeds are sorted locally. A heap of current stream heads restores global ordering without sorting the entire tape.",
  "task": "Merge lists of increasing timestamps into a list of (time, feed index) tuples. Break ties by smaller zero-based feed index. Keep duplicates.",
  "hint": "Budget 20 minutes. Capture each feed ID in a distinct function call. O(n log(feeds + 1)).",
  "stretch": "Implement manually with heappush and heappop. Describe the effect of a silent feed.",
  "tests": [
   [
    "solve([[1,4],[1,2],[]])",
    "[(1, 0), (1, 1), (2, 1), (4, 0)]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([[2,2],[2]])",
    "[(2, 0), (2, 0), (2, 1)]"
   ]
  ],
  "starter": "def solve(feeds):\n    # Your code here\n    pass\n\nprint(solve([[1,4],[1,2],[]]))",
  "ref": "def solve(feeds):\n    import heapq\n    def tag(i,xs):\n        for x in xs: yield x,i\n    return list(heapq.merge(*(tag(i,xs) for i,xs in enumerate(feeds))))\n\nprint(solve([[1,4],[1,2],[]]))",
  "demo": "feeds = [[1,4],[1,2],[]]\nprint(feeds)"
 },
 {
  "title": "Final · matching engine",
  "cpp": true,
  "concept": "Integrate crossing, resting price, partial fills and replay. Aggregation by price suffices for total notional. Individual maker IDs require a FIFO per level.",
  "task": "Replay (signed price, positive size) pairs. Positive prices buy, negative sell. Sweep crossing levels at resting prices, rest leftovers and return total notional.",
  "hint": "Budget 40 minutes. Store bids with negative keys so both best levels are first. O((orders + fills) log(levels + 1)).",
  "stretch": "Explain invariants aloud. Add cancels, a Python oracle and differential tests on random streams.",
  "tests": [
   [
    "solve({-100,2,-101,3,101,4})",
    "402"
   ],
   [
    "solve({102,3,-101,5,103,2})",
    "508"
   ],
   [
    "solve({100,1,-110,4})",
    "0"
   ],
   [
    "solve({99,1,99,2,-99,3})",
    "297"
   ],
   [
    "solve({})",
    "0"
   ]
  ],
  "starter": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    // Implement here. Keep main unchanged.\n    return 0;\n}\n\nint main() {\n    cout << solve({-100,2,-101,3,101,4}) << '\\n';\n    cout << solve({102,3,-101,5,103,2}) << '\\n';\n    cout << solve({100,1,-110,4}) << '\\n';\n    cout << solve({99,1,99,2,-99,3}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "ref": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nlong long solve(const vector<int>& x) {\n    map<int, long long> asks,bids;\n    long long total=0;\n    for(size_t i=0;i<x.size();i+=2){\n        bool buy=x[i]>0;\n        int price=buy?x[i]:-x[i];\n        long long q=x[i+1];\n        auto& other=buy?asks:bids;\n        auto& own=buy?bids:asks;\n        while(q && !other.empty()){\n            auto it=other.begin();\n            int resting=buy?it->first:-it->first;\n            if(buy?resting>price:resting<price) break;\n            auto fill=min(q,it->second);\n            total+=fill*resting;\n            q-=fill;\n            if(!(it->second-=fill)) other.erase(it);\n        }\n        if(q) own[buy?-price:price]+=q;\n    }\n    return total;\n}\n\nint main() {\n    cout << solve({-100,2,-101,3,101,4}) << '\\n';\n    cout << solve({102,3,-101,5,103,2}) << '\\n';\n    cout << solve({100,1,-110,4}) << '\\n';\n    cout << solve({99,1,99,2,-99,3}) << '\\n';\n    cout << solve({}) << '\\n';\n}",
  "demo": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> x = {-100,2,-101,3,101,4};\n    for (int v : x) cout << v << \" \";\n    cout << endl;\n}"
 },
 {
  "title": "Project · event auditing",
  "concept": "Conservation and price priority are independent properties. A reference model can detect mismatches even when two implementations agree on volume.",
  "task": "Given pairs (expected, actual) of complete execution logs, return the list of (case index, first differing row) for mismatches. Include missing and extra rows.",
  "hint": "O(total rows). Compare prefixes and lengths.",
  "stretch": "Generate random books and shrink a failing trace by deleting events while retaining the failure.",
  "tests": [
   [
    "solve([([1],[1,2]),([2],[2]),([8],[9])])",
    "[(0, 1), (2, 0)]"
   ],
   [
    "solve([])",
    "[]"
   ],
   [
    "solve([([1,2],[])])",
    "[(0, 0)]"
   ]
  ],
  "starter": "def solve(cases):\n    # Your code here\n    pass\n\nprint(solve([([1],[1,2]),([2],[2]),([8],[9])]))",
  "ref": "def solve(cases):\n    out=[]\n    for i,(a,b) in enumerate(cases):\n        for j in range(max(len(a),len(b))):\n            if j>=min(len(a),len(b)) or a[j]!=b[j]:\n                out.append((i,j)); break\n    return out\n\nprint(solve([([1],[1,2]),([2],[2]),([8],[9])]))",
  "demo": "cases = [([1],[1,2]),([2],[2]),([8],[9])]\nprint(cases)"
 },
 {
  "title": "Mock · optimal routing",
  "concept": "A route through venues incurs nonnegative delay per edge. Dijkstra finalises a node on its first minimum-cost removal. Duplicate heap entries allow simpler updates.",
  "task": "Given directed (u,v,delay) edges and target t, return minimum delay from node 0 or None.",
  "hint": "Discard stale heap entries. O((V + E) log(E + 2)).",
  "stretch": "Return a route under a maximum hop count and a mandatory checkpoint. Explain the new state space.",
  "tests": [
   [
    "solve([(0,1,8),(0,2,2),(2,1,1)],1)",
    "3"
   ],
   [
    "solve([],0)",
    "0"
   ],
   [
    "solve([(0,1,2),(1,0,1)],3)",
    "None"
   ]
  ],
  "starter": "def solve(edges, t):\n    # Your code here\n    pass\n\nprint(solve([(0,1,8),(0,2,2),(2,1,1)],1))",
  "ref": "def solve(edges, t):\n    import heapq\n    g={}\n    for a,b,c in edges: g.setdefault(a,[]).append((b,c))\n    q=[(0,0)]\n    seen=set()\n    while q:\n        d,u=heapq.heappop(q)\n        if u in seen: continue\n        if u==t: return d\n        seen.add(u)\n        for v,w in g.get(u,[]): heapq.heappush(q,(d+w,v))\n\nprint(solve([(0,1,8),(0,2,2),(2,1,1)],1))",
  "demo": "edges, t = ([(0,1,8),(0,2,2),(2,1,1)],1)\nprint(edges, t)"
 }
]
