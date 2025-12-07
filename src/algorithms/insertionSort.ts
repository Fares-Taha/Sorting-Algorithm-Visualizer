import { ArrayBar, SortingStep } from '@/types/sorting';

/**
 * Insertion Sort Algorithm
 * 
 * Time Complexity: O(n²) worst case, O(n) best case
 * Space Complexity: O(1)
 * 
 * Description:
 * Builds the final sorted array one item at a time. Takes each element from
 * the unsorted region and inserts it into its correct position in the sorted
 * region. Efficient for small data sets and nearly sorted arrays.
 */
export function* insertionSort(array: number[]): Generator<SortingStep> {
  const arr: ArrayBar[] = array.map(value => ({ value, state: 'default' }));
  const n = arr.length;

  // First element is considered sorted
  arr[0].state = 'sorted';

  yield {
    array: [...arr],
    sortedIndices: [0],
    description: 'First element is considered sorted',
  };

  // Iterate through unsorted elements
  for (let i = 1; i < n; i++) {
    const key = arr[i].value;
    arr[i].state = 'pivot';

    yield {
      array: [...arr],
      pivotIndex: i,
      description: `Selecting element ${key} at position ${i} to insert into sorted region`,
    };

    let j = i - 1;

    // Shift elements in sorted region to make space for key
    while (j >= 0) {
      arr[j].state = 'comparing';
      arr[j + 1].state = 'comparing';

      yield {
        array: [...arr],
        comparingIndices: [j, j + 1],
        description: `Comparing ${key} with ${arr[j].value} at position ${j}`,
      };

      if (arr[j].value > key) {
        // Shift element to the right
        arr[j + 1] = { value: arr[j].value, state: 'swapping' };

        yield {
          array: [...arr],
          swappingIndices: [j, j + 1],
          description: `Shifting ${arr[j].value} one position to the right`,
        };

        arr[j].state = 'sorted';
        arr[j + 1].state = 'sorted';
        j--;
      } else {
        // Found the correct position
        arr[j].state = 'sorted';
        break;
      }
    }

    // Insert the key at its correct position
    arr[j + 1] = { value: key, state: 'sorted' };

    yield {
      array: [...arr],
      sortedIndices: [j + 1],
      description: `Inserted ${key} at position ${j + 1}`,
    };

    // Mark all elements up to i as sorted
    for (let k = 0; k <= i; k++) {
      arr[k].state = 'sorted';
    }

    yield {
      array: [...arr],
      description: `Sorted region now contains ${i + 1} elements`,
    };
  }

  yield {
    array: [...arr],
    description: 'Insertion Sort complete! All elements are sorted.',
  };
}
