'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import ToxicWarning from '@/components/app/toxic-warning';
import { Plus, Sparkles, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef } from 'react';

interface IngredientListProps {
  initialIngredients: string[];
  toxicIngredients: string[];
  imagePreview: string | null;
  onGenerateRecipe: (ingredients: string[]) => void;
}

export default function IngredientList({
  initialIngredients,
  toxicIngredients,
  imagePreview,
  onGenerateRecipe,
}: IngredientListProps) {
  const [ingredients, setIngredients] = useState<string[]>(initialIngredients);
  const [newIngredient, setNewIngredient] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter((ing) => ing !== ingredientToRemove));
  };

  const handleAddIngredient = () => {
    if (newIngredient.trim() && !ingredients.includes(newIngredient.trim())) {
      setIngredients([...ingredients, newIngredient.trim()]);
      setNewIngredient('');
    }
    inputRef.current?.focus();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddIngredient();
    }
  }

  const canGenerate = ingredients.length > 0 && toxicIngredients.length === 0;

  return (
    <Card className="w-full max-w-2xl animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Review Your Ingredients</CardTitle>
        <CardDescription>
          Add, remove, or confirm the ingredients found in your photo before we create your recipe.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {imagePreview && (
          <div className="relative w-full h-48 rounded-lg overflow-hidden border">
            <Image src={imagePreview} alt="Uploaded ingredients" layout="fill" objectFit="cover" />
          </div>
        )}

        {toxicIngredients.length > 0 && <ToxicWarning toxicIngredients={toxicIngredients} />}

        <div className="space-y-4">
          <p className="font-semibold">Identified Ingredients:</p>
          <div className="flex flex-wrap gap-2">
            {ingredients.length > 0 ? (
              ingredients.map((ingredient) => {
                const isToxic = toxicIngredients.includes(ingredient);
                return (
                  <Badge
                    key={ingredient}
                    variant={isToxic ? 'destructive' : 'secondary'}
                    className="text-base py-1 pl-3 pr-2"
                  >
                    {ingredient}
                    <button
                      onClick={() => handleRemoveIngredient(ingredient)}
                      className="ml-2 rounded-full hover:bg-black/20 p-0.5"
                      aria-label={`Remove ${ingredient}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })
            ) : (
              <p className="text-muted-foreground text-sm">No ingredients listed. Add some below!</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Input
            ref={inputRef}
            type="text"
            placeholder="Add another ingredient..."
            value={newIngredient}
            onChange={(e) => setNewIngredient(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button type="button" onClick={handleAddIngredient} variant="outline" size="icon" aria-label="Add ingredient">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => onGenerateRecipe(ingredients)}
          disabled={!canGenerate}
          className="w-full"
          size="lg"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Generate Recipe
        </Button>
      </CardFooter>
    </Card>
  );
}
