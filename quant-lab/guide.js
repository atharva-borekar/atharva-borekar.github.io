const weeks=['Python streams & algorithms','Data tools & simulation','Modern C++ & memory','Order books','Probability','Statistics & simulation','Linux & performance','Concurrency & networks','Backtesting','Matching engine & interviews','Further projects']
const maths=`A trade is worth 20 with probability 0.7 and 40 otherwise. Expected value?|0.7 × 20 + 0.3 × 40 = 26. For 100 such trades the expected total is 2,600 by linearity.
Given a 20% prior, a 90% true signal rate and a 10% false signal rate, what is the posterior?|0.18 / (0.18 + 0.08) ≈ 69.23%. Count both sources of signals.
In 100 independent requests with 1% chance of a spike each, what is the chance of at least one spike?|1 − 0.99¹⁰⁰ ≈ 63.4%. Subtract the probability of no spike.
If a quote updates each second independently with probability 0.2, how long do you expect to wait?|E = 1 + 0.8E. Hence E = 5 seconds.
A bid is 101 with probability 0.6 and 99 otherwise. Expected bid given it exceeds 100?|Only 101 survives the condition, so the answer is 101.
A path converts at 1.2 then 0.9. Each leg retains 99%. What remains from 100?|100 × 1.2 × 0.9 × 0.99² = 105.8508.
Two trades occur at 0 and 60 seconds. How many are inside (0, 60]?|One. The opening boundary is excluded.
How many bytes in a contiguous float64 matrix of shape (500, 20)?|500 × 20 × 8 = 80,000 payload bytes.
Daily returns are 2% and −1% with weights 3/4 and 1/4. Portfolio return?|0.75 × 2% − 0.25 × 1% = 1.25%.
How many independent paths halve the standard error from 1,000 paths?|4,000 since standard error scales as 1/√n.
One unit trades at 20 and three at 12. VWAP?|(20 + 36)/4 = 14.
At t = 5, is a quote at t = 3 admissible with tolerance 2?|Yes. Age is exactly 2 and the tolerance is inclusive.
A scan keeps 10% of 1,000 rows and 2 of 8 equal-width columns. Fraction of payload retained?|0.10 × 2/8 = 2.5%. Actual disk reads depend on storage layout.
What gain recovers a 20% loss?|1/0.8 − 1 = 25%.
Does 100,000 squared fit in a signed 32-bit integer?|10¹⁰ exceeds 2³¹ − 1. Widen before multiplying.
How many 4-byte integers occupy a 32-byte span of elements?|32 / 4 = 8.
How many copies of a uniquely owned allocation are made by a pointer move?|Zero. Only ownership transfers.
How many doublings take capacity 1 to at least 1,000?|2⁹ = 512 and 2¹⁰ = 1,024, so ten.
Where does an 8-byte aligned field begin after byte offset 3 is occupied?|The next free offset is 4. Round up to 8 for four padding bytes.
What is write slot 23 in an 8-slot zero-indexed ring?|23 mod 8 = 7.
How many complete width-3 windows in 12 ticks?|12 − 3 + 1 = 10.
Best bid 99 and ask 103. Midpoint and half-spread?|(99 + 103)/2 = 101 and (103 − 99)/2 = 2.
What is the depth at 101 for sizes 8, 2 and 4 there?|8 + 2 + 4 = 14.
Seven units arrive against sizes 4 and 6. What is left?|Fill 4 then 3, leaving 3 in the second order.
Five of 20 live orders cancel. Uniform probability of picking a survivor among the original IDs?|15/20 = 75%.
Buy 2 at 100 and 1 at 106. Average price?|306/3 = 102.
Bid size 30 and ask size 20. Imbalance?|(30 − 20)/50 = 20%.
A limit of 101 meets 2 at 100 and 5 at 102. Cost for demand of 4?|Only two fill. 2 × 100 = 200.
Exactly two heads in five fair tosses?|Choose 2 positions from 5. 10/32 = 31.25%.
Half the market is fast. Fill likelihoods are 0.8 and 0.2. Posterior fast given fill?|0.4/(0.4 + 0.1) = 80%.
At p = 0.5 what is the chance of first success on try three?|Miss twice then succeed. 0.5³ = 1/8.
Win 3 or lose 2, fee 0.5. Break-even probability?|3p − 2(1 − p) − 0.5 = 0 gives p = 0.5.
Draw two from three green and two blue. Both green?|3/5 × 2/4 = 3/10.
Fair walk hits +1 by step 3 with what probability?|Up first or down then up twice. 1/2 + 1/8 = 5/8.
Two fair moves of ±1 from zero. Mean positive part of final position?|Only two ups pay 2. Expected payoff is 2/4 = 0.5.
Sample variance of 1, 2, 3?|Mean 2, squared deviations total 2. Divide by 2 to get 1.
Covariance of X and −X if variance is 4?|Linearity gives −4.
Covariance 6 and predictor variance 3. Slope?|6 / 3 = 2.
Chance an observation is omitted from 3 bootstrap draws of a 3-point sample?|(2/3)³ = 8/27.
Equal variance 4 and correlation −0.5. Variance of the pair average?|(4 + 4 + 2 × (−2))/4 = 1.
Lag-one score for centred values 1, −1, 1, −1?|Adjacent products sum to −3. Divide by 4 for −0.75.
A new value 14 follows a baseline mean of 10 and deviation 2. z?|(14 − 10)/2 = 2.
Page number and offset for byte 8201 with 4 KiB pages?|8201 = 2 × 4096 + 9. Page 2, offset 9.
How many aligned lines for 17 eight-byte values at 64 bytes per line?|Ceiling of 136/64 gives 3.
Miss count on A B A C B with two LRU slots?|A, B and C miss. C evicts B, so the final B also misses. Total 4.
One-bit predictor starts at zero. Errors for 1100?|Errors on first 1 and first 0. Total 2.
How many calls for 1,025 messages in batches of 64?|16 full batches and one partial give 17.
In 500 stack samples parsing appears in 125. Estimated inclusive share?|125/500 = 25%.
70% parallelisable. Maximum speedup?|The remaining 30% caps speedup at 1/0.3 ≈ 3.33×.
Capacity 10, occupancy 7 and 6 arrivals. Drops?|13 − 10 = 3.
How many orders of three distinct events satisfy W before P before R?|Only one out of 3! = 6.
Are offsets 8 and 56 in one aligned 64-byte line?|Both divide by 64 to give line zero.
Decode bytes 0x01 0x02 as unsigned big-endian.|1 × 256 + 2 = 258.
Four payloads of 8 bytes each with one size byte per frame. Total bytes?|4 × 9 = 36.
Receive sequence 1, 3, 3, 5. Missing fraction through 5?|2 and 4 are missing. 2/5 = 40%.
Jobs at 0 and 1 each take 4. Latency of second?|It finishes at 8. Latency is 8 − 1 = 7.
A long signal at close today precedes a −2% return tomorrow. Gross next-period return?|1 × (−2%) = −2%.
Move from −2 to +3 at 0.1 per unit. Fee?|5 × 0.1 = 0.5.
Buy 4 at 10, sell 1 at 12 and mark at 11. Equity?|Cash −28 plus inventory 33 gives 5.
Sell 3 at 98 with benchmark 100. Cost?|−1 × (98 − 100) × 3 = 6.
Train 6, test 2, step 2 on 12 rows. Full windows?|Starts at 0, 2 and 4. Total 3.
Daily mean 0.1% and standard deviation 1%. Annualised ratio?|0.1 × √252 ≈ 1.59 under the simple scaling model.
Buy at 10, sell at 13 with 0.5 per side. Net?|3 − 1 = 2.
How many gaps in 1, 2, 5 if every missing ID counts?|Two IDs, 3 and 4.
Two asks at 99, size 2 then 5. Which fills for a buy of 1?|The first order fills one and retains one.
A buy rests at 103 then a sell limit of 101 arrives. Fill price?|103 under resting-price execution.
Buys total 37, sells 28, all cross. Leftover?|28 matched and 9 buys remain.
Two units in one slot cost 9. One in each costs 4 and 3. Minimum?|min(9, 4 + 3) = 7.
A balanced heap holds 16 feeds. How many edges to the deepest node?|Floor of log₂16 = 4.
Buy 4 against 2 at 100 and 3 at 101. Value?|2 × 100 + 2 × 101 = 402.
A random test catches a bug independently with probability 0.1. Chance of catching it after 20?|1 − 0.9²⁰ ≈ 87.84%.
Direct latency 8, detour links 2 and 3. Saving?|8 − (2 + 3) = 3.`.split('\n').map(x=>x.split('|'))
const docs=[['Python · heapq','https://docs.python.org/3/library/heapq.html'],['Python · collections','https://docs.python.org/3/library/collections.html'],['NumPy','https://numpy.org/doc/stable/'],['pandas','https://pandas.pydata.org/docs/'],['Polars','https://docs.pola.rs/'],['C++ reference','https://en.cppreference.com/w/'],['Linux manual pages','https://man7.org/linux/man-pages/'],['JupyterLab','https://jupyterlab.readthedocs.io/en/stable/'],['Pyodide','https://pyodide.org/en/stable/']]

