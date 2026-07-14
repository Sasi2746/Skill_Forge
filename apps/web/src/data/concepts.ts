// ============================================
// PlacementGPT — Embedded CS Concept Content
// Rich theory content for the "Learn First" experience
// ============================================

export interface ConceptSection {
  title: string;
  content: string; // markdown-like content
}

export interface TopicConcept {
  slug: string;
  name: string;
  icon: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  description: string;
  estimatedTime: string; // e.g. "45 min"
  keyPoints: string[];
  sections: ConceptSection[];
  commonMistakes?: string[];
  interviewTips?: string[];
  relatedTopics?: string[];
}

export const concepts: TopicConcept[] = [
  // ============================================
  // DSA TOPICS
  // ============================================
  {
    slug: 'arrays',
    name: 'Arrays',
    icon: '📊',
    category: 'DSA',
    difficulty: 'EASY',
    description: 'Linear data structure storing elements at contiguous memory locations',
    estimatedTime: '60 min',
    keyPoints: [
      'Arrays store elements in contiguous memory',
      'Access by index is O(1)',
      'Insertion/deletion at arbitrary position is O(n)',
      'Fixed size in most languages (dynamic arrays like ArrayList grow automatically)',
      'Common patterns: Two pointers, Sliding window, Prefix sum',
    ],
    sections: [
      {
        title: 'What is an Array?',
        content: `An **array** is a collection of elements stored at contiguous memory locations. Each element can be accessed directly using its **index** (position number).

Think of an array like a row of lockers — each locker has a number (index) and holds one item (element). You can instantly go to locker #5 without checking lockers 1–4.

**Key Properties:**
- **Fixed size** (in C, Java) or **dynamic** (Python list, JS array)
- **Homogeneous** — all elements are the same type
- **Zero-indexed** — first element is at index 0

**Declaration Examples:**
\`\`\`
// JavaScript
let arr = [10, 20, 30, 40, 50];
console.log(arr[0]); // 10
console.log(arr[4]); // 50

// Python
arr = [10, 20, 30, 40, 50]
print(arr[0])  # 10

// Java
int[] arr = {10, 20, 30, 40, 50};
System.out.println(arr[0]); // 10
\`\`\``
      },
      {
        title: 'Time Complexity of Array Operations',
        content: `| Operation | Time Complexity | Explanation |
|-----------|----------------|-------------|
| Access by index | **O(1)** | Direct memory address calculation |
| Search (unsorted) | **O(n)** | Must check each element |
| Search (sorted) | **O(log n)** | Binary search |
| Insert at end | **O(1)** amortized | May need resize |
| Insert at beginning | **O(n)** | Shift all elements |
| Delete at index | **O(n)** | Shift elements to fill gap |

**Space Complexity:** O(n) where n is the number of elements.`
      },
      {
        title: 'Common Array Patterns',
        content: `### 1. Two Pointers
Use two pointers (start/end or slow/fast) to solve problems in O(n) time.

**Example — Two Sum (Sorted Array):**
\`\`\`
function twoSum(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    else if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}
\`\`\`

### 2. Sliding Window
Maintain a window of elements and slide it across the array.

**Example — Maximum sum subarray of size k:**
\`\`\`
function maxSumSubarray(arr, k) {
  let windowSum = 0, maxSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];
  maxSum = windowSum;
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}
\`\`\`

### 3. Prefix Sum
Pre-compute cumulative sums for range query problems.

\`\`\`
// prefix[i] = sum of arr[0..i-1]
// Sum of arr[l..r] = prefix[r+1] - prefix[l]
\`\`\``
      },
      {
        title: 'Kadane\'s Algorithm — Maximum Subarray Sum',
        content: `One of the most important array algorithms. Find the contiguous subarray with the maximum sum in O(n).

**Algorithm:**
1. Track current sum and maximum sum
2. At each element, decide: start new subarray OR extend current
3. Update maximum sum

\`\`\`
function kadane(arr) {
  let maxSum = arr[0];
  let currentSum = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  
  return maxSum;
}

// Example: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// Answer: 6 (subarray [4, -1, 2, 1])
\`\`\`

**Why it works:** If the current sum becomes negative, starting fresh from the next element is always better.`
      }
    ],
    commonMistakes: [
      'Off-by-one errors in loop bounds',
      'Not handling empty arrays',
      'Modifying array while iterating over it',
      'Forgetting arrays are zero-indexed',
    ],
    interviewTips: [
      'Always clarify: Is the array sorted? Can it contain duplicates? Negative numbers?',
      'Consider HashMap approach when brute force is O(n²)',
      'Two-pointer technique works great on sorted arrays',
      'Most array problems can be solved in O(n) or O(n log n)',
    ],
    relatedTopics: ['strings', 'sliding-window', 'sorting-searching'],
  },

  {
    slug: 'strings',
    name: 'Strings',
    icon: '🔤',
    category: 'DSA',
    difficulty: 'EASY',
    description: 'Sequence of characters — pattern matching, manipulation, and parsing',
    estimatedTime: '50 min',
    keyPoints: [
      'Strings are immutable in Java, Python, JavaScript',
      'Character comparison is O(1), string comparison is O(n)',
      'Common patterns: Two pointers, Sliding window, HashMap for frequency',
      'Know your string methods: substring, indexOf, split, replace',
    ],
    sections: [
      {
        title: 'String Fundamentals',
        content: `A **string** is a sequence of characters. In most languages, strings are **immutable** — once created, they cannot be modified. Any "modification" creates a new string.

**Key Operations & Complexity:**
| Operation | Time | Note |
|-----------|------|------|
| Access char at index | O(1) | s[i] or s.charAt(i) |
| Concatenation | O(n) | Creates new string |
| Substring | O(k) | k = length of substring |
| Search (indexOf) | O(n×m) | n = text length, m = pattern |
| Compare two strings | O(min(n,m)) | Character by character |

**Important:** String concatenation in a loop is O(n²). Use StringBuilder (Java) or array.join (JS) instead.`
      },
      {
        title: 'Common String Patterns',
        content: `### 1. Palindrome Check
\`\`\`
function isPalindrome(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++; right--;
  }
  return true;
}
\`\`\`

### 2. Anagram Check (using frequency map)
\`\`\`
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = {};
  for (const c of s) freq[c] = (freq[c] || 0) + 1;
  for (const c of t) {
    freq[c] = (freq[c] || 0) - 1;
    if (freq[c] < 0) return false;
  }
  return true;
}
\`\`\`

### 3. Longest Substring Without Repeating Characters
\`\`\`
function lengthOfLongestSubstring(s) {
  const set = new Set();
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}
\`\`\``
      }
    ],
    commonMistakes: [
      'String concatenation in loops — use StringBuilder/join',
      'Not handling empty strings or single characters',
      'Forgetting case sensitivity in comparisons',
    ],
    interviewTips: [
      'HashMap for character frequency is the most common string tool',
      'Two pointers work great for palindrome problems',
      'Sliding window for substring problems',
    ],
    relatedTopics: ['arrays', 'hash-maps', 'sliding-window'],
  },

  {
    slug: 'linked-lists',
    name: 'Linked Lists',
    icon: '🔗',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Linear data structure with nodes pointing to next elements',
    estimatedTime: '55 min',
    keyPoints: [
      'Each node stores data + pointer to next node',
      'No random access — must traverse from head',
      'Insertion/deletion at known position is O(1)',
      'Types: Singly, Doubly, Circular',
      'Common patterns: Fast-slow pointers, Dummy head, Reversal',
    ],
    sections: [
      {
        title: 'Linked List Basics',
        content: `A **linked list** is a linear data structure where elements (nodes) are not stored in contiguous memory. Each node contains:
1. **Data** — the value
2. **Next pointer** — reference to the next node

\`\`\`
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Creating: 1 → 2 → 3 → null
let head = new ListNode(1, new ListNode(2, new ListNode(3)));
\`\`\`

**Array vs Linked List:**
| Feature | Array | Linked List |
|---------|-------|-------------|
| Access | O(1) | O(n) |
| Insert at beginning | O(n) | O(1) |
| Insert at end | O(1)* | O(n) or O(1) with tail |
| Memory | Contiguous | Scattered |
| Cache friendly | Yes | No |`
      },
      {
        title: 'Essential Linked List Operations',
        content: `### Reverse a Linked List (Most asked!)
\`\`\`
function reverseList(head) {
  let prev = null, current = head;
  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}
\`\`\`

### Detect Cycle (Floyd's Algorithm)
\`\`\`
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
\`\`\`

### Find Middle Node
\`\`\`
function findMiddle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // slow is at middle
}
\`\`\``
      }
    ],
    commonMistakes: [
      'Losing reference to the head',
      'Not handling null/empty list',
      'Infinite loops when cycle exists',
      'Forgetting to update all pointers in doubly linked lists',
    ],
    interviewTips: [
      'Draw the linked list on paper — visualize pointer changes',
      'Use dummy head node to simplify edge cases',
      'Fast-slow pointer is used for cycle detection AND finding middle',
    ],
    relatedTopics: ['stacks-queues', 'trees'],
  },

  {
    slug: 'stacks-queues',
    name: 'Stacks & Queues',
    icon: '📚',
    category: 'DSA',
    difficulty: 'EASY',
    description: 'LIFO and FIFO data structures',
    estimatedTime: '45 min',
    keyPoints: [
      'Stack: Last In, First Out (LIFO) — push, pop, peek all O(1)',
      'Queue: First In, First Out (FIFO) — enqueue, dequeue all O(1)',
      'Stack uses: undo, parentheses matching, DFS, expression evaluation',
      'Queue uses: BFS, scheduling, buffering',
    ],
    sections: [
      {
        title: 'Stack — LIFO',
        content: `A **stack** follows Last In, First Out. Think of a stack of plates — you add and remove from the top only.

**Operations (all O(1)):**
- **push(x)** — add element to top
- **pop()** — remove element from top
- **peek()/top()** — view top element without removing
- **isEmpty()** — check if stack is empty

**Classic Problem — Valid Parentheses:**
\`\`\`
function isValid(s) {
  const stack = [];
  const map = { ')': '(', ']': '[', '}': '{' };
  
  for (const char of s) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}

// isValid("({[]})") → true
// isValid("([)]")  → false
\`\`\``
      },
      {
        title: 'Queue — FIFO',
        content: `A **queue** follows First In, First Out. Think of a line at a ticket counter.

**Operations (all O(1)):**
- **enqueue(x)** — add to rear
- **dequeue()** — remove from front
- **front()** — view front element
- **isEmpty()** — check if empty

**BFS uses a Queue:**
\`\`\`
function bfs(graph, start) {
  const queue = [start];
  const visited = new Set([start]);
  
  while (queue.length > 0) {
    const node = queue.shift();
    console.log(node); // process node
    
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}
\`\`\`

**Monotonic Stack** — a powerful pattern for "next greater element" problems. The stack maintains elements in increasing or decreasing order.`
      }
    ],
    interviewTips: [
      'Stack problems often involve matching pairs (parentheses, HTML tags)',
      'If you need to process elements in reverse order, think Stack',
      'If you need to process elements in arrival order, think Queue',
      'Monotonic Stack solves "next greater/smaller element" in O(n)',
    ],
    relatedTopics: ['linked-lists', 'trees', 'graphs'],
  },

  {
    slug: 'hash-maps',
    name: 'Hash Maps',
    icon: '🗺️',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Key-value pair data structures for O(1) lookups',
    estimatedTime: '40 min',
    keyPoints: [
      'Average O(1) for insert, delete, and lookup',
      'Hash function converts key to array index',
      'Collision handling: chaining or open addressing',
      'Used in: frequency counting, caching, deduplication',
    ],
    sections: [
      {
        title: 'How Hash Maps Work',
        content: `A **hash map** (dictionary/object) stores key-value pairs and provides near-constant time lookups.

**Internal Working:**
1. A **hash function** converts the key to an integer (hash code)
2. The hash code is mapped to an array index: \`index = hashCode % arraySize\`
3. The value is stored at that index
4. **Collisions** (two keys → same index) are handled by chaining (linked list) or probing

| Operation | Average | Worst Case |
|-----------|---------|------------|
| Insert | O(1) | O(n) |
| Lookup | O(1) | O(n) |
| Delete | O(1) | O(n) |

**When to use HashMap:**
- Counting frequency of elements
- Checking if element exists (O(1) vs O(n) array search)
- Grouping/categorizing data
- Caching results (memoization)`
      },
      {
        title: 'Common HashMap Patterns',
        content: `### 1. Two Sum (Classic!)
\`\`\`
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}
\`\`\`

### 2. Frequency Counter
\`\`\`
function topKFrequent(nums, k) {
  const freq = {};
  for (const n of nums) freq[n] = (freq[n] || 0) + 1;
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => Number(num));
}
\`\`\`

### 3. Group Anagrams
\`\`\`
function groupAnagrams(strs) {
  const map = {};
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map[key]) map[key] = [];
    map[key].push(s);
  }
  return Object.values(map);
}
\`\`\``
      }
    ],
    interviewTips: [
      'When you see O(n²) brute force, think "Can I use a HashMap to make it O(n)?"',
      'Two Sum is the #1 most asked interview question globally',
      'HashSet (just keys, no values) is great for deduplication',
    ],
    relatedTopics: ['arrays', 'strings'],
  },

  {
    slug: 'trees',
    name: 'Trees',
    icon: '🌳',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Hierarchical data structures including BST, AVL, and segment trees',
    estimatedTime: '75 min',
    keyPoints: [
      'Trees are hierarchical — one root, nodes have children',
      'Binary Tree: each node has at most 2 children',
      'BST: left child < parent < right child',
      'Traversals: Inorder (sorted for BST), Preorder, Postorder, Level-order',
      'Height of balanced BST is O(log n)',
    ],
    sections: [
      {
        title: 'Tree Fundamentals',
        content: `A **tree** is a hierarchical data structure with a **root** node and child nodes forming a parent-child relationship.

**Key Terms:**
- **Root**: Top node (no parent)
- **Leaf**: Node with no children
- **Height**: Longest path from root to leaf
- **Depth**: Distance from root to a node
- **Binary Tree**: Each node has at most 2 children

\`\`\`
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
\`\`\`

**Types of Binary Trees:**
- **Full**: Every node has 0 or 2 children
- **Complete**: All levels filled except possibly last (filled left to right)
- **Perfect**: All internal nodes have 2 children, all leaves at same level
- **BST**: Left subtree < root < Right subtree`
      },
      {
        title: 'Tree Traversals (Must Know!)',
        content: `### Inorder (Left → Root → Right) — gives sorted order for BST
\`\`\`
function inorder(root) {
  if (!root) return;
  inorder(root.left);
  console.log(root.val);
  inorder(root.right);
}
\`\`\`

### Preorder (Root → Left → Right) — used to copy/serialize tree
\`\`\`
function preorder(root) {
  if (!root) return;
  console.log(root.val);
  preorder(root.left);
  preorder(root.right);
}
\`\`\`

### Level-order (BFS) — level by level
\`\`\`
function levelOrder(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length) {
    const level = [];
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
\`\`\`

### Maximum Depth of Binary Tree
\`\`\`
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
\`\`\``
      }
    ],
    interviewTips: [
      'Most tree problems use recursion — define base case first',
      'DFS (recursion/stack) for path problems, BFS (queue) for level problems',
      'BST inorder traversal gives elements in sorted order',
      'Always ask: Is it a BST or just a binary tree?',
    ],
    relatedTopics: ['graphs', 'recursion-backtracking', 'heap-priority-queue'],
  },

  {
    slug: 'graphs',
    name: 'Graphs',
    icon: '🕸️',
    category: 'DSA',
    difficulty: 'HARD',
    description: 'Network data structures with nodes and edges — BFS, DFS, shortest paths',
    estimatedTime: '90 min',
    keyPoints: [
      'Graphs model relationships: nodes (vertices) + edges',
      'Representations: Adjacency List (space efficient) vs Adjacency Matrix (fast lookup)',
      'BFS: shortest path in unweighted graph, level-order',
      'DFS: cycle detection, topological sort, connected components',
      'Dijkstra: shortest path in weighted graph',
    ],
    sections: [
      {
        title: 'Graph Basics',
        content: `A **graph** G = (V, E) consists of:
- **V**: Set of vertices (nodes)
- **E**: Set of edges (connections)

**Types:**
- **Directed** vs **Undirected**
- **Weighted** vs **Unweighted**
- **Cyclic** vs **Acyclic** (DAG = Directed Acyclic Graph)

**Representation — Adjacency List (most common):**
\`\`\`
// Graph: 0-1, 0-2, 1-3, 2-3
const graph = {
  0: [1, 2],
  1: [0, 3],
  2: [0, 3],
  3: [1, 2]
};
\`\`\``
      },
      {
        title: 'BFS & DFS',
        content: `### BFS — Breadth First Search
Uses a **queue**. Explores level by level. Finds **shortest path** in unweighted graphs.

\`\`\`
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  
  while (queue.length) {
    const node = queue.shift();
    // process node
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}
\`\`\`

### DFS — Depth First Search
Uses a **stack** (or recursion). Goes as deep as possible before backtracking.

\`\`\`
function dfs(graph, node, visited = new Set()) {
  visited.add(node);
  // process node
  for (const neighbor of graph[node] || []) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }
}
\`\`\`

### When to use which?
- **BFS**: Shortest path, level-order, nearest neighbor
- **DFS**: Cycle detection, topological sort, path finding, connected components`
      }
    ],
    interviewTips: [
      'Most graph problems boil down to BFS or DFS',
      'Always track visited nodes to avoid infinite loops',
      'Adjacency list is preferred unless the graph is dense',
      'Number of islands, course schedule, word ladder — classic graph problems',
    ],
    relatedTopics: ['trees', 'dynamic-programming'],
  },

  {
    slug: 'dynamic-programming',
    name: 'Dynamic Programming',
    icon: '🧩',
    category: 'DSA',
    difficulty: 'HARD',
    description: 'Optimization technique solving problems by breaking into overlapping subproblems',
    estimatedTime: '90 min',
    keyPoints: [
      'DP = Recursion + Memoization (or bottom-up tabulation)',
      'Two properties: Optimal Substructure + Overlapping Subproblems',
      'Top-down (memoization) vs Bottom-up (tabulation)',
      'Common patterns: Fibonacci-like, Knapsack, LCS, Grid paths',
      'State definition is the hardest part — identify what changes between subproblems',
    ],
    sections: [
      {
        title: 'What is Dynamic Programming?',
        content: `**Dynamic Programming (DP)** is an optimization technique that solves complex problems by breaking them into simpler, overlapping subproblems and storing their results to avoid recomputation.

**Two Required Properties:**
1. **Optimal Substructure** — optimal solution contains optimal solutions to subproblems
2. **Overlapping Subproblems** — same subproblems are solved multiple times

**Fibonacci Example — Why DP?**
Without DP (exponential): fib(5) recalculates fib(3) twice, fib(2) three times
With DP (linear): Store each result, compute once

\`\`\`
// Top-down (Memoization)
function fib(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n];
  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  return memo[n];
}

// Bottom-up (Tabulation)
function fib(n) {
  if (n <= 1) return n;
  let prev2 = 0, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
\`\`\``
      },
      {
        title: 'Classic DP Problems',
        content: `### 1. Climbing Stairs (Fibonacci variant)
\`\`\`
function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
\`\`\`

### 2. 0/1 Knapsack
Given items with weight and value, maximize value within weight capacity.
\`\`\`
function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array(capacity + 1).fill(0);
  
  for (let i = 0; i < n; i++) {
    for (let w = capacity; w >= weights[i]; w--) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
\`\`\`

### 3. Longest Common Subsequence
\`\`\`
function lcs(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
  
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i-1] === text2[j-1]) {
        dp[i][j] = dp[i-1][j-1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
      }
    }
  }
  return dp[m][n];
}
\`\`\``
      }
    ],
    commonMistakes: [
      'Jumping to DP without first writing the recursive solution',
      'Wrong state definition — missing a dimension',
      'Not identifying the base cases correctly',
      'Using top-down when bottom-up is more efficient (and vice versa)',
    ],
    interviewTips: [
      'Start with recursion, then add memoization, then convert to tabulation',
      'Ask yourself: "What is the state?" — what parameters change between subproblems',
      'Draw the recursion tree to understand overlapping subproblems',
      'Practice the top 10 DP patterns: Fibonacci, Knapsack, LCS, LIS, Grid paths, Coin change',
    ],
    relatedTopics: ['recursion-backtracking', 'greedy-algorithms'],
  },

  {
    slug: 'recursion-backtracking',
    name: 'Recursion & Backtracking',
    icon: '🔄',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Self-referential problem solving and constraint satisfaction',
    estimatedTime: '60 min',
    keyPoints: [
      'Recursion: function calls itself with smaller input',
      'Every recursion needs a BASE CASE to stop',
      'Backtracking: try all possibilities, undo choices that don\'t work',
      'Used for: permutations, combinations, N-queens, Sudoku solver',
    ],
    sections: [
      {
        title: 'Recursion Basics',
        content: `**Recursion** is when a function calls itself. Every recursive function needs:
1. **Base case** — when to stop
2. **Recursive case** — how to reduce the problem

\`\`\`
// Factorial: n! = n × (n-1)!
function factorial(n) {
  if (n <= 1) return 1;        // Base case
  return n * factorial(n - 1);  // Recursive case
}

// Power: x^n
function power(x, n) {
  if (n === 0) return 1;
  if (n % 2 === 0) {
    const half = power(x, n / 2);
    return half * half;
  }
  return x * power(x, n - 1);
}
\`\`\``
      },
      {
        title: 'Backtracking Pattern',
        content: `**Backtracking** explores all possible solutions by trying choices, and "undoing" (backtracking) choices that don't lead to a valid solution.

**Template:**
\`\`\`
function backtrack(choices, path, result) {
  if (isComplete(path)) {
    result.push([...path]);  // found a valid solution
    return;
  }
  
  for (const choice of choices) {
    if (isValid(choice, path)) {
      path.push(choice);         // make choice
      backtrack(choices, path, result);  // explore
      path.pop();                // undo choice (backtrack)
    }
  }
}
\`\`\`

**Example — Generate all permutations:**
\`\`\`
function permute(nums) {
  const result = [];
  function backtrack(path, remaining) {
    if (remaining.length === 0) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < remaining.length; i++) {
      path.push(remaining[i]);
      backtrack(path, [...remaining.slice(0, i), ...remaining.slice(i + 1)]);
      path.pop();
    }
  }
  backtrack([], nums);
  return result;
}
\`\`\``
      }
    ],
    interviewTips: [
      'Always define the base case FIRST',
      'Backtracking is essentially DFS with pruning',
      'Draw the recursion tree to understand the flow',
    ],
    relatedTopics: ['dynamic-programming', 'trees', 'graphs'],
  },

  {
    slug: 'sorting-searching',
    name: 'Sorting & Searching',
    icon: '🔍',
    category: 'DSA',
    difficulty: 'EASY',
    description: 'Fundamental algorithms for ordering and finding elements',
    estimatedTime: '50 min',
    keyPoints: [
      'Know time complexities of all major sorting algorithms',
      'Binary Search: O(log n) on sorted arrays — divide search space in half',
      'Merge Sort: O(n log n) stable sort using divide and conquer',
      'Quick Sort: O(n log n) average, O(n²) worst — most used in practice',
    ],
    sections: [
      {
        title: 'Sorting Algorithm Comparison',
        content: `| Algorithm | Best | Average | Worst | Space | Stable? |
|-----------|------|---------|-------|-------|---------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting Sort | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |

**When to use which:**
- **Small data / nearly sorted:** Insertion Sort
- **General purpose:** Merge Sort (stable) or Quick Sort (fast)
- **Limited range integers:** Counting Sort`
      },
      {
        title: 'Binary Search (Most Important!)',
        content: `**Binary Search** finds an element in a sorted array by repeatedly dividing the search space in half. Time: O(log n).

\`\`\`
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1; // not found
}
\`\`\`

**Binary Search Variations:**
- Find first occurrence of target
- Find last occurrence of target
- Find insertion position
- Search in rotated sorted array

**Pro tip:** Binary search can be applied beyond arrays — any scenario where you can eliminate half the search space.`
      }
    ],
    interviewTips: [
      'Binary search is asked in 40% of coding interviews',
      'Always check: left <= right (inclusive) vs left < right',
      'Merge sort is preferred when stability matters',
      'Quick sort is preferred for in-memory sorting (better cache performance)',
    ],
    relatedTopics: ['arrays', 'dynamic-programming'],
  },

  {
    slug: 'greedy-algorithms',
    name: 'Greedy Algorithms',
    icon: '💰',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Making locally optimal choices at each step',
    estimatedTime: '45 min',
    keyPoints: [
      'Make the best choice at each step without looking back',
      'Works when: locally optimal = globally optimal',
      'Common problems: Activity selection, Huffman coding, Fractional knapsack',
      'Greedy vs DP: Greedy is faster but doesn\'t always give optimal solution',
    ],
    sections: [
      {
        title: 'Greedy Strategy',
        content: `A **greedy algorithm** makes the locally optimal choice at each step, hoping it leads to the globally optimal solution.

**When Greedy Works:**
- The problem has **optimal substructure**
- A **greedy choice** at each step leads to optimal solution
- You can prove it works (greedy doesn't always give optimal answer!)

**Example — Coin Change (US coins):**
For coins [25, 10, 5, 1], making change for 41 cents:
- Take 1 quarter (25) → remaining: 16
- Take 1 dime (10) → remaining: 6
- Take 1 nickel (5) → remaining: 1
- Take 1 penny (1) → remaining: 0
- Total: 4 coins ✓

**Warning:** This greedy approach doesn't work for all coin sets! For coins [1, 3, 4], amount = 6: Greedy gives [4,1,1] = 3 coins, but optimal is [3,3] = 2 coins.`
      },
      {
        title: 'Classic Greedy Problems',
        content: `### Activity Selection / Meeting Rooms
\`\`\`
function maxMeetings(start, end) {
  const meetings = start.map((s, i) => ({ start: s, end: end[i] }));
  meetings.sort((a, b) => a.end - b.end); // sort by end time
  
  let count = 1, lastEnd = meetings[0].end;
  for (let i = 1; i < meetings.length; i++) {
    if (meetings[i].start >= lastEnd) {
      count++;
      lastEnd = meetings[i].end;
    }
  }
  return count;
}
\`\`\`

### Jump Game
\`\`\`
function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}
\`\`\``
      }
    ],
    interviewTips: [
      'If you think greedy works, try to prove it or find a counterexample',
      'Sorting is often the first step in greedy algorithms',
      'Interval problems (meetings, activities) are classic greedy',
    ],
    relatedTopics: ['dynamic-programming', 'sorting-searching'],
  },

  {
    slug: 'bit-manipulation',
    name: 'Bit Manipulation',
    icon: '⚡',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Operations on binary representations of numbers',
    estimatedTime: '35 min',
    keyPoints: [
      'AND (&), OR (|), XOR (^), NOT (~), Left Shift (<<), Right Shift (>>)',
      'XOR properties: a^a = 0, a^0 = a — used to find single number',
      'Check if bit is set: (n >> i) & 1',
      'Power of 2 check: n & (n-1) === 0',
    ],
    sections: [
      {
        title: 'Bit Operations Cheat Sheet',
        content: `| Operation | Symbol | Example | Result |
|-----------|--------|---------|--------|
| AND | & | 5 & 3 (101 & 011) | 1 (001) |
| OR | \\| | 5 \\| 3 (101 \\| 011) | 7 (111) |
| XOR | ^ | 5 ^ 3 (101 ^ 011) | 6 (110) |
| NOT | ~ | ~5 | -6 |
| Left Shift | << | 5 << 1 | 10 |
| Right Shift | >> | 5 >> 1 | 2 |

**Useful Tricks:**
\`\`\`
// Check if number is even/odd
n & 1 === 0  // even
n & 1 === 1  // odd

// Check if n is power of 2
n > 0 && (n & (n-1)) === 0

// Find single number (all others appear twice)
function singleNumber(nums) {
  let result = 0;
  for (const n of nums) result ^= n;
  return result;
}
// XOR: a^a = 0, a^0 = a, so pairs cancel out!
\`\`\``
      }
    ],
    interviewTips: [
      'XOR is the most useful bit operation for interviews',
      'Remember: x & (x-1) removes the lowest set bit',
      'Bit manipulation can often replace modulo/division for powers of 2',
    ],
    relatedTopics: ['arrays'],
  },

  {
    slug: 'heap-priority-queue',
    name: 'Heap / Priority Queue',
    icon: '⛰️',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Complete binary tree with heap property for priority operations',
    estimatedTime: '40 min',
    keyPoints: [
      'Min-Heap: parent ≤ children; Max-Heap: parent ≥ children',
      'Insert and extract: O(log n)',
      'Peek (find min/max): O(1)',
      'Used for: Top K elements, Merge K sorted lists, Median finding',
    ],
    sections: [
      {
        title: 'Heap Basics',
        content: `A **heap** is a complete binary tree satisfying the heap property:
- **Min-Heap**: Every parent is ≤ its children (root = minimum)
- **Max-Heap**: Every parent is ≥ its children (root = maximum)

**Operations:**
| Operation | Time |
|-----------|------|
| Insert | O(log n) |
| Extract Min/Max | O(log n) |
| Peek Min/Max | O(1) |
| Build Heap | O(n) |

**Common Use Case — Kth Largest Element:**
\`\`\`
// Use a min-heap of size k
// After processing all elements, the root is the kth largest
function findKthLargest(nums, k) {
  // In JavaScript, we can sort (simpler approach)
  nums.sort((a, b) => b - a);
  return nums[k - 1];
  
  // With a real min-heap, this would be O(n log k)
}
\`\`\``
      }
    ],
    interviewTips: [
      '"Top K" or "Kth largest/smallest" usually means Heap',
      'Min-heap for K largest, Max-heap for K smallest',
      'Median of stream uses two heaps (max-heap + min-heap)',
    ],
    relatedTopics: ['trees', 'sorting-searching'],
  },

  {
    slug: 'tries',
    name: 'Tries',
    icon: '🌿',
    category: 'DSA',
    difficulty: 'HARD',
    description: 'Tree data structure for string prefix operations',
    estimatedTime: '35 min',
    keyPoints: [
      'Trie = prefix tree — each path from root represents a word',
      'Insert, search, and prefix check: O(m) where m = word length',
      'Used for: autocomplete, spell checker, IP routing',
    ],
    sections: [
      {
        title: 'Trie Implementation',
        content: `\`\`\`
class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }
  
  insert(word) {
    let node = this.root;
    for (const char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEnd = true;
  }
  
  search(word) {
    let node = this.root;
    for (const char of word) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return node.isEnd;
  }
  
  startsWith(prefix) {
    let node = this.root;
    for (const char of prefix) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return true;
  }
}
\`\`\``
      }
    ],
    interviewTips: [
      'Trie is perfect for prefix-based queries (autocomplete)',
      'Each node has up to 26 children (for lowercase English)',
      'Space-intensive but very fast for prefix operations',
    ],
    relatedTopics: ['trees', 'strings'],
  },

  {
    slug: 'sliding-window',
    name: 'Sliding Window / Two Pointers',
    icon: '🪟',
    category: 'DSA',
    difficulty: 'MEDIUM',
    description: 'Efficient array/string traversal techniques',
    estimatedTime: '40 min',
    keyPoints: [
      'Two Pointers: use two indices moving through array/string',
      'Sliding Window: maintain a window of elements, expand/shrink as needed',
      'Converts O(n²) brute force to O(n)',
      'Used for: subarray sum, substring problems, container with most water',
    ],
    sections: [
      {
        title: 'Sliding Window Template',
        content: `\`\`\`
function slidingWindow(arr, condition) {
  let left = 0, result = 0;
  // state variables (sum, frequency map, etc.)
  
  for (let right = 0; right < arr.length; right++) {
    // expand window: add arr[right] to state
    
    while (/* window is invalid */) {
      // shrink window: remove arr[left] from state
      left++;
    }
    
    // update result
    result = Math.max(result, right - left + 1);
  }
  return result;
}
\`\`\`

**Example — Minimum Size Subarray Sum:**
\`\`\`
function minSubArrayLen(target, nums) {
  let left = 0, sum = 0, minLen = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      minLen = Math.min(minLen, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }
  return minLen === Infinity ? 0 : minLen;
}
\`\`\``
      }
    ],
    interviewTips: [
      'When asked about "contiguous subarray" or "substring", think sliding window',
      'Fixed-size window: no while loop needed, just slide',
      'Variable-size window: expand right, shrink left when condition violated',
    ],
    relatedTopics: ['arrays', 'strings', 'hash-maps'],
  },

  // ============================================
  // CS SUBJECT TOPICS
  // ============================================
  {
    slug: 'dbms-fundamentals',
    name: 'DBMS Fundamentals',
    icon: '🗄️',
    category: 'DBMS',
    difficulty: 'MEDIUM',
    description: 'Database management systems, normalization, ER diagrams, transactions',
    estimatedTime: '60 min',
    keyPoints: [
      'DBMS manages structured data using tables (relations)',
      'ACID properties ensure transaction reliability',
      'Normalization eliminates redundancy (1NF → 2NF → 3NF → BCNF)',
      'Keys: Primary, Foreign, Candidate, Super key',
      'ER Diagrams model entities and relationships',
    ],
    sections: [
      {
        title: 'ACID Properties',
        content: `Every database transaction must satisfy ACID:

**A — Atomicity**: All operations in a transaction succeed, or none do. ("All or nothing")
**C — Consistency**: Transaction brings DB from one valid state to another.
**I — Isolation**: Concurrent transactions don't interfere with each other.
**D — Durability**: Once committed, data survives system crashes.

**Example:** Bank transfer (₹500 from A to B)
1. Debit ₹500 from A
2. Credit ₹500 to B
If step 2 fails, step 1 is rolled back (Atomicity).`
      },
      {
        title: 'Normalization',
        content: `**Normalization** removes redundancy and prevents anomalies.

**1NF (First Normal Form):**
- Each cell contains a single value (no arrays/lists)
- Each row is unique

**2NF (Second Normal Form):**
- Already in 1NF
- No partial dependency (every non-key attribute depends on the FULL primary key)

**3NF (Third Normal Form):**
- Already in 2NF
- No transitive dependency (non-key attribute depends only on the key, not on other non-key attributes)

**BCNF (Boyce-Codd Normal Form):**
- Already in 3NF
- Every determinant is a candidate key

**Remember:** "The key (1NF), the whole key (2NF), and nothing but the key (3NF) — so help me Codd!"`
      },
      {
        title: 'Keys in DBMS',
        content: `| Key Type | Definition |
|----------|-----------|
| **Super Key** | Any set of attributes that uniquely identifies a row |
| **Candidate Key** | Minimal super key (no subset is also a super key) |
| **Primary Key** | Chosen candidate key to uniquely identify rows |
| **Foreign Key** | Attribute referencing primary key of another table |
| **Composite Key** | Primary key made of 2+ attributes |

**Joins:**
- **INNER JOIN**: Only matching rows from both tables
- **LEFT JOIN**: All rows from left table + matching from right
- **RIGHT JOIN**: All rows from right table + matching from left
- **FULL JOIN**: All rows from both tables`
      }
    ],
    interviewTips: [
      'ACID properties are asked in almost every DBMS interview',
      'Know the difference between DELETE, TRUNCATE, and DROP',
      'Understand indexing — B-Tree vs Hash index',
      'Practice writing SQL queries (GROUP BY, HAVING, subqueries)',
    ],
    relatedTopics: ['sql-queries'],
  },

  {
    slug: 'sql-queries',
    name: 'SQL Queries',
    icon: '💾',
    category: 'SQL',
    difficulty: 'EASY',
    description: 'SQL queries, joins, subqueries, aggregations',
    estimatedTime: '50 min',
    keyPoints: [
      'SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY',
      'JOIN types: INNER, LEFT, RIGHT, FULL',
      'Aggregate functions: COUNT, SUM, AVG, MIN, MAX',
      'Subqueries: nested SELECT statements',
    ],
    sections: [
      {
        title: 'SQL Fundamentals',
        content: `**SQL Query Execution Order:**
1. FROM (+ JOIN)
2. WHERE
3. GROUP BY
4. HAVING
5. SELECT
6. ORDER BY
7. LIMIT

**Basic Queries:**
\`\`\`sql
-- Select all columns
SELECT * FROM employees;

-- Select specific columns with condition
SELECT name, salary FROM employees WHERE department = 'Engineering';

-- Aggregate with GROUP BY
SELECT department, AVG(salary) as avg_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 50000
ORDER BY avg_salary DESC;

-- JOIN two tables
SELECT e.name, d.department_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;

-- Subquery
SELECT name FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
\`\`\``
      },
      {
        title: 'Advanced SQL Patterns',
        content: `**Window Functions:**
\`\`\`sql
-- Rank employees by salary within each department
SELECT name, department, salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) as rank
FROM employees;

-- Running total
SELECT date, amount,
  SUM(amount) OVER (ORDER BY date) as running_total
FROM transactions;
\`\`\`

**Common Interview Queries:**
- Find nth highest salary
- Find duplicate records
- Find employees earning more than their manager
- Calculate running average`
      }
    ],
    interviewTips: [
      'Practice writing queries by hand (no IDE autocomplete)',
      'Know the difference between WHERE and HAVING',
      'Window functions (RANK, ROW_NUMBER, DENSE_RANK) are increasingly asked',
    ],
    relatedTopics: ['dbms-fundamentals'],
  },

  {
    slug: 'operating-systems',
    name: 'Operating Systems',
    icon: '🖥️',
    category: 'OS',
    difficulty: 'MEDIUM',
    description: 'Process management, memory management, scheduling, deadlocks',
    estimatedTime: '70 min',
    keyPoints: [
      'Process vs Thread: process has own memory, threads share memory',
      'CPU Scheduling: FCFS, SJF, Round Robin, Priority',
      'Deadlock: Mutual exclusion, Hold & Wait, No preemption, Circular wait',
      'Memory: Paging, Segmentation, Virtual Memory, Page Replacement (LRU, FIFO)',
      'Synchronization: Mutex, Semaphore, Monitor',
    ],
    sections: [
      {
        title: 'Process vs Thread',
        content: `| Feature | Process | Thread |
|---------|---------|--------|
| Memory | Separate address space | Shared memory |
| Creation | Heavyweight (slow) | Lightweight (fast) |
| Communication | IPC (pipes, sockets) | Shared variables |
| Crash impact | Doesn't affect others | Can crash entire process |
| Context switch | Expensive | Cheaper |

**Process States:** New → Ready → Running → Waiting → Terminated

**Context Switch:** Saving state of current process and loading state of next process. Involves saving/loading registers, program counter, memory maps.`
      },
      {
        title: 'CPU Scheduling Algorithms',
        content: `| Algorithm | Preemptive? | Starvation? | Notes |
|-----------|-------------|-------------|-------|
| FCFS | No | No | Simple but poor average wait time |
| SJF | No | Yes | Optimal average wait time |
| SRTF | Yes | Yes | Preemptive SJF |
| Round Robin | Yes | No | Time quantum based, fair |
| Priority | Both | Yes | Higher priority runs first |
| MLFQ | Yes | No | Multiple queues with different priorities |

**Key Metrics:**
- **Turnaround Time** = Completion - Arrival
- **Waiting Time** = Turnaround - Burst
- **Response Time** = First run - Arrival`
      },
      {
        title: 'Deadlocks',
        content: `**Deadlock** occurs when processes are waiting for each other's resources indefinitely.

**Four Necessary Conditions (ALL must hold):**
1. **Mutual Exclusion** — resource held exclusively
2. **Hold and Wait** — holding one resource, waiting for another
3. **No Preemption** — resource can't be forcefully taken
4. **Circular Wait** — circular chain of processes waiting

**Prevention:** Break any one condition
**Avoidance:** Banker's Algorithm
**Detection:** Resource Allocation Graph

**Banker's Algorithm:**
Before allocating, check if system remains in safe state. If yes, allocate. If no, make process wait.`
      }
    ],
    interviewTips: [
      'Process vs Thread is asked in almost every OS interview',
      'Know at least 3 scheduling algorithms with examples',
      'Deadlock conditions and prevention strategies are frequently tested',
      'Understand virtual memory, page faults, and TLB',
    ],
    relatedTopics: ['computer-networks'],
  },

  {
    slug: 'computer-networks',
    name: 'Computer Networks',
    icon: '🌐',
    category: 'CN',
    difficulty: 'MEDIUM',
    description: 'OSI model, TCP/IP, DNS, HTTP, network security',
    estimatedTime: '60 min',
    keyPoints: [
      'OSI Model: 7 layers (Physical → Application)',
      'TCP/IP: 4 layers — reliable, connection-oriented',
      'TCP vs UDP: TCP is reliable, UDP is fast',
      'HTTP/HTTPS: web protocols, status codes',
      'DNS: translates domain names to IP addresses',
    ],
    sections: [
      {
        title: 'OSI Model — 7 Layers',
        content: `Remember: **"Please Do Not Throw Sausage Pizza Away"**

| # | Layer | Function | Protocols |
|---|-------|----------|-----------|
| 7 | Application | User interface | HTTP, FTP, SMTP, DNS |
| 6 | Presentation | Data format, encryption | SSL/TLS, JPEG |
| 5 | Session | Session management | NetBIOS |
| 4 | Transport | End-to-end delivery | TCP, UDP |
| 3 | Network | Routing, IP addressing | IP, ICMP, ARP |
| 2 | Data Link | Frame delivery, MAC | Ethernet, WiFi |
| 1 | Physical | Bit transmission | Cables, signals |`
      },
      {
        title: 'TCP vs UDP',
        content: `| Feature | TCP | UDP |
|---------|-----|-----|
| Connection | Connection-oriented | Connectionless |
| Reliability | Guaranteed delivery | Best effort |
| Ordering | Maintains order | No ordering |
| Speed | Slower (overhead) | Faster |
| Header size | 20 bytes | 8 bytes |
| Use cases | Web, email, file transfer | Video streaming, gaming, DNS |

**TCP 3-Way Handshake:**
1. Client → SYN → Server
2. Server → SYN-ACK → Client
3. Client → ACK → Server
Connection established!

**TCP 4-Way Termination:**
1. Client → FIN → Server
2. Server → ACK → Client
3. Server → FIN → Client
4. Client → ACK → Server`
      },
      {
        title: 'HTTP & DNS',
        content: `**HTTP Status Codes:**
- **1xx**: Informational
- **2xx**: Success (200 OK, 201 Created)
- **3xx**: Redirection (301 Moved, 304 Not Modified)
- **4xx**: Client Error (400 Bad Request, 401 Unauthorized, 404 Not Found)
- **5xx**: Server Error (500 Internal, 503 Unavailable)

**HTTP vs HTTPS:**
HTTPS = HTTP + TLS/SSL encryption. Data is encrypted in transit.

**DNS Resolution Process:**
1. Browser cache → 2. OS cache → 3. Router cache → 4. ISP DNS → 5. Root DNS → 6. TLD DNS → 7. Authoritative DNS`
      }
    ],
    interviewTips: [
      'OSI layers and their functions are the #1 CN interview topic',
      'Know TCP 3-way handshake step by step',
      'HTTP status codes (especially 200, 301, 400, 401, 404, 500)',
      'Understand DNS resolution process',
    ],
    relatedTopics: ['operating-systems'],
  },

  {
    slug: 'oop-concepts',
    name: 'Object-Oriented Programming',
    icon: '🧱',
    category: 'OOP',
    difficulty: 'EASY',
    description: 'OOP principles, design patterns, SOLID, inheritance, polymorphism',
    estimatedTime: '50 min',
    keyPoints: [
      'Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism',
      'SOLID principles for clean, maintainable code',
      'Know the difference between abstract class and interface',
      'Common design patterns: Singleton, Factory, Observer, Strategy',
    ],
    sections: [
      {
        title: 'Four Pillars of OOP',
        content: `### 1. Encapsulation
Bundling data and methods that operate on that data. Hiding internal state.
\`\`\`
class BankAccount {
  #balance = 0; // private
  
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }
  
  getBalance() {
    return this.#balance;
  }
}
\`\`\`

### 2. Abstraction
Hide complex implementation, show only essential features.

### 3. Inheritance
Create new class (child) from existing class (parent). Reuse code.
\`\`\`
class Animal {
  speak() { return "..."; }
}

class Dog extends Animal {
  speak() { return "Woof!"; }
}
\`\`\`

### 4. Polymorphism
Same method name, different behavior. "Many forms."
- **Method Overriding** (runtime): child class redefines parent method
- **Method Overloading** (compile-time): same name, different parameters`
      },
      {
        title: 'SOLID Principles',
        content: `**S — Single Responsibility**: A class should have only one reason to change.
**O — Open/Closed**: Open for extension, closed for modification.
**L — Liskov Substitution**: Subtypes must be substitutable for their base types.
**I — Interface Segregation**: Many specific interfaces are better than one general interface.
**D — Dependency Inversion**: Depend on abstractions, not concrete implementations.

**Abstract Class vs Interface:**
| Feature | Abstract Class | Interface |
|---------|---------------|-----------|
| Methods | Can have both abstract and concrete | Only abstract (Java 8+ allows default) |
| Variables | Can have instance variables | Only constants |
| Multiple inheritance | No (single) | Yes (multiple) |
| Constructor | Can have | Cannot |
| Use when | Classes share common behavior | Classes share common contract |`
      }
    ],
    interviewTips: [
      'Four pillars of OOP are asked in EVERY interview',
      'Have real-world examples ready for each pillar',
      'Know at least 3 SOLID principles with examples',
      'Abstract class vs Interface is a classic comparison question',
    ],
    relatedTopics: ['system-design'],
  },

  {
    slug: 'system-design',
    name: 'System Design',
    icon: '🏗️',
    category: 'SYSTEM_DESIGN',
    difficulty: 'HARD',
    description: 'High-level system design, scalability, load balancing, caching',
    estimatedTime: '90 min',
    keyPoints: [
      'Start with requirements → estimate scale → design high-level → deep dive',
      'Key concepts: Load balancing, Caching, Database sharding, CDN',
      'CAP Theorem: Consistency, Availability, Partition tolerance — pick 2',
      'Horizontal vs Vertical scaling',
    ],
    sections: [
      {
        title: 'System Design Framework',
        content: `**Step 1: Clarify Requirements** (3-5 min)
- Functional: What does the system do?
- Non-functional: Scale, latency, availability?

**Step 2: Estimate Scale** (2-3 min)
- Users, requests/sec, data size, storage needs

**Step 3: High-Level Design** (10-15 min)
- Draw major components: Client, Load Balancer, App Servers, Database, Cache

**Step 4: Deep Dive** (10-15 min)
- Database choice (SQL vs NoSQL)
- Caching strategy
- API design

**Step 5: Identify Bottlenecks** (5 min)
- Single points of failure
- Scaling strategies`
      },
      {
        title: 'Key Concepts',
        content: `**Load Balancing:** Distribute traffic across multiple servers
- Round Robin, Least Connections, IP Hash

**Caching:** Store frequently accessed data in memory (Redis, Memcached)
- Cache-aside, Write-through, Write-behind

**Database Scaling:**
- **Vertical**: Bigger machine (limited)
- **Horizontal**: Sharding across multiple machines
- **Replication**: Master-slave for read scaling

**CAP Theorem:**
- **Consistency**: All nodes see same data
- **Availability**: Every request gets a response
- **Partition Tolerance**: System works despite network failures
- Can only guarantee 2 of 3 (CP or AP)

**SQL vs NoSQL:**
| SQL (PostgreSQL, MySQL) | NoSQL (MongoDB, Redis) |
|------------------------|----------------------|
| Structured data | Flexible schema |
| ACID compliant | Eventually consistent |
| Complex queries | Simple queries at scale |
| Vertical scaling | Horizontal scaling |`
      }
    ],
    interviewTips: [
      'System design is for experienced roles — basics matter for freshers',
      'Always start by asking clarifying questions',
      'Know trade-offs — there\'s no "perfect" design',
      'Common questions: Design URL shortener, Twitter, WhatsApp, Netflix',
    ],
    relatedTopics: ['dbms-fundamentals', 'computer-networks'],
  },

  // ============================================
  // APTITUDE TOPICS
  // ============================================
  {
    slug: 'number-systems',
    name: 'Number Systems',
    icon: '🔢',
    category: 'APTITUDE_QUANT',
    difficulty: 'EASY',
    description: 'HCF, LCM, divisibility, prime numbers',
    estimatedTime: '40 min',
    keyPoints: [
      'HCF (GCD): Largest number dividing both numbers',
      'LCM: Smallest number divisible by both numbers',
      'HCF × LCM = Product of two numbers',
      'Divisibility rules for 2, 3, 4, 5, 6, 8, 9, 11',
    ],
    sections: [
      {
        title: 'HCF and LCM',
        content: `**HCF (Highest Common Factor) / GCD:**
Find using prime factorization or Euclidean algorithm.

**Euclidean Algorithm:**
\`\`\`
HCF(48, 36):
48 = 36 × 1 + 12
36 = 12 × 3 + 0
HCF = 12
\`\`\`

**LCM (Least Common Multiple):**
\`\`\`
LCM(a, b) = (a × b) / HCF(a, b)
LCM(12, 18) = (12 × 18) / 6 = 36
\`\`\`

**Divisibility Rules:**
| Divisor | Rule |
|---------|------|
| 2 | Last digit is even |
| 3 | Sum of digits divisible by 3 |
| 4 | Last 2 digits divisible by 4 |
| 5 | Last digit is 0 or 5 |
| 6 | Divisible by both 2 and 3 |
| 8 | Last 3 digits divisible by 8 |
| 9 | Sum of digits divisible by 9 |
| 11 | Alternating sum of digits divisible by 11 |`
      }
    ],
    interviewTips: [
      'HCF × LCM = Product formula is used in many tricky problems',
      'Practice mental math for divisibility checks',
    ],
    relatedTopics: ['percentages', 'probability'],
  },

  {
    slug: 'percentages',
    name: 'Percentages',
    icon: '📈',
    category: 'APTITUDE_QUANT',
    difficulty: 'EASY',
    description: 'Percentage calculations, profit & loss, discounts',
    estimatedTime: '35 min',
    keyPoints: [
      'Percentage = (Part / Whole) × 100',
      'Profit% = (Profit / CP) × 100',
      'Two successive discounts: not simply added',
      'Population/depreciation: compound growth formula',
    ],
    sections: [
      {
        title: 'Key Formulas',
        content: `**Basic Percentage:**
- x% of y = (x/100) × y
- What % is A of B = (A/B) × 100

**Profit & Loss:**
- Profit = SP - CP
- Loss = CP - SP
- Profit% = (Profit/CP) × 100
- SP = CP × (1 + Profit%/100)

**Successive Discounts:**
If discounts are a% and b%, effective discount:
= a + b - (a×b)/100

Example: 20% and 10% discounts
= 20 + 10 - (20×10)/100 = 28% (not 30%!)

**Compound Growth:**
Final = Initial × (1 + r/100)^n
Where r = rate, n = years`
      }
    ],
    relatedTopics: ['number-systems', 'time-work'],
  },

  {
    slug: 'time-work',
    name: 'Time & Work',
    icon: '⏰',
    category: 'APTITUDE_QUANT',
    difficulty: 'MEDIUM',
    description: 'Work rate problems, pipes and cisterns',
    estimatedTime: '35 min',
    keyPoints: [
      'If A does work in n days, A\'s 1 day work = 1/n',
      'Combined work rate = sum of individual rates',
      'Pipes: inlet adds, outlet subtracts',
    ],
    sections: [
      {
        title: 'Work Rate Problems',
        content: `**Core Concept:** Work = Rate × Time

If A can do a job in 10 days → A's rate = 1/10 per day
If B can do it in 15 days → B's rate = 1/15 per day

**Together:** Rate = 1/10 + 1/15 = 5/30 = 1/6
**Time together = 6 days**

**Pipes and Cisterns:**
- Inlet pipe fills in 'a' hours → rate = 1/a
- Outlet pipe empties in 'b' hours → rate = -1/b
- Net rate = 1/a - 1/b

**Example:**
Pipe A fills in 6 hours, Pipe B empties in 8 hours.
Net rate = 1/6 - 1/8 = 4/24 - 3/24 = 1/24
Time to fill = 24 hours`
      }
    ],
    relatedTopics: ['percentages', 'time-speed-distance'],
  },

  {
    slug: 'time-speed-distance',
    name: 'Time, Speed & Distance',
    icon: '🚗',
    category: 'APTITUDE_QUANT',
    difficulty: 'MEDIUM',
    description: 'Relative speed, trains, boats and streams',
    estimatedTime: '40 min',
    keyPoints: [
      'Distance = Speed × Time',
      'Average speed = Total distance / Total time (not average of speeds!)',
      'Relative speed: same direction = subtract, opposite = add',
      'Trains: distance = train length(s) for crossing problems',
    ],
    sections: [
      {
        title: 'Key Formulas',
        content: `**Basic:** Distance = Speed × Time

**Unit Conversion:**
- km/hr to m/s: multiply by 5/18
- m/s to km/hr: multiply by 18/5

**Average Speed:**
If same distance at speeds a and b:
Average speed = 2ab/(a+b) (NOT (a+b)/2!)

**Train Problems:**
- Train crossing a pole: Distance = Length of train
- Train crossing a platform: Distance = Length of train + Length of platform
- Two trains crossing each other: Distance = Sum of lengths

**Boats and Streams:**
- Downstream speed = Boat speed + Stream speed
- Upstream speed = Boat speed - Stream speed
- Boat speed = (Downstream + Upstream) / 2
- Stream speed = (Downstream - Upstream) / 2`
      }
    ],
    relatedTopics: ['time-work', 'percentages'],
  },

  {
    slug: 'probability',
    name: 'Probability',
    icon: '🎲',
    category: 'APTITUDE_QUANT',
    difficulty: 'HARD',
    description: 'Probability theory and combinatorics',
    estimatedTime: '45 min',
    keyPoints: [
      'P(A) = favorable outcomes / total outcomes',
      'P(A or B) = P(A) + P(B) - P(A and B)',
      'P(A and B) = P(A) × P(B) for independent events',
      'Bayes\' Theorem for conditional probability',
    ],
    sections: [
      {
        title: 'Probability Fundamentals',
        content: `**Basic Probability:**
P(Event) = Number of favorable outcomes / Total outcomes

**Rules:**
- P(not A) = 1 - P(A)
- P(A or B) = P(A) + P(B) - P(A ∩ B)
- P(A and B) = P(A) × P(B|A)
- For independent events: P(A and B) = P(A) × P(B)

**Common Scenarios:**
- Coin: P(Head) = 1/2
- Dice: P(getting 6) = 1/6
- Cards: P(Ace) = 4/52 = 1/13
- Cards: P(Heart) = 13/52 = 1/4

**Example:**
Two dice rolled. P(sum = 7)?
Favorable: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6
Total: 6×6 = 36
P = 6/36 = 1/6`
      }
    ],
    relatedTopics: ['permutations-combinations', 'number-systems'],
  },

  {
    slug: 'permutations-combinations',
    name: 'Permutations & Combinations',
    icon: '🎯',
    category: 'APTITUDE_QUANT',
    difficulty: 'HARD',
    description: 'Arrangement and selection problems',
    estimatedTime: '40 min',
    keyPoints: [
      'Permutation (nPr): order matters = n! / (n-r)!',
      'Combination (nCr): order doesn\'t matter = n! / (r! × (n-r)!)',
      'Permutation ≥ Combination for same n, r',
    ],
    sections: [
      {
        title: 'P&C Formulas',
        content: `**Permutation (Arrangement):** Order matters
nPr = n! / (n-r)!

Example: How many 3-letter words from A,B,C,D,E?
5P3 = 5!/(5-3)! = 120/2 = 60

**Combination (Selection):** Order doesn't matter
nCr = n! / (r! × (n-r)!)

Example: Choose 3 members from 5 people?
5C3 = 5!/(3!×2!) = 120/(6×2) = 10

**When to use which?**
- "Arrange", "order", "sequence" → Permutation
- "Choose", "select", "committee" → Combination

**Special Cases:**
- nC0 = nCn = 1
- nC1 = n
- nCr = nC(n-r)`
      }
    ],
    relatedTopics: ['probability'],
  },

  {
    slug: 'logical-reasoning',
    name: 'Logical Reasoning',
    icon: '🧠',
    category: 'APTITUDE_LOGICAL',
    difficulty: 'MEDIUM',
    description: 'Puzzles, seating arrangements, blood relations, coding-decoding',
    estimatedTime: '50 min',
    keyPoints: [
      'Blood relations: draw family tree diagrams',
      'Seating arrangements: linear vs circular, draw diagrams',
      'Coding-decoding: identify the pattern (letter shift, reverse, etc.)',
      'Syllogisms: use Venn diagrams',
    ],
    sections: [
      {
        title: 'Logical Reasoning Types',
        content: `### Blood Relations
Draw a family tree. Key terms:
- Father's/Mother's brother = Uncle
- Father's/Mother's sister = Aunt
- Brother's/Sister's son = Nephew
- Brother's/Sister's daughter = Niece

### Seating Arrangement
Always draw a diagram!
- Linear: Left to Right
- Circular: Clockwise direction
- Facing inside vs outside matters

### Coding-Decoding
Common patterns:
- Letter shift: A→C, B→D (shift by 2)
- Reverse: APPLE → ELPPA
- Position-based: A=1, B=2, ..., Z=26

### Syllogisms
Use Venn diagrams:
- "All A are B" → A circle inside B circle
- "Some A are B" → overlapping circles
- "No A is B" → separate circles`
      }
    ],
    interviewTips: [
      'Always draw diagrams — don\'t try to solve in your head',
      'Practice 5 problems of each type daily',
      'Time management is crucial in aptitude sections',
    ],
    relatedTopics: ['data-interpretation', 'verbal-ability'],
  },

  {
    slug: 'data-interpretation',
    name: 'Data Interpretation',
    icon: '📊',
    category: 'APTITUDE_LOGICAL',
    difficulty: 'MEDIUM',
    description: 'Tables, charts, and graph-based questions',
    estimatedTime: '35 min',
    keyPoints: [
      'Read the data carefully before attempting questions',
      'Look for patterns, ratios, and percentage changes',
      'Approximate calculations save time',
      'Types: Bar graphs, Line graphs, Pie charts, Tables',
    ],
    sections: [
      {
        title: 'DI Strategies',
        content: `**Step 1:** Read the title and labels carefully
**Step 2:** Understand the units and scale
**Step 3:** Identify what's being asked
**Step 4:** Use approximation when possible

**Common Calculations:**
- Percentage change = ((New - Old) / Old) × 100
- Ratio = Part / Total
- Average = Sum / Count

**Time-saving tips:**
- Round numbers: 1489 ≈ 1500
- Use fractions: 33.33% ≈ 1/3, 25% = 1/4
- Compare ratios instead of actual values`
      }
    ],
    relatedTopics: ['logical-reasoning', 'percentages'],
  },

  {
    slug: 'verbal-ability',
    name: 'Verbal Ability',
    icon: '📝',
    category: 'APTITUDE_VERBAL',
    difficulty: 'EASY',
    description: 'Reading comprehension, grammar, vocabulary',
    estimatedTime: '30 min',
    keyPoints: [
      'Reading comprehension: read questions first, then passage',
      'Grammar: subject-verb agreement, tenses, articles',
      'Vocabulary: synonyms, antonyms, analogies',
      'Sentence correction: identify the error type',
    ],
    sections: [
      {
        title: 'Verbal Ability Tips',
        content: `### Reading Comprehension
1. Read the questions FIRST
2. Skim the passage for structure
3. Look for keywords from questions in the passage
4. Main idea is usually in first/last paragraph

### Common Grammar Rules
- Subject-verb agreement: "The team IS playing" (not are)
- Parallel structure: "She likes dancing, singing, and cooking"
- Tenses: Don't mix past and present in same sentence
- Articles: "a" before consonant sounds, "an" before vowel sounds

### Vocabulary Building
- Learn 5 new words daily
- Use them in sentences
- Learn roots/prefixes: "un-" = not, "pre-" = before, "-tion" = noun
- Common analogies: Synonym, Antonym, Part:Whole, Cause:Effect`
      }
    ],
    relatedTopics: ['logical-reasoning'],
  },
];

