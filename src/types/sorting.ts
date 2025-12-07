/**
 * Represents the state of an array element during sorting visualization
 */
export type BarState = 'default' | 'comparing' | 'swapping' | 'sorted' | 'pivot';

/**
 * Represents a single element in the sorting array with its visualization state
 */
export interface ArrayBar {
  value: number;
  state: BarState;
}

/**
 * Available sorting algorithms
 */
export type SortingAlgorithm = 
  | 'bubble' 
  | 'selection' 
  | 'insertion' 
  | 'merge' 
  | 'quick' 
  | 'heap';

/**
 * Statistics tracked during sorting
 */
export interface SortingStats {
  comparisons: number;
  swaps: number;
  arrayAccesses: number;
}

/**
 * Single step in the sorting animation
 */
export interface SortingStep {
  array: ArrayBar[];
  comparingIndices?: number[];
  swappingIndices?: number[];
  sortedIndices?: number[];
  pivotIndex?: number;
  description: string;
}
