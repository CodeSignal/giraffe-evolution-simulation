// Keep all learner-facing copy in one catalog. Add translated catalogs here as
// the platform makes them available; unknown locales fall back to English.
export const messages = {
  en: {
    appName: 'CodeSignal Evolutionary Algorithm Simulation',
    savanna: 'THE SAVANNA', evolution: 'Evolution', generation: 'Generation', grass: 'Grass',
    averageNeck: 'Average neck', fed: 'Fed', hungry: 'Hungry', neckChart: 'Neck length over time',
    chartDescription: 'Average neck length through generation {generation}: {average}',
    play: 'Play', pause: 'Pause', next: 'Next', reset: 'Reset', courseUnit: 'Course unit',
    modeFitness: 'Fitness', modeSelection: 'Selection', modeCrossover: 'Crossover',
    modeMutation: 'Mutation', modeEvolution: 'Evolution',
    titleFitness: 'Population & fitness', titleSelection: 'Select parents',
    titleCrossover: 'Combine traits', titleMutation: 'Mutation adds variation',
    titleEvolution: 'Watch the herd evolve',
    noteFitness: 'Click a giraffe to see how food and reach affect fitness.',
    noteSelection: 'Three giraffes compete. The highest score becomes a parent.',
    noteCrossover: 'An offspring inherits traits from two parents.',
    noteMutation: 'A small random change gives the offspring a new neck length.',
    noteEvolution: 'Watch short necks become rare as grass disappears.',
    mapLabel: 'Giraffes feeding in a savanna',
    mapInstruction: 'Use the arrow keys to inspect giraffes.',
    inspectPrompt: 'Click a giraffe', giraffe: 'Giraffe', neck: 'Neck', food: 'Food',
    fitness: 'Fitness', none: 'None', leaves: 'Leaves', unknown: 'Unknown', energy: 'Energy',
    selectionTitle: 'Highest fitness becomes a parent',
    crossoverTitle: 'Parents pass traits to an offspring',
    mutationTitle: 'A new neck length in the offspring',
    parentA: 'Parent A', parentB: 'Parent B', offspring: 'Offspring', inherited: 'Inherited',
    noExample: 'No example is available yet', inspectStatus: 'Click a giraffe to inspect its fitness',
    fedFitness: 'Fed · fitness {score}', hungryFitness: 'Hungry · fitness {score}',
    selectionWin: 'Giraffe {number} wins · highest fitness',
    neckChange: 'Neck {from} → {to}',
    neckFromParent: 'Neck from Parent {neckParent} · Energy from Parent {energyParent}',
    replaying: 'Replaying learner evolution', grassPlentiful: 'Grass is plentiful',
    grassDisappearing: 'Grass is disappearing', leavesReachable: 'Long necks reach the leaves',
    loadError: 'Could not load learner run: {message}',
    count: '{current} / {total}', labeledCount: '{label} {count}',
    number: '{value}', giraffeNumber: 'Giraffe {number}', traitValue: '{trait} {value}',
    sceneSummary: 'Generation {generation}. {fed} of {total} giraffes are fed. Grass: {grass} of {total}. Average neck length: {average}.',
    fitnessSummary: 'Fitness mode. {instruction} {status}',
    lessonSummary: '{title}. {status}',
    invalidHistory: 'History must contain 1 to {maximum} generations.',
    invalidGeneration: 'Generation {generation} must have {total} giraffes and a matching generation number.',
    invalidGiraffe: 'Giraffe {number} in generation {generation} has invalid traits, fitness, or fed status.',
    invalidGroundFood: 'Generation {generation} has an invalid ground food count.'
  }
};

export function createTranslator(locale) {
  const resolved = Object.keys(messages).find((key) => key.toLowerCase() === String(locale).toLowerCase())
    ?? Object.keys(messages).find((key) => String(locale).toLowerCase().startsWith(`${key.toLowerCase()}-`))
    ?? 'en';
  const catalog = messages[resolved];
  return {
    locale: resolved,
    t(key, values = {}) {
      const template = catalog[key] ?? messages.en[key];
      if (template === undefined) throw new Error(`Missing translation key: ${key}`);
      return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
    },
    number(value, digits = 0) {
      return new Intl.NumberFormat(resolved, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
    }
  };
}