const steps=`Unpack price and quantity as each trade arrives|Push values until k slots are full|Compare the next value with the root, replace if larger and sort once at the end
Push into the lower heap|Transfer its largest value to the upper heap, then rebalance|Read the middle root or average both roots
Return early for an empty trace|Sort durations and compute ceil(0.99 × count)|Convert rank to index and test with 100 distinct values
Separate timestamp ordering from price|Locate the first position strictly after t|Step back once unless the insertion position is zero
Handle an empty node|Traverse the right subtree before emitting the price|Traverse the left subtree and test an unbalanced tree
Seed A with one unit|Copy the previous state for each round|Relax every edge from the old state and inspect C
Write the exact time interval|Track both value and volume in the queue|Expire every stale item and check the exact boundary
Build a new array|Select alternating entries through a stride of two|Double the view in place and convert back to a list
Write the shapes of returns and weights|Compute one weighted sum per row|Round only the final series
Compute the mean and sample deviation|Scale the deviation by the square root of the count|Add and subtract the margin before rounding
Name the columns and compute traded value|Group by symbol and sum values and sizes|Divide after grouping and return a dictionary
Create two frames with matching time key types|Join backward with inclusive tolerance|Fill missing bids before integer conversion
Choose the size predicate|Apply it to each row before projecting the price|Compare the retained order to the original rows
Build a running peak series|Divide each value by its own peak|Convert to losses and report the largest
Initialise a wide accumulator|Step through pairs by increments of two|Widen before multiplication and test the largest input
Construct a read-only span over the vector|Take the smaller of three and the current size|Iterate over the suffix without copying
Allocate storage with a single owner|Copy the elements while the owner lives|Walk backwards without decrementing unsigned zero
Start with zero capacity|Grow only when size reaches capacity|Count growth events separately from pushes
Track maximum alignment|Round the offset up before placing each field|Apply final padding for the next record
Zero all four slots|Subtract the overwritten value and insert the next tick|Wrap the index after every write
Evict indices before the current window|Drop dominated candidates from the back|Add the front value after warm-up
Split signed prices into sides|Track the highest bid and lowest positive ask magnitude|Check for a missing side before subtraction
Read pairs at a time|Aggregate size under each price key|Handle an empty book before reading the last key
Append arrivals to the back|Fill at the front until demand runs out|Remove only exhausted orders
Add positive IDs to a membership set|Erase each cancellation by absolute ID|Count only actual removals
Build a min-heap from asks|Pop until demand or supply runs out|Accumulate the prices of successful fills
Accumulate signed size and absolute size|Guard a zero denominator|Multiply before integer division
Load the ask levels into ascending order|Stop at the limit or at zero demand|Charge only the executed quantity
Choose positions for up moves|Reject impossible k values|Check k = 0 and k = n
Compute the joint probability of fast and filled|Add the slow contribution to obtain total fill probability|Divide only if observing a fill is possible
Compute the probability of missing one attempt|Raise to k for independent misses|Take the complement
Multiply each payoff by its probability|Sum contributions across mutually exclusive outcomes|Subtract the fixed fee once
Count all possible subsets|Count favourable choices from each category|Divide counts after handling impossible draws
Start with probability one at zero|Split probability equally between neighbouring positions|Drop barrier hits and subtract surviving mass from one
Enumerate possible counts of up moves|Weight each by the binomial mass|Apply the payoff floor before summing
Initialise count, mean and deviation sum|Update the mean using the old difference|Accumulate old times new difference and adjust degrees of freedom
Pair observations by time|Subtract each series mean|Sum paired products and divide by n − 1
Centre the predictor and target|Compute the predictor sum of squares|Divide the cross product by that sum when positive
Read each index list independently|Preserve repeated indices|Average each draw and round the final result
Pair each shock with its negative|Apply the payoff floor independently|Average both sides over every pair
Centre observations around one global mean|Multiply adjacent centred values|Normalise by total squared deviations
Separate the final observation|Estimate location and scale from earlier values|Divide the surprise by nonzero scale
Convert byte addresses to page numbers|Deduplicate repeated pages|Check the exact page boundary
Convert indices to byte offsets|Determine the line containing each offset|Count distinct line identifiers
Start with two empty slots|Update recency on both hits and misses|Evict the oldest line only on overflow
Set the initial prediction to zero|Count each disagreement before updating|Remember the actual outcome for the next step
Round the batch count up|Charge once per nonempty batch|Add the individual message costs
Skip empty stacks|Identify the innermost frame|Increment its sample count once
Set baseline time to one|Scale only the affected fraction|Divide baseline by new duration
Add arrivals to existing occupancy|Record excess before clipping|Clamp remaining occupancy to valid bounds
Determine the expected event from the current phase|Reject the first disagreement|Allow a prefix that ends mid-cycle
Convert each write address to a line number|Store distinct writers per line|Count lines with multiple writers
Reject incomplete pairs|Shift the first byte eight bits|Combine it with the low byte
Join chunks in stream order|Read the prefix and verify payload availability|Emit complete payloads and advance past the prefix too
Deduplicate arrivals|Find the highest observed number|List missing IDs in ascending order
Track when the worker becomes free|Start at the later of arrival and availability|Compare each finish time to its original arrival
Set the first exposure to zero|Pair each return with the previous signal|Round after multiplication
Insert a flat starting position|Compute each absolute position change|Multiply the total traded size by the fee
Record the signed size|Compare each fill with the final mark|Sum the revalued positions including sells
Measure execution price minus benchmark|Apply quantity and direction|Sum across all fills
Start training at index zero|Place the complete test window immediately afterward|Advance by the test length while all rows fit
Validate the sample size|Estimate daily mean and sample deviation|Apply annual scaling only when defined
Mark the previous position to the latest price|Pay the fee for rebalancing|Store the new position for the next interval
Start from the second event|Compare each pair of neighbours|Return immediately on the first violation
Group incoming IDs by price|Preserve queue order inside each level|Read the front of the least expensive ask
Inspect the best opposite price|Execute a single crossing unit at the resting quote|Rest each unmatched order on its own side
Sum buy volume and absolute sell volume|Pair units until one side runs out|Report just one side of each matched unit
Seed cost zero at quantity zero|For each slot try all feasible purchase sizes from old states|Keep the cheapest way to reach each exact quantity
Tag each stream with a stable ID|Put one head from each stream in a min-heap|Replace a popped head from the same stream until exhausted
Read the incoming side, price and quantity|Consume eligible opposite levels and delete exhausted prices|Rest any residual at the original limit and audit total value
Compare the shared prefix of both logs|Stop at the first unequal row or length mismatch|Emit at most one failure per case
Build a directed adjacency list|Pop the shortest unsettled distance from the queue|Relax neighbours until the target is final or the queue empties`.split('\n').map(s=>s.split('|'))

