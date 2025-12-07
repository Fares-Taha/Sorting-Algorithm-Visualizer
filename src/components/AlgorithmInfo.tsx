import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SortingAlgorithm } from '@/types/sorting';
import { Clock, Zap, Database, Info } from 'lucide-react';

interface AlgorithmInfoProps {
  algorithm: SortingAlgorithm;
}

const algorithmDetails = {
  bubble: {
    name: 'Bubble Sort',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    stable: true,
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. Simple but inefficient for large lists.',
    bestFor: 'Educational purposes, nearly sorted data',
    notGoodFor: 'Large datasets, performance-critical applications',
  },
  selection: {
    name: 'Selection Sort',
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    stable: false,
    description: 'Divides the array into sorted and unsorted regions. Repeatedly selects the smallest element from unsorted region and moves it to sorted region. Minimizes swaps.',
    bestFor: 'Small datasets, when memory writes are costly',
    notGoodFor: 'Large datasets, when stability is required',
  },
  insertion: {
    name: 'Insertion Sort',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    stable: true,
    description: 'Builds the final sorted array one item at a time. Very efficient for small data sets and nearly sorted arrays. Often used in hybrid algorithms.',
    bestFor: 'Small datasets, nearly sorted data, online sorting',
    notGoodFor: 'Large random datasets',
  },
  merge: {
    name: 'Merge Sort',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(n)',
    stable: true,
    description: 'Divide and conquer algorithm that divides the array into halves, recursively sorts them, and merges. Guarantees O(n log n) performance but requires extra space.',
    bestFor: 'Large datasets, linked lists, when stability is required',
    notGoodFor: 'Memory-constrained environments',
  },
  quick: {
    name: 'Quick Sort',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(log n)',
    stable: false,
    description: 'Picks a pivot element and partitions the array around it. Elements smaller than pivot go left, larger go right. Very efficient in practice with good pivot selection.',
    bestFor: 'Large datasets, average case performance, in-place sorting',
    notGoodFor: 'Worst-case guarantees, when stability is required',
  },
  heap: {
    name: 'Heap Sort',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(1)',
    stable: false,
    description: 'Builds a max heap from the array, then repeatedly extracts the maximum element. Combines efficient sorting with in-place operation. Not cache-friendly.',
    bestFor: 'Large datasets, guaranteed O(n log n), memory-constrained',
    notGoodFor: 'When stability is required, cache performance matters',
  },
};

export const AlgorithmInfo = ({ algorithm }: AlgorithmInfoProps) => {
  const info = algorithmDetails[algorithm];

  return (
    <Card className="bg-card/50 backdrop-blur border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl flex items-center gap-2">
          <Info className="h-5 w-5 text-primary" />
          {info.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Time Complexity */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <h4 className="text-sm font-semibold text-foreground">Time Complexity</h4>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-secondary/50 p-2 rounded">
              <p className="text-muted-foreground">Best</p>
              <p className="font-mono font-semibold text-sorted">{info.timeComplexity.best}</p>
            </div>
            <div className="bg-secondary/50 p-2 rounded">
              <p className="text-muted-foreground">Average</p>
              <p className="font-mono font-semibold text-comparing">{info.timeComplexity.average}</p>
            </div>
            <div className="bg-secondary/50 p-2 rounded">
              <p className="text-muted-foreground">Worst</p>
              <p className="font-mono font-semibold text-swapping">{info.timeComplexity.worst}</p>
            </div>
          </div>
        </div>

        {/* Space Complexity & Properties */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-secondary/50 p-2 rounded">
            <div className="flex items-center gap-2 mb-1">
              <Database className="h-3 w-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Space</p>
            </div>
            <p className="font-mono text-sm font-semibold text-primary">{info.spaceComplexity}</p>
          </div>
          <div className="bg-secondary/50 p-2 rounded">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="h-3 w-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Stable</p>
            </div>
            <p className={`text-sm font-semibold ${info.stable ? 'text-sorted' : 'text-swapping'}`}>
              {info.stable ? 'Yes' : 'No'}
            </p>
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {info.description}
          </p>
        </div>

        {/* Best For / Not Good For */}
        <div className="space-y-2 text-xs">
          <div className="bg-sorted/10 border border-sorted/20 p-2 rounded">
            <p className="font-semibold text-sorted mb-1">✓ Best for:</p>
            <p className="text-muted-foreground">{info.bestFor}</p>
          </div>
          <div className="bg-swapping/10 border border-swapping/20 p-2 rounded">
            <p className="font-semibold text-swapping mb-1">✗ Not good for:</p>
            <p className="text-muted-foreground">{info.notGoodFor}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
