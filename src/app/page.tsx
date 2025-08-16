'use client';

import { useState } from 'react';
import type { GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import { generateRecipe } from '@/ai/flows/generate-recipe';
import { identifyIngredients } from '@/ai/flows/identify-ingredients';
import { useToast } from '@/hooks/use-toast';
import { checkToxicIngredients } from '@/lib/safety';

import Header from '@/components/app/header';
import ImageUploader from '@/components/app/image-uploader';
import IngredientList from '@/components/app/ingredient-list';
import Loader from '@/components/app/loader';
import RecipeDisplay from '@/components/app/recipe-display';
import StepIndicator from '@/components/app/step-indicator';

type Stage = 'idle' | 'identifying' | 'identified' | 'generating' | 'ready';

export default function Home() {
  const [stage, setStage] = useState<Stage>('idle');
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [toxicIngredients, setToxicIngredients] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<GenerateRecipeOutput | null>(null);

  const { toast } = useToast();

  const handleError = (error: any, stage: 'identification' | 'generation') => {
    console.error(error);
    const message = error instanceof Error ? error.message : 'An unknown error occurred.';
    toast({
      variant: 'destructive',
      title: `Recipe ${stage} failed`,
      description: `Please try again. ${message}`,
    });
    setStage('idle');
    setImageDataUri(null);
  };

  const handleIdentify = async (dataUri: string) => {
    setStage('identifying');
    setImageDataUri(dataUri);
    try {
      const { ingredients: identifiedIngredients } = await identifyIngredients({
        photoDataUri: dataUri,
      });

      if (!identifiedIngredients || identifiedIngredients.length === 0) {
        toast({
          variant: 'destructive',
          title: 'No ingredients found',
          description: 'We couldn\'t find any ingredients in your image. Please try another one.',
        });
        setStage('idle');
        setImageDataUri(null);
        return;
      }
      
      const toxic = checkToxicIngredients(identifiedIngredients);
      setToxicIngredients(toxic);
      setIngredients(identifiedIngredients);
      setStage('identified');
    } catch (error) {
      handleError(error, 'identification');
    }
  };

  const handleGenerateRecipe = async (finalIngredients: string[]) => {
    setStage('generating');
    try {
      const result = await generateRecipe({ ingredients: finalIngredients });
      setRecipe(result);
      setStage('ready');
    } catch (error) {
      handleError(error, 'generation');
    }
  };

  const handleStartOver = () => {
    setStage('idle');
    setImageDataUri(null);
    setIngredients([]);
    setRecipe(null);
    setToxicIngredients([]);
  };

  const currentStep =
    stage === 'idle' || stage === 'identifying'
      ? 1
      : stage === 'identified' || stage === 'generating'
      ? 2
      : 3;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-2xl space-y-8">
          <StepIndicator currentStep={currentStep} />
          <div className="min-h-[450px] flex items-center justify-center">
            {stage === 'idle' && <ImageUploader onIdentify={handleIdentify} />}
            {(stage === 'identifying' || stage === 'generating') && (
              <Loader
                message={stage === 'identifying'
                  ? 'Analyzing your ingredients...'
                  : 'Creating your custom recipe...'
                }
              />
            )}
            {stage === 'identified' && (
              <IngredientList
                initialIngredients={ingredients}
                toxicIngredients={toxicIngredients}
                imagePreview={imageDataUri}
                onGenerateRecipe={handleGenerateRecipe}
              />
            )}
            {stage === 'ready' && recipe && (
              <RecipeDisplay recipe={recipe} onStartOver={handleStartOver} />
            )}
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        <p>Built with AI. Always check recipes for safety and accuracy.</p>
      </footer>
    </div>
  );
}
