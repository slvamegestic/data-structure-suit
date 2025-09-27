window.algorithmDetails = {
    "linearSearch": {
        title: "Linear Search",
        explanation: "Linear search checks each element in a list sequentially until it finds a target value:contentReference[oaicite:0]{index=0}. It is simple but inefficient for large datasets, as it may traverse the entire list:contentReference[oaicite:1]{index=1}.",
        funExplanation: "Imagine you've lost your keys in a messy room. With Linear Search, you'd check one spot, then another, then another, in order, until you either find your keys or you've checked every single spot. It's straightforward, like looking for a specific book on a small, unorganized shelf by examining each book one by one from left to right.",
        flow: [
            "Iterate over each element in the list.",
            "Compare the current element with the target value.",
            "If they match, return the current index.",
            "If no match is found by end of list, return -1."
        ],
        pythonCode: `def linear_search(arr, target):\n      for i, val in enumerate(arr):\n          if val == target:\n              return i\n      return -1`,
        jsCode: `function linearSearch(arr, target) {\n      for (let i = 0; i < arr.length; i++) {\n          if (arr[i] === target) {\n              return i;\n          }\n      }\n      return -1;\n  }`,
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
        funExplanation: "You're looking for a word in a thick dictionary. Do you start from page 1? No! You open it roughly in the middle. If your word should come before what you see, you now only care about the first half. If it should come after, you only care about the second half. You keep 'cutting' the relevant section in half until you zoom in on your word. This only works if the dictionary (or list) is already sorted!",
        flow: [
            "Initialize low and high indices to start and end of the array.",
            "While low ≤ high:",
            "Compute mid = (low + high) // 2.",
            "If arr[mid] == target, return mid.",
            "If arr[mid] < target, search the right half by setting low = mid + 1.",
            "Else search the left half by setting high = mid - 1.",
            "If loop ends, target is not in array; return -1."
        ],
        pythonCode: `def binary_search(arr, target):\n      low, high = 0, len(arr) - 1\n      while low <= high:\n          mid = (low + high) // 2\n          if arr[mid] == target:\n              return mid\n          elif arr[mid] < target:\n              low = mid + 1\n          else:\n              high = mid - 1\n      return -1`,
        jsCode: `function binarySearch(arr, target) {\n      let low = 0, high = arr.length - 1;\n      while (low <= high) {\n          let mid = Math.floor((low + high) / 2);\n          if (arr[mid] === target) {\n              return mid;\n          } else if (arr[mid] < target) {\n              low = mid + 1;\n          } else {\n              high = mid - 1;\n          }\n      }\n      return -1;\n  }`,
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
        funExplanation: "Imagine looking for a specific page in a long, sorted book. Instead of flipping every page (Linear Search) or always halving it (Binary Search), you 'jump' ahead a fixed number of pages (say, 20 pages at a time). If you jump past your target page, you know it's in the 20-page block you just overshot. Then, you go back to the start of that block and flip through those 20 pages one by one (Linear Search). It's a middle-ground strategy for sorted lists.",
        flow: [
            "Compute block size as m = ⌊√n⌋, where n is array length.",
            "Iterate over the array in steps of m: check arr[i] at i = 0, m, 2m, ... until arr[i] ≥ target or end of array.",
            "When target is likely within a block, perform linear search in that block from the previous jump point to current position.",
            "If found, return index; if end reached without finding target, return -1."
        ],
        pythonCode: `import math\n  def jump_search(arr, target):\n      n = len(arr)\n      step = int(math.sqrt(n))\n      prev = 0\n      # find the block where target may be\n      while prev < n and arr[min(n-1, prev + step)] < target:\n          prev += step\n      # linear search within the block\n      for i in range(prev, min(prev + step, n)):\n          if arr[i] == target:\n              return i\n      return -1`,
        jsCode: `function jumpSearch(arr, target) {\n      const n = arr.length;\n      const step = Math.floor(Math.sqrt(n));\n      let prev = 0;\n      while (prev < n && arr[Math.min(n-1, prev + step)] < target) {\n          prev += step;\n      }\n      for (let i = prev; i < Math.min(prev + step, n); i++) {\n          if (arr[i] === target) return i;\n      }\n      return -1;\n  }`,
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
        funExplanation: "Imagine you're looking for a specific page in an infinitely long, sorted scroll (or a book so huge you don't know how many pages it has). First, you check page 1, then page 2, then page 4, then page 8, doubling your 'jump' each time, until you finally jump *past* the page you're looking for. Now you know your target page lies somewhere between your last jump and your current one. In this much smaller, defined section, you can then use Binary Search to quickly find it. It's great for very large or even unbounded lists where the target might be near the beginning.",
        flow: [
            "If first element equals target, return index 0.",
            "Start with bound = 1, then while bound < n and arr[bound] < target, double bound (bound *= 2).",
            "After exceeding or matching target, perform binary search between bound/2 and min(bound, n-1).",
            "If found during binary search, return index; otherwise return -1."
        ],
        pythonCode: `def exponential_search(arr, target):\n      if arr[0] == target:\n          return 0\n      n = len(arr)\n      bound = 1\n      while bound < n and arr[bound] < target:\n          bound *= 2\n      # binary search in the range [bound/2, min(bound, n-1)]\n      low = bound // 2\n      high = min(bound, n - 1)\n      while low <= high:\n          mid = (low + high) // 2\n          if arr[mid] == target:\n              return mid\n          elif arr[mid] < target:\n              low = mid + 1\n          else:\n              high = mid - 1\n      return -1`,
        jsCode: `function exponentialSearch(arr, target) {\n      if (arr[0] === target) return 0;\n      let n = arr.length;\n      let bound = 1;\n      while (bound < n && arr[bound] < target) {\n          bound *= 2;\n      }\n      let low = Math.floor(bound / 2);\n      let high = Math.min(bound, n - 1);\n      while (low <= high) {\n          let mid = Math.floor((low + high) / 2);\n          if (arr[mid] === target) return mid;\n          else if (arr[mid] < target) low = mid + 1;\n          else high = mid - 1;\n      }\n      return -1;\n  }`,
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
        funExplanation: "Think of a line of kids trying to sort themselves by height. In Bubble Sort, they do it in passes. In each pass, adjacent kids compare their heights. If the taller kid is on the left, they swap places. This happens all the way down the line. The 'biggest' kids effectively 'bubble' to the end of the line with each pass. They repeat these passes until a full pass occurs with no swaps – then everyone's sorted! It's easy to understand but slow for many kids.",
        flow: [
            "Repeat passes through the array until no swaps occur in a full pass.",
            "In each pass, compare each pair of adjacent elements.",
            "If a pair is out of order (first > second), swap them.",
            "Continue until a pass completes with no swaps."
        ],
        pythonCode: `def bubble_sort(arr):\n      n = len(arr)\n      for i in range(n):\n          swapped = False\n          for j in range(0, n - i - 1):\n              if arr[j] > arr[j+1]:\n                  arr[j], arr[j+1] = arr[j+1], arr[j]\n                  swapped = True\n          if not swapped:\n              break\n      return arr`,
        jsCode: `function bubbleSort(arr) {\n      let n = arr.length;\n      for (let i = 0; i < n; i++) {\n          let swapped = false;\n          for (let j = 0; j < n - i - 1; j++) {\n              if (arr[j] > arr[j+1]) {\n                  [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n                  swapped = true;\n              }\n          }\n          if (!swapped) break;\n      }\n      return arr;\n  }`,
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
        funExplanation: "Imagine you have a hand of playing cards you want to sort. With Selection Sort, you'd first look through all your cards to find the absolute smallest one. You take it out and place it as the first card in a new, sorted pile. Then, you look through your remaining unsorted cards, find the smallest among them, and place it as the second card in your sorted pile. You repeat this process – selecting the smallest remaining card and adding it to your sorted pile – until all cards are sorted.",
        flow: [
            "For each position i from 0 to n-2:",
            "Find the minimum element in the subarray from i to end.",
            "Swap the found minimum element with element at position i.",
            "Repeat for the next position."
        ],
        pythonCode: `def selection_sort(arr):\n      n = len(arr)\n      for i in range(n):\n          min_index = i\n          for j in range(i+1, n):\n              if arr[j] < arr[min_index]:\n                  min_index = j\n          arr[i], arr[min_index] = arr[min_index], arr[i]\n      return arr`,
        jsCode: `function selectionSort(arr) {\n      let n = arr.length;\n      for (let i = 0; i < n; i++) {\n          let minIndex = i;\n          for (let j = i+1; j < n; j++) {\n              if (arr[j] < arr[minIndex]) minIndex = j;\n          }\n          [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];\n      }\n      return arr;\n  }`,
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
        explanation: "Insertion sort builds the final sorted array one element at a time. It iterates through the array and inserts each element into its correct position among the already sorted part of thearray:contentReference[oaicite:21]{index=21}.",
        funExplanation: "Think about how you might sort a hand of playing cards. You pick up cards one by one. For each new card you pick up, you look at the cards already in your hand (which you've kept sorted) and find the right spot to insert the new card, shifting other cards over if necessary. You continue this until all cards from the deck are in your hand, perfectly sorted. It's quite efficient if the list is already 'mostly sorted'.",
        flow: [
            "Start with the second element; assume first element is sorted.",
            "For each element, compare it with previous elements in the sorted portion.",
            "Shift larger sorted elements to the right and insert the current element at the correct position.",
            "Repeat until the entire array is sorted."
        ],
        pythonCode: `def insertion_sort(arr):\n      for i in range(1, len(arr)):\n          key = arr[i]\n          j = i - 1\n          while j >= 0 and arr[j] > key:\n              arr[j + 1] = arr[j]\n              j -= 1\n          arr[j + 1] = key\n      return arr`,
        jsCode: `function insertionSort(arr) {\n      for (let i = 1; i < arr.length; i++) {\n          let key = arr[i];\n          let j = i - 1;\n          while (j >= 0 && arr[j] > key) {\n              arr[j+1] = arr[j];\n              j--;\n          }\n          arr[j+1] = key;\n      }\n      return arr;\n  }`,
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
        funExplanation: "Imagine sorting a large pile of exam papers by score. With Quick Sort, you first pick one paper randomly (this is your 'pivot'). Then, you make two new piles: one for all papers with scores lower than your pivot, and one for scores higher. Now you have two smaller piles. You do the exact same thing for each of these smaller piles: pick a pivot, split into two. You keep doing this until you have tiny piles that are easy to sort. Finally, all these sorted bits combine to form the fully sorted stack of papers. It's usually very fast!",
        flow: [
            "Choose a pivot element (e.g., first, last, or middle element).",
            "Partition the array into two subarrays: elements ≤ pivot and > pivot.",
            "Recursively apply quicksort to the left and right partitions.",
            "Combine the sorted subarrays (concatenate them)."
        ],
        pythonCode: `def quick_sort(arr):\n      if len(arr) < 2:\n          return arr\n      pivot = arr[len(arr) // 2]\n      left = [x for x in arr if x < pivot]\n      middle = [x for x in arr if x == pivot]\n      right = [x for x in arr if x > pivot]\n      return quick_sort(left) + middle + quick_sort(right)`,
        jsCode: `function quickSort(arr) {\n      if (arr.length < 2) return arr;\n      let pivot = arr[Math.floor(arr.length / 2)];\n      let left = arr.filter(x => x < pivot);\n      let mid = arr.filter(x => x === pivot);\n      let right = arr.filter(x => x > pivot);\n      return quickSort(left).concat(mid, quickSort(right));\n  }`,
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
        funExplanation: "Imagine you have a huge, messy pile of playing cards to sort. Merge Sort says: first, split the pile in half. Then split those halves in half. Keep splitting until you have many tiny piles, each with just one card (a single card is already 'sorted'!). Now, start merging: take two tiny sorted piles and combine them into one slightly larger, sorted pile. Keep merging these sorted piles together, always maintaining order, until you end up with one single, perfectly sorted pile of all your cards. It's like breaking a big problem into tiny, easy ones, then combining the solutions.",
        flow: [
            "If array has 0 or 1 elements, it is already sorted; return it.",
            "Otherwise, split the array into two roughly equal halves.",
            "Recursively apply merge sort to the left half and right half.",
            "Merge the two sorted halves into one sorted array."
        ],
        pythonCode: `def merge_sort(arr):\n      if len(arr) <= 1:\n          return arr\n      mid = len(arr) // 2\n      left = merge_sort(arr[:mid])\n      right = merge_sort(arr[mid:])\n      # merge two sorted lists\n      i = j = 0\n      merged = []\n      while i < len(left) and j < len(right):\n          if left[i] < right[j]:\n              merged.append(left[i]); i += 1\n          else:\n              merged.append(right[j]); j += 1\n      merged.extend(left[i:]); merged.extend(right[j:])\n      return merged`,
        jsCode: `function mergeSort(arr) {\n      if (arr.length <= 1) return arr;\n      const mid = Math.floor(arr.length / 2);\n      const left = mergeSort(arr.slice(0, mid));\n      const right = mergeSort(arr.slice(mid));\n      let merged = [];\n      let i = 0, j = 0;\n      while (i < left.length && j < right.length) {\n          if (left[i] < right[j]) merged.push(left[i++]);\n          else merged.push(right[j++]);\n      }\n      return merged.concat(left.slice(i), right.slice(j));\n  }`,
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
        funExplanation: "Think of Heap Sort like a 'king of the hill' tournament for numbers. First, you arrange all the numbers into a special pyramid structure called a 'max-heap', where the biggest number is always at the very top. Then, you take this biggest number (the 'king') off the top and put it at the end of your sorted list. The pyramid then rearranges itself to find the next biggest number to put on top. You repeat this – take the top number, add it to your sorted list, fix the pyramid – until the pyramid is empty. Your list is now sorted!",
        flow: [
            "Build a max-heap from the input array.",
            "Swap the first element (largest) with the last element and reduce heap size by 1.",
            "Heapify the root element to maintain the heap property.",
            "Repeat extracting max and heapifying until the heap size is 1."
        ],
        pythonCode: `def heapify(arr, n, i):\n      largest = i\n      left = 2*i + 1; right = 2*i + 2\n      if left < n and arr[left] > arr[largest]: largest = left\n      if right < n and arr[right] > arr[largest]: largest = right\n      if largest != i:\n          arr[i], arr[largest] = arr[largest], arr[i]\n          heapify(arr, n, largest)\n  \n  def heap_sort(arr):\n      n = len(arr)\n      # Build max heap\n      for i in range(n//2 - 1, -1, -1):\n          heapify(arr, n, i)\n      # Extract elements\n      for i in range(n-1, 0, -1):\n          arr[i], arr[0] = arr[0], arr[i]  # swap\n          heapify(arr, i, 0)\n      return arr`,
        jsCode: `function heapSort(arr) {\n      function heapify(arr, n, i) {\n          let largest = i;\n          let l = 2*i + 1;\n          let r = 2*i + 2;\n          if (l < n && arr[l] > arr[largest]) largest = l;\n          if (r < n && arr[r] > arr[largest]) largest = r;\n          if (largest != i) {\n              [arr[i], arr[largest]] = [arr[largest], arr[i]];\n              heapify(arr, n, largest);\n          }\n      }\n      let n = arr.length;\n      for (let i = Math.floor(n/2)-1; i >= 0; i--) heapify(arr, n, i);\n      for (let i = n-1; i > 0; i--) {\n          [arr[0], arr[i]] = [arr[i], arr[0]];\n          heapify(arr, i, 0);\n      }\n      return arr;\n  }`,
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
        funExplanation: "Imagine a stack of plates or cafeteria trays. You can only add a new plate to the very top of the stack, and you can only take a plate from the very top. The last plate you put onto the stack is the first one you'll take off. This is called LIFO: Last-In, First-Out. Think of your web browser's 'Back' button – it takes you to the last page you visited, which was the 'last one in' your history stack.",
        flow: [
            "Initialize an empty stack.",
            "Push adds an element to the top.",
            "Pop removes the top element.",
            "Peek returns the top element without removing it.",
            "Empty check if no elements remain."
        ],
        pythonCode: `class Stack:\n      def __init__(self):\n          self.items = []\n      def push(self, item):\n          self.items.append(item)\n      def pop(self):\n          return self.items.pop() if self.items else None\n      def peek(self):\n          return self.items[-1] if self.items else None\n      def is_empty(self):\n          return len(self.items) == 0`,
        jsCode: `class Stack {\n      constructor() { this.items = []; }\n      push(x) { this.items.push(x); }\n      pop() { return this.items.pop(); }\n      peek() { return this.items[this.items.length - 1]; }\n      isEmpty() { return this.items.length === 0; }\n  }`,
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
        funExplanation: "Think of a line of people waiting for a bus or at a checkout counter. New people join at the very end of the line (enqueue), and the person at the very front of the line is the next one to be served (dequeue). The first person to get in line is the first person to get out. This is called FIFO: First-In, First-Out. Printer jobs often use a queue – the first document sent to print is the first one that gets printed.",
        flow: [
            "Initialize an empty queue.",
            "Enqueue: add an element to the rear of the queue.",
            "Dequeue: remove the element at the front of the queue.",
            "Peek/front: retrieve the front element without removing it.",
            "Check if empty or size count."
        ],
        pythonCode: `from collections import deque\n  \n  queue = deque()\n  queue.append(x)  # enqueue\n  queue.popleft()   # dequeue\n  # Alternatively, a custom implementation can use a list or deque`,
        jsCode: `class Queue {\n      constructor() { this.items = []; }\n      enqueue(x) { this.items.push(x); }\n      dequeue() { return this.items.shift(); }\n      peek() { return this.items[0]; }\n      isEmpty() { return this.items.length === 0; }\n  }`,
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
        funExplanation: "Imagine a magical filing cabinet for storing items (values) with labels (keys). When you want to store an item, you give its label to a special 'clerk' (the hash function). The clerk instantly tells you which drawer (bucket/index) to put the item in. To find it later, you give the label, and the clerk tells you the drawer. It's super fast! Sometimes, two different labels might point to the same drawer (a 'collision'). In that case, the items might be put in a small pile or list within that drawer.",
        flow: [
            "Compute the hash of the key to get an index.",
            "If collision occurs, handle it (e.g., chaining or probing).",
            "Insert: place the value at the computed index or collision resolution list.",
            "Search: compute hash, then retrieve or traverse collision list.",
            "Delete: locate the key and remove entry."
        ],
        pythonCode: `# Using built-in dictionary for simplicity\n  ht = {}\n  ht[key] = value    # insertion/update\n  value = ht.get(key) # lookup (returns None if not found)\n  del ht[key]      # deletion`,
        jsCode: `let ht = new Map();\n  ht.set(key, value);    // insertion\n  let val = ht.get(key);  // lookup (undefined if not found)\n  ht.delete(key);        // deletion`,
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
        funExplanation: "Imagine a treasure hunt or a conga line! In a Linked List, each 'person' (node) holds some information (data) and also knows who the 'next person' in line is (pointer). You only need to know who the first person (head) is to start. To find someone specific, you have to ask each person one by one until you find them. Adding or removing someone in the middle is easy: you just tell their neighbors to connect to the new person or to each other, without disturbing the whole line.",
        flow: [
            "Each node has a value and a pointer to the next node.",
            "To traverse, start at head and follow next pointers until null.",
            "Insertion: adjust pointers to insert a new node between two nodes.",
            "Deletion: adjust pointers to remove a node.",
            "Searching: iterate through nodes comparing values."
        ],
        pythonCode: `class Node:\n      def __init__(self, val):\n          self.val = val\n          self.next = None\n  \n  class LinkedList:\n      def __init__(self):\n          self.head = None\n      def insert_at_head(self, val):\n          node = Node(val)\n          node.next = self.head\n          self.head = node\n      # (Other methods like insert_after, delete, search, etc.)`,
        jsCode: `class ListNode { constructor(val) { this.val = val; this.next = null; } }\n  class LinkedList {\n      constructor() { this.head = null; }\n      insertAtHead(val) { const node = new ListNode(val); node.next = this.head; this.head = node; }\n      // Additional methods: insertAfter, delete, find, etc.\n  }`,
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
        funExplanation: "Imagine a company's to-do list where tasks have priorities. A Min-Heap is like a special way to organize this list so that the task with the *highest priority* (which means the *smallest priority number* in a Min-Heap) is always at the very top and easy to see. When a new, urgent task comes in, it's added and might 'bubble up' the list if it's more urgent than others. When the top task is completed, the list quickly reorganizes to bring the next most urgent task to the top. It's perfect for managing priorities!",
        flow: [
            "Insert: add the element at the end of the heap (next free leaf), then 'bubble up' to restore heap property.",
            "Extract-min (for Min-Heap): swap root with last element, remove last, then 'bubble down' the new root.",
            "Peek: the root contains the min element in a Min-Heap.",
            "Operations maintain a tree structure where parent ≤ children (min-heap property)."
        ],
        pythonCode: `import heapq\n  heap = []\n  heapq.heappush(heap, x)   # push to min-heap\n  min_elem = heapq.heappop(heap)  # pop smallest\n  # Implementation detail: underlying list, binary heap algorithms`,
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
        funExplanation: "Think of a Trie like the way a dictionary or your phone's autocomplete feature works with prefixes. If you type 'C', it knows possible words start with 'C'. Type 'CA', it narrows down further. Type 'CAT', and it might suggest 'CAT', 'CATCH', 'CATEGORY'. A Trie stores words character by character down different branches of a tree. Each path from the root to a marked node represents a word. It's super efficient for searching words or checking if a word starts with a certain prefix.",
        flow: [
            "Each node has children for each possible character (often as a hashmap or array of size alphabet).",
            "Insertion: start at root, follow/create nodes for each character of the word.",
            "Lookup: start at root, traverse nodes for each character; if path ends and word marker present, it's in the set.",
            "Can mark nodes as terminal to indicate end of word."
        ],
        pythonCode: `class TrieNode:\n      def __init__(self):\n          self.children = {}\n          self.is_end = False\n  class Trie:\n      def __init__(self):\n          self.root = TrieNode()\n      def insert(self, word):\n          node = self.root\n          for ch in word:\n              if ch not in node.children:\n                  node.children[ch] = TrieNode()\n              node = node.children[ch]\n          node.is_end = True\n      def search(self, word):\n          node = self.root\n          for ch in word:\n              if ch not in node.children:\n                  return False\n              node = node.children[ch]\n          return node.is_end`,
        jsCode: `class TrieNode { constructor() { this.children = {}; this.isEnd = false; } }\n  class Trie {\n      constructor() { this.root = new TrieNode(); }\n      insert(word) {\n          let node = this.root;\n          for (let ch of word) {\n              if (!node.children[ch]) node.children[ch] = new TrieNode();\n              node = node.children[ch];\n          }\n          node.isEnd = true;\n      }\n      search(word) {\n          let node = this.root;\n          for (let ch of word) {\n              if (!node.children[ch]) return false;\n              node = node.children[ch];\n          }\n          return node.isEnd;\n      }\n  }`,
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
        funExplanation: "Imagine a special 'sorting tree' for numbers. You start with a root number. Any new number smaller than the root goes to its left side, and any number larger goes to its right. This rule applies all the way down: for any number (node) in the tree, everything in its left 'branch' is smaller, and everything in its right 'branch' is larger. This organization makes it very quick to find a number, add a new one, or remove one, like a super-organized 'choose your own adventure' book for numbers.",
        flow: [
            "Each node has up to two children (left/right).",
            "For any node, all keys in the left subtree are less, all in the right subtree are greater.",
            "Search/insert: compare with current node and go left or right accordingly.",
            "Traversal: inorder yields sorted order of keys."
        ],
        pythonCode: `class TreeNode:\n      def __init__(self, val): self.val = val; self.left = self.right = None\n  \n  def insert(root, key):\n      if root is None:\n          return TreeNode(key)\n      if key < root.val:\n          root.left = insert(root.left, key)\n      else:\n          root.right = insert(root.right, key)\n      return root`,
        jsCode: `class TreeNode { constructor(val) { this.val = val; this.left = null; this.right = null; } }\n  function insertBST(root, key) {\n      if (!root) return new TreeNode(key);\n      if (key < root.val) root.left = insertBST(root.left, key);\n      else root.right = insertBST(root.right, key);\n      return root;\n  }`,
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
        funExplanation: "Imagine visiting every member of a large family tree. Tree Traversals are just different strategies for doing this systematically:\n- **Preorder (Boss First):** Visit the current person (e.g., grandparent), then visit all their descendants in the first child's branch, then all descendants in the second child's branch, and so on.\n- **Inorder (Sorted Order for BSTs):** Visit all descendants in the first child's branch, then the current person, then all descendants in the second child's branch. (For a Binary Search Tree, this visits numbers in sorted order!)\n- **Postorder (Kids First):** Visit all descendants in the first child's branch, then all in the second child's branch, and *then* visit the current person.\n- **Level-Order (Generation by Generation):** Visit the grandparent, then all their children, then all their grandchildren, then all great-grandchildren, layer by layer.",
        flow: [
            "Preorder: Visit root, traverse left subtree, traverse right subtree.",
            "Inorder: Traverse left subtree, visit root, traverse right subtree (yields sorted order for BST).",
            "Postorder: Traverse left subtree, traverse right subtree, visit root.",
            "Level-order: Visit nodes level by level using a queue (breadth-first)."
        ],
        pythonCode: `# Example: Inorder traversal\n  def inorder(root):\n      return inorder(root.left) + [root.val] + inorder(root.right) if root else []`,
        jsCode: `// Example: Level-order traversal\n  function bfs(root) {\n      let res = [];\n      let q = [];\n      if (root) q.push(root);\n      while (q.length) {\n          let node = q.shift();\n          res.push(node.val);\n          if (node.left) q.push(node.left);\n          if (node.right) q.push(node.right);\n      }\n      return res;\n  }`,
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
        funExplanation: "Imagine dropping a pebble in a pond. The ripples spread out in circles – first touching things closest to the pebble (level 1), then things a bit further out (level 2), and so on, layer by layer. BFS explores a network (like a social network or a map of city connections) in exactly this way. It starts at one point, visits all its immediate neighbors, then all *their* unvisited neighbors, and so on. It's great for finding the shortest path between two points if every 'step' has the same cost.",
        flow: [
            "Initialize a queue and enqueue the start node; mark it visited.",
            "While queue is not empty:",
            "Dequeue a node, process it (e.g., visit or record).",
            "Enqueue all unvisited neighbors of that node and mark them visited.",
            "Continue until all reachable nodes are visited."
        ],
        pythonCode: `from collections import deque\n  def bfs(graph, start):\n      visited = set()\n      queue = deque([start])\n      visited.add(start)\n      order = []\n      while queue:\n          node = queue.popleft()\n          order.append(node)\n          for neighbor in graph[node]:\n              if neighbor not in visited:\n                  visited.add(neighbor)\n                  queue.append(neighbor)\n      return order`,
        jsCode: `function bfs(graph, start) {\n      let visited = new Set([start]);\n      let queue = [start];\n      let order = [];\n      while (queue.length) {\n          let node = queue.shift();\n          order.push(node);\n          for (let neighbor of graph[node]) {\n              if (!visited.has(neighbor)) {\n                  visited.add(neighbor);\n                  queue.push(neighbor);\n              }\n          }\n      }\n      return order;\n  }`,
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
        funExplanation: "Imagine you're exploring a maze. With DFS, you pick one path and follow it as deep as you can go. If you hit a dead end, or a place you've already been, you backtrack to the last junction where you had an unexplored path, and then you try that one, again going as deep as possible. It's like fully exploring one corridor of the maze before trying any others from the entrance. It uses a stack (often implicitly via recursion) to remember where to backtrack to.",
        flow: [
            "Start from a source node and mark it visited.",
            "For each neighbor of the node, if not visited, recursively perform DFS on it.",
            "Continue until all reachable nodes are visited (backtracking when needed).",
            "Use a stack implicitly via recursion or explicitly."
        ],
        pythonCode: `def dfs(graph, node, visited=None, order=None):\n      if visited is None: visited = set(); order = []\n      visited.add(node)\n      order.append(node)\n      for neighbor in graph[node]:\n          if neighbor not in visited:\n              dfs(graph, neighbor, visited, order)\n      return order`,
        jsCode: `function dfs(graph, node, visited = new Set(), order = []) {\n      visited.add(node);\n      order.push(node);\n      for (let neighbor of graph[node]) {\n          if (!visited.has(neighbor)) {\n              dfs(graph, neighbor, visited, order);\n          }\n      }\n      return order;\n  }`,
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
        funExplanation: "Think of Dijkstra's like a super-smart GPS trying to find the *fastest* route from your home to all other locations in a city. The 'roads' (edges) have different 'travel times' (weights). It starts at your home. It always explores outward from the 'closest' known unvisited location, updating its list of 'fastest times so far' to reach other spots. It uses a priority list (min-heap) to efficiently decide which 'closest' location to explore next. It keeps expanding until it has found the shortest path to everywhere, or just to your specific destination. Crucially, it assumes no 'negative time travel' (no negative edge weights!).",
        flow: [
            "Set distance to source as 0 and others as ∞; mark all nodes unvisited.",
            "Use a min-priority queue of (distance, node). Initialize with source.",
            "While queue is not empty:",
            "Pop the node u with smallest distance; if u is destination, stop.",
            "For each neighbor v of u, update dist[v] = min(dist[v], dist[u] + weight(u,v)).",
            "Push updated distances into the queue (or decrease-key).",
            "Continue until all nodes' shortest distances are found."
        ],
        pythonCode: `import heapq\n  def dijkstra(graph, source):\n      dist = {node: float('inf') for node in graph}\n      dist[source] = 0\n      pq = [(0, source)]\n      visited = set()\n      while pq:\n          d, u = heapq.heappop(pq)\n          if u in visited: continue\n          visited.add(u)\n          for v, w in graph[u]:\n              if dist[v] > d + w:\n                  dist[v] = d + w\n                  heapq.heappush(pq, (dist[v], v))\n      return dist`,
        jsCode: `function dijkstra(graph, source) {\n      const dist = {};\n      for (let node in graph) dist[node] = Infinity;\n      dist[source] = 0;\n      const pq = new MinPriorityQueue(); // assume availability\n      pq.enqueue(source, 0);\n      const visited = new Set();\n      while (!pq.isEmpty()) {\n          let {element: u, priority: d} = pq.dequeue();\n          if (visited.has(u)) continue;\n          visited.add(u);\n          for (let [v, w] of graph[u]) {\n              if (dist[v] > d + w) {\n                  dist[v] = d + w;\n                  pq.enqueue(v, dist[v]);\n              }\n          }\n      }\n      return dist;\n  }`,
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
    "topologicalSort": {
        title: "Topological Sort",
        explanation: "Topological sort is a linear ordering of vertices in a directed acyclic graph (DAG) such that for every directed edge u→v, u comes before v in the ordering:contentReference[oaicite:59]{index=59}. It is used for tasks scheduling given dependencies.",
        funExplanation: "Imagine you're getting dressed, or baking a cake. Some things *must* happen before others: you put on socks *before* shoes; you mix ingredients *before* baking. Topological Sort is like creating a valid to-do list for these tasks. It gives you one possible order to do things so that all dependencies are respected. If there's an impossible loop (like 'socks before shoes' AND 'shoes before socks'), then a topological sort isn't possible, and the algorithm will tell you that.",
        flow: [
            "Compute in-degrees of all vertices.",
            "Enqueue all vertices with in-degree 0.",
            "While queue is not empty:",
            "Dequeue a vertex u and append it to the ordering.",
            "For each neighbor v of u, decrease its in-degree; if in-degree becomes 0, enqueue v.",
            "If all vertices are processed, the ordering is valid."
        ],
        pythonCode: `from collections import deque\n  def topological_sort(graph, indeg):\n      queue = deque([u for u in indeg if indeg[u] == 0])\n      order = []\n      while queue:\n          u = queue.popleft()\n          order.append(u)\n          for v in graph[u]:\n              indeg[v] -= 1\n              if indeg[v] == 0:\n                  queue.append(v)\n      return order if len(order) == len(graph) else []`,
        jsCode: `function topologicalSort(graph, indeg) {\n      let queue = [];\n      for (let u in indeg) if (indeg[u] === 0) queue.push(u);\n      let order = [];\n      while (queue.length) {\n          let u = queue.shift();\n          order.push(u);\n          for (let v of graph[u]) {\n              indeg[v]--;\n              if (indeg[v] === 0) queue.push(v);\n          }\n      }\n      return order;\n  }`,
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
    "fibonacci": {
        title: "Fibonacci Sequence (DP)",
        explanation: "Dynamic programming can compute the n-th Fibonacci number efficiently by storing previous results. Instead of exponential recursion, use iteration or memoization to achieve O(n) time:contentReference[oaicite:61]{index=61}.",
        funExplanation: "The Fibonacci sequence starts 0, 1, and each next number is the sum of the two before it (0, 1, 1, 2, 3, 5, 8...). A naive way to calculate the 10th Fibonacci number would re-calculate earlier ones many times. Dynamic Programming is like saying, 'Hey, I already figured out the 8th and 9th numbers, let me just add them. I won't recalculate them from scratch!' It remembers (memoizes) previous results to avoid redundant work, making it much faster.",
        flow: [
            "Initialize base cases: F(0)=0, F(1)=1.",
            "Iterate i from 2 to n: compute F(i) = F(i-1) + F(i-2) using stored values.",
            "Store each computed Fibonacci in an array or variables.",
            "Return F(n)."
        ],
        pythonCode: `def fib(n):\n      if n <= 1: return n\n      a, b = 0, 1\n      for _ in range(2, n+1):\n          a, b = b, a + b\n      return b`,
        jsCode: `function fib(n) {\n      if (n <= 1) return n;\n      let a = 0, b = 1;\n      for (let i = 2; i <= n; i++) {\n          [a, b] = [b, a + b];\n      }\n      return b;\n  }`,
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
    "lcs": {
        title: "Longest Common Subsequence (LCS)",
        explanation: "LCS finds the longest subsequence common to two sequences. It uses a DP table where dp[i][j] is the length of LCS of prefixes. The classic solution is O(m*n) time:contentReference[oaicite:63]{index=63}.",
        funExplanation: "Imagine you have two different sentences (sequences of words), say S1: 'I love eating apples' and S2: 'She also love green apples'. The Longest Common Subsequence finds the longest sequence of words that appears in *both* sentences, *in the same order*, but not necessarily next to each other. Here, it might be 'love apples'. Dynamic Programming helps by building up a table comparing parts of S1 with parts of S2, step-by-step, to find this longest shared story.",
        flow: [
            "Initialize a 2D table dp of size (m+1)*(n+1) with zeros, where m, n are lengths of the two strings.",
            "For i from 1..m and j from 1..n:",
            "If A[i-1] == B[j-1], set dp[i][j] = dp[i-1][j-1] + 1.",
            "Else dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
            "Result is dp[m][n], the length of LCS.",
            "Optionally, backtrack from dp[m][n] to reconstruct one LCS."
        ],
        pythonCode: `def lcs(a, b):\n      m, n = len(a), len(b)\n      dp = [[0]*(n+1) for _ in range(m+1)]\n      for i in range(1, m+1):\n          for j in range(1, n+1):\n              if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1\n              else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])\n      return dp[m][n]`,
        jsCode: `function lcs(a, b) {\n      const m = a.length, n = b.length;\n      const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));\n      for (let i = 1; i <= m; i++) {\n          for (let j = 1; j <= n; j++) {\n              if (a[i-1] === b[j-1]) dp[i][j] = dp[i-1][j-1] + 1;\n              else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);\n          }\n      }\n      return dp[m][n];\n  }`,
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
    "knapsack": {
        title: "0/1 Knapsack Problem",
        explanation: "0/1 Knapsack is a DP problem where you choose items with weight and value to maximize value without exceeding capacity. It uses a DP table dp[i][w] representing max value with first i items and capacity w.",
        funExplanation: "Imagine you're a hiker preparing for a trip. You have a knapsack with a strict weight limit. You also have a list of items (food, gear, etc.), each with its own weight and 'usefulness' value. For each item, you must decide: either take the whole item (1) or leave it behind (0) – you can't take half a tent! The 0/1 Knapsack problem (solved with Dynamic Programming) helps you choose the combination of items that gives the maximum total 'usefulness' without exceeding your knapsack's weight limit. It carefully considers every item and every possible weight capacity up to your limit.",
        flow: [
            "Create a DP table dp with dimensions (n+1) x (W+1), initialized to 0.",
            "For each item i (1..n) and capacity w (0..W):",
            "If weight[i] > w: dp[i][w] = dp[i-1][w].",
            "Else dp[i][w] = max(dp[i-1][w], value[i] + dp[i-1][w-weight[i]]).",
            "Return dp[n][W] as maximum value."
        ],
        pythonCode: `def knapsack(values, weights, W):\n      n = len(values)\n      dp = [[0]*(W+1) for _ in range(n+1)]\n      for i in range(1, n+1):\n          for w in range(W+1):\n              if weights[i-1] <= w:\n                  dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]])\n              else:\n                  dp[i][w] = dp[i-1][w]\n      return dp[n][W]`,
        jsCode: `function knapsack(values, weights, W) {\n      const n = values.length;\n      const dp = Array.from({length: n+1}, () => Array(W+1).fill(0));\n      for (let i = 1; i <= n; i++) {\n          for (let w = 0; w <= W; w++) {\n              if (weights[i-1] <= w) {\n                  dp[i][w] = Math.max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]]);\n              } else {\n                  dp[i][w] = dp[i-1][w];\n              }\n          }\n      }\n      return dp[n][W];\n  }`,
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
    "editDistance": {
        title: "Edit Distance (Levenshtein)",
        explanation: "Edit distance (Levenshtein distance) measures the minimum number of single-character edits (insertions, deletions, substitutions) required to change one string to another:contentReference[oaicite:65]{index=65}.",
        funExplanation: "Think of autocorrect on your phone. If you type 'sundayy' and it suggests 'sunday', the Edit Distance is 1 (delete 'y'). If you type 'saturday' and it needs to become 'sunday', that's more edits. Edit Distance counts the minimum number of single-letter changes (adding a letter, removing one, or swapping one for another) needed to transform one word into another. It's like asking, 'How many typos apart are these two words?'",
        flow: [
            "Initialize a DP matrix dist of size (m+1)*(n+1) where dist[i][j] is edit distance of first i chars of A to first j chars of B.",
            "Base cases: dist[i][0] = i, dist[0][j] = j.",
            "For i=1..m and j=1..n:",
            "If A[i-1]==B[j-1], cost = 0; else cost = 1.",
            "dist[i][j] = min(dist[i-1][j] + 1, dist[i][j-1] + 1, dist[i-1][j-1] + cost).",
            "Answer is dist[m][n]."
        ],
        pythonCode: `def edit_distance(a, b):\n      m, n = len(a), len(b)\n      dp = [[0]*(n+1) for _ in range(m+1)]\n      for i in range(m+1): dp[i][0] = i\n      for j in range(n+1): dp[0][j] = j\n      for i in range(1, m+1):\n          for j in range(1, n+1):\n              cost = 0 if a[i-1] == b[j-1] else 1\n              dp[i][j] = min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + cost)\n      return dp[m][n]`,
        jsCode: `function editDistance(a, b) {\n      const m = a.length, n = b.length;\n      const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));\n      for (let i = 0; i <= m; i++) dp[i][0] = i;\n      for (let j = 0; j <= n; j++) dp[0][j] = j;\n      for (let i = 1; i <= m; i++) {\n          for (let j = 1; j <= n; j++) {\n              const cost = a[i-1] === b[j-1] ? 0 : 1;\n              dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + cost);\n          }\n      }\n      return dp[m][n];\n  }`,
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
    "coinChange": {
        title: "Coin Change Problem",
        explanation: "Coin change problems can be: (1) count ways to make change, or (2) minimum coins to reach an amount. For minimum coins, DP uses coin denominations to build up solutions. For ways, DP counts combinations. Both run in O(N*amount) time.",
        funExplanation: "Imagine you're a cashier. The Coin Change problem has two main flavors:\n1. **Minimum Coins:** What's the fewest number of coins (e.g., pennies, nickels, dimes, quarters) you need to make a specific amount, like 37 cents? (Answer: 1 quarter, 1 dime, 2 pennies = 4 coins).\n2. **Number of Ways:** How many different combinations of coins can you use to make an amount, say 10 cents, using pennies, nickels, and dimes? (e.g., 10 pennies; or 2 nickels; or 1 nickel and 5 pennies; or 1 dime).\nDynamic Programming helps solve both by systematically building up solutions for smaller amounts first.",
        flow: [
            "For minimum coins: let dp[i] be min coins to make amount i; initialize dp[0]=0, others=∞.",
            "For each coin c: for each amount i from c..target: dp[i] = min(dp[i], 1 + dp[i-c]).",
            "Answer dp[target] (or -1 if unreachable).",
            "For combinations: let dp[i] be number of ways; dp[0]=1; for each coin, update dp[i] += dp[i-c]."
        ],
        pythonCode: `def coin_change(coins, target):\n      dp = [float('inf')] * (target+1)\n      dp[0] = 0\n      for c in coins:\n          for i in range(c, target+1):\n              dp[i] = min(dp[i], dp[i-c] + 1)\n      return dp[target] if dp[target] != float('inf') else -1`,
        jsCode: `function coinChange(coins, target) {\n      const dp = Array(target+1).fill(Infinity);\n      dp[0] = 0;\n      for (let c of coins) {\n          for (let i = c; i <= target; i++) {\n              dp[i] = Math.min(dp[i], dp[i-c] + 1);\n          }\n      }\n      return dp[target] === Infinity ? -1 : dp[target];\n  }`,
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
    "lis": {
        title: "Longest Increasing Subsequence (LIS)",
        explanation: "LIS finds a longest subsequence of increasing numbers in an array. A simple DP is O(n²), but a better solution uses patience sorting / tails with binary search to achieve O(n log n):contentReference[oaicite:66]{index=66}.",
        funExplanation: "Imagine looking at a stock's price chart over several days: [10, 9, 2, 5, 3, 7, 101, 18]. The Longest Increasing Subsequence is the longest 'uphill trend' you can find, even if the prices don't go up on consecutive days. You just need to pick out a sequence of prices from the original list that are always increasing, and you want that sequence to be as long as possible. For this example, [2, 5, 7, 101] is one such LIS of length 4. It's about finding the longest pattern of growth.",
        flow: [
            "DP approach (O(n²)): Let dp[i] = length of LIS ending at index i; dp[i] = 1 + max(dp[j]) for all j<i with arr[j]<arr[i]. Then answer is max dp[i].",
            "Optimized (O(n log n)): Maintain an array tails where tails[k] is the smallest tail of all increasing subsequences of length k+1. For each element, binary search in tails to place/update.",
            "Return length of tails."
        ],
        pythonCode: `# O(n log n) solution\n  import bisect\n  def LIS(arr):\n      tails = []\n      for x in arr:\n          idx = bisect.bisect_left(tails, x)\n          if idx == len(tails):\n              tails.append(x)\n          else:\n              tails[idx] = x\n      return len(tails)`,
        jsCode: `function LIS(arr) {\n      let tails = [];\n      for (let x of arr) {\n          let idx = tails.findIndex(y => y >= x);\n          if (idx === -1) tails.push(x);\n          else tails[idx] = x;\n      }\n      return tails.length;\n  }`,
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
    "kmp": {
        title: "Knuth–Morris–Pratt Algorithm",
        explanation: "KMP searches for occurrences of a pattern within a text by using a failure function (LPS) to skip re-evaluation of characters:contentReference[oaicite:68]{index=68}. It achieves O(n + m) time in the worst case.",
        funExplanation: "Imagine you're searching for a specific word, like 'PATTERN', in a very long book. A simple search might, if it fails after matching 'PATTE', start over from the next letter. KMP is smarter! Before searching, it studies the word 'PATTERN' to learn about its own internal repetitions (e.g., 'P' is also at the start). If it matches 'PATTE' in the book but the next letter is wrong, KMP uses its pre-knowledge to slide 'PATTERN' forward just enough, avoiding re-checking letters it already knows won't match, or cleverly reusing parts that might still match. It's like a detective that learns from near misses to search faster.",
        flow: [
            "Preprocess the pattern to compute the longest proper prefix which is also a suffix (LPS) array.",
            "Scan the text with two indices i (text), j (pattern).",
            "If text[i]==pattern[j], increment both. If j reaches pattern length, a match is found.",
            "On mismatch, set j = lps[j-1] (if j>0) else increment i, to skip re-comparing prefix.",
            "Continue until text is exhausted."
        ],
        pythonCode: `def computeLPS(pattern):\n      lps = [0]*len(pattern)\n      length = 0\n      i = 1\n      while i < len(pattern):\n          if pattern[i] == pattern[length]:\n              length += 1\n              lps[i] = length\n              i += 1\n          else:\n              if length != 0:\n                  length = lps[length-1]\n              else:\n                  lps[i] = 0\n                  i += 1\n      return lps\n  \n  def kmp_search(text, pattern):\n      lps = computeLPS(pattern)\n      i = j = 0\n      while i < len(text):\n          if text[i] == pattern[j]:\n              i += 1; j += 1\n              if j == len(pattern):\n                  print(f"Pattern found at index {i-j}")\n                  j = lps[j-1]\n          else:\n              if j != 0:\n                  j = lps[j-1]\n              else:\n                  i += 1`,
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
    "rabinKarp": {
        title: "Rabin–Karp Algorithm",
        explanation: "Rabin-Karp uses hashing to find a pattern in a text. It computes a rolling hash for substrings of the text and compares with the pattern's hash:contentReference[oaicite:70]{index=70}. If hashes match, it verifies characters to avoid collisions.",
        funExplanation: "Imagine searching for a specific sentence (pattern) in a long book (text). Instead of reading and comparing every single sentence, Rabin-Karp gives your target sentence a unique 'fingerprint' (a hash value, which is a number). Then, it slides a window across the book, calculating the fingerprint for each sentence-sized chunk. If a chunk's fingerprint matches your target's fingerprint, *then* it does a careful character-by-character comparison to be sure it's a real match (because sometimes different sentences might accidentally get the same fingerprint). It's often faster because comparing fingerprints (numbers) is quicker than comparing long strings of text.",
        flow: [
            "Compute hash of pattern and first window of text of the same length.",
            "Slide the window over text, updating hash in O(1) for each shift.",
            "When hash(text_substring) == hash(pattern), compare substrings character by character to confirm match.",
            "Collect match indices as needed."
        ],
        pythonCode: `def rabin_karp(text, pattern):\n      n, m = len(text), len(pattern)\n      hpat = hash(pattern)\n      for i in range(n-m+1):\n          if hash(text[i:i+m]) == hpat and text[i:i+m] == pattern:\n              print(f"Pattern found at index {i}")`,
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
    "zAlgorithm": {
        title: "Z-Algorithm",
        explanation: "The Z-algorithm processes a string to find pattern occurrences in linear time. It computes a Z-array where Z[i] is the length of the longest substring starting at i that matches the prefix:contentReference[oaicite:73]{index=73}. It can search a pattern in text by constructing a combined string.",
        funExplanation: "Imagine you have a long ribbon of text. The Z-Algorithm creates a special 'ruler' (called a Z-array) for this ribbon. For every point on the ribbon, this ruler tells you how long a piece of ribbon starting at *that point* matches the very beginning (prefix) of the entire ribbon. For example, if your ribbon is 'abracadabra', and you look at the 'a' at index 7, the Z-value there would be 4, because 'abra' (starting at index 7) matches the prefix 'abra'. This Z-array is surprisingly powerful for quickly finding all occurrences of a pattern within the text.",
        flow: [
            "Form a string S = pattern + '$' + text.",
            "Compute the Z-array for S: track a Z-box where substring matches prefix.",
            "For each position i in Z-array, if Z[i] == pattern length, a match is found at i - (pattern length + 1)."
        ],
        pythonCode: `def z_algorithm(s):\n      n = len(s)\n      z = [0]*n\n      l = r = 0\n      for i in range(1, n):\n          if i <= r:\n              z[i] = min(r - i + 1, z[i - l])\n          while i+z[i] < n and s[z[i]] == s[i+z[i]]:\n              z[i] += 1\n          if i+z[i]-1 > r:\n              l, r = i, i+z[i]-1\n      return z`,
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
    "suffixArrayTree": {
        title: "Suffix Array",
        explanation: "A suffix array is a sorted array of all suffixes of a given string:contentReference[oaicite:75]{index=75}. It is used for efficient substring search and various string problems by enabling binary search on suffixes.",
        funExplanation: "Imagine you have a word, say 'BANANA'. A Suffix Array is like creating an alphabetized index of all possible ways this word can end. First, list all endings (suffixes): 'BANANA', 'ANANA', 'NANA', 'ANA', 'NA', 'A'. Then, sort these alphabetically: 'A', 'ANA', 'ANANA', 'BANANA', 'NA', 'NANA'. The Suffix Array itself stores the *original starting positions* of these sorted suffixes. This sorted list lets you quickly find any substring (like 'ANA') using something like Binary Search. It's a powerful tool for text searching and analysis.",
        flow: [
            "Generate all suffixes of the string along with their starting indices.",
            "Sort the suffixes lexicographically.",
            "The suffix array is the list of starting indices in sorted suffix order.",
            "For pattern search, perform binary search on the suffix array."
        ],
        pythonCode: `def build_suffix_array(s):\n      return sorted(range(len(s)), key=lambda i: s[i:])`,
        jsCode: `// Building SA in naive way (for demonstration):\n  function buildSuffixArray(s) {\n      let arr = [];\n      for (let i = 0; i < s.length; i++) arr.push(i);\n      arr.sort((a,b) => s.slice(a).localeCompare(s.slice(b)));\n      return arr;\n  }`,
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
    "manacher": {
        title: "Manacher's Algorithm",
        explanation: "Manacher’s algorithm finds the longest palindromic substring in linear time. It transforms the string to avoid even/odd issues and maintains a current longest palindrome span to skip comparisons.",
        funExplanation: "Want to find the longest word or phrase that reads the same forwards and backwards (a palindrome like 'racecar' or 'madam') hidden inside a very long string of text, and do it super fast? Manacher's Algorithm is your go-to. It cleverly tweaks the input string (e.g., 'aba' becomes '#a#b#a#') to handle both odd ('aba') and even ('noon') length palindromes uniformly. Then, it intelligently expands outwards from potential centers, reusing information about already found palindromes to avoid redundant checks, achieving impressive linear time speed.",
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
    "stringCompression": {
        title: "String Compression",
        explanation: "String compression algorithms reduce the size of data. A simple example is run-length encoding (RLE), which replaces runs of repeated characters with a count and character.",
        funExplanation: "Imagine you're texting and want to save characters. Instead of typing 'AAAAABBBCCDAA', you could use Run-Length Encoding (RLE) to shorten it to something like 'A5B3C2D1A2'. It works by finding 'runs' of repeated characters and replacing them with the character itself followed by the count of its repetition. It's a basic way to make strings smaller, especially if they have lots of consecutive identical characters.",
        flow: [
            "Initialize an empty result string and count=1.",
            "Iterate through string chars; if current char is same as previous, increment count.",
            "Else, append previous char and count to result (if count>1) or char alone, and reset count=1.",
            "At end, append last char and count.",
            "For example, 'aaabbc' → 'a3b2c'."
        ],
        pythonCode: `def rle_encode(s):\n      if not s: return ""\n      res = []\n      count = 1\n      prev = s[0]\n      for c in s[1:]:\n          if c == prev: count += 1\n          else:\n              res.append(prev + (str(count) if count>1 else ""))\n              prev = c; count = 1\n      res.append(prev + (str(count) if count>1 else ""))\n      return ''.join(res)`,
        jsCode: `function rleEncode(s) {\n      if (!s) return '';\n      let res = '';\n      let count = 1;\n      for (let i = 1; i <= s.length; i++) {\n          if (s[i] === s[i-1]) count++;\n          else {\n              res += s[i-1] + (count > 1 ? count : '');\n              count = 1;\n          }\n      }\n      return res;\n  }`,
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
    "unionFindDS": {
        title: "Union-Find (Disjoint Set)",
        explanation: "Union-Find (Disjoint Set) keeps track of a set of elements partitioned into disjoint sets. It supports find (determine which set an element is in) and union (merge two sets) operations efficiently:contentReference[oaicite:79]{index=79}.",
        funExplanation: "Imagine you have a bunch of people, and you want to keep track of different groups or 'clubs' they belong to, where no person can be in more than one club. Initially, everyone is in their own club of one person.\n- The 'Union' operation is like merging two clubs: if person A is in Club X and person B is in Club Y, 'Union(A, B)' makes everyone from Club X and Club Y now part of one larger club.\n- The 'Find' operation for person A tells you which main club A belongs to.\nUnion-Find is super efficient at these operations, making it great for problems like figuring out if two points in a network are connected or not.",
        flow: [
            "Initialize each element as a separate set (parent pointer to itself, rank/size heuristics).",
            "Find(x): follow parent pointers to find the representative (with path compression).",
            "Union(x,y): find roots of x and y; if different, make one root point to the other (by rank or size).",
            "This structure ensures near-constant amortized time for operations."
        ],
        pythonCode: `class UnionFind:\n      def __init__(self, n):\n          self.parent = list(range(n))\n          self.rank = [0]*n\n      def find(self, x):\n          if self.parent[x] != x:\n              self.parent[x] = self.find(self.parent[x])\n          return self.parent[x]\n      def union(self, x, y):\n          rx, ry = self.find(x), self.find(y)\n          if rx != ry:\n              if self.rank[rx] < self.rank[ry]: rx, ry = ry, rx\n              self.parent[ry] = rx\n              if self.rank[rx] == self.rank[ry]: self.rank[rx] += 1`,
        jsCode: `class UnionFind {\n      constructor(n) { this.parent = [...Array(n).keys()]; this.rank = Array(n).fill(0); }\n      find(x) {\n          if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);\n          return this.parent[x];\n      }\n      union(x, y) {\n          let rx = this.find(x), ry = this.find(y);\n          if (rx === ry) return;\n          if (this.rank[rx] < this.rank[ry]) [rx, ry] = [ry, rx];\n          this.parent[ry] = rx;\n          if (this.rank[rx] === this.rank[ry]) this.rank[rx]++;\n      }\n  }`,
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
    "segmentTree": {
        title: "Segment Tree",
        explanation: "A segment tree is a binary tree structure that enables efficient range query and update on an array:contentReference[oaicite:82]{index=82}. Each node stores aggregate information (like sum or min) for a segment of the array.",
        funExplanation: "Imagine you have a long list of numbers, like daily sales figures for a year. A Segment Tree is like a hierarchical summary of this list. At the top, you have the total sales for the whole year. Below that, two nodes might store sales for the first six months and the last six months. Further down, you'd have monthly totals, then weekly, etc., down to individual daily sales at the bottom. This structure lets you very quickly find out the total sales for any given range (e.g., 'sales from March 10th to July 22nd') or update a single day's sales figure and have all the relevant totals (weekly, monthly, yearly) update efficiently.",
        flow: [
            "Build: recursively divide the array into halves; each leaf represents one element, each internal node aggregates its children.",
            "Query: for a range [L,R], traverse the tree, collecting relevant node values.",
            "Update: change an element’s value and update its ancestors’ aggregates.",
            "For example, a range-sum segment tree."
        ],
        pythonCode: `# Example: Building a sum segment tree\n  class SegmentTree:\n      def __init__(self, arr):\n          self.n = len(arr)\n          self.tree = [0] * (4*self.n)\n          self._build(arr, 1, 0, self.n-1)\n      def _build(self, arr, idx, l, r):\n          if l == r:\n              self.tree[idx] = arr[l]\n          else:\n              mid = (l+r)//2\n              self._build(arr, idx*2, l, mid)\n              self._build(arr, idx*2+1, mid+1, r)\n              self.tree[idx] = self.tree[idx*2] + self.tree[idx*2+1]`,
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
    "fenwickTree": {
        title: "Fenwick Tree",
        explanation: "A Fenwick Tree (BIT) is a structure that provides efficient prefix-sum queries and point updates in O(log n) time, using an array-based tree of cumulative frequencies:contentReference[oaicite:85]{index=85}.",
        funExplanation: "A Fenwick Tree (also known as a Binary Indexed Tree or BIT) is like a super-fast calculator for lists of numbers. If you have a list [1, 5, 2, 8, 3], it can instantly tell you the sum of the first 'k' numbers (e.g., sum of first 3 is 1+5+2=8). If you then change a number in the list (say, the 2 becomes a 6), the Fenwick Tree updates its internal magic very quickly so it's ready for the next sum query. It's particularly good for 'prefix sums' (sum from the start up to a point) and single updates.",
        flow: [
            "Initialize an array 'bit' of size n+1 with zeros.",
            "Update at index i: for j = i+1; j <= n; j += j & -j, add value.",
            "Query prefix sum up to index i: sum = 0; for j = i+1; j > 0; j -= j & -j, add bit[j].",
            "Use bitwise least significant one (j&-j) to traverse tree."
        ],
        pythonCode: `class FenwickTree:\n      def __init__(self, n): self.bit = [0]*(n+1)\n      def update(self, i, delta):\n          i += 1\n          while i < len(self.bit):\n              self.bit[i] += delta\n              i += i & -i\n      def query(self, i):\n          s = 0; i += 1\n          while i > 0:\n              s += self.bit[i]\n              i -= i & -i\n          return s`
    },
    "slidingWindow": {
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
    "lruCache": {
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
    "bloomFilter": {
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

}