// Helper to get concept by slug
export function getConceptBySlug(slug: string): TopicConcept | undefined {
  return concepts.find(c => c.slug === slug);
}

// Helper to get concepts by category
export function getConceptsByCategory(category: string): TopicConcept[] {
  return concepts.filter(c => c.category === category);
}

// Get all unique categories with counts
export function getCategories(): { category: string; label: string; icon: string; count: number; color: string }[] {
  return [
    { category: 'DSA', label: 'Data Structures & Algorithms', icon: '🧮', count: concepts.filter(c => c.category === 'DSA').length, color: 'var(--color-primary)' },
    { category: 'DBMS', label: 'Database Management', icon: '🗄️', count: concepts.filter(c => c.category === 'DBMS').length, color: 'var(--color-secondary)' },
    { category: 'SQL', label: 'SQL', icon: '💾', count: concepts.filter(c => c.category === 'SQL').length, color: 'var(--color-info)' },
    { category: 'OS', label: 'Operating Systems', icon: '🖥️', count: concepts.filter(c => c.category === 'OS').length, color: 'var(--color-success)' },
    { category: 'CN', label: 'Computer Networks', icon: '🌐', count: concepts.filter(c => c.category === 'CN').length, color: 'var(--color-warning)' },
    { category: 'OOP', label: 'Object-Oriented Programming', icon: '🧱', count: concepts.filter(c => c.category === 'OOP').length, color: 'var(--color-danger)' },
    { category: 'SYSTEM_DESIGN', label: 'System Design', icon: '🏗️', count: concepts.filter(c => c.category === 'SYSTEM_DESIGN').length, color: 'var(--color-primary)' },
    { category: 'APTITUDE_QUANT', label: 'Quantitative Aptitude', icon: '🔢', count: concepts.filter(c => c.category === 'APTITUDE_QUANT').length, color: 'var(--color-secondary)' },
    { category: 'APTITUDE_LOGICAL', label: 'Logical Reasoning', icon: '🧠', count: concepts.filter(c => c.category === 'APTITUDE_LOGICAL').length, color: 'var(--color-info)' },
    { category: 'APTITUDE_VERBAL', label: 'Verbal Ability', icon: '📝', count: concepts.filter(c => c.category === 'APTITUDE_VERBAL').length, color: 'var(--color-success)' },
  ];
}
