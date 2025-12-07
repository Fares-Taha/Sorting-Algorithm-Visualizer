import { ArrayBar, SortingStep } from '@/types/sorting';

/**
 * Selection Sort Algorithm
 * 
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 * 
 * Description:
 * Divides the array into sorted and unsorted regions. Repeatedly selects the
 * smallest element from the unsorted region and moves it to the end of the
 * sorted region. Minimizes the number of swaps compared to bubble sort.
 */
export function* selectionSort(array: number[]): Generator<SortingStep> {
  const arr: ArrayBar[] = array.map(value => ({ value, state: 'default' }));
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    arr[minIndex].state = 'pivot';

    yield {
      array: [...arr],
      pivotIndex: minIndex,
      description: `Starting pass ${i + 1}: Looking for minimum element in unsorted region`,
    };

    // Find the minimum element in the unsorted region
    for (let j = i + 1; j < n; j++) {
      arr[j].state = 'comparing';

      yield {
        array: [...arr],
        comparingIndices: [minIndex, j],
        description: `Comparing current minimum ${arr[minIndex].value} with ${arr[j].value}`,
      };

      // Update minimum if we found a smaller element
      if (arr[j].value < arr[minIndex].value) {
        arr[minIndex].state = 'default';
        minIndex = j;
        arr[minIndex].state = 'pivot';

        yield {
          array: [...arr],
          pivotIndex: minIndex,
          description: `Found new minimum: ${arr[minIndex].value} at position ${minIndex}`,
        };
      } else {
        arr[j].state = 'default';
      }
    }

    // Swap the minimum element with the first unsorted element
    if (minIndex !== i) {
      arr[i].state = 'swapping';
      arr[minIndex].state = 'swapping';

      yield {
        array: [...arr],
        swappingIndices: [i, minIndex],
        description: `Swapping ${arr[i].value} at position ${i} with minimum ${arr[minIndex].value} at position ${minIndex}`,
      };

      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }

    // Mark the element as sorted
    arr[i].state = 'sorted';

    yield {
      array: [...arr],
      sortedIndices: [i],
      description: `Element ${arr[i].value} is now in its final sorted position`,
    };
  }

  // Mark the last element as sorted
  arr[n - 1].state = 'sorted';

  yield {
    array: [...arr],
    sortedIndices: [n - 1],
    description: 'Selection Sort complete! All elements are sorted.',
  };
}
