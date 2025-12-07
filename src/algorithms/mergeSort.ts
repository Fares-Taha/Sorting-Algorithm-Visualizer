import { ArrayBar, SortingStep } from '@/types/sorting';

/**
 * Merge Sort Algorithm
 * 
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 * 
 * Description:
 * Divide and conquer algorithm that divides the array into two halves,
 * recursively sorts them, and then merges the sorted halves. Guarantees
 * O(n log n) performance but requires additional space.
 */
export function* mergeSort(array: number[]): Generator<SortingStep> {
  const arr: ArrayBar[] = array.map(value => ({ value, state: 'default' }));
  
  yield* mergeSortHelper(arr, 0, arr.length - 1);

  // Mark all as sorted
  arr.forEach(bar => bar.state = 'sorted');
  
  yield {
    array: [...arr],
    description: 'Merge Sort complete! All elements are sorted.',
  };
}

function* mergeSortHelper(
  arr: ArrayBar[],
  left: number,
  right: number
): Generator<SortingStep> {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  // Highlight the region being divided
  for (let i = left; i <= right; i++) {
    arr[i].state = 'comparing';
  }

  yield {
    array: [...arr],
    comparingIndices: Array.from({ length: right - left + 1 }, (_, i) => left + i),
    description: `Dividing array segment [${left}..${right}] at midpoint ${mid}`,
  };

  // Reset states
  for (let i = left; i <= right; i++) {
    arr[i].state = 'default';
  }

  // Recursively sort left half
  yield* mergeSortHelper(arr, left, mid);

  // Recursively sort right half
  yield* mergeSortHelper(arr, mid + 1, right);

  // Merge the sorted halves
  yield* merge(arr, left, mid, right);
}

function* merge(
  arr: ArrayBar[],
  left: number,
  mid: number,
  right: number
): Generator<SortingStep> {
  // Create temporary arrays
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);

  // Highlight the regions being merged
  for (let i = left; i <= right; i++) {
    arr[i].state = 'pivot';
  }

  yield {
    array: [...arr],
    description: `Merging sorted segments [${left}..${mid}] and [${mid + 1}..${right}]`,
  };

  let i = 0;
  let j = 0;
  let k = left;

  // Merge the temporary arrays back
  while (i < leftArr.length && j < rightArr.length) {
    arr[k].state = 'comparing';

    yield {
      array: [...arr],
      comparingIndices: [k],
      description: `Comparing ${leftArr[i].value} and ${rightArr[j].value}`,
    };

    if (leftArr[i].value <= rightArr[j].value) {
      arr[k] = { value: leftArr[i].value, state: 'swapping' };
      
      yield {
        array: [...arr],
        swappingIndices: [k],
        description: `Placing ${leftArr[i].value} at position ${k}`,
      };
      
      i++;
    } else {
      arr[k] = { value: rightArr[j].value, state: 'swapping' };
      
      yield {
        array: [...arr],
        swappingIndices: [k],
        description: `Placing ${rightArr[j].value} at position ${k}`,
      };
      
      j++;
    }

    arr[k].state = 'sorted';
    k++;
  }

  // Copy remaining elements from left array
  while (i < leftArr.length) {
    arr[k] = { value: leftArr[i].value, state: 'swapping' };
    
    yield {
      array: [...arr],
      swappingIndices: [k],
      description: `Placing remaining element ${leftArr[i].value} at position ${k}`,
    };
    
    arr[k].state = 'sorted';
    i++;
    k++;
  }

  // Copy remaining elements from right array
  while (j < rightArr.length) {
    arr[k] = { value: rightArr[j].value, state: 'swapping' };
    
    yield {
      array: [...arr],
      swappingIndices: [k],
      description: `Placing remaining element ${rightArr[j].value} at position ${k}`,
    };
    
    arr[k].state = 'sorted';
    j++;
    k++;
  }

  // Reset states for the merged region
  for (let i = left; i <= right; i++) {
    arr[i].state = 'default';
  }

  yield {
    array: [...arr],
    description: `Merged segment [${left}..${right}] is now sorted`,
  };
}
