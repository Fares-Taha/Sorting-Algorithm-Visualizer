import { ArrayBar, SortingStep } from '@/types/sorting';

/**
 * Quick Sort Algorithm
 * 
 * Time Complexity: O(n log n) average, O(n²) worst case
 * Space Complexity: O(log n)
 * 
 * Description:
 * Divide and conquer algorithm that picks a pivot element and partitions
 * the array around it. Elements smaller than pivot go to the left, larger
 * go to the right. Recursively applies to sub-arrays. Very efficient in practice.
 */
export function* quickSort(array: number[]): Generator<SortingStep> {
  const arr: ArrayBar[] = array.map(value => ({ value, state: 'default' }));
  
  yield* quickSortHelper(arr, 0, arr.length - 1);

  // Mark all as sorted
  arr.forEach(bar => bar.state = 'sorted');
  
  yield {
    array: [...arr],
    description: 'Quick Sort complete! All elements are sorted.',
  };
}

function* quickSortHelper(
  arr: ArrayBar[],
  low: number,
  high: number
): Generator<SortingStep> {
  if (low < high) {
    // Partition the array and get pivot index
    const pivotIndex = yield* partition(arr, low, high);

    // Recursively sort elements before and after partition
    yield* quickSortHelper(arr, low, pivotIndex - 1);
    yield* quickSortHelper(arr, pivotIndex + 1, high);
  } else if (low === high) {
    // Single element is already sorted
    arr[low].state = 'sorted';
    yield {
      array: [...arr],
      sortedIndices: [low],
      description: `Single element ${arr[low].value} at position ${low} is sorted`,
    };
  }
}

function* partition(
  arr: ArrayBar[],
  low: number,
  high: number
): Generator<SortingStep, number> {
  // Choose the rightmost element as pivot
  const pivot = arr[high].value;
  arr[high].state = 'pivot';

  yield {
    array: [...arr],
    pivotIndex: high,
    description: `Selected pivot: ${pivot} at position ${high}`,
  };

  // Index of smaller element (indicates position where pivot will be placed)
  let i = low - 1;

  // Compare each element with pivot
  for (let j = low; j < high; j++) {
    arr[j].state = 'comparing';

    yield {
      array: [...arr],
      comparingIndices: [j, high],
      description: `Comparing ${arr[j].value} with pivot ${pivot}`,
    };

    // If current element is smaller than pivot
    if (arr[j].value < pivot) {
      i++;

      // Swap elements
      if (i !== j) {
        arr[i].state = 'swapping';
        arr[j].state = 'swapping';

        yield {
          array: [...arr],
          swappingIndices: [i, j],
          description: `Swapping ${arr[i].value} and ${arr[j].value} (both smaller than pivot)`,
        };

        [arr[i], arr[j]] = [arr[j], arr[i]];
      }

      arr[i].state = 'default';
      arr[j].state = 'default';
    } else {
      arr[j].state = 'default';
    }
  }

  // Place pivot in its correct position
  const pivotPos = i + 1;
  
  if (pivotPos !== high) {
    arr[pivotPos].state = 'swapping';
    arr[high].state = 'swapping';

    yield {
      array: [...arr],
      swappingIndices: [pivotPos, high],
      description: `Placing pivot ${pivot} at its final position ${pivotPos}`,
    };

    [arr[pivotPos], arr[high]] = [arr[high], arr[pivotPos]];
  }

  arr[pivotPos].state = 'sorted';

  yield {
    array: [...arr],
    sortedIndices: [pivotPos],
    description: `Pivot ${pivot} is now in its final sorted position ${pivotPos}`,
  };

  // Reset states
  for (let k = low; k <= high; k++) {
    if (arr[k].state !== 'sorted') {
      arr[k].state = 'default';
    }
  }

  return pivotPos;
}
