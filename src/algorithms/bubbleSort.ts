import { ArrayBar, SortingStep } from '@/types/sorting';

/**
 * Bubble Sort Algorithm
 * 
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 * 
 * Description:
 * Repeatedly steps through the list, compares adjacent elements and swaps them
 * if they are in the wrong order. The pass through the list is repeated until
 * the list is sorted. Larger elements "bubble" to the end.
 */
export function* bubbleSort(array: number[]): Generator<SortingStep> {
  const arr: ArrayBar[] = array.map(value => ({ value, state: 'default' }));
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    // Inner loop: compare adjacent elements
    for (let j = 0; j < n - i - 1; j++) {
      // Mark elements being compared
      arr[j].state = 'comparing';
      arr[j + 1].state = 'comparing';

      yield {
        array: [...arr],
        comparingIndices: [j, j + 1],
        description: `Comparing elements at positions ${j} (value: ${arr[j].value}) and ${j + 1} (value: ${arr[j + 1].value})`,
      };

      // Swap if elements are in wrong order
      if (arr[j].value > arr[j + 1].value) {
        arr[j].state = 'swapping';
        arr[j + 1].state = 'swapping';

        yield {
          array: [...arr],
          swappingIndices: [j, j + 1],
          description: `Swapping ${arr[j].value} and ${arr[j + 1].value}`,
        };

        // Perform swap
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }

      // Reset states
      arr[j].state = 'default';
      arr[j + 1].state = 'default';
    }

    // Mark the last element of this pass as sorted
    arr[n - i - 1].state = 'sorted';

    yield {
      array: [...arr],
      sortedIndices: [n - i - 1],
      description: `Element ${arr[n - i - 1].value} is now in its final sorted position`,
    };

    // If no swaps occurred, array is sorted
    if (!swapped) {
      // Mark all remaining unsorted elements as sorted
      for (let k = 0; k < n - i - 1; k++) {
        arr[k].state = 'sorted';
      }
      break;
    }
  }

  // Ensure all elements are marked as sorted
  arr.forEach(bar => bar.state = 'sorted');

  yield {
    array: [...arr],
    description: 'Bubble Sort complete! All elements are sorted.',
  };
}
