import { Play, Pause, RotateCcw, Shuffle, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';
import { SortingAlgorithm } from '@/types/sorting';

interface ControlPanelProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onGenerateArray: () => void;
  algorithm: SortingAlgorithm;
  onAlgorithmChange: (algorithm: SortingAlgorithm) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  disabled?: boolean;
  onStepForward?: () => void;
  onStepBackward?: () => void;
  canStepForward?: boolean;
  canStepBackward?: boolean;
  soundEnabled?: boolean;
  onSoundToggle?: () => void;
}

const algorithmOptions = [
  { value: 'bubble', label: 'Bubble Sort', complexity: 'O(n²)' },
  { value: 'selection', label: 'Selection Sort', complexity: 'O(n²)' },
  { value: 'insertion', label: 'Insertion Sort', complexity: 'O(n²)' },
  { value: 'merge', label: 'Merge Sort', complexity: 'O(n log n)' },
  { value: 'quick', label: 'Quick Sort', complexity: 'O(n log n)' },
  { value: 'heap', label: 'Heap Sort', complexity: 'O(n log n)' },
] as const;

export const ControlPanel = ({
  isPlaying,
  onPlayPause,
  onReset,
  onGenerateArray,
  algorithm,
  onAlgorithmChange,
  speed,
  onSpeedChange,
  arraySize,
  onArraySizeChange,
  disabled = false,
  onStepForward,
  onStepBackward,
  canStepForward = false,
  canStepBackward = false,
  soundEnabled = true,
  onSoundToggle,
}: ControlPanelProps) => {
  const selectedAlgorithm = algorithmOptions.find(opt => opt.value === algorithm);

  return (
    <Card className="bg-card/50 backdrop-blur border-border">
      <CardContent className="p-6 space-y-6">
        {/* Playback Controls */}
        <div className="space-y-3">
          <div className="flex gap-2 justify-center flex-wrap">
            <Button
              onClick={onPlayPause}
              disabled={disabled}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
            >
              {isPlaying ? (
                <>
                  <Pause className="mr-2 h-5 w-5" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5" />
                  <span className="hidden sm:inline">Play</span>
                </>
              )}
            </Button>

            <Button
              onClick={onReset}
              disabled={disabled || isPlaying}
              variant="secondary"
              size="lg"
              className="shadow-md hover:shadow-lg transition-all"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              <span className="hidden sm:inline">Reset</span>
            </Button>

            <Button
              onClick={onGenerateArray}
              disabled={disabled || isPlaying}
              variant="secondary"
              size="lg"
              className="shadow-md hover:shadow-lg transition-all"
            >
              <Shuffle className="mr-2 h-5 w-5" />
              <span className="hidden sm:inline">New</span>
            </Button>
          </div>

          {/* Step Controls */}
          <div className="flex gap-2 justify-center">
            <Button
              onClick={onStepBackward}
              disabled={!canStepBackward || isPlaying}
              variant="outline"
              size="sm"
              className="shadow-sm"
            >
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              onClick={onStepForward}
              disabled={!canStepForward || isPlaying}
              variant="outline"
              size="sm"
              className="shadow-sm"
            >
              <SkipForward className="h-4 w-4" />
            </Button>

            {onSoundToggle && (
              <Button
                onClick={onSoundToggle}
                variant="outline"
                size="sm"
                className="shadow-sm ml-2"
                title={soundEnabled ? 'Disable sound' : 'Enable sound'}
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Algorithm Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Algorithm
          </label>
          <Select
            value={algorithm}
            onValueChange={(value) => onAlgorithmChange(value as SortingAlgorithm)}
            disabled={disabled || isPlaying}
          >
            <SelectTrigger className="w-full bg-secondary border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {algorithmOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center justify-between w-full">
                    <span>{option.label}</span>
                    <span className="ml-4 text-xs text-muted-foreground">
                      {option.complexity}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedAlgorithm && (
            <p className="text-xs text-muted-foreground">
              Time Complexity: {selectedAlgorithm.complexity}
            </p>
          )}
        </div>

        {/* Speed Control */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-foreground">
              Animation Speed
            </label>
            <span className="text-sm text-muted-foreground">
              {speed}x
            </span>
          </div>
          <Slider
            value={[speed]}
            onValueChange={(values) => onSpeedChange(values[0])}
            min={0.5}
            max={10}
            step={0.5}
            disabled={disabled}
            className="w-full"
          />
        </div>

        {/* Array Size Control */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-foreground">
              Array Size
            </label>
            <span className="text-sm text-muted-foreground">
              {arraySize} elements
            </span>
          </div>
          <Slider
            value={[arraySize]}
            onValueChange={(values) => onArraySizeChange(values[0])}
            min={5}
            max={50}
            step={5}
            disabled={disabled || isPlaying}
            className="w-full"
          />
        </div>
      </CardContent>
    </Card>
  );
};
