import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...\n');

  // ============================================
  // SEED DSA TOPICS
  // ============================================
  const dsaTopics = [
    { name: 'Arrays', slug: 'arrays', icon: '📊', description: 'Linear data structure storing elements at contiguous memory locations', category: 'DSA', difficulty: 'EASY', order: 1 },
    { name: 'Strings', slug: 'strings', icon: '🔤', description: 'Sequence of characters and pattern matching problems', category: 'DSA', difficulty: 'EASY', order: 2 },
    { name: 'Linked Lists', slug: 'linked-lists', icon: '🔗', description: 'Linear data structure with nodes pointing to next elements', category: 'DSA', difficulty: 'MEDIUM', order: 3 },
    { name: 'Stacks & Queues', slug: 'stacks-queues', icon: '📚', description: 'LIFO and FIFO data structures', category: 'DSA', difficulty: 'EASY', order: 4 },
    { name: 'Hash Maps', slug: 'hash-maps', icon: '🗺️', description: 'Key-value pair data structures for O(1) lookups', category: 'DSA', difficulty: 'MEDIUM', order: 5 },
    { name: 'Trees', slug: 'trees', icon: '🌳', description: 'Hierarchical data structures including BST, AVL, and segment trees', category: 'DSA', difficulty: 'MEDIUM', order: 6 },
    { name: 'Graphs', slug: 'graphs', icon: '🕸️', description: 'Network data structures with nodes and edges, BFS, DFS, shortest paths', category: 'DSA', difficulty: 'HARD', order: 7 },
    { name: 'Dynamic Programming', slug: 'dynamic-programming', icon: '🧩', description: 'Optimization technique using overlapping subproblems', category: 'DSA', difficulty: 'HARD', order: 8 },
    { name: 'Recursion & Backtracking', slug: 'recursion-backtracking', icon: '🔄', description: 'Self-referential problem solving and constraint satisfaction', category: 'DSA', difficulty: 'MEDIUM', order: 9 },
    { name: 'Sorting & Searching', slug: 'sorting-searching', icon: '🔍', description: 'Fundamental algorithms for ordering and finding elements', category: 'DSA', difficulty: 'EASY', order: 10 },
    { name: 'Greedy Algorithms', slug: 'greedy-algorithms', icon: '💰', description: 'Making locally optimal choices at each step', category: 'DSA', difficulty: 'MEDIUM', order: 11 },
    { name: 'Bit Manipulation', slug: 'bit-manipulation', icon: '⚡', description: 'Operations on binary representations of numbers', category: 'DSA', difficulty: 'MEDIUM', order: 12 },
    { name: 'Heap / Priority Queue', slug: 'heap-priority-queue', icon: '⛰️', description: 'Complete binary tree with heap property for priority operations', category: 'DSA', difficulty: 'MEDIUM', order: 13 },
    { name: 'Tries', slug: 'tries', icon: '🌿', description: 'Tree data structure for string prefix operations', category: 'DSA', difficulty: 'HARD', order: 14 },
    { name: 'Sliding Window / Two Pointers', slug: 'sliding-window', icon: '🪟', description: 'Efficient array/string traversal techniques', category: 'DSA', difficulty: 'MEDIUM', order: 15 },
  ];

  for (const topic of dsaTopics) {
    await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: {},
      create: topic,
    });
  }
  console.log(`✅ Seeded ${dsaTopics.length} DSA topics`);

  // ============================================
  // SEED APTITUDE TOPICS
  // ============================================
  const aptitudeTopics = [
    { name: 'Number Systems', slug: 'number-systems', icon: '🔢', description: 'HCF, LCM, divisibility, prime numbers', category: 'APTITUDE_QUANT', difficulty: 'EASY', order: 1 },
    { name: 'Percentages', slug: 'percentages', icon: '📈', description: 'Percentage calculations, profit & loss, discounts', category: 'APTITUDE_QUANT', difficulty: 'EASY', order: 2 },
    { name: 'Time & Work', slug: 'time-work', icon: '⏰', description: 'Work rate problems, pipes and cisterns', category: 'APTITUDE_QUANT', difficulty: 'MEDIUM', order: 3 },
    { name: 'Time, Speed & Distance', slug: 'time-speed-distance', icon: '🚗', description: 'Relative speed, trains, boats and streams', category: 'APTITUDE_QUANT', difficulty: 'MEDIUM', order: 4 },
    { name: 'Probability', slug: 'probability', icon: '🎲', description: 'Probability theory and combinatorics', category: 'APTITUDE_QUANT', difficulty: 'HARD', order: 5 },
    { name: 'Permutations & Combinations', slug: 'permutations-combinations', icon: '🎯', description: 'Arrangement and selection problems', category: 'APTITUDE_QUANT', difficulty: 'HARD', order: 6 },
    { name: 'Logical Reasoning', slug: 'logical-reasoning', icon: '🧠', description: 'Puzzles, seating arrangements, blood relations', category: 'APTITUDE_LOGICAL', difficulty: 'MEDIUM', order: 7 },
    { name: 'Data Interpretation', slug: 'data-interpretation', icon: '📊', description: 'Tables, charts, and graph-based questions', category: 'APTITUDE_LOGICAL', difficulty: 'MEDIUM', order: 8 },
    { name: 'Verbal Ability', slug: 'verbal-ability', icon: '📝', description: 'Reading comprehension, grammar, vocabulary', category: 'APTITUDE_VERBAL', difficulty: 'EASY', order: 9 },
  ];

  for (const topic of aptitudeTopics) {
    await prisma.topic.upsert({ where: { slug: topic.slug }, update: {}, create: topic });
  }
  console.log(`✅ Seeded ${aptitudeTopics.length} Aptitude topics`);

  // ============================================
  // SEED CS SUBJECT TOPICS
  // ============================================
  const subjectTopics = [
    { name: 'DBMS Fundamentals', slug: 'dbms-fundamentals', icon: '🗄️', description: 'Database management systems, normalization, ER diagrams, transactions', category: 'DBMS', difficulty: 'MEDIUM', order: 1 },
    { name: 'SQL Queries', slug: 'sql-queries', icon: '💾', description: 'SQL queries, joins, subqueries, aggregations', category: 'SQL', difficulty: 'EASY', order: 2 },
    { name: 'Operating Systems', slug: 'operating-systems', icon: '🖥️', description: 'Process management, memory management, scheduling, deadlocks', category: 'OS', difficulty: 'MEDIUM', order: 3 },
    { name: 'Computer Networks', slug: 'computer-networks', icon: '🌐', description: 'OSI model, TCP/IP, DNS, HTTP, network security', category: 'CN', difficulty: 'MEDIUM', order: 4 },
    { name: 'Object-Oriented Programming', slug: 'oop-concepts', icon: '🧱', description: 'OOP principles, design patterns, SOLID, inheritance, polymorphism', category: 'OOP', difficulty: 'EASY', order: 5 },
    { name: 'System Design', slug: 'system-design', icon: '🏗️', description: 'High-level and low-level system design, scalability, load balancing', category: 'SYSTEM_DESIGN', difficulty: 'HARD', order: 6 },
  ];

  for (const topic of subjectTopics) {
    await prisma.topic.upsert({ where: { slug: topic.slug }, update: {}, create: topic });
  }
  console.log(`✅ Seeded ${subjectTopics.length} CS Subject topics`);

  // ============================================
  // SEED DSA QUESTIONS (Sample)
  // ============================================
  const arraysTopic = await prisma.topic.findUnique({ where: { slug: 'arrays' } });
  const stringsTopic = await prisma.topic.findUnique({ where: { slug: 'strings' } });
  const dpTopic = await prisma.topic.findUnique({ where: { slug: 'dynamic-programming' } });

  if (arraysTopic) {
    const arrayQuestions = [
      {
        topicId: arraysTopic.id,
        title: 'Two Sum',
        slug: 'two-sum',
        description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
        difficulty: 'EASY',
        type: 'CODING',
        constraints: '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.',
        examples: JSON.stringify([
          { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
          { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' },
        ]),
        hints: JSON.stringify(['Try using a hash map to store complements', 'For each number, check if target - number exists in the map']),
        solution: 'Use a hash map approach. Iterate through array, for each element check if (target - element) exists in map. If yes, return indices. Otherwise add current element to map.',
        solutionCode: 'function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}',
        solutionLanguage: 'javascript',
        testCases: JSON.stringify([
          { input: '[2,7,11,15]\n9', expectedOutput: '[0,1]', isHidden: false },
          { input: '[3,2,4]\n6', expectedOutput: '[1,2]', isHidden: false },
          { input: '[3,3]\n6', expectedOutput: '[0,1]', isHidden: true },
        ]),
        companyTags: JSON.stringify(['Google', 'Amazon', 'Microsoft', 'Facebook', 'Apple']),
        order: 1,
      },
      {
        topicId: arraysTopic.id,
        title: 'Best Time to Buy and Sell Stock',
        slug: 'best-time-buy-sell-stock',
        description: 'You are given an array `prices` where `prices[i]` is the price of a given stock on the ith day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.',
        difficulty: 'EASY',
        type: 'CODING',
        constraints: '1 <= prices.length <= 10^5\n0 <= prices[i] <= 10^4',
        examples: JSON.stringify([
          { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.' },
          { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'No profitable transaction is possible.' },
        ]),
        hints: JSON.stringify(['Keep track of the minimum price seen so far', 'At each step, calculate profit if selling at current price']),
        solution: 'Track minimum price and maximum profit while iterating through the array.',
        solutionCode: 'function maxProfit(prices) {\n  let minPrice = Infinity;\n  let maxProfit = 0;\n  for (const price of prices) {\n    minPrice = Math.min(minPrice, price);\n    maxProfit = Math.max(maxProfit, price - minPrice);\n  }\n  return maxProfit;\n}',
        solutionLanguage: 'javascript',
        testCases: JSON.stringify([
          { input: '[7,1,5,3,6,4]', expectedOutput: '5', isHidden: false },
          { input: '[7,6,4,3,1]', expectedOutput: '0', isHidden: false },
        ]),
        companyTags: JSON.stringify(['Amazon', 'Microsoft', 'Goldman Sachs', 'Facebook']),
        order: 2,
      },
      {
        topicId: arraysTopic.id,
        title: 'Maximum Subarray',
        slug: 'maximum-subarray',
        description: 'Given an integer array `nums`, find the subarray with the largest sum, and return its sum.\n\nA subarray is a contiguous non-empty sequence of elements within an array.',
        difficulty: 'MEDIUM',
        type: 'CODING',
        constraints: '1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4',
        examples: JSON.stringify([
          { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
          { input: 'nums = [1]', output: '1', explanation: '' },
        ]),
        hints: JSON.stringify(['Use Kadane\'s Algorithm', 'At each position decide: start new subarray or extend current one']),
        solution: 'Kadane\'s Algorithm: maintain current sum and max sum. Reset current sum to 0 when it goes negative.',
        solutionCode: 'function maxSubArray(nums) {\n  let maxSum = nums[0];\n  let currentSum = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    currentSum = Math.max(nums[i], currentSum + nums[i]);\n    maxSum = Math.max(maxSum, currentSum);\n  }\n  return maxSum;\n}',
        solutionLanguage: 'javascript',
        testCases: JSON.stringify([
          { input: '[-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6', isHidden: false },
          { input: '[1]', expectedOutput: '1', isHidden: false },
          { input: '[5,4,-1,7,8]', expectedOutput: '23', isHidden: true },
        ]),
        companyTags: JSON.stringify(['Google', 'Amazon', 'Microsoft', 'Adobe']),
        order: 3,
      },
      {
        topicId: arraysTopic.id,
        title: 'Container With Most Water',
        slug: 'container-with-most-water',
        description: 'You are given an integer array `height` of length `n`. Find two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.',
        difficulty: 'MEDIUM',
        type: 'CODING',
        constraints: 'n == height.length\n2 <= n <= 10^5\n0 <= height[i] <= 10^4',
        examples: JSON.stringify([
          { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: 'The max area is between index 1 and 8.' },
        ]),
        hints: JSON.stringify(['Use two pointers from both ends', 'Move the pointer with the smaller height']),
        solution: 'Two-pointer technique. Start from both ends, calculate area, move the pointer with the shorter line inward.',
        solutionCode: 'function maxArea(height) {\n  let left = 0, right = height.length - 1;\n  let maxWater = 0;\n  while (left < right) {\n    const water = Math.min(height[left], height[right]) * (right - left);\n    maxWater = Math.max(maxWater, water);\n    if (height[left] < height[right]) left++;\n    else right--;\n  }\n  return maxWater;\n}',
        solutionLanguage: 'javascript',
        testCases: JSON.stringify([
          { input: '[1,8,6,2,5,4,8,3,7]', expectedOutput: '49', isHidden: false },
        ]),
        companyTags: JSON.stringify(['Google', 'Amazon', 'Facebook', 'Goldman Sachs']),
        order: 4,
      },
      {
        topicId: arraysTopic.id,
        title: '3Sum',
        slug: 'three-sum',
        description: 'Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.\n\nNotice that the solution set must not contain duplicate triplets.',
        difficulty: 'MEDIUM',
        type: 'CODING',
        constraints: '3 <= nums.length <= 3000\n-10^5 <= nums[i] <= 10^5',
        examples: JSON.stringify([
          { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: 'The distinct triplets are [-1,0,1] and [-1,-1,2].' },
        ]),
        hints: JSON.stringify(['Sort the array first', 'Use one fixed pointer and two-pointer technique for the remaining two']),
        solution: 'Sort array, fix one element, use two pointers for the rest. Skip duplicates.',
        solutionCode: 'function threeSum(nums) {\n  nums.sort((a, b) => a - b);\n  const result = [];\n  for (let i = 0; i < nums.length - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    let left = i + 1, right = nums.length - 1;\n    while (left < right) {\n      const sum = nums[i] + nums[left] + nums[right];\n      if (sum === 0) {\n        result.push([nums[i], nums[left], nums[right]]);\n        while (left < right && nums[left] === nums[left + 1]) left++;\n        while (left < right && nums[right] === nums[right - 1]) right--;\n        left++; right--;\n      } else if (sum < 0) left++;\n      else right--;\n    }\n  }\n  return result;\n}',
        solutionLanguage: 'javascript',
        testCases: JSON.stringify([
          { input: '[-1,0,1,2,-1,-4]', expectedOutput: '[[-1,-1,2],[-1,0,1]]', isHidden: false },
        ]),
        companyTags: JSON.stringify(['Amazon', 'Facebook', 'Microsoft', 'Apple', 'Google']),
        order: 5,
      },
    ];

    for (const q of arrayQuestions) {
      await prisma.question.upsert({ where: { slug: q.slug }, update: {}, create: q });
    }
    console.log(`✅ Seeded ${arrayQuestions.length} Array questions`);
  }

  if (stringsTopic) {
    const stringQuestions = [
      {
        topicId: stringsTopic.id, title: 'Valid Palindrome', slug: 'valid-palindrome', difficulty: 'EASY', type: 'CODING',
        description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.',
        constraints: '1 <= s.length <= 2 * 10^5',
        examples: JSON.stringify([{ input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' }]),
        hints: JSON.stringify(['Use two pointers from both ends', 'Skip non-alphanumeric characters']),
        companyTags: JSON.stringify(['Facebook', 'Microsoft', 'Amazon']), order: 1,
      },
      {
        topicId: stringsTopic.id, title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-no-repeat', difficulty: 'MEDIUM', type: 'CODING',
        description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
        constraints: '0 <= s.length <= 5 * 10^4',
        examples: JSON.stringify([{ input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' }]),
        hints: JSON.stringify(['Use sliding window technique', 'Use a Set or Map to track characters in current window']),
        companyTags: JSON.stringify(['Amazon', 'Google', 'Microsoft', 'Bloomberg']), order: 2,
      },
    ];
    for (const q of stringQuestions) {
      await prisma.question.upsert({ where: { slug: q.slug }, update: {}, create: q });
    }
    console.log(`✅ Seeded ${stringQuestions.length} String questions`);
  }

  if (dpTopic) {
    const dpQuestions = [
      {
        topicId: dpTopic.id, title: 'Climbing Stairs', slug: 'climbing-stairs', difficulty: 'EASY', type: 'CODING',
        description: 'You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
        constraints: '1 <= n <= 45',
        examples: JSON.stringify([{ input: 'n = 3', output: '3', explanation: 'There are three ways: 1+1+1, 1+2, 2+1.' }]),
        hints: JSON.stringify(['This is essentially a Fibonacci sequence', 'Use bottom-up DP']),
        companyTags: JSON.stringify(['Amazon', 'Google', 'Apple']), order: 1,
      },
      {
        topicId: dpTopic.id, title: 'Longest Common Subsequence', slug: 'longest-common-subsequence', difficulty: 'MEDIUM', type: 'CODING',
        description: 'Given two strings `text1` and `text2`, return the length of their longest common subsequence. If there is no common subsequence, return 0.',
        constraints: '1 <= text1.length, text2.length <= 1000',
        examples: JSON.stringify([{ input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: 'The longest common subsequence is "ace".' }]),
        hints: JSON.stringify(['Use a 2D DP table', 'If characters match, add 1 to diagonal; else take max of left/top']),
        companyTags: JSON.stringify(['Amazon', 'Google', 'Microsoft']), order: 2,
      },
    ];
    for (const q of dpQuestions) {
      await prisma.question.upsert({ where: { slug: q.slug }, update: {}, create: q });
    }
    console.log(`✅ Seeded ${dpQuestions.length} DP questions`);
  }

  // ============================================
  // SEED APTITUDE QUESTIONS (MCQ)
  // ============================================
  const numberSystemsTopic = await prisma.topic.findUnique({ where: { slug: 'number-systems' } });
  if (numberSystemsTopic) {
    const aptitudeQuestions = [
      {
        topicId: numberSystemsTopic.id, title: 'HCF of 36 and 48', slug: 'hcf-36-48', difficulty: 'EASY', type: 'MCQ',
        description: 'What is the HCF (Highest Common Factor) of 36 and 48?',
        options: JSON.stringify(['6', '8', '12', '24']), correctOption: 2,
        explanation: 'Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36\nFactors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48\nHCF = 12',
        companyTags: JSON.stringify(['TCS', 'Infosys', 'Wipro']), order: 1,
      },
      {
        topicId: numberSystemsTopic.id, title: 'LCM of 15 and 20', slug: 'lcm-15-20', difficulty: 'EASY', type: 'MCQ',
        description: 'What is the LCM (Least Common Multiple) of 15 and 20?',
        options: JSON.stringify(['30', '40', '60', '120']), correctOption: 2,
        explanation: 'LCM(15, 20) = (15 × 20) / HCF(15, 20) = 300 / 5 = 60',
        companyTags: JSON.stringify(['TCS', 'Infosys', 'Cognizant']), order: 2,
      },
      {
        topicId: numberSystemsTopic.id, title: 'Prime Number Check', slug: 'prime-number-check', difficulty: 'EASY', type: 'MCQ',
        description: 'Which of the following numbers is a prime number?',
        options: JSON.stringify(['51', '57', '59', '63']), correctOption: 2,
        explanation: '59 is a prime number. 51 = 3×17, 57 = 3×19, 63 = 7×9.',
        companyTags: JSON.stringify(['TCS', 'Wipro', 'HCL']), order: 3,
      },
    ];
    for (const q of aptitudeQuestions) {
      await prisma.question.upsert({ where: { slug: q.slug }, update: {}, create: q });
    }
    console.log(`✅ Seeded ${aptitudeQuestions.length} Aptitude questions`);
  }

  // ============================================
  // SEED COMPANIES
  // ============================================
  const companies = [
    {
      name: 'Google', slug: 'google', description: 'Google LLC is an American multinational technology company focusing on search engine technology, online advertising, cloud computing, and AI.',
      website: 'https://careers.google.com', industry: 'Technology', headquarters: 'Mountain View, CA', employeeCount: '180,000+',
      averagePackage: '₹30-50 LPA (India)', difficulty: 'HARD',
      commonTopics: JSON.stringify(['Arrays', 'Dynamic Programming', 'Graphs', 'Trees', 'System Design']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'Online Assessment', description: '2 coding questions (60-90 mins)' },
        { round: 2, type: 'Phone Screen', description: '1 coding question with discussion (45 mins)' },
        { round: 3, type: 'Onsite - Coding', description: '2-3 coding rounds (45 mins each)' },
        { round: 4, type: 'Onsite - System Design', description: 'System design discussion (45 mins)' },
        { round: 5, type: 'Behavioral', description: 'Googleyness and leadership (45 mins)' },
      ]),
      tips: JSON.stringify(['Focus heavily on DS&A fundamentals', 'Practice system design for senior roles', 'Google values clean, efficient code']),
    },
    {
      name: 'Amazon', slug: 'amazon', description: 'Amazon is an American multinational technology company focusing on e-commerce, cloud computing (AWS), digital streaming, and artificial intelligence.',
      website: 'https://www.amazon.jobs', industry: 'Technology / E-commerce', headquarters: 'Seattle, WA', employeeCount: '1,500,000+',
      averagePackage: '₹25-45 LPA (India)', difficulty: 'HARD',
      commonTopics: JSON.stringify(['Arrays', 'Trees', 'Graphs', 'Dynamic Programming', 'System Design']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'Online Assessment', description: '2 coding questions + work simulation' },
        { round: 2, type: 'Phone Screen', description: '1-2 coding questions with LP questions' },
        { round: 3, type: 'Onsite Loop', description: '4-5 rounds covering coding, system design, and leadership principles' },
      ]),
      tips: JSON.stringify(['Master Amazon Leadership Principles', 'Use STAR method for behavioral questions', 'Practice BFS/DFS extensively']),
    },
    {
      name: 'Microsoft', slug: 'microsoft', description: 'Microsoft Corporation is an American multinational technology company producing computer software, consumer electronics, and personal computers.',
      website: 'https://careers.microsoft.com', industry: 'Technology', headquarters: 'Redmond, WA', employeeCount: '220,000+',
      averagePackage: '₹20-45 LPA (India)', difficulty: 'HARD',
      commonTopics: JSON.stringify(['Arrays', 'Strings', 'Trees', 'Linked Lists', 'Dynamic Programming']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'Online Assessment', description: '3 coding questions (90 mins)' },
        { round: 2, type: 'Group Fly', description: 'Coding round in front of interviewers' },
        { round: 3, type: 'Technical Rounds', description: '3-4 technical interviews' },
        { round: 4, type: 'AA Round', description: 'As Appropriate - hiring manager round' },
      ]),
      tips: JSON.stringify(['Focus on problem-solving approach', 'Explain your thought process clearly', 'Practice linked list and tree problems']),
    },
    {
      name: 'TCS', slug: 'tcs', description: 'Tata Consultancy Services is an Indian multinational information technology services and consulting company.',
      website: 'https://www.tcs.com/careers', industry: 'IT Services', headquarters: 'Mumbai, India', employeeCount: '600,000+',
      averagePackage: '₹3.5-7 LPA', difficulty: 'EASY',
      commonTopics: JSON.stringify(['Arrays', 'Strings', 'Sorting & Searching', 'Number Systems', 'Verbal Ability']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'TCS NQT', description: 'National Qualifier Test - Aptitude + Programming' },
        { round: 2, type: 'Technical Interview', description: 'CS fundamentals and coding' },
        { round: 3, type: 'Managerial Round', description: 'Project discussion and situational questions' },
        { round: 4, type: 'HR Round', description: 'Salary discussion and general questions' },
      ]),
      tips: JSON.stringify(['Clear the NQT first - focus on aptitude', 'Brush up CS fundamentals (DBMS, OS, CN)', 'Know your resume projects thoroughly']),
    },
    {
      name: 'Infosys', slug: 'infosys', description: 'Infosys Limited is an Indian multinational information technology company.',
      website: 'https://www.infosys.com/careers', industry: 'IT Services', headquarters: 'Bangalore, India', employeeCount: '340,000+',
      averagePackage: '₹3.6-8 LPA', difficulty: 'EASY',
      commonTopics: JSON.stringify(['Arrays', 'Strings', 'Sorting & Searching', 'Percentages', 'Logical Reasoning']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'InfyTQ / HackWithInfy', description: 'Online coding contest / certification' },
        { round: 2, type: 'Online Test', description: 'Aptitude + Technical MCQ + Coding' },
        { round: 3, type: 'Technical Interview', description: 'Programming and CS concepts' },
        { round: 4, type: 'HR Round', description: 'General discussion' },
      ]),
      tips: JSON.stringify(['Practice HackWithInfy past papers', 'Focus on pseudo-code and basic programming', 'Good communication skills are valued']),
    },
    {
      name: 'Meta', slug: 'meta', description: 'Meta Platforms, Inc. is an American multinational technology conglomerate.',
      website: 'https://www.metacareers.com', industry: 'Technology / Social Media', headquarters: 'Menlo Park, CA', employeeCount: '70,000+',
      averagePackage: '₹40-70 LPA (India)', difficulty: 'HARD',
      commonTopics: JSON.stringify(['Arrays', 'Strings', 'Trees', 'Graphs', 'Dynamic Programming', 'System Design']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'Recruiter Screen', description: 'Background and motivation discussion' },
        { round: 2, type: 'Coding Screen', description: '2 coding questions (45 mins)' },
        { round: 3, type: 'Onsite', description: '2 coding + 1 system design + 1 behavioral' },
      ]),
      tips: JSON.stringify(['Speed is crucial at Meta interviews', 'Practice medium-hard problems on time', 'Know system design patterns well']),
    },
    {
      name: 'Flipkart', slug: 'flipkart', description: 'Flipkart is an Indian e-commerce company, one of the largest online marketplaces in India.',
      website: 'https://www.flipkartcareers.com', industry: 'E-commerce', headquarters: 'Bangalore, India', employeeCount: '40,000+',
      averagePackage: '₹15-35 LPA', difficulty: 'HARD',
      commonTopics: JSON.stringify(['Arrays', 'Dynamic Programming', 'Graphs', 'System Design', 'Trees']),
      hiringProcess: JSON.stringify([
        { round: 1, type: 'Online Coding', description: '3 coding questions' },
        { round: 2, type: 'Machine Coding', description: 'Build a small app in 90 mins' },
        { round: 3, type: 'Problem Solving', description: '2 DS&A rounds' },
        { round: 4, type: 'System Design + HR', description: 'Architecture discussion and cultural fit' },
      ]),
      tips: JSON.stringify(['Machine coding round is unique - practice LLD', 'Focus on clean, modular code', 'System design round is for experienced hires']),
    },
  ];

  for (const company of companies) {
    await prisma.company.upsert({ where: { slug: company.slug }, update: {}, create: company });
  }
  console.log(`✅ Seeded ${companies.length} companies`);

  // Update topic question counts
  const topics = await prisma.topic.findMany();
  for (const topic of topics) {
    const count = await prisma.question.count({ where: { topicId: topic.id } });
    await prisma.topic.update({ where: { id: topic.id }, data: { totalQuestions: count } });
  }
  console.log('✅ Updated topic question counts');

  console.log('\n🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
