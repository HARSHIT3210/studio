import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

interface ToxicWarningProps {
  toxicIngredients: string[];
}

export default function ToxicWarning({ toxicIngredients }: ToxicWarningProps) {
  if (toxicIngredients.length === 0) return null;

  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Safety Warning</AlertTitle>
      <AlertDescription>
        The following items may be non-edible or toxic:{' '}
        <strong>{toxicIngredients.join(', ')}</strong>. Please remove them before
        generating a recipe. You cannot proceed until these items are removed from the list.
      </AlertDescription>
    </Alert>
  );
}
