import { AlertTriangle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50 py-4 px-6">
      <div className="flex items-center justify-center gap-2 text-center">
        <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
        <p className="text-sm text-muted-foreground">
          This platform is for educational purposes only. Not financial advice.
        </p>
      </div>
    </footer>
  );
};
