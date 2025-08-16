import { Loader2 } from 'lucide-react';

interface LoaderProps {
  message: string;
}

export default function Loader({ message }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center p-8 animate-in fade-in-50 duration-500">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="text-lg font-semibold text-foreground">{message}</p>
      <p className="text-sm text-muted-foreground">This may take a moment.</p>
    </div>
  );
}
