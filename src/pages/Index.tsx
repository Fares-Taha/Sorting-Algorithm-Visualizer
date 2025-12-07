import { useState, useEffect, useRef } from 'react';
import { ArrayVisualizer } from '@/components/ArrayVisualizer';
import { ControlPanel } from '@/components/ControlPanel';
import { StatsPanel } from '@/components/StatsPanel';
import { AlgorithmInfo } from '@/components/AlgorithmInfo';
import { ArrayBar, SortingAlgorithm, SortingStep } from '@/types/sorting';
import { bubbleSort } from '@/algorithms/bubbleSort';
import { selectionSort } from '@/algorithms/selectionSort';
import { insertionSort } from '@/algorithms/insertionSort';
import { mergeSort } from '@/algorithms/mergeSort';
import { quickSort } from '@/algorithms/quickSort';
import { heapSort } from '@/algorithms/heapSort';
import { useToast } from '@/hooks/use-toast';
import { soundManager } from '@/utils/sounds';

const Index = () => {
  const { toast } = useToast();
  
  // State management
  const [arraySize, setArraySize] = useState(30);
  const [array, setArray] = useState<ArrayBar[]>([]);
  const [algorithm, setAlgorithm] = useState<SortingAlgorithm>('bubble');
  const [speed, setSpeed] = useState(2);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSorting, setIsSorting] = useState(false);
  
  // Statistics
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [arrayAccesses, setArrayAccesses] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  // Refs for sorting control
  const sortingGeneratorRef = useRef<Generator<SortingStep> | null>(null);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const stepsHistoryRef = useRef<SortingStep[]>([]);
  const currentStepIndexRef = useRef<number>(-1);

  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Generate random array
  const generateArray = (size: number = arraySize) => {
    const newArray: ArrayBar[] = Array.from({ length: size }, () => ({
      value: Math.floor(Math.random() * 100) + 10,
      state: 'default' as const,
    }));
    setArray(newArray);
    resetStats();
    setIsPlaying(false);
    setIsSorting(false);
    sortingGeneratorRef.current = null;
    
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
  };

  // Initialize array on mount and set up sound manager
  useEffect(() => {
    generateArray();
    soundManager.setEnabled(soundEnabled);
  }, []);

  // Update sound manager when sound setting changes
  useEffect(() => {
    soundManager.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Reset statistics
  const resetStats = () => {
    setComparisons(0);
    setSwaps(0);
    setArrayAccesses(0);
    setCurrentStep('');
  };

  // Get sorting algorithm generator
  const getSortingGenerator = (algo: SortingAlgorithm, arr: number[]) => {
    switch (algo) {
      case 'bubble':
        return bubbleSort(arr);
      case 'selection':
        return selectionSort(arr);
      case 'insertion':
        return insertionSort(arr);
      case 'merge':
        return mergeSort(arr);
      case 'quick':
        return quickSort(arr);
      case 'heap':
        return heapSort(arr);
      default:
        return bubbleSort(arr);
    }
  };

  // Execute one step of the sorting algorithm
  const executeStep = () => {
    if (!sortingGeneratorRef.current) return;

    const result = sortingGeneratorRef.current.next();

    if (result.done) {
      setIsPlaying(false);
      setIsSorting(false);
      soundManager.playComplete();
      toast({
        title: 'Sorting Complete!',
        description: `${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} sort finished successfully.`,
      });
      return;
    }

    const step: SortingStep = result.value;
    
    // Store step in history
    stepsHistoryRef.current.push(step);
    currentStepIndexRef.current = stepsHistoryRef.current.length - 1;
    
    // Update array visualization
    setArray(step.array);
    setCurrentStep(step.description);

    // Play appropriate sounds
    if (step.comparingIndices && step.comparingIndices.length >= 2) {
      const val1 = step.array[step.comparingIndices[0]].value;
      const val2 = step.array[step.comparingIndices[1]].value;
      soundManager.playCompare(val1, val2);
      setComparisons(prev => prev + 1);
      setArrayAccesses(prev => prev + step.comparingIndices!.length);
    }
    if (step.swappingIndices && step.swappingIndices.length >= 2) {
      const val1 = step.array[step.swappingIndices[0]].value;
      const val2 = step.array[step.swappingIndices[1]].value;
      soundManager.playSwap(val1, val2);
      setSwaps(prev => prev + 1);
      setArrayAccesses(prev => prev + step.swappingIndices!.length * 2);
    }
    if (step.sortedIndices && step.sortedIndices.length > 0) {
      const val = step.array[step.sortedIndices[0]].value;
      soundManager.playSorted(val);
    }
    if (step.pivotIndex !== undefined) {
      const val = step.array[step.pivotIndex].value;
      soundManager.playPivot(val);
    }

    // Schedule next step if playing
    if (isPlaying) {
      const delay = 1000 / speed;
      animationTimeoutRef.current = setTimeout(executeStep, delay);
    }
  };

  // Step forward manually
  const handleStepForward = () => {
    if (!isSorting) {
      // Start new sorting in step mode
      const values = array.map(bar => bar.value);
      sortingGeneratorRef.current = getSortingGenerator(algorithm, values);
      setIsSorting(true);
      stepsHistoryRef.current = [];
      currentStepIndexRef.current = -1;
      resetStats();
    }
    executeStep();
  };

  // Step backward manually
  const handleStepBackward = () => {
    if (currentStepIndexRef.current > 0) {
      currentStepIndexRef.current--;
      const step = stepsHistoryRef.current[currentStepIndexRef.current];
      setArray(step.array);
      setCurrentStep(step.description);
      
      // Recalculate stats up to this point
      let comps = 0;
      let swps = 0;
      let accesses = 0;
      for (let i = 0; i <= currentStepIndexRef.current; i++) {
        const s = stepsHistoryRef.current[i];
        if (s.comparingIndices) {
          comps++;
          accesses += s.comparingIndices.length;
        }
        if (s.swappingIndices) {
          swps++;
          accesses += s.swappingIndices.length * 2;
        }
      }
      setComparisons(comps);
      setSwaps(swps);
      setArrayAccesses(accesses);
    }
  };

  // Handle play/pause
  const handlePlayPause = () => {
    if (!isSorting) {
      // Start new sorting
      const values = array.map(bar => bar.value);
      sortingGeneratorRef.current = getSortingGenerator(algorithm, values);
      setIsSorting(true);
      setIsPlaying(true);
      stepsHistoryRef.current = [];
      currentStepIndexRef.current = -1;
      resetStats();
      
      toast({
        title: 'Sorting Started',
        description: `Running ${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Sort`,
      });
    } else {
      // Toggle play/pause
      setIsPlaying(!isPlaying);
    }
  };

  // Execute steps when playing
  useEffect(() => {
    if (isPlaying && isSorting) {
      executeStep();
    }

    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, [isPlaying, isSorting, speed]);

  // Handle reset
  const handleReset = () => {
    generateArray();
  };

  // Handle array size change
  const handleArraySizeChange = (size: number) => {
    setArraySize(size);
    generateArray(size);
  };

  // Handle algorithm change
  const handleAlgorithmChange = (algo: SortingAlgorithm) => {
    setAlgorithm(algo);
    if (isSorting) {
      handleReset();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card p-2 sm:p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-8">
        {/* Header */}
        <header className="text-center space-y-2 md:space-y-3 animate-slide-up">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse-glow">
            Sorting Algorithm Visualizer
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg px-4">
            Watch sorting algorithms come to life with interactive animations
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-1 space-y-4">
            <ControlPanel
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onReset={handleReset}
              onGenerateArray={() => generateArray()}
              algorithm={algorithm}
              onAlgorithmChange={handleAlgorithmChange}
              speed={speed}
              onSpeedChange={setSpeed}
              arraySize={arraySize}
              onArraySizeChange={handleArraySizeChange}
              disabled={false}
              onStepForward={handleStepForward}
              onStepBackward={handleStepBackward}
              canStepForward={isSorting && !isPlaying}
              canStepBackward={currentStepIndexRef.current > 0 && !isPlaying}
              soundEnabled={soundEnabled}
              onSoundToggle={() => setSoundEnabled(!soundEnabled)}
            />
            
            {/* Algorithm Info - Hidden on mobile, shown on larger screens */}
            <div className="hidden lg:block">
              <AlgorithmInfo algorithm={algorithm} />
            </div>
          </div>

          {/* Center Panel - Visualization */}
          <div className="lg:col-span-2 space-y-4">
            <ArrayVisualizer array={array} />
            <StatsPanel
              comparisons={comparisons}
              swaps={swaps}
              arrayAccesses={arrayAccesses}
              currentStep={currentStep}
            />
            
            {/* Algorithm Info - Mobile only */}
            <div className="lg:hidden">
              <AlgorithmInfo algorithm={algorithm} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs sm:text-sm text-muted-foreground pt-6 md:pt-8 border-t border-border">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-1 md:mt-2">
            Learn how different sorting algorithms work through interactive visualization
          </p>
          <p className="mt-2 md:mt-3 font-semibold text-foreground">Fares Taha</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
