import Logo from '@/components/app/logo';

export default function Header() {
  return (
    <header className="py-6 px-4">
      <div className="container mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-2">
          <Logo className="h-12 w-12" />
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Recipe Snap
          </h1>
        </div>
        <p className="text-muted-foreground max-w-md mx-auto">
          Snap a photo of your ingredients, and let our AI chef whip up a delicious recipe for you.
        </p>
      </div>
    </header>
  );
}
