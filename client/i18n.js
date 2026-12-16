// Keep all learner-facing copy in locale catalogs. Unknown locales and missing
// keys fall back to English.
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
    invalidGroundFood: 'Generation {generation} has an invalid ground food count.',
    helpLabel: 'Help', helpTitle: 'How to use this view', helpClose: 'Close help',
    helpFitness: 'Select a giraffe to see its food, feeding status, and fitness score.',
    helpFitnessControls: 'Use the arrow keys to move between giraffes. Reset clears your selection.',
    helpSelection: 'Three giraffes compete; the highlighted giraffe is selected as a parent.',
    helpSelectionControls: 'Choose Next to see another selection, or Play to step through them.',
    helpCrossover: 'The offspring inherits its neck and energy traits from the highlighted parents.',
    helpCrossoverControls: 'Choose Next to see another offspring, or Play to step through them.',
    helpMutation: 'Compare the inherited neck length with the offspring’s changed neck length.',
    helpMutationControls: 'Choose Next to see another mutation, or Play to step through them.',
    helpEvolution: 'Watch inherited neck lengths change across generations as grass disappears.',
    helpEvolutionControls: 'Choose Play to watch, Next to advance one generation, or Reset to start over.'
  },
  es: {
    appName: 'Simulación de algoritmos evolutivos de CodeSignal',
    savanna: 'LA SABANA', evolution: 'Evolución', generation: 'Generación', grass: 'Hierba',
    averageNeck: 'Cuello promedio', fed: 'Alimentadas', hungry: 'Hambrientas',
    neckChart: 'Longitud del cuello a lo largo del tiempo',
    chartDescription: 'Longitud promedio del cuello hasta la generación {generation}: {average}',
    play: 'Reproducir', pause: 'Pausar', next: 'Siguiente', reset: 'Reiniciar', courseUnit: 'Unidad del curso',
    modeFitness: 'Aptitud', modeSelection: 'Selección', modeCrossover: 'Cruce',
    modeMutation: 'Mutación', modeEvolution: 'Evolución',
    titleFitness: 'Población y aptitud', titleSelection: 'Elegir progenitores',
    titleCrossover: 'Combinar rasgos', titleMutation: 'La mutación crea variación',
    titleEvolution: 'Observa cómo evoluciona la manada',
    noteFitness: 'Selecciona una jirafa para ver cómo la comida y su alcance afectan su aptitud.',
    noteSelection: 'Compiten tres jirafas. La de mayor puntuación se convierte en progenitora.',
    noteCrossover: 'La cría hereda rasgos de dos progenitores.',
    noteMutation: 'Un pequeño cambio aleatorio da a la cría una nueva longitud de cuello.',
    noteEvolution: 'Observa cómo los cuellos cortos se vuelven menos frecuentes al desaparecer la hierba.',
    mapLabel: 'Jirafas alimentándose en una sabana',
    mapInstruction: 'Usa las flechas del teclado para examinar las jirafas.',
    inspectPrompt: 'Selecciona una jirafa', giraffe: 'Jirafa', neck: 'Cuello', food: 'Comida',
    fitness: 'Aptitud', none: 'Ninguna', leaves: 'Hojas', unknown: 'Desconocida', energy: 'Energía',
    selectionTitle: 'La jirafa de mayor aptitud se convierte en progenitora',
    crossoverTitle: 'Los progenitores transmiten rasgos a una cría',
    mutationTitle: 'Una nueva longitud de cuello para la cría',
    parentA: 'Progenitor A', parentB: 'Progenitor B', offspring: 'Cría', inherited: 'Heredado',
    noExample: 'Todavía no hay ningún ejemplo disponible',
    inspectStatus: 'Selecciona una jirafa para examinar su aptitud',
    fedFitness: 'Alimentada · aptitud {score}', hungryFitness: 'Hambrienta · aptitud {score}',
    selectionWin: 'Gana la jirafa {number} · mayor aptitud',
    neckChange: 'Cuello {from} → {to}',
    neckFromParent: 'Cuello del progenitor {neckParent} · energía del progenitor {energyParent}',
    replaying: 'Reproduciendo la evolución de tu manada',
    grassPlentiful: 'Hay abundante hierba', grassDisappearing: 'La hierba está desapareciendo',
    leavesReachable: 'Los cuellos largos alcanzan las hojas',
    loadError: 'No se pudo cargar tu simulación: {message}',
    count: '{current} / {total}', labeledCount: '{label}: {count}',
    number: '{value}', giraffeNumber: 'Jirafa {number}', traitValue: '{trait}: {value}',
    sceneSummary: 'Generación {generation}. {fed} de {total} jirafas están alimentadas. Hierba: {grass} de {total}. Longitud promedio del cuello: {average}.',
    fitnessSummary: 'Modo de aptitud. {instruction} {status}',
    lessonSummary: '{title}. {status}',
    invalidHistory: 'El historial debe contener entre 1 y {maximum} generaciones.',
    invalidGeneration: 'La generación {generation} debe tener {total} jirafas y un número de generación correcto.',
    invalidGiraffe: 'La jirafa {number} de la generación {generation} tiene rasgos, aptitud o estado de alimentación no válidos.',
    invalidGroundFood: 'La generación {generation} tiene una cantidad de hierba no válida.',
    helpLabel: 'Ayuda', helpTitle: 'Cómo usar esta vista', helpClose: 'Cerrar ayuda',
    helpFitness: 'Selecciona una jirafa para ver su comida, estado de alimentación y puntuación de aptitud.',
    helpFitnessControls: 'Usa las flechas del teclado para pasar de una jirafa a otra. Reiniciar borra la selección.',
    helpSelection: 'Compiten tres jirafas; la jirafa destacada se selecciona como progenitora.',
    helpSelectionControls: 'Pulsa Siguiente para ver otra selección o Reproducir para recorrerlas.',
    helpCrossover: 'La cría hereda los rasgos de cuello y energía de los progenitores destacados.',
    helpCrossoverControls: 'Pulsa Siguiente para ver otra cría o Reproducir para recorrerlas.',
    helpMutation: 'Compara la longitud de cuello heredada con la longitud modificada de la cría.',
    helpMutationControls: 'Pulsa Siguiente para ver otra mutación o Reproducir para recorrerlas.',
    helpEvolution: 'Observa cómo cambian los cuellos heredados a lo largo de las generaciones mientras desaparece la hierba.',
    helpEvolutionControls: 'Pulsa Reproducir para observar, Siguiente para avanzar una generación o Reiniciar para comenzar de nuevo.'
  }
};

export function createTranslator(locale) {
  const requested = String(locale).trim().toLowerCase();
  const aliases = { spanish: 'es', español: 'es', english: 'en', inglés: 'en' };
  const normalized = aliases[requested] ?? requested;
  const resolved = Object.keys(messages).find((key) => key.toLowerCase() === normalized)
    ?? Object.keys(messages).find((key) => normalized.startsWith(`${key.toLowerCase()}-`))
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
