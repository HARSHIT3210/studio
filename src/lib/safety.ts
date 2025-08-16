const TOXIC_ITEMS = [
  'soap',
  'sponge',
  'disinfectant',
  'wipe',
  'bleach',
  'cleaner',
  'battery',
  'coin',
  'key',
  'pen',
  'plastic',
  'foil',
  'paper towel',
  'napkin',
  'rubber band',
  'magnet',
  'detergent',
  'scrubber',
  'steel wool',
  'bottle cap',
  'wrapper',
  'medicine',
  'pill',
  'phone',
  'watch',
  'ring',
  'jewelry',
];

export function checkToxicIngredients(ingredients: string[]): string[] {
  const toxicFound: string[] = [];
  
  ingredients.forEach(ingredient => {
    const lowerCaseIngredient = ingredient.toLowerCase();
    if (TOXIC_ITEMS.some(toxicItem => lowerCaseIngredient.includes(toxicItem))) {
      toxicFound.push(ingredient);
    }
  });

  return [...new Set(toxicFound)]; // Return unique values
}
