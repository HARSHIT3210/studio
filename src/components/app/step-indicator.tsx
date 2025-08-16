import { cn } from '@/lib/utils';
import { ChefHat, ScanLine, UploadCloud } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 1, title: 'Upload Photo', icon: UploadCloud },
  { number: 2, title: 'Review Ingredients', icon: ScanLine },
  { number: 3, title: 'Get Recipe', icon: ChefHat },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative max-w-sm mx-auto">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 w-full bg-border" />
        {steps.map((step, index) => {
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;
          return (
            <div key={step.number} className="flex flex-col items-center gap-2 z-10">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300',
                  isCompleted ? 'bg-primary border-primary text-primary-foreground' : 'bg-background',
                  isActive ? 'border-primary' : 'border-border'
                )}
              >
                <step.icon className={cn('h-5 w-5', isCompleted ? 'text-primary-foreground' : 'text-muted-foreground', isActive && 'text-primary')} />
              </div>
              <p className={cn(
                'text-sm font-medium',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}>
                {step.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
