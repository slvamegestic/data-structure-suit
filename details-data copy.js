window.algorithmDetails ={
    "linearSearch": {
        title: "Linear Search",
        explanation: "Linear search checks each element in a list sequentially until it finds a target value:contentReference[oaicite:0]{index=0}. It is simple but inefficient for large datasets, as it may traverse the entire list:contentReference[oaicite:1]{index=1}.",
        flow: [
            "Iterate over each element in the list.",
            "Compare the current element with the target value.",
            "If they match, return the current index.",
            "If no match is found by end of list, return -1."
        ],
        pythonCode: `def linear_search(arr, target):
      for i, val in enumerate(arr):
          if val == target:
              return i
      return -1`,
        jsCode: `function linearSearch(arr, target) {
      for (let i = 0; i < arr.length; i++) {
          if (arr[i] === target) {
              return i;
          }
      }
      return -1;
  }`,
        useCases: [
            "Searching small or unsorted lists where simplicity is crucial:contentReference[oaicite:2]{index=2}.",
            "When elements are inserted frequently and sorting overhead is high:contentReference[oaicite:3]{index=3}.",
            "Basic operations on data structures like checking membership in a list."
        ],
        comparison: "Linear search works on unsorted data but is slower (O(n)) than binary search (O(log n) on sorted data). It is rarely used for large datasets:contentReference[oaicite:4]{index=4}.",
        timeComplexity: ["O(1)", "O(n)", "O(n)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Implementation of iteration and conditional checks.",
            "Best vs worst-case scenarios (target at front vs not present).",
            "Comparisons with more efficient search methods (like binary search).",
            "Edge cases: empty array, all elements same."
        ]
    },
    "binarySearch": {
        title: "Binary Search",
        explanation: "Binary search finds a target value in a sorted array by repeatedly dividing the search interval in half:contentReference[oaicite:5]{index=5}. It compares the target to the middle element and narrows the search to the left or right half until the target is found or the interval is empty:contentReference[oaicite:6]{index=6}.",
        flow: [
            "Initialize low and high indices to start and end of the array.",
            "While low ≤ high:",
            "Compute mid = (low + high) // 2.",
            "If arr[mid] == target, return mid.",
            "If arr[mid] < target, search the right half by setting low = mid + 1.",
            "Else search the left half by setting high = mid - 1.",
            "If loop ends, target is not in array; return -1."
        ],
        pythonCode: `def binary_search(arr, target):
      low, high = 0, len(arr) - 1
      while low <= high:
          mid = (low + high) // 2
          if arr[mid] == target:
              return mid
          elif arr[mid] < target:
              low = mid + 1
          else:
              high = mid - 1
      return -1`,
        jsCode: `function binarySearch(arr, target) {
      let low = 0, high = arr.length - 1;
      while (low <= high) {
          let mid = Math.floor((low + high) / 2);
          if (arr[mid] === target) {
              return mid;
          } else if (arr[mid] < target) {
              low = mid + 1;
          } else {
              high = mid - 1;
          }
      }
      return -1;
  }`,
        useCases: [
            "Searching in large sorted datasets (e.g., dictionary lookup):contentReference[oaicite:7]{index=7}.",
            "Finding elements in a sorted array or list.",
            "Implementing efficient lookup in static databases."
        ],
        comparison: "Binary search is much faster (O(log n)) than linear search on sorted data, but it requires the array to be sorted beforehand:contentReference[oaicite:8]{index=8}. It is more efficient than naive search for large datasets.",
        timeComplexity: ["O(1)", "O(log n)", "O(log n)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Requirement that data must be sorted.",
            "Iterative vs recursive implementation.",
            "Off-by-one errors and integer overflow handling in computing mid.",
            "Comparison to linear search in terms of performance."
        ]
    },
    "jumpSearch": {
        title: "Jump Search",
        explanation: "Jump search works on sorted arrays by checking elements at fixed block intervals and then performing a linear search within the identified block:contentReference[oaicite:9]{index=9}. It moves ahead by block size √n until it finds an element >= target, then searches linearly in that block.",
        flow: [
            "Compute block size as m = ⌊√n⌋, where n is array length.",
            "Iterate over the array in steps of m: check arr[i] at i = 0, m, 2m, ... until arr[i] ≥ target or end of array.",
            "When target is likely within a block, perform linear search in that block from the previous jump point to current position.",
            "If found, return index; if end reached without finding target, return -1."
        ],
        pythonCode: `import math
  def jump_search(arr, target):
      n = len(arr)
      step = int(math.sqrt(n))
      prev = 0
      # find the block where target may be
      while prev < n and arr[min(n-1, prev + step)] < target:
          prev += step
      # linear search within the block
      for i in range(prev, min(prev + step, n)):
          if arr[i] == target:
              return i
      return -1`,
        jsCode: `function jumpSearch(arr, target) {
      const n = arr.length;
      const step = Math.floor(Math.sqrt(n));
      let prev = 0;
      while (prev < n && arr[Math.min(n-1, prev + step)] < target) {
          prev += step;
      }
      for (let i = prev; i < Math.min(prev + step, n); i++) {
          if (arr[i] === target) return i;
      }
      return -1;
  }`,
        useCases: [
            "Searching in sorted lists when the size is large and random access is possible.",
            "Situations where fixed block jumps and short linear searches are more efficient than full linear scans.",
            "Systems that require a trade-off between binary search and linear search."
        ],
        comparison: "Jump search offers O(√n) time complexity, which is better than linear search O(n) but worse than binary search O(log n):contentReference[oaicite:10]{index=10}. It requires sorted data but can be simpler than binary search.",
        timeComplexity: ["O(1)", "O(√n)", "O(√n)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Choosing optimal block size (√n) and rationale.",
            "Contrast with binary search: jump search uses fixed strides.",
            "Edge cases when element falls on a block boundary.",
            "Time complexity derivation."
        ]
    },
    "exponentialSearch": {
        title: "Exponential Search",
        explanation: "Exponential search is used on sorted, unbounded or large arrays. It finds a range where the target could be by repeatedly doubling the index (1, 2, 4, 8, ...):contentReference[oaicite:11]{index=11}, then performs binary search in that range.",
        flow: [
            "If first element equals target, return index 0.",
            "Start with bound = 1, then while bound < n and arr[bound] < target, double bound (bound *= 2).",
            "After exceeding or matching target, perform binary search between bound/2 and min(bound, n-1).",
            "If found during binary search, return index; otherwise return -1."
        ],
        pythonCode: `def exponential_search(arr, target):
      if arr[0] == target:
          return 0
      n = len(arr)
      bound = 1
      while bound < n and arr[bound] < target:
          bound *= 2
      # binary search in the range [bound/2, min(bound, n-1)]
      low = bound // 2
      high = min(bound, n - 1)
      while low <= high:
          mid = (low + high) // 2
          if arr[mid] == target:
              return mid
          elif arr[mid] < target:
              low = mid + 1
          else:
              high = mid - 1
      return -1`,
        jsCode: `function exponentialSearch(arr, target) {
      if (arr[0] === target) return 0;
      let n = arr.length;
      let bound = 1;
      while (bound < n && arr[bound] < target) {
          bound *= 2;
      }
      let low = Math.floor(bound / 2);
      let high = Math.min(bound, n - 1);
      while (low <= high) {
          let mid = Math.floor((low + high) / 2);
          if (arr[mid] === target) return mid;
          else if (arr[mid] < target) low = mid + 1;
          else high = mid - 1;
      }
      return -1;
  }`,
        useCases: [
            "Searching in unbounded or large sorted arrays where size is unknown:contentReference[oaicite:12]{index=12}.",
            "When the target is likely near the beginning (O(log i) performance advantage):contentReference[oaicite:13]{index=13}.",
            "Hybrid search scenarios combining speed of binary search with adaptive range finding."
        ],
        comparison: "Exponential search has a worst-case time of O(log n) after the range is found, similar to binary search, but it can find small-index targets faster:contentReference[oaicite:14]{index=14}. It requires sorted data and is efficient for unbounded lists.",
        timeComplexity: ["O(1)", "O(log n)", "O(log n)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Combining exponential range finding with binary search.",
            "When to use exponential search vs binary (e.g., unbounded lists).",
            "Edge cases: very small arrays, first element is target.",
            "Impact of target position on performance (O(log i))."
        ]
    },
    "bubbleSort": {
        title: "Bubble Sort",
        explanation: "Bubble sort repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order:contentReference[oaicite:15]{index=15}. It continues making passes until no swaps are needed, meaning the list is sorted.",
        flow: [
            "Repeat passes through the array until no swaps occur in a full pass.",
            "In each pass, compare each pair of adjacent elements.",
            "If a pair is out of order (first > second), swap them.",
            "Continue until a pass completes with no swaps."
        ],
        pythonCode: `def bubble_sort(arr):
      n = len(arr)
      for i in range(n):
          swapped = False
          for j in range(0, n - i - 1):
              if arr[j] > arr[j+1]:
                  arr[j], arr[j+1] = arr[j+1], arr[j]
                  swapped = True
          if not swapped:
              break
      return arr`,
        jsCode: `function bubbleSort(arr) {
      let n = arr.length;
      for (let i = 0; i < n; i++) {
          let swapped = false;
          for (let j = 0; j < n - i - 1; j++) {
              if (arr[j] > arr[j+1]) {
                  [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                  swapped = true;
              }
          }
          if (!swapped) break;
      }
      return arr;
  }`,
        useCases: [
            "Educational purposes and simple datasets.",
            "Almost-sorted or very small lists (best case nearly sorted).",
            "Situations where simplicity is more important than performance:contentReference[oaicite:16]{index=16}."
        ],
        comparison: "Bubble sort is simple but has poor performance (O(n²)):contentReference[oaicite:17]{index=17}. It is generally outperformed by quicker algorithms like quicksort or mergesort in practical use:contentReference[oaicite:18]{index=18}.",
        timeComplexity: ["O(n)", "O(n²)", "O(n²)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Identifying when bubble sort finishes early (nearly sorted array).",
            "Understanding that bubble sort is stable and in-place.",
            "Comparison to other simple sorts (selection, insertion).",
            "Worst-case number of comparisons vs swaps."
        ]
    },
    "selectionSort": {
        title: "Selection Sort",
        explanation: "Selection sort divides the array into a sorted and unsorted part. It repeatedly selects the smallest element from the unsorted part and swaps it with the first unsorted element:contentReference[oaicite:19]{index=19}.",
        flow: [
            "For each position i from 0 to n-2:",
            "Find the minimum element in the subarray from i to end.",
            "Swap the found minimum element with element at position i.",
            "Repeat for the next position."
        ],
        pythonCode: `def selection_sort(arr):
      n = len(arr)
      for i in range(n):
          min_index = i
          for j in range(i+1, n):
              if arr[j] < arr[min_index]:
                  min_index = j
          arr[i], arr[min_index] = arr[min_index], arr[i]
      return arr`,
        jsCode: `function selectionSort(arr) {
      let n = arr.length;
      for (let i = 0; i < n; i++) {
          let minIndex = i;
          for (let j = i+1; j < n; j++) {
              if (arr[j] < arr[minIndex]) minIndex = j;
          }
          [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      }
      return arr;
  }`,
        useCases: [
            "Useful when memory is limited (in-place sort with minimal extra space).",
            "Situations where swapping fewer times is important (though selection does minimal swaps).",
            "Small datasets or as an educational example."
        ],
        comparison: "Selection sort always takes O(n²) time and is not efficient on large lists. It does fewer swaps than bubble sort but more comparisons than insertion sort:contentReference[oaicite:20]{index=20}.",
        timeComplexity: ["O(n²)", "O(n²)", "O(n²)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Analysis of swaps vs comparisons.",
            "Why selection sort is not stable by default.",
            "Selection sort vs other simple sorts like bubble/insertion.",
            "Scenario of partially sorted arrays."
        ]
    },
    "insertionSort": {
        title: "Insertion Sort",
        explanation: "Insertion sort builds the final sorted array one element at a time. It iterates through the array and inserts each element into its correct position among the already sorted part of the array:contentReference[oaicite:21]{index=21}.",
        flow: [
            "Start with the second element; assume first element is sorted.",
            "For each element, compare it with previous elements in the sorted portion.",
            "Shift larger sorted elements to the right and insert the current element at the correct position.",
            "Repeat until the entire array is sorted."
        ],
        pythonCode: `def insertion_sort(arr):
      for i in range(1, len(arr)):
          key = arr[i]
          j = i - 1
          while j >= 0 and arr[j] > key:
              arr[j + 1] = arr[j]
              j -= 1
          arr[j + 1] = key
      return arr`,
        jsCode: `function insertionSort(arr) {
      for (let i = 1; i < arr.length; i++) {
          let key = arr[i];
          let j = i - 1;
          while (j >= 0 && arr[j] > key) {
              arr[j+1] = arr[j];
              j--;
          }
          arr[j+1] = key;
      }
      return arr;
  }`,
        useCases: [
            "Efficient for small or nearly sorted datasets (best-case O(n) if already sorted).",
            "Adaptive sorting when new elements arrive incrementally.",
            "Used in online algorithms and for sorting parts of data."
        ],
        comparison: "Insertion sort has a best-case O(n) for nearly sorted input and is stable. It is generally faster than bubble or selection sort for small arrays:contentReference[oaicite:22]{index=22}, but slower than divide-and-conquer sorts for large data.",
        timeComplexity: ["O(n)", "O(n²)", "O(n²)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Shifting elements and finding insertion point.",
            "Adaptive nature and best-case scenario.",
            "Insertion sort vs bubble sort similarities/differences.",
            "Binary insertion sort variation."
        ]
    },
    "quickSort": {
        title: "Quick Sort",
        explanation: "Quick sort is a divide-and-conquer algorithm. It selects a pivot element and partitions the array into two subarrays, with elements less than the pivot on one side and greater on the other, then recursively sorts the subarrays:contentReference[oaicite:23]{index=23}.",
        flow: [
            "Choose a pivot element (e.g., first, last, or middle element).",
            "Partition the array into two subarrays: elements ≤ pivot and > pivot.",
            "Recursively apply quicksort to the left and right partitions.",
            "Combine the sorted subarrays (concatenate them)."
        ],
        pythonCode: `def quick_sort(arr):
      if len(arr) < 2:
          return arr
      pivot = arr[len(arr) // 2]
      left = [x for x in arr if x < pivot]
      middle = [x for x in arr if x == pivot]
      right = [x for x in arr if x > pivot]
      return quick_sort(left) + middle + quick_sort(right)`,
        jsCode: `function quickSort(arr) {
      if (arr.length < 2) return arr;
      let pivot = arr[Math.floor(arr.length / 2)];
      let left = arr.filter(x => x < pivot);
      let mid = arr.filter(x => x === pivot);
      let right = arr.filter(x => x > pivot);
      return quickSort(left).concat(mid, quickSort(right));
  }`,
        useCases: [
            "General-purpose sorting where average performance matters; widely used in standard libraries.",
            "In-place implementations for large datasets.",
            "Cases where average O(n log n) is needed and worst-case O(n²) is acceptable (often mitigated by good pivot selection)."
        ],
        comparison: "Quick sort is often faster in practice than merge sort due to locality and in-place partitioning, but it has a worst-case O(n²) time if pivot choices are poor:contentReference[oaicite:24]{index=24}. It is not stable, unlike merge sort.",
        timeComplexity: ["O(n log n)", "O(n log n)", "O(n²)"],
        spaceComplexity: "O(log n) on average (stack space)",
        interviewFocus: [
            "Partitioning logic and pivot selection strategies.",
            "Handling worst-case (sorted input) and ways to avoid it.",
            "In-place vs out-of-place implementations.",
            "Recursion depth and tail-call optimization."
        ]
    },
    "mergeSort": {
        title: "Merge Sort",
        explanation: "Merge sort is a divide-and-conquer algorithm that splits the array into halves, recursively sorts each half, and then merges the sorted halves:contentReference[oaicite:25]{index=25}. It guarantees O(n log n) time complexity for all cases.",
        flow: [
            "If array has 0 or 1 elements, it is already sorted; return it.",
            "Otherwise, split the array into two roughly equal halves.",
            "Recursively apply merge sort to the left half and right half.",
            "Merge the two sorted halves into one sorted array."
        ],
        pythonCode: `def merge_sort(arr):
      if len(arr) <= 1:
          return arr
      mid = len(arr) // 2
      left = merge_sort(arr[:mid])
      right = merge_sort(arr[mid:])
      # merge two sorted lists
      i = j = 0
      merged = []
      while i < len(left) and j < len(right):
          if left[i] < right[j]:
              merged.append(left[i]); i += 1
          else:
              merged.append(right[j]); j += 1
      merged.extend(left[i:]); merged.extend(right[j:])
      return merged`,
        jsCode: `function mergeSort(arr) {
      if (arr.length <= 1) return arr;
      const mid = Math.floor(arr.length / 2);
      const left = mergeSort(arr.slice(0, mid));
      const right = mergeSort(arr.slice(mid));
      let merged = [];
      let i = 0, j = 0;
      while (i < left.length && j < right.length) {
          if (left[i] < right[j]) merged.push(left[i++]);
          else merged.push(right[j++]);
      }
      return merged.concat(left.slice(i), right.slice(j));
  }`,
        useCases: [
            "Sorting linked lists (no extra space advantage with linked lists).",
            "External sorting (large data on disk) since merge sort works with sequential access:contentReference[oaicite:26]{index=26}.",
            "Any general sorting where stable sort is required."
        ],
        comparison: "Merge sort guarantees O(n log n) time and is stable, but requires extra space (O(n)). It is more predictable than quicksort's worst-case and is often used where stability matters:contentReference[oaicite:27]{index=27}.",
        timeComplexity: ["O(n log n)", "O(n log n)", "O(n log n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Merging two sorted lists.",
            "Divide and conquer recursion flow.",
            "Space usage versus in-place sorts.",
            "Stability and when merge sort is preferred."
        ]
    },
    "heapSort": {
        title: "Heap Sort",
        explanation: "Heap sort builds a heap data structure (often a max-heap) from the array, then repeatedly extracts the maximum element to sort the array. It offers O(n log n) worst-case performance:contentReference[oaicite:28]{index=28}.",
        flow: [
            "Build a max-heap from the input array.",
            "Swap the first element (largest) with the last element and reduce heap size by 1.",
            "Heapify the root element to maintain the heap property.",
            "Repeat extracting max and heapifying until the heap size is 1."
        ],
        pythonCode: `def heapify(arr, n, i):
      largest = i
      left = 2*i + 1; right = 2*i + 2
      if left < n and arr[left] > arr[largest]: largest = left
      if right < n and arr[right] > arr[largest]: largest = right
      if largest != i:
          arr[i], arr[largest] = arr[largest], arr[i]
          heapify(arr, n, largest)
  
  def heap_sort(arr):
      n = len(arr)
      # Build max heap
      for i in range(n//2 - 1, -1, -1):
          heapify(arr, n, i)
      # Extract elements
      for i in range(n-1, 0, -1):
          arr[i], arr[0] = arr[0], arr[i]  # swap
          heapify(arr, i, 0)
      return arr`,
        jsCode: `function heapSort(arr) {
      function heapify(arr, n, i) {
          let largest = i;
          let l = 2*i + 1;
          let r = 2*i + 2;
          if (l < n && arr[l] > arr[largest]) largest = l;
          if (r < n && arr[r] > arr[largest]) largest = r;
          if (largest != i) {
              [arr[i], arr[largest]] = [arr[largest], arr[i]];
              heapify(arr, n, largest);
          }
      }
      let n = arr.length;
      for (let i = Math.floor(n/2)-1; i >= 0; i--) heapify(arr, n, i);
      for (let i = n-1; i > 0; i--) {
          [arr[0], arr[i]] = [arr[i], arr[0]];
          heapify(arr, i, 0);
      }
      return arr;
  }`,
        useCases: [
            "Sorting with guaranteed O(n log n) worst-case performance:contentReference[oaicite:29]{index=29}.",
            "When memory is constrained (in-place sort).",
            "Heaps are used in selection algorithms and order statistics."
        ],
        comparison: "Heap sort has guaranteed O(n log n) performance and is in-place, unlike merge sort which needs extra space:contentReference[oaicite:30]{index=30}. It is usually slower in practice than quicksort due to less locality, and it is not stable.",
        timeComplexity: ["O(n log n)", "O(n log n)", "O(n log n)"],
        spaceComplexity: "O(1) (in-place)",
        interviewFocus: [
            "Building and maintaining heap structure (heapify).",
            "Comparison with priority-queue usage (min-heap vs max-heap).",
            "Space vs merge sort trade-offs.",
            "In-place nature and no stability (unless modified)."
        ]
    },
    "stack": {
        title: "Stack",
        explanation: "A stack is a Last-In-First-Out (LIFO) data structure where elements are added and removed from the top. Common operations are push (add), pop (remove), and peek (top element):contentReference[oaicite:31]{index=31}.",
        flow: [
            "Initialize an empty stack.",
            "Push adds an element to the top.",
            "Pop removes the top element.",
            "Peek returns the top element without removing it.",
            "Empty check if no elements remain."
        ],
        pythonCode: `class Stack:
      def __init__(self):
          self.items = []
      def push(self, item):
          self.items.append(item)
      def pop(self):
          return self.items.pop() if self.items else None
      def peek(self):
          return self.items[-1] if self.items else None
      def is_empty(self):
          return len(self.items) == 0`,
        jsCode: `class Stack {
      constructor() { this.items = []; }
      push(x) { this.items.push(x); }
      pop() { return this.items.pop(); }
      peek() { return this.items[this.items.length - 1]; }
      isEmpty() { return this.items.length === 0; }
  }`,
        useCases: [
            "Function call stack (managing execution context).",
            "Undo operations in applications (last action undone first).",
            "Depth-first search (stack of nodes), expression evaluation (postfix notation):contentReference[oaicite:32]{index=32}."
        ],
        comparison: "Stack uses LIFO order, unlike queues which use FIFO. Compared to linked lists, stacks restrict operations to one end. Many other data structures (like DFS traversal) can be implemented using a stack.",
        timeComplexity: ["O(1)", "O(1)", "O(1)"],
        spaceComplexity: "O(n) for storing n elements",
        interviewFocus: [
            "Implementation using array vs linked list.",
            "Stack overflow/underflow conditions.",
            "Use of stack in recursion and parsing."
        ]
    },
    "queue": {
        title: "Queue",
        explanation: "A queue is a First-In-First-Out (FIFO) data structure. Elements are added at the rear and removed from the front. Main operations include enqueue (add to rear) and dequeue (remove from front):contentReference[oaicite:33]{index=33}.",
        flow: [
            "Initialize an empty queue.",
            "Enqueue: add an element to the rear of the queue.",
            "Dequeue: remove the element at the front of the queue.",
            "Peek/front: retrieve the front element without removing it.",
            "Check if empty or size count."
        ],
        pythonCode: `from collections import deque
  
  queue = deque()
  queue.append(x)  # enqueue
  queue.popleft()   # dequeue
  # Alternatively, a custom implementation can use a list or deque`,
        jsCode: `class Queue {
      constructor() { this.items = []; }
      enqueue(x) { this.items.push(x); }
      dequeue() { return this.items.shift(); }
      peek() { return this.items[0]; }
      isEmpty() { return this.items.length === 0; }
  }`,
        useCases: [
            "Breadth-first search (keeping track of next nodes):contentReference[oaicite:34]{index=34}.",
            "Task scheduling, printing/job queues, asynchronous data (IO buffers).",
            "Caching policies (e.g., Round-robin)."
        ],
        comparison: "Queue uses FIFO order, unlike stack (LIFO). Compared to stacks or arrays, queues restrict access to one end for removal. Double-ended queues (deques) generalize both behaviors.",
        timeComplexity: ["O(1)", "O(1)", "O(1)"],
        spaceComplexity: "O(n) for storing n elements",
        interviewFocus: [
            "Implementing with array or linked list (circular queue).",
            "Fixed-size vs dynamic queue issues.",
            "Comparing queue vs deque."
        ]
    },
    "hashTable": {
        title: "Hash Table",
        explanation: "A hash table (or hash map) stores key-value pairs and uses a hash function to map keys to indices in an array for fast lookup:contentReference[oaicite:35]{index=35}. It provides average-case constant time O(1) lookup, insertion, and deletion:contentReference[oaicite:36]{index=36}.",
        flow: [
            "Compute the hash of the key to get an index.",
            "If collision occurs, handle it (e.g., chaining or probing).",
            "Insert: place the value at the computed index or collision resolution list.",
            "Search: compute hash, then retrieve or traverse collision list.",
            "Delete: locate the key and remove entry."
        ],
        pythonCode: `# Using built-in dictionary for simplicity
  ht = {}
  ht[key] = value    # insertion/update
  value = ht.get(key) # lookup (returns None if not found)
  del ht[key]      # deletion`,
        jsCode: `let ht = new Map();
  ht.set(key, value);    // insertion
  let val = ht.get(key);  // lookup (undefined if not found)
  ht.delete(key);        // deletion`,
        useCases: [
            "Implementing associative arrays or dictionaries (key-value stores).",
            "Caching (memoization) for dynamic programming.",
            "Database indexing (hash indices), sets (uniqueness checks)."
        ],
        comparison: "Hash tables offer faster average lookup than balanced trees (O(1) vs O(log n)), but worst-case O(n) if many collisions:contentReference[oaicite:37]{index=37}. They require extra space and good hash functions. Alternative structures (like BSTs) avoid collisions but use more overhead.",
        timeComplexity: ["O(1)", "O(1)", "O(n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Collision resolution strategies (chaining vs open addressing).",
            "Designing good hash functions.",
            "Handling worst-case scenarios and resizing.",
            "Comparing hash table with balanced tree."
        ]
    },
    "linkedList": {
        title: "Linked List",
        explanation: "A linked list is a linear collection of nodes where each node contains data and a reference (pointer) to the next node:contentReference[oaicite:38]{index=38}. Unlike arrays, elements are not stored contiguously. Insertions and deletions can be efficient (O(1) if pointer is known):contentReference[oaicite:39]{index=39}.",
        flow: [
            "Each node has a value and a pointer to the next node.",
            "To traverse, start at head and follow next pointers until null.",
            "Insertion: adjust pointers to insert a new node between two nodes.",
            "Deletion: adjust pointers to remove a node.",
            "Searching: iterate through nodes comparing values."
        ],
        pythonCode: `class Node:
      def __init__(self, val):
          self.val = val
          self.next = None
  
  class LinkedList:
      def __init__(self):
          self.head = None
      def insert_at_head(self, val):
          node = Node(val)
          node.next = self.head
          self.head = node
      # (Other methods like insert_after, delete, search, etc.)`,
        jsCode: `class ListNode { constructor(val) { this.val = val; this.next = null; } }
  class LinkedList {
      constructor() { this.head = null; }
      insertAtHead(val) { const node = new ListNode(val); node.next = this.head; this.head = node; }
      // Additional methods: insertAfter, delete, find, etc.
  }`,
        useCases: [
            "Implementing stacks and queues (using linked lists for flexibility).",
            "Managing dynamic sets of elements where frequent insertion/deletion occurs:contentReference[oaicite:40]{index=40}.",
            "Chaining in hash tables (collision resolution) and adjacency lists in graphs."
        ],
        comparison: "Linked lists allow O(1) insert/delete given pointer, unlike arrays which need shifts:contentReference[oaicite:41]{index=41}. However, access by index is O(n) compared to O(1) in arrays. They use extra space for pointers.",
        timeComplexity: ["O(1) for head insert/delete", "O(n) average search", "O(n) worst-case search"],
        spaceComplexity: "O(n) plus O(n) for pointers",
        interviewFocus: [
            "Reversing a linked list, cycle detection (Floyd’s algorithm).",
            "Difference between singly and doubly linked lists.",
            "Memory overhead and fragmentation issues."
        ]
    },
    "binaryHeap": {
        title: "Binary Heap (Min-Heap)",
        explanation: "A binary heap is a complete binary tree often implemented as an array where each parent has a defined order property with its children. A Min-Heap maintains the smallest element at the root:contentReference[oaicite:42]{index=42}.",
        flow: [
            "Insert: add the element at the end of the heap (next free leaf), then 'bubble up' to restore heap property.",
            "Extract-min (for Min-Heap): swap root with last element, remove last, then 'bubble down' the new root.",
            "Peek: the root contains the min element in a Min-Heap.",
            "Operations maintain a tree structure where parent ≤ children (min-heap property)."
        ],
        pythonCode: `import heapq
  heap = []
  heapq.heappush(heap, x)   # push to min-heap
  min_elem = heapq.heappop(heap)  # pop smallest
  # Implementation detail: underlying list, binary heap algorithms`,
        jsCode: `// JavaScript has no built-in heap, but PriorityQueue can be implemented or use library`,
        useCases: [
            "Implementing priority queues for scheduling tasks.",
            "Graph algorithms like Dijkstra's and Prim's use a min-heap:contentReference[oaicite:43]{index=43}.",
            "Any situation needing quick retrieval of min/max element."
        ],
        comparison: "Binary heap provides O(log n) insert and delete-min. Unlike a sorted array (O(log n) insert but O(1) delete-min) or unsorted (O(1) insert, O(n) delete-min), heaps are a balanced approach:contentReference[oaicite:44]{index=44}.",
        timeComplexity: ["O(1) peek", "O(log n) insert/extract", "O(log n) insert/extract"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Array representation and index math (parent/child).",
            "Use of heap in priority queue vs balanced tree (BST).",
            "Heapify process and building heap O(n) time."
        ]
    },
    "trieDs": {
        title: "Trie (Prefix Tree)",
        explanation: "A trie, or prefix tree, is a tree structure used to store a set of strings, where each node represents a character. It allows fast lookup of strings or prefixes in O(length of string) time:contentReference[oaicite:45]{index=45}.",
        flow: [
            "Each node has children for each possible character (often as a hashmap or array of size alphabet).",
            "Insertion: start at root, follow/create nodes for each character of the word.",
            "Lookup: start at root, traverse nodes for each character; if path ends and word marker present, it's in the set.",
            "Can mark nodes as terminal to indicate end of word."
        ],
        pythonCode: `class TrieNode:
      def __init__(self):
          self.children = {}
          self.is_end = False
  class Trie:
      def __init__(self):
          self.root = TrieNode()
      def insert(self, word):
          node = self.root
          for ch in word:
              if ch not in node.children:
                  node.children[ch] = TrieNode()
              node = node.children[ch]
          node.is_end = True
      def search(self, word):
          node = self.root
          for ch in word:
              if ch not in node.children:
                  return False
              node = node.children[ch]
          return node.is_end`,
        jsCode: `class TrieNode { constructor() { this.children = {}; this.isEnd = false; } }
  class Trie {
      constructor() { this.root = new TrieNode(); }
      insert(word) {
          let node = this.root;
          for (let ch of word) {
              if (!node.children[ch]) node.children[ch] = new TrieNode();
              node = node.children[ch];
          }
          node.isEnd = true;
      }
      search(word) {
          let node = this.root;
          for (let ch of word) {
              if (!node.children[ch]) return false;
              node = node.children[ch];
          }
          return node.isEnd;
      }
  }`,
        useCases: [
            "Autocomplete and prefix search (finding all strings starting with a prefix).",
            "Spell-checking and longest prefix matching.",
            "IP routing (longest prefix matching), dictionaries due to prefix optimization:contentReference[oaicite:46]{index=46}."
        ],
        comparison: "Tries allow prefix queries in time proportional to key length, unlike hash tables which have average O(1) lookup but cannot efficiently find by prefix. Tries use more memory (O(sum of all characters)) but avoid hash collisions and support ordered retrieval:contentReference[oaicite:47]{index=47}.",
        timeComplexity: ["O(k)", "O(k)", "O(k)"],  // k = key length
        spaceComplexity: "O(ALPHABET_SIZE * key_length * number_of_keys) (typically large)",
        interviewFocus: [
            "Memory vs speed trade-offs with tries.",
            "Implementing efficient child pointers (arrays vs maps).",
            "Applications in dictionaries and pattern matching."
        ]
    },
    "bst": {
        title: "Binary Search Tree (BST)",
        explanation: "A binary search tree is a binary tree where each node's left children have smaller keys and right children have larger keys:contentReference[oaicite:48]{index=48}. This allows fast lookup, insertion, and deletion in O(height) time.",
        flow: [
            "Each node has up to two children (left/right).",
            "For any node, all keys in the left subtree are less, all in the right subtree are greater.",
            "Search/insert: compare with current node and go left or right accordingly.",
            "Traversal: inorder yields sorted order of keys."
        ],
        pythonCode: `class TreeNode:
      def __init__(self, val): self.val = val; self.left = self.right = None
  
  def insert(root, key):
      if root is None:
          return TreeNode(key)
      if key < root.val:
          root.left = insert(root.left, key)
      else:
          root.right = insert(root.right, key)
      return root`,
        jsCode: `class TreeNode { constructor(val) { this.val = val; this.left = null; this.right = null; } }
  function insertBST(root, key) {
      if (!root) return new TreeNode(key);
      if (key < root.val) root.left = insertBST(root.left, key);
      else root.right = insertBST(root.right, key);
      return root;
  }`,
        useCases: [
            "Implementing ordered data (e.g., maps or sets).",
            "Building search trees and priority queues.",
            "Dynamically storing sorted data, like symbol tables."
        ],
        comparison: "Balanced BSTs (AVL, Red-Black) guarantee O(log n) operations, while an unbalanced BST can degrade to O(n) if keys are inserted in sorted order:contentReference[oaicite:49]{index=49}. Compared to hash tables, BSTs maintain sorted order and support range queries.",
        timeComplexity: ["O(log n) average", "O(log n) average", "O(n) worst"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Understanding height vs performance (balanced vs unbalanced).",
            "Inorder traversal yields sorted sequence.",
            "Implementing search/insert/delete recursively or iteratively."
        ]
    },
    "treeTraversal": {
        title: "Tree Traversals",
        explanation: "Tree traversals are methods to visit all nodes in a tree. Common traversals include preorder (node-left-right), inorder (left-node-right), postorder (left-right-node), and level-order (breadth-first) traversal:contentReference[oaicite:50]{index=50}.",
        flow: [
            "Preorder: Visit root, traverse left subtree, traverse right subtree.",
            "Inorder: Traverse left subtree, visit root, traverse right subtree (yields sorted order for BST).",
            "Postorder: Traverse left subtree, traverse right subtree, visit root.",
            "Level-order: Visit nodes level by level using a queue (breadth-first)."
        ],
        pythonCode: `# Example: Inorder traversal
  def inorder(root):
      return inorder(root.left) + [root.val] + inorder(root.right) if root else []`,
        jsCode: `// Example: Level-order traversal
  function bfs(root) {
      let res = [];
      let q = [];
      if (root) q.push(root);
      while (q.length) {
          let node = q.shift();
          res.push(node.val);
          if (node.left) q.push(node.left);
          if (node.right) q.push(node.right);
      }
      return res;
  }`,
        useCases: [
            "Inorder traversal is used in BSTs to retrieve data in sorted order.",
            "Preorder/postorder are used in expression tree evaluation and serialization.",
            "Level-order is used in shortest-path finding in tree or hierarchical processing."
        ],
        comparison: "All these traversals visit every node once (O(n) time:contentReference[oaicite:51]{index=51}). The choice depends on use case: inorder for sorted access, preorder/postorder for syntax trees, level-order for breadth-first search.",
        timeComplexity: ["O(n)", "O(n)", "O(n)"],
        spaceComplexity: "O(n) (due to recursion stack or queue)",
        interviewFocus: [
            "Differences between DFS (pre/in/post) and BFS (level-order).",
            "Recursive vs iterative implementations.",
            "Use cases for each traversal order."
        ]
    },
    "BFS": {
        title: "Breadth-First Search",
        explanation: "Breadth-first search (BFS) is a graph traversal algorithm that starts from a source node and explores all neighbor nodes at the present depth before moving on to nodes at the next depth level:contentReference[oaicite:52]{index=52}. It uses a queue to track the next nodes to visit.",
        flow: [
            "Initialize a queue and enqueue the start node; mark it visited.",
            "While queue is not empty:",
            "Dequeue a node, process it (e.g., visit or record).",
            "Enqueue all unvisited neighbors of that node and mark them visited.",
            "Continue until all reachable nodes are visited."
        ],
        pythonCode: `from collections import deque
  def bfs(graph, start):
      visited = set()
      queue = deque([start])
      visited.add(start)
      order = []
      while queue:
          node = queue.popleft()
          order.append(node)
          for neighbor in graph[node]:
              if neighbor not in visited:
                  visited.add(neighbor)
                  queue.append(neighbor)
      return order`,
        jsCode: `function bfs(graph, start) {
      let visited = new Set([start]);
      let queue = [start];
      let order = [];
      while (queue.length) {
          let node = queue.shift();
          order.push(node);
          for (let neighbor of graph[node]) {
              if (!visited.has(neighbor)) {
                  visited.add(neighbor);
                  queue.push(neighbor);
              }
          }
      }
      return order;
  }`,
        useCases: [
            "Finding shortest path in unweighted graphs (e.g., puzzle moves, grid pathfinding).",
            "Finding connected components and level-order information.",
            "Web crawlers (exploring links) and social networking analysis."
        ],
        comparison: "BFS uses more memory (queue) than DFS but finds shortest paths in unweighted graphs. Its time complexity is O(V+E) since each vertex and edge is visited once:contentReference[oaicite:53]{index=53}.",
        timeComplexity: ["O(V+E)", "O(V+E)", "O(V+E)"],
        spaceComplexity: "O(V) (for the queue)",
        interviewFocus: [
            "Differences between BFS and DFS (level-order vs depth).",
            "Use of queue and visited set to avoid cycles.",
            "Applications in shortest-path problems."
        ]
    },
    "DFS": {
        title: "Depth-First Search",
        explanation: "Depth-first search (DFS) is a graph traversal algorithm that explores as far as possible along each branch before backtracking:contentReference[oaicite:54]{index=54}. It uses recursion or a stack to track the path.",
        flow: [
            "Start from a source node and mark it visited.",
            "For each neighbor of the node, if not visited, recursively perform DFS on it.",
            "Continue until all reachable nodes are visited (backtracking when needed).",
            "Use a stack implicitly via recursion or explicitly."
        ],
        pythonCode: `def dfs(graph, node, visited=None, order=None):
      if visited is None: visited = set(); order = []
      visited.add(node)
      order.append(node)
      for neighbor in graph[node]:
          if neighbor not in visited:
              dfs(graph, neighbor, visited, order)
      return order`,
        jsCode: `function dfs(graph, node, visited = new Set(), order = []) {
      visited.add(node);
      order.push(node);
      for (let neighbor of graph[node]) {
          if (!visited.has(neighbor)) {
              dfs(graph, neighbor, visited, order);
          }
      }
      return order;
  }`,
        useCases: [
            "Topological sorting (post-order DFS) and cycle detection.",
            "Solving mazes (exploring one path deeply).",
            "Generating combinations and puzzle solving (backtracking)."
        ],
        comparison: "DFS typically uses less memory than BFS, but may not find shortest paths. Its complexity is O(V+E) like BFS:contentReference[oaicite:55]{index=55}, but it uses a stack (recursive or explicit). DFS can get stuck in deep paths without exploring siblings as early as BFS.",
        timeComplexity: ["O(V+E)", "O(V+E)", "O(V+E)"],
        spaceComplexity: "O(V) (stack or recursion depth)",
        interviewFocus: [
            "Recursive implementation vs explicit stack.",
            "Handling deep or infinite graphs (limit depth).",
            "Finding connected components using DFS."
        ]
    },
    "dijkstra": {
        title: "Dijkstra's Algorithm",
        explanation: "Dijkstra's algorithm finds the shortest paths from a source node to all other nodes in a weighted graph with non-negative edge weights:contentReference[oaicite:56]{index=56}. It uses a min-priority queue to repeatedly select the closest unvisited node and relax its edges.",
        flow: [
            "Set distance to source as 0 and others as ∞; mark all nodes unvisited.",
            "Use a min-priority queue of (distance, node). Initialize with source.",
            "While queue is not empty:",
            "Pop the node u with smallest distance; if u is destination, stop.",
            "For each neighbor v of u, update dist[v] = min(dist[v], dist[u] + weight(u,v)).",
            "Push updated distances into the queue (or decrease-key).",
            "Continue until all nodes' shortest distances are found."
        ],
        pythonCode: `import heapq
  def dijkstra(graph, source):
      dist = {node: float('inf') for node in graph}
      dist[source] = 0
      pq = [(0, source)]
      visited = set()
      while pq:
          d, u = heapq.heappop(pq)
          if u in visited: continue
          visited.add(u)
          for v, w in graph[u]:
              if dist[v] > d + w:
                  dist[v] = d + w
                  heapq.heappush(pq, (dist[v], v))
      return dist`,
        jsCode: `function dijkstra(graph, source) {
      const dist = {};
      for (let node in graph) dist[node] = Infinity;
      dist[source] = 0;
      const pq = new MinPriorityQueue(); // assume availability
      pq.enqueue(source, 0);
      const visited = new Set();
      while (!pq.isEmpty()) {
          let {element: u, priority: d} = pq.dequeue();
          if (visited.has(u)) continue;
          visited.add(u);
          for (let [v, w] of graph[u]) {
              if (dist[v] > d + w) {
                  dist[v] = d + w;
                  pq.enqueue(v, dist[v]);
              }
          }
      }
      return dist;
  }`,
        useCases: [
            "Shortest path in road networks, GPS and routing protocols.",
            "Network routing algorithms (OSPF, IS-IS):contentReference[oaicite:57]{index=57}.",
            "Weighted graphs where all edges are non-negative."
        ],
        comparison: "Dijkstra's algorithm with a binary heap runs in O((V+E) log V) time:contentReference[oaicite:58]{index=58}. It is similar to BFS for weighted graphs. Unlike Bellman-Ford, it doesn't handle negative weights but is faster for non-negative weights.",
        timeComplexity: ["O(V^2) with array", "O((V+E) log V) with heap", "O((V+E) log V) with heap"],
        spaceComplexity: "O(V)",
        interviewFocus: [
            "Use of priority queue for efficiency.",
            "Handling of infinite distances (initialization).",
            "Inability to handle negative weights (Bellman-Ford vs Dijkstra).",
            "Shortest path tree concept."
        ]
    },
    "Topological Sort": {
        title: "Topological Sort",
        explanation: "Topological sort is a linear ordering of vertices in a directed acyclic graph (DAG) such that for every directed edge u→v, u comes before v in the ordering:contentReference[oaicite:59]{index=59}. It is used for tasks scheduling given dependencies.",
        flow: [
            "Compute in-degrees of all vertices.",
            "Enqueue all vertices with in-degree 0.",
            "While queue is not empty:",
            "Dequeue a vertex u and append it to the ordering.",
            "For each neighbor v of u, decrease its in-degree; if in-degree becomes 0, enqueue v.",
            "If all vertices are processed, the ordering is valid."
        ],
        pythonCode: `from collections import deque
  def topological_sort(graph, indeg):
      queue = deque([u for u in indeg if indeg[u] == 0])
      order = []
      while queue:
          u = queue.popleft()
          order.append(u)
          for v in graph[u]:
              indeg[v] -= 1
              if indeg[v] == 0:
                  queue.append(v)
      return order if len(order) == len(graph) else []`,
        jsCode: `function topologicalSort(graph, indeg) {
      let queue = [];
      for (let u in indeg) if (indeg[u] === 0) queue.push(u);
      let order = [];
      while (queue.length) {
          let u = queue.shift();
          order.push(u);
          for (let v of graph[u]) {
              indeg[v]--;
              if (indeg[v] === 0) queue.push(v);
          }
      }
      return order;
  }`,
        useCases: [
            "Task scheduling (finding order of tasks with dependencies):contentReference[oaicite:60]{index=60}.",
            "Course prerequisite ordering, build system compilation order.",
            "Determining processing order in DAG-based computations."
        ],
        comparison: "Topological sort has O(V+E) time complexity using Kahn's algorithm or DFS. It only works on DAGs. It is different from general graph traversal because it respects dependency ordering【94†L159-164】.",
        timeComplexity: ["O(V+E)", "O(V+E)", "O(V+E)"],
        spaceComplexity: "O(V+E)",
        interviewFocus: [
            "Cycle detection (topological order only possible for DAGs).",
            "Kahn's algorithm vs DFS-based approach.",
            "Use in scheduling and precedence graphs."
        ]
    },
    "Fibonacci": {
        title: "Fibonacci Sequence (DP)",
        explanation: "Dynamic programming can compute the n-th Fibonacci number efficiently by storing previous results. Instead of exponential recursion, use iteration or memoization to achieve O(n) time:contentReference[oaicite:61]{index=61}.",
        flow: [
            "Initialize base cases: F(0)=0, F(1)=1.",
            "Iterate i from 2 to n: compute F(i) = F(i-1) + F(i-2) using stored values.",
            "Store each computed Fibonacci in an array or variables.",
            "Return F(n)."
        ],
        pythonCode: `def fib(n):
      if n <= 1: return n
      a, b = 0, 1
      for _ in range(2, n+1):
          a, b = b, a + b
      return b`,
        jsCode: `function fib(n) {
      if (n <= 1) return n;
      let a = 0, b = 1;
      for (let i = 2; i <= n; i++) {
          [a, b] = [b, a + b];
      }
      return b;
  }`,
        useCases: [
            "Classic demonstration of DP vs recursion.",
            "Examples in algorithm courses; also appears in problems like climbing stairs.",
            "Benchmark for understanding time-space trade-offs."
        ],
        comparison: "The naive recursive Fibonacci is O(2^n), but DP solution is O(n) time, O(n) space (or O(1) with two variables). Memoization or bottom-up yields linear performance:contentReference[oaicite:62]{index=62}.",
        timeComplexity: ["O(1)", "O(n)", "O(n)"],
        spaceComplexity: "O(n) or O(1) with optimization",
        interviewFocus: [
            "Implementing DP vs recursion and memoization.",
            "Space optimization from O(n) to O(1).",
            "Understanding Fibonacci in algorithmic examples."
        ]
    },
    "Longest Common Subsequence": {
        title: "Longest Common Subsequence (LCS)",
        explanation: "LCS finds the longest subsequence common to two sequences. It uses a DP table where dp[i][j] is the length of LCS of prefixes. The classic solution is O(m*n) time:contentReference[oaicite:63]{index=63}.",
        flow: [
            "Initialize a 2D table dp of size (m+1)*(n+1) with zeros, where m, n are lengths of the two strings.",
            "For i from 1..m and j from 1..n:",
            "If A[i-1] == B[j-1], set dp[i][j] = dp[i-1][j-1] + 1.",
            "Else dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
            "Result is dp[m][n], the length of LCS.",
            "Optionally, backtrack from dp[m][n] to reconstruct one LCS."
        ],
        pythonCode: `def lcs(a, b):
      m, n = len(a), len(b)
      dp = [[0]*(n+1) for _ in range(m+1)]
      for i in range(1, m+1):
          for j in range(1, n+1):
              if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1
              else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
      return dp[m][n]`,
        jsCode: `function lcs(a, b) {
      const m = a.length, n = b.length;
      const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));
      for (let i = 1; i <= m; i++) {
          for (let j = 1; j <= n; j++) {
              if (a[i-1] === b[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
              else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
          }
      }
      return dp[m][n];
  }`,
        useCases: [
            "Comparing files (diff tools), computational biology (DNA sequence alignment).",
            "Version control systems (reconciling changes):contentReference[oaicite:64]{index=64}.",
            "Finding similarities between text, bioinformatics, and data comparison."
        ],
        comparison: "LCS is O(m*n) and yields subsequence, not necessarily contiguous (contrast with longest common substring). It is similar to edit distance computation. Space-optimized solutions exist but trade clarity.",
        timeComplexity: ["O(m*n)", "O(m*n)", "O(m*n)"],
        spaceComplexity: "O(m*n) (table size)",
        interviewFocus: [
            "DP table construction and backtracking.",
            "Difference between subsequence and substring.",
            "Applications in diff algorithms and version control."
        ]
    },
    "0/1 Knapsack": {
        title: "0/1 Knapsack Problem",
        explanation: "0/1 Knapsack is a DP problem where you choose items with weight and value to maximize value without exceeding capacity. It uses a DP table dp[i][w] representing max value with first i items and capacity w.",
        flow: [
            "Create a DP table dp with dimensions (n+1) x (W+1), initialized to 0.",
            "For each item i (1..n) and capacity w (0..W):",
            "If weight[i] > w: dp[i][w] = dp[i-1][w].",
            "Else dp[i][w] = max(dp[i-1][w], value[i] + dp[i-1][w-weight[i]]).",
            "Return dp[n][W] as maximum value."
        ],
        pythonCode: `def knapsack(values, weights, W):
      n = len(values)
      dp = [[0]*(W+1) for _ in range(n+1)]
      for i in range(1, n+1):
          for w in range(W+1):
              if weights[i-1] <= w:
                  dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]])
              else:
                  dp[i][w] = dp[i-1][w]
      return dp[n][W]`,
        jsCode: `function knapsack(values, weights, W) {
      const n = values.length;
      const dp = Array.from({length: n+1}, () => Array(W+1).fill(0));
      for (let i = 1; i <= n; i++) {
          for (let w = 0; w <= W; w++) {
              if (weights[i-1] <= w) {
                  dp[i][w] = Math.max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]]);
              } else {
                  dp[i][w] = dp[i-1][w];
              }
          }
      }
      return dp[n][W];
  }`,
        useCases: [
            "Resource allocation where resources are indivisible (e.g., load items on truck).",
            "Budget or capacity optimization problems.",
            "Subset selection problems under constraints."
        ],
        comparison: "0/1 knapsack is solved in O(n*W) time using DP; it differs from fractional knapsack which is greedy (O(n log n)). The 0/1 version is NP-hard in general if weights and values are large, but DP works for small W.",
        timeComplexity: ["O(n*W)", "O(n*W)", "O(n*W)"],
        spaceComplexity: "O(n*W)",
        interviewFocus: [
            "DP table formulation and reasoning.",
            "Contrast 0/1 knapsack with fractional knapsack (greedy).",
            "Memory optimization (1D dp array)."
        ]
    },
    "Edit Distance": {
        title: "Edit Distance (Levenshtein)",
        explanation: "Edit distance (Levenshtein distance) measures the minimum number of single-character edits (insertions, deletions, substitutions) required to change one string to another:contentReference[oaicite:65]{index=65}.",
        flow: [
            "Initialize a DP matrix dist of size (m+1)*(n+1) where dist[i][j] is edit distance of first i chars of A to first j chars of B.",
            "Base cases: dist[i][0] = i, dist[0][j] = j.",
            "For i=1..m and j=1..n:",
            "If A[i-1]==B[j-1], cost = 0; else cost = 1.",
            "dist[i][j] = min(dist[i-1][j] + 1, dist[i][j-1] + 1, dist[i-1][j-1] + cost).",
            "Answer is dist[m][n]."
        ],
        pythonCode: `def edit_distance(a, b):
      m, n = len(a), len(b)
      dp = [[0]*(n+1) for _ in range(m+1)]
      for i in range(m+1): dp[i][0] = i
      for j in range(n+1): dp[0][j] = j
      for i in range(1, m+1):
          for j in range(1, n+1):
              cost = 0 if a[i-1] == b[j-1] else 1
              dp[i][j] = min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + cost)
      return dp[m][n]`,
        jsCode: `function editDistance(a, b) {
      const m = a.length, n = b.length;
      const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));
      for (let i = 0; i <= m; i++) dp[i][0] = i;
      for (let j = 0; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) {
          for (let j = 1; j <= n; j++) {
              const cost = a[i-1] === b[j-1] ? 0 : 1;
              dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + cost);
          }
      }
      return dp[m][n];
  }`,
        useCases: [
            "Spelling correction and fuzzy string matching.",
            "Computational biology for sequence alignment.",
            "Natural language processing (typo tolerant searching)."
        ],
        comparison: "Edit distance is O(m*n) DP. It generalizes LCS (for substitution) and is larger distance. It allows character-level changes, unlike LCS which only matches subsequences. Both use similar DP formulations.",
        timeComplexity: ["O(m*n)", "O(m*n)", "O(m*n)"],
        spaceComplexity: "O(m*n)",
        interviewFocus: [
            "DP state definition and transitions.",
            "Backtracking to find actual edit operations.",
            "Comparisons with simpler metrics (e.g., Hamming distance)."
        ]
    },
    "Coin Change": {
        title: "Coin Change Problem",
        explanation: "Coin change problems can be: (1) count ways to make change, or (2) minimum coins to reach an amount. For minimum coins, DP uses coin denominations to build up solutions. For ways, DP counts combinations. Both run in O(N*amount) time.",
        flow: [
            "For minimum coins: let dp[i] be min coins to make amount i; initialize dp[0]=0, others=∞.",
            "For each coin c: for each amount i from c..target: dp[i] = min(dp[i], 1 + dp[i-c]).",
            "Answer dp[target] (or -1 if unreachable).",
            "For combinations: let dp[i] be number of ways; dp[0]=1; for each coin, update dp[i] += dp[i-c]."
        ],
        pythonCode: `def coin_change(coins, target):
      dp = [float('inf')] * (target+1)
      dp[0] = 0
      for c in coins:
          for i in range(c, target+1):
              dp[i] = min(dp[i], dp[i-c] + 1)
      return dp[target] if dp[target] != float('inf') else -1`,
        jsCode: `function coinChange(coins, target) {
      const dp = Array(target+1).fill(Infinity);
      dp[0] = 0;
      for (let c of coins) {
          for (let i = c; i <= target; i++) {
              dp[i] = Math.min(dp[i], dp[i-c] + 1);
          }
      }
      return dp[target] === Infinity ? -1 : dp[target];
  }`,
        useCases: [
            "Financial calculations (making change) and vending machine algorithms.",
            "Resource allocation (minimum items to reach a total value).",
            "Often a subproblem in DP tutorials (like knapsack variant)."
        ],
        comparison: "Minimum coin change is O(N*amount) where N is number of coin types. Unlike greedy (which fails with arbitrary denominations), DP finds optimal solution. Counting ways is similar to subset sum variation.",
        timeComplexity: ["O(N*W)", "O(N*W)", "O(N*W)"],
        spaceComplexity: "O(W)",
        interviewFocus: [
            "Bottom-up vs top-down (memoization) approaches.",
            "Unbounded knapsack relation (coins unlimited).",
            "Edge cases (target 0, no solution)."
        ]
    },
    "Longest Increasing Subsequence": {
        title: "Longest Increasing Subsequence (LIS)",
        explanation: "LIS finds a longest subsequence of increasing numbers in an array. A simple DP is O(n²), but a better solution uses patience sorting / tails with binary search to achieve O(n log n):contentReference[oaicite:66]{index=66}.",
        flow: [
            "DP approach (O(n²)): Let dp[i] = length of LIS ending at index i; dp[i] = 1 + max(dp[j]) for all j<i with arr[j]<arr[i]. Then answer is max dp[i].",
            "Optimized (O(n log n)): Maintain an array tails where tails[k] is the smallest tail of all increasing subsequences of length k+1. For each element, binary search in tails to place/update.",
            "Return length of tails."
        ],
        pythonCode: `# O(n log n) solution
  import bisect
  def LIS(arr):
      tails = []
      for x in arr:
          idx = bisect.bisect_left(tails, x)
          if idx == len(tails):
              tails.append(x)
          else:
              tails[idx] = x
      return len(tails)`,
        jsCode: `function LIS(arr) {
      let tails = [];
      for (let x of arr) {
          let idx = tails.findIndex(y => y >= x);
          if (idx === -1) tails.push(x);
          else tails[idx] = x;
      }
      return tails.length;
  }`,
        useCases: [
            "Pattern recognition (longest growth pattern).",
            "Stock market analysis (longest rising trend).",
            "Memory and file compression (finding order)."
        ],
        comparison: "LIS has O(n log n) solution, which is much better than the naive O(n²) DP for large n:contentReference[oaicite:67]{index=67}. It is similar to LCS if one sequence is sorted unique elements.",
        timeComplexity: ["O(n)", "O(n log n)", "O(n log n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Understanding patience sorting method.",
            "How to reconstruct actual subsequence from tails.",
            "Comparison with LCS and other subsequence problems."
        ]
    },
    "KMP": {
        title: "Knuth–Morris–Pratt Algorithm",
        explanation: "KMP searches for occurrences of a pattern within a text by using a failure function (LPS) to skip re-evaluation of characters:contentReference[oaicite:68]{index=68}. It achieves O(n + m) time in the worst case.",
        flow: [
            "Preprocess the pattern to compute the longest proper prefix which is also a suffix (LPS) array.",
            "Scan the text with two indices i (text), j (pattern).",
            "If text[i]==pattern[j], increment both. If j reaches pattern length, a match is found.",
            "On mismatch, set j = lps[j-1] (if j>0) else increment i, to skip re-comparing prefix.",
            "Continue until text is exhausted."
        ],
        pythonCode: `def computeLPS(pattern):
      lps = [0]*len(pattern)
      length = 0
      i = 1
      while i < len(pattern):
          if pattern[i] == pattern[length]:
              length += 1
              lps[i] = length
              i += 1
          else:
              if length != 0:
                  length = lps[length-1]
              else:
                  lps[i] = 0
                  i += 1
      return lps
  
  def kmp_search(text, pattern):
      lps = computeLPS(pattern)
      i = j = 0
      while i < len(text):
          if text[i] == pattern[j]:
              i += 1; j += 1
              if j == len(pattern):
                  print(f"Pattern found at index {i-j}")
                  j = lps[j-1]
          else:
              if j != 0:
                  j = lps[j-1]
              else:
                  i += 1`,
        jsCode: `// Implementation would similarly compute LPS and then search accordingly`,
        useCases: [
            "Pattern searching in strings (e.g., find substrings).",
            "Finding repeated patterns or DNA sequences.",
            "String matching in text editors."
        ],
        comparison: "KMP runs in linear time O(n+m):contentReference[oaicite:69]{index=69}. It is more efficient than naive search (O(n*m)). Rabin-Karp also does string search but has average linear time with hashing, whereas KMP guarantees linear time.",
        timeComplexity: ["O(m) preprocessing", "O(n + m)", "O(n + m)"],
        spaceComplexity: "O(m) for LPS array",
        interviewFocus: [
            "Constructing and understanding the LPS (failure) array.",
            "Comparing with other pattern algorithms (Rabin-Karp, Z-algorithm).",
            "Applications in text processing."
        ]
    },
    "Rabin-Karp": {
        title: "Rabin–Karp Algorithm",
        explanation: "Rabin-Karp uses hashing to find a pattern in a text. It computes a rolling hash for substrings of the text and compares with the pattern's hash:contentReference[oaicite:70]{index=70}. If hashes match, it verifies characters to avoid collisions.",
        flow: [
            "Compute hash of pattern and first window of text of the same length.",
            "Slide the window over text, updating hash in O(1) for each shift.",
            "When hash(text_substring) == hash(pattern), compare substrings character by character to confirm match.",
            "Collect match indices as needed."
        ],
        pythonCode: `def rabin_karp(text, pattern):
      n, m = len(text), len(pattern)
      hpat = hash(pattern)
      for i in range(n-m+1):
          if hash(text[i:i+m]) == hpat and text[i:i+m] == pattern:
              print(f"Pattern found at index {i}")`,
        jsCode: `// Uses rolling hash; for brevity, pseudo-implementation as above (ES lacks built-in hash of string segments).`,
        useCases: [
            "Detecting plagiarism (search for multiple substrings):contentReference[oaicite:71]{index=71}.",
            "Multiple pattern search via bloom filter-like technique (as in Aho-Corasick).",
            "Simple substring search when constant factors are acceptable."
        ],
        comparison: "Rabin-Karp has average-case O(n+m) time, but worst-case O(n*m) due to hash collisions:contentReference[oaicite:72]{index=72}. It excels when searching multiple patterns with same hash strategy. KMP is deterministic O(n+m), while Rabin-Karp is probabilistic.",
        timeComplexity: ["O(m)", "O(n + m)", "O(n*m)"],
        spaceComplexity: "O(1)",
        interviewFocus: [
            "Rolling hash computation and modular arithmetic.",
            "Hash collision handling (double hashing).",
            "Use of hashing vs fallback naive check."
        ]
    },
    "Z Algorithm": {
        title: "Z-Algorithm",
        explanation: "The Z-algorithm processes a string to find pattern occurrences in linear time. It computes a Z-array where Z[i] is the length of the longest substring starting at i that matches the prefix:contentReference[oaicite:73]{index=73}. It can search a pattern in text by constructing a combined string.",
        flow: [
            "Form a string S = pattern + '$' + text.",
            "Compute the Z-array for S: track a Z-box where substring matches prefix.",
            "For each position i in Z-array, if Z[i] == pattern length, a match is found at i - (pattern length + 1)."
        ],
        pythonCode: `def z_algorithm(s):
      n = len(s)
      z = [0]*n
      l = r = 0
      for i in range(1, n):
          if i <= r:
              z[i] = min(r - i + 1, z[i - l])
          while i+z[i] < n and s[z[i]] == s[i+z[i]]:
              z[i] += 1
          if i+z[i]-1 > r:
              l, r = i, i+z[i]-1
      return z`,
        jsCode: `// JS implementation similar structure to compute Z array`,
        useCases: [
            "Pattern searching (like KMP) with simple implementation.",
            "Finding longest substring, periodicity in strings.",
            "String problems in competitive programming."
        ],
        comparison: "Z-algorithm and KMP both achieve linear-time string matching:contentReference[oaicite:74]{index=74}. Z-alg can be simpler to implement for pattern search via string concatenation. Both require linear time and space.",
        timeComplexity: ["O(n+m)", "O(n+m)", "O(n+m)"],
        spaceComplexity: "O(n+m) for combined string",
        interviewFocus: [
            "Understanding the Z-array and how it skips comparisons.",
            "Comparing KMP vs Z for string search.",
            "Applications to find pattern frequency or longest substring problems."
        ]
    },
    "Suffix Array": {
        title: "Suffix Array",
        explanation: "A suffix array is a sorted array of all suffixes of a given string:contentReference[oaicite:75]{index=75}. It is used for efficient substring search and various string problems by enabling binary search on suffixes.",
        flow: [
            "Generate all suffixes of the string along with their starting indices.",
            "Sort the suffixes lexicographically.",
            "The suffix array is the list of starting indices in sorted suffix order.",
            "For pattern search, perform binary search on the suffix array."
        ],
        pythonCode: `def build_suffix_array(s):
      return sorted(range(len(s)), key=lambda i: s[i:])`,
        jsCode: `// Building SA in naive way (for demonstration):
  function buildSuffixArray(s) {
      let arr = [];
      for (let i = 0; i < s.length; i++) arr.push(i);
      arr.sort((a,b) => s.slice(a).localeCompare(s.slice(b)));
      return arr;
  }`,
        useCases: [
            "Pattern searching via binary search in O(m log n):contentReference[oaicite:76]{index=76}.",
            "Finding longest repeated substring, common substring of two strings:contentReference[oaicite:77]{index=77}.",
            "Bioinformatics for sequence analysis."
        ],
        comparison: "Suffix arrays are more space-efficient than suffix trees and can be constructed in O(n log n) or O(n) time. Searching is typically O(m log n) per pattern:contentReference[oaicite:78]{index=78}. Suffix trees achieve O(m) search but use more space.",
        timeComplexity: ["O(n log n) construction", "O(n log n)", "O(n log n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Understanding suffix array construction (sorting suffixes).",
            "Binary search on suffix array for pattern matching.",
            "Comparison to suffix trees and LCP array for optimization."
        ]
    },
    "Manacher's Algorithm": {
        title: "Manacher's Algorithm",
        explanation: "Manacher’s algorithm finds the longest palindromic substring in linear time. It transforms the string to avoid even/odd issues and maintains a current longest palindrome span to skip comparisons.",
        flow: [
            "Transform the original string by inserting separators (e.g., '#') to unify even/odd lengths.",
            "Maintain center and right boundary of the current rightmost palindrome.",
            "For each position, use previously computed values or expand around center to compute palindrome radius.",
            "Track the maximum radius and center to determine the longest palindrome."
        ],
        pythonCode: `# Due to complexity, full code is omitted; it involves center expansion with O(n) time.`,
        jsCode: `// Not provided due to complexity; see references for implementation.`,
        useCases: [
            "Finding longest palindromic substring in a string in O(n).",
            "Palindrome-related problems in string processing and DNA sequences.",
            "Subproblem in some complex string algorithms."
        ],
        comparison: "Manacher's algorithm is faster than brute-force (O(n²)) or DP (O(n²)) methods for palindromes. It is linear-time for longest palindrome detection, which other methods can't achieve.",
        timeComplexity: ["O(n)", "O(n)", "O(n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Why transforming string helps with even-length palindromes.",
            "Maintaining center and right boundary optimization.",
            "Alternate simpler solutions if allowed (though slower)."
        ]
    },
    "String Compression": {
        title: "String Compression",
        explanation: "String compression algorithms reduce the size of data. A simple example is run-length encoding (RLE), which replaces runs of repeated characters with a count and character.",
        flow: [
            "Initialize an empty result string and count=1.",
            "Iterate through string chars; if current char is same as previous, increment count.",
            "Else, append previous char and count to result (if count>1) or char alone, and reset count=1.",
            "At end, append last char and count.",
            "For example, 'aaabbc' → 'a3b2c'."
        ],
        pythonCode: `def rle_encode(s):
      if not s: return ""
      res = []
      count = 1
      prev = s[0]
      for c in s[1:]:
          if c == prev: count += 1
          else:
              res.append(prev + (str(count) if count>1 else ""))
              prev = c; count = 1
      res.append(prev + (str(count) if count>1 else ""))
      return ''.join(res)`,
        jsCode: `function rleEncode(s) {
      if (!s) return '';
      let res = '';
      let count = 1;
      for (let i = 1; i <= s.length; i++) {
          if (s[i] === s[i-1]) count++;
          else {
              res += s[i-1] + (count > 1 ? count : '');
              count = 1;
          }
      }
      return res;
  }`,
        useCases: [
            "Compression of simple data (e.g., icons, scan lines in images).",
            "Pre-processing for data transmission if many repeats (though RLE is limited).",
            "Conceptual example of lossless compression."
        ],
        comparison: "RLE is lossless and very simple, but only effective on data with many repeats. More advanced compression (Huffman, LZ) handle general data. RLE runs in O(n) time.",
        timeComplexity: ["O(n)", "O(n)", "O(n)"],
        spaceComplexity: "O(n) (output size)",
        interviewFocus: [
            "Difference between lossless vs lossy compression.",
            "Use of compression in algorithms (space-time trade-off).",
            "Edge cases (digit characters in input, single occurrence)."
        ]
    },
    "Union-Find": {
        title: "Union-Find (Disjoint Set)",
        explanation: "Union-Find (Disjoint Set) keeps track of a set of elements partitioned into disjoint sets. It supports find (determine which set an element is in) and union (merge two sets) operations efficiently:contentReference[oaicite:79]{index=79}.",
        flow: [
            "Initialize each element as a separate set (parent pointer to itself, rank/size heuristics).",
            "Find(x): follow parent pointers to find the representative (with path compression).",
            "Union(x,y): find roots of x and y; if different, make one root point to the other (by rank or size).",
            "This structure ensures near-constant amortized time for operations."
        ],
        pythonCode: `class UnionFind:
      def __init__(self, n):
          self.parent = list(range(n))
          self.rank = [0]*n
      def find(self, x):
          if self.parent[x] != x:
              self.parent[x] = self.find(self.parent[x])
          return self.parent[x]
      def union(self, x, y):
          rx, ry = self.find(x), self.find(y)
          if rx != ry:
              if self.rank[rx] < self.rank[ry]: rx, ry = ry, rx
              self.parent[ry] = rx
              if self.rank[rx] == self.rank[ry]: self.rank[rx] += 1`,
        jsCode: `class UnionFind {
      constructor(n) { this.parent = [...Array(n).keys()]; this.rank = Array(n).fill(0); }
      find(x) {
          if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
          return this.parent[x];
      }
      union(x, y) {
          let rx = this.find(x), ry = this.find(y);
          if (rx === ry) return;
          if (this.rank[rx] < this.rank[ry]) [rx, ry] = [ry, rx];
          this.parent[ry] = rx;
          if (this.rank[rx] === this.rank[ry]) this.rank[rx]++;
      }
  }`,
        useCases: [
            "Kruskal’s algorithm for Minimum Spanning Tree (efficient cycle detection):contentReference[oaicite:80]{index=80}.",
            "Finding connected components in an undirected graph.",
            "Network connectivity, image processing (union components), percolation problems."
        ],
        comparison: "Union-Find operations are almost constant (amortized α(n)) due to path compression and union by rank:contentReference[oaicite:81]{index=81}. It is much faster than naive merging of sets. It does not handle deletions easily (no split).",
        timeComplexity: ["O(α(n))", "O(α(n))", "O(α(n))"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Path compression and union by rank optimizations.",
            "Using union-find for cycle detection, Kruskal’s MST.",
            "Differences from other disjoint set implementations."
        ]
    },
    "Segment Tree": {
        title: "Segment Tree",
        explanation: "A segment tree is a binary tree structure that enables efficient range query and update on an array:contentReference[oaicite:82]{index=82}. Each node stores aggregate information (like sum or min) for a segment of the array.",
        flow: [
            "Build: recursively divide the array into halves; each leaf represents one element, each internal node aggregates its children.",
            "Query: for a range [L,R], traverse the tree, collecting relevant node values.",
            "Update: change an element’s value and update its ancestors’ aggregates.",
            "For example, a range-sum segment tree."
        ],
        pythonCode: `# Example: Building a sum segment tree
  class SegmentTree:
      def __init__(self, arr):
          self.n = len(arr)
          self.tree = [0] * (4*self.n)
          self._build(arr, 1, 0, self.n-1)
      def _build(self, arr, idx, l, r):
          if l == r:
              self.tree[idx] = arr[l]
          else:
              mid = (l+r)//2
              self._build(arr, idx*2, l, mid)
              self._build(arr, idx*2+1, mid+1, r)
              self.tree[idx] = self.tree[idx*2] + self.tree[idx*2+1]`,
        jsCode: `// JS implementation of segment tree is similar in concept`,
        useCases: [
            "Range queries with updates (sum, min, max) on arrays:contentReference[oaicite:83]{index=83}.",
            "Applications in competitive programming (RMQ, range updates with lazy propagation).",
            "Time-series data analysis, 2D segment trees for images."
        ],
        comparison: "Segment tree queries/updates in O(log n):contentReference[oaicite:84]{index=84}. Fenwick Tree (BIT) offers similar query/update but only for prefix sums and simpler functions. Segment tree handles arbitrary associative functions and range updates (with lazy prop).",
        timeComplexity: ["O(n) build", "O(log n)", "O(log n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Lazy propagation for range updates.",
            "Difference with Fenwick tree (in flexibility vs simplicity).",
            "Memory layout (array size 4n)."
        ]
    },
    "Fenwick Tree": {
        title: "Fenwick Tree",
        explanation: "A Fenwick Tree (BIT) is a structure that provides efficient prefix-sum queries and point updates in O(log n) time, using an array-based tree of cumulative frequencies:contentReference[oaicite:85]{index=85}.",
        flow: [
            "Initialize an array 'bit' of size n+1 with zeros.",
            "Update at index i: for j = i+1; j <= n; j += j & -j, add value.",
            "Query prefix sum up to index i: sum = 0; for j = i+1; j > 0; j -= j & -j, add bit[j].",
            "Use bitwise least significant one (j&-j) to traverse tree."
        ],
        pythonCode: `class FenwickTree:
      def __init__(self, n): self.bit = [0]*(n+1)
      def update(self, i, delta):
          i += 1
          while i < len(self.bit):
              self.bit[i] += delta
              i += i & -i
      def query(self, i):
          s = 0; i += 1
          while i > 0:
              s += self.bit[i]
              i -= i & -i
          return s`,
        jsCode: `// Similar logic applies in JavaScript using bitwise operations`,
        useCases: [
            "Prefix sum queries on an array (e.g., cumulative frequencies).",
            "Dynamic order statistics (binary search on BIT).",
            "Range sum queries after simple transformation."
        ],
        comparison: "Fenwick tree offers O(log n) updates and queries with O(n) space:contentReference[oaicite:86]{index=86}. It is simpler and more space-efficient than a segment tree for prefix sums, but less flexible (not easy for arbitrary range updates).",
        timeComplexity: ["O(n) build", "O(log n)", "O(log n)"],
        spaceComplexity: "O(n)",
        interviewFocus: [
            "Understanding the bit trick (i & -i).",
            "Differences with segment tree.",
            "Applications in inversion counting or frequencies."
        ]
    },
    "Sliding Window Maximum": {
        title: "Sliding Window Maximum",
        explanation: "The sliding window maximum problem finds the maximum in each subarray of size k. An efficient O(n) solution uses a double-ended queue (deque) to maintain indices of potential maxima.",
        flow: [
            "Initialize a deque to store indices of elements, maintaining decreasing values.",
            "Process first k elements: push indices, popping smaller values.",
            "For each new element (i):",
            "Remove indices out of current window (i-k).",
            "Pop indices with values smaller than new element from back, then push i.",
            "The front of deque is index of max for current window."
        ],
        pythonCode: `from collections import deque
  def max_sliding_window(nums, k):
      dq = deque()
      res = []
      for i, x in enumerate(nums):
          while dq and dq[0] <= i-k: dq.popleft()
          while dq and nums[dq[-1]] < x: dq.pop()
          dq.append(i)
          if i >= k-1: res.append(nums[dq[0]])
      return res`,
        jsCode: `// Similar deque logic in JS for sliding window max`,
        useCases: [
            "Finding maxima in subarrays (e.g., signal processing).",
            "Real-time tracking of maximum sensor values in sliding window.",
            "Financial analysis (max stock price in sliding period)."
        ],
        comparison: "Brute force is O(n*k). Deque approach is O(n). It exemplifies sliding window technique. Contrast with multiset or heap approach (O(n log k)), deque is optimal.",
        timeComplexity: ["O(n)", "O(n)", "O(n)"],
        spaceComplexity: "O(k)",
        interviewFocus: [
            "Using deque to achieve amortized O(1) per element.",
            "Edge cases when window moves out of array.",
            "Understanding how the deque maintains candidates."
        ]
    },
    "LRU Cache": {
        title: "LRU Cache",
        explanation: "An LRU (Least Recently Used) cache stores key-value pairs up to a capacity and evicts the least recently used entry when full:contentReference[oaicite:87]{index=87}. It typically uses a hash map plus a double-linked list to achieve O(1) get and put operations.",
        flow: [
            "Use a hash map for O(1) access to nodes, and a doubly linked list to track usage order.",
            "On get(key): if key exists, move its node to front (mark as most recent) and return value.",
            "On put(key, value): if key exists, update value and move node to front; if new key, add node to front. If capacity exceeded, remove node at back (least recent) and delete from map.",
            "The front of list is most recently used, back is least."
        ],
        pythonCode: `class LRUCache:
      def __init__(self, cap):
          from collections import OrderedDict
          self.cap = cap
          self.cache = OrderedDict()
      def get(self, key):
          if key not in self.cache: return -1
          self.cache.move_to_end(key)
          return self.cache[key]
      def put(self, key, value):
          if key in self.cache: self.cache.move_to_end(key)
          self.cache[key] = value
          if len(self.cache) > self.cap: self.cache.popitem(last=False)`,
        jsCode: `// Implemented similarly with a Map and tracking usage order.`,
        useCases: [
            "Caching of resources (e.g., web browser cache), where least-used should be evicted.",
            "Memory management in operating systems.",
            "Any scenario requiring fixed-size caching (databases, memoization with limits)."
        ],
        comparison: "LRU is one caching policy; alternatives include FIFO or LFU. LRU adapts to actual usage patterns. It costs O(1) per operation with the right data structures.",
        timeComplexity: ["O(1)", "O(1)", "O(1)"],
        spaceComplexity: "O(capacity)",
        interviewFocus: [
            "Combining hash map and linked list for O(1) operations.",
            "Edge cases when updating recent elements.",
            "Differences between LRU and other cache eviction policies."
        ]
    },
    "Bloom Filter": {
        title: "Bloom Filter",
        explanation: "A Bloom filter is a space-efficient probabilistic data structure to test membership in a set:contentReference[oaicite:88]{index=88}. It can yield false positives but not false negatives: it answers \"possibly in set\" or \"definitely not in set\".",
        flow: [
            "Create a bit array of size m (all 0) and choose k independent hash functions.",
            "Add elements: for each element, compute k hashes and set those bit positions to 1.",
            "Query membership: for an element, compute its k hashes; if any corresponding bit is 0, element is definitely not present; if all are 1, element may be present.",
            "No removal (standard Bloom filter) as bits would affect others."
        ],
        pythonCode: `# Sketch (assuming hash functions h1..hk):
  # bit_array = [0]*m
  # def add(x):
  #     for h in hashes: bit_array[h(x)%m] = 1
  # def query(x):
  #     return all(bit_array[h(x)%m] for h in hashes)`,
        jsCode: `// JavaScript implementation would similarly maintain a bit array and multiple hash functions.`,
        useCases: [
            "Cache filtering (e.g., checking if key might be in cache before expensive lookup).",
            "Spell-checking: quickly rule out non-words.",
            "Databases and networking (e.g., determining if element is in a set of servers)."
        ],
        comparison: "Bloom filters trade accuracy for space. They use ~1.44 * (m/n) * ln(1/ε) bits per element for false positive rate ε:contentReference[oaicite:89]{index=89}. Unlike hash tables, they never report false negatives and use constant space per element.",
        timeComplexity: ["O(k)", "O(k)", "O(k)"],
        spaceComplexity: "O(m) bits",
        interviewFocus: [
            "Designing parameters: bit array size, number of hashes for a false positive rate.",
            "Understanding probabilistic guarantees (no false negatives).",
            "Variants (counting Bloom filters allow deletion)."
        ]
    }
};
// export default algorithmDetails;
  