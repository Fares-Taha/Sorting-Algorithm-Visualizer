import { ArrayBar } from '@/types/sorting';

interface ArrayVisualizerProps {
  array: ArrayBar[];
}

/**
 * Visualizes the sorting array as animated vertical bars
 */
export const ArrayVisualizer = ({ array }: ArrayVisualizerProps) => {
  const maxValue = Math.max(...array.map(bar => bar.value));
  
  return (
    <div className="flex flex-col items-center justify-end gap-2 px-2 sm:px-4 py-4 sm:py-8 bg-card rounded-xl border border-border shadow-lg overflow-x-auto">
      <div className="flex items-end justify-center gap-0.5 sm:gap-1 h-64 sm:h-80 md:h-96 w-full">
        {array.map((bar, index) => {
          const heightPercentage = (bar.value / maxValue) * 100;
          
          // Determine bar color based on state
          const getBarColor = () => {
            switch (bar.state) {
              case 'comparing':
                return 'bg-comparing shadow-[0_0_20px_hsl(var(--comparing)/0.6)]';
              case 'swapping':
                return 'bg-swapping shadow-[0_0_20px_hsl(var(--swapping)/0.6)]';
              case 'sorted':
                return 'bg-sorted shadow-[0_0_15px_hsl(var(--sorted)/0.4)]';
              case 'pivot':
                return 'bg-pivot shadow-[0_0_20px_hsl(var(--pivot)/0.6)]';
              default:
                return 'bg-secondary';
            }
          };

          return (
            <div
              key={index}
              className={`
                flex-1 min-w-[3px] sm:min-w-[4px] max-w-[60px] rounded-t-sm
                transition-all duration-300 ease-out
                ${getBarColor()}
                hover:scale-105
              `}
              style={{
                height: `${heightPercentage}%`,
              }}
              title={`Value: ${bar.value}, State: ${bar.state}`}
            />
          );
        })}
      </div>
      
      {/* Display values below bars with perfect alignment */}
      <div className="flex items-center justify-center gap-0.5 sm:gap-1 w-full">
        {array.map((bar, index) => (
          <div
            key={index}
            className="flex-1 min-w-[3px] sm:min-w-[4px] max-w-[60px] flex items-center justify-center"
          >
            <span className="text-[8px] sm:text-[10px] md:text-xs font-bold text-foreground/80 leading-none">
              {bar.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
