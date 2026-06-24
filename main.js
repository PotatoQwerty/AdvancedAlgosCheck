// --- INPUT SAMPLE FOR VALIDATION ---
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];

// 1. GREEDY ALGORITHM (Activity Selection Problem)
// Time Complexity: O(n log n) due to sorting
function greedy(tasks) {
  // step 1: sort by end time (the key insight)
  const sorted = [...tasks].sort((a, b) => a.end - b.end);
  const result = [];
  let lastEnd = -Infinity;

  for (const task of sorted) {
    // step 2: pick task only if it starts after last one ends
    if (task.start >= lastEnd) {
      result.push(task);
      lastEnd = task.end;
    }
  }
  return result;
}

// 2. BRUTE-FORCE ALGORITHM
// Time Complexity: O(2^n) - Explores every subset combination
function bruteForce(tasks) {
  const n = tasks.length;
  let best = [];

  // iterate every possible subset (2^n combinations)
  for (let mask = 0; mask < (1 << n); mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(tasks[i]);
    }
    // sort subset by start time, then check for overlaps
    subset.sort((a, b) => a.start - b.start);
    let valid = true;
    for (let i = 1; i < subset.length; i++) {
      if (subset[i].start < subset[i-1].end) { valid = false; break; }
    }
    if (valid && subset.length > best.length) best = subset;
  }
  return best;
}

// --- VALIDATION AND BENCHMARKING ---

console.log("--- Validation with Sample Data ---");
const greedyResult = greedy(tasks);
console.log("Greedy Result Length:", greedyResult.length, greedyResult);

// Note: Brute-force works fine for small arrays like the sample (length 6)
const bruteForceResult = bruteForce(tasks);
console.log("Brute-Force Result Length:", bruteForceResult.length, bruteForceResult);


// 3. RUNNING BOTH WITH A LARGE INPUT (~10,000 tasks)
function generateRandomTasks(count) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const start = Math.floor(Math.random() * 1000);
    const end = start + Math.floor(Math.random() * 20) + 1;
    list.push({ start, end });
  }
  return list;
}

const largeTasks = generateRandomTasks(10000);

console.log("\n--- Performance Benchmarking (10,000 Tasks) ---");

console.time("Greedy Algorithm Execution Time");
const largeGreedyResult = greedyTaskSelector(largeTasks);
console.timeEnd("Greedy Algorithm Execution Time");
console.log(`Greedy found ${largeGreedyResult.length} non-overlapping tasks.`);

console.log("\n[Notice]: Brute Force execution skipped for 10,000 items because O(2^10000) would crash or freeze the browser indefinitely.");