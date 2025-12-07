import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, ArrowLeftRight, Activity } from 'lucide-react';

interface StatsPanelProps {
  comparisons: number;
  swaps: number;
  arrayAccesses: number;
  currentStep: string;
}

export const StatsPanel = ({
  comparisons,
  swaps,
  arrayAccesses,
  currentStep,
}: StatsPanelProps) => {
  return (
    <div className="space-y-3 md:space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <Card className="bg-card/50 backdrop-blur border-border">
          <CardContent className="p-2 sm:p-4">
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-comparing/20 rounded-lg">
                <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-comparing" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm text-muted-foreground">Comparisons</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">{comparisons}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border">
          <CardContent className="p-2 sm:p-4">
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-swapping/20 rounded-lg">
                <ArrowLeftRight className="h-4 w-4 sm:h-5 sm:w-5 text-swapping" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm text-muted-foreground">Swaps</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">{swaps}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border">
          <CardContent className="p-2 sm:p-4">
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-primary/20 rounded-lg">
                <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm text-muted-foreground">Accesses</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">{arrayAccesses}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Step Description */}
      <Card className="bg-card/50 backdrop-blur border-border">
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">Current Step</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {currentStep || 'Click Play to start the sorting visualization'}
          </p>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card className="bg-card/50 backdrop-blur border-border">
        <CardContent className="p-3 sm:p-4">
          <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Color Legend</h3>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-comparing rounded"></div>
              <span className="text-xs sm:text-sm text-muted-foreground">Comparing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-swapping rounded"></div>
              <span className="text-xs sm:text-sm text-muted-foreground">Swapping</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-sorted rounded"></div>
              <span className="text-xs sm:text-sm text-muted-foreground">Sorted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-pivot rounded"></div>
              <span className="text-xs sm:text-sm text-muted-foreground">Pivot</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-secondary rounded"></div>
              <span className="text-xs sm:text-sm text-muted-foreground">Unsorted</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
