'use client';

import type { GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, ChefHat, Lightbulb, Printer, RotateCcw } from 'lucide-react';
import { useEffect } from 'react';

interface RecipeDisplayProps {
  recipe: GenerateRecipeOutput;
  onStartOver: () => void;
}

export default function RecipeDisplay({ recipe, onStartOver }: RecipeDisplayProps) {
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card className="w-full max-w-2xl animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="font-headline text-3xl md:text-4xl text-primary">{recipe.recipeName}</CardTitle>
        <CardDescription>
          Here is your custom recipe. Happy cooking!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ChefHat className="h-6 w-6 text-muted-foreground" />
            <h3 className="text-xl font-headline font-semibold">Ingredients</h3>
          </div>
          <ul className="space-y-2 pl-4">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient} className="flex items-start gap-3">
                <Check className="h-5 w-5 text-accent mt-1 shrink-0" />
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>
        <Separator />
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ChefHat className="h-6 w-6 text-muted-foreground" />
            <h3 className="text-xl font-headline font-semibold">Instructions</h3>
          </div>
          <ol className="space-y-4 pl-4 list-decimal list-inside">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="pl-2 leading-relaxed">
                {instruction}
              </li>
            ))}
          </ol>
        </div>
        {recipe.tips && (
          <>
            <Separator />
            <div className="space-y-4">
               <div className="flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-muted-foreground" />
                <h3 className="text-xl font-headline font-semibold">Chef's Tips</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{recipe.tips}</p>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-2 no-print">
        <Button onClick={onStartOver} variant="outline" className="w-full sm:w-auto">
          <RotateCcw className="mr-2 h-4 w-4" /> Start Over
        </Button>
        <Button onClick={handlePrint} className="w-full sm:w-auto">
          <Printer className="mr-2 h-4 w-4" /> Print Recipe
        </Button>
      </CardFooter>
    </Card>
  );
}
