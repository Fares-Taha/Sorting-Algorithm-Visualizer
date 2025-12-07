import { ArrayBar, SortingStep } from '@/types/sorting';

/**
 * Heap Sort Algorithm
 * 
 * Time Complexity: O(n log n)
 * Space Complexity: O(1)
 * 
 * Description:
 * Builds a max heap from the array, then repeatedly extracts the maximum
 * element and rebuilds the heap. Combines the efficient sorting of merge sort
 * with the space efficiency of insertion sort. In-place sorting algorithm.
 */
export function* heapSort(array: number[]): Generator<SortingStep> {
  const arr: ArrayBar[] = array.map(value => ({ value, state: 'default' }));
  const n = arr.length;

  // Build max heap
  yield {
    array: [...arr],
    description: 'Building max heap from the array',
  };

  // Start from last non-leaf node and heapify each node
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(arr, n, i);
  }

  yield {
    array: [...arr],
    description: 'Max heap built successfully! Largest element is at the root.',
  };

  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    // Mark the root (maximum element) as pivot
    arr[0].state = 'pivot';
    arr[i].state = 'swapping';

    yield {
      array: [...arr],
      swappingIndices: [0, i],
      description: `Moving maximum element ${arr[0].value} to position ${i}`,
    };

    // Move current root (maximum) to end
    [arr[0], arr[i]] = [arr[i], arr[0]];

    // Mark as sorted
    arr[i].state = 'sorted';

    yield {
      array: [...arr],
      sortedIndices: [i],
      description: `Element ${arr[i].value} is now in its final sorted position`,
    };

    // Reset root state
    arr[0].state = 'default';

    // Heapify the reduced heap
    yield* heapify(arr, i, 0);
  }

  // Mark the last element as sorted
  arr[0].state = 'sorted';

  yield {
    array: [...arr],
    sortedIndices: [0],
    description: 'Heap Sort complete! All elements are sorted.',
  };
}

/**
 * Heapify a subtree rooted at index i
 * @param arr - The array to heapify
 * @param n - Size of heap
 * @param i - Root index of subtree
 */
function* heapify(
  arr: ArrayBar[],
  n: number,
  i: number
): Generator<SortingStep> {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  // Mark the current node as pivot
  arr[i].state = 'pivot';

  yield {
    array: [...arr],
    pivotIndex: i,
    description: `Heapifying subtree rooted at index ${i} (value: ${arr[i].value})`,
  };

  // Check if left child exists and is greater than root
  if (left < n) {
    arr[left].state = 'comparing';

    yield {
      array: [...arr],
      comparingIndices: [i, left],
      description: `Comparing root ${arr[i].value} with left child ${arr[left].value}`,
    };

    if (arr[left].value > arr[largest].value) {
      largest = left;
      
      yield {
        array: [...arr],
        description: `Left child ${arr[left].value} is larger than root`,
      };
    }

    arr[left].state = 'default';
  }

  // Check if right child exists and is greater than largest so far
  if (right < n) {
    arr[right].state = 'comparing';

    yield {
      array: [...arr],
      comparingIndices: [largest, right],
      description: `Comparing current largest ${arr[largest].value} with right child ${arr[right].value}`,
    };

    if (arr[right].value > arr[largest].value) {
      largest = right;
      
      yield {
        array: [...arr],
        description: `Right child ${arr[right].value} is the largest`,
      };
    }

    arr[right].state = 'default';
  }

  // If largest is not root, swap and continue heapifying
  if (largest !== i) {
    arr[i].state = 'swapping';
    arr[largest].state = 'swapping';

    yield {
      array: [...arr],
      swappingIndices: [i, largest],
      description: `Swapping ${arr[i].value} with ${arr[largest].value} to maintain heap property`,
    };

    [arr[i], arr[largest]] = [arr[largest], arr[i]];

    // Reset states
    arr[i].state = 'default';
    arr[largest].state = 'default';

    // Recursively heapify the affected subtree
    yield* heapify(arr, n, largest);
  } else {
    arr[i].state = 'default';
    
    yield {
      array: [...arr],
      description: `Subtree rooted at index ${i} satisfies heap property`,
    };
  }
}
