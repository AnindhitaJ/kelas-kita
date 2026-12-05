import type { KikiExpression } from '../components/ui/KikiMascot';

export type EducationLevel = 'SD' | 'SMP' | 'SMA';

export type Subject =
  | 'IPA'
  | 'IPAS'
  | 'Matematika'
  | 'Bahasa Indonesia'
  | 'Bahasa Inggris'
  | 'IPS'
  | 'Biologi'
  | 'Fisika'
  | 'Kimia'
  | 'Ekonomi'
  | 'Sejarah'
  | 'Sosiologi'
  | 'Geografi'
  | 'Bahasa Jepang';

export type SubjectType = Subject;

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type Semester = 1 | 2;

export type CurriculumPhase =
  | 'Fase A'
  | 'Fase B'
  | 'Fase C'
  | 'Fase D'
  | 'Fase E'
  | 'Fase F';

export type SceneType =
  | 'intro'
  | 'story'
  | 'content'
  | 'explanation'
  | 'deep-dive'
  | 'case-study'
  | 'question'
  | 'activity'
  | 'recap'
  | 'completion';

export type BackgroundTheme =
  | 'space-purple'
  | 'space-midnight'
  | 'sunny-meadow'
  | 'ocean-sky'
  | 'coral-sunset'
  | 'mint-forest'
  | 'lavender-book';

export type IllustrationKey =
  | 'solar-system-overview'
  | 'sun-core'
  | 'inner-planets'
  | 'outer-planets'
  | 'earth-orbit'
  | 'saturn-rings'
  | 'astronaut-kiki'
  | 'trophy-celebration'
  | 'math-fractions'
  | 'story-book'
  | 'english-greetings'
  | 'indonesia-map'
  | 'cake-party'
  | 'cake-sliced'
  | 'fraction-anatomy'
  | 'equivalent-fractions'
  | 'detective-kiki'
  | 'fable-forest'
  | 'story-elements'
  | 'fable-moral'
  | 'morning-wakeup'
  | 'brush-teeth'
  | 'go-to-school'
  | 'night-sleep'
  | 'compass-rose'
  | 'map-symbols'
  | 'land-and-water'
  | 'matter-states'
  | 'phase-changes'
  | 'physical-vs-chemical'
  | 'exponent-tower'
  | 'exponential-growth'
  | 'exponent-rules'
  | 'algebra-mystery-box'
  | 'algebra-balance'
  | 'algebra-terms'
  | 'phase-triangle'
  | 'culinary-spread'
  | 'taste-adjectives'
  | 'fried-rice-recipe'
  | 'protractor-angles'
  | 'parallel-transversal'
  | 'ricefield-foodchain'
  | 'energy-pyramid'
  | 'procedure-blueprint'
  | 'compost-steps'
  | 'pythagoras-proof'
  | 'pythagoras-triples'
  | 'coordinate-distance'
  | 'lever-types'
  | 'pulley-inclined'
  | 'human-arm-lever'
  | 'geo-translation'
  | 'geo-reflection-rotation'
  | 'geo-dilation-batik'
  | 'electric-water-analogy'
  | 'ohm-triangle'
  | 'series-vs-parallel'
  | 'density-float-sink'
  | 'paper-fold-moon'
  | 'exponential-decay'
  | 'bacteriophage-anatomy'
  | 'lytic-vs-lysogenic'
  | 'vaccine-immunity'
  | 'inflation-bakso'
  | 'demand-pull-cost-push'
  | 'monetary-vs-fiscal'
  | 'pin-filling-slots'
  | 'perm-vs-comb'
  | 'counting-fruits'
  | 'basic-shapes'
  | 'punctuation-badges'
  | 'plant-anatomy'
  | 'photosynthesis-kitchen'
  | 'bee-pollination'
  | 'fraction-percent'
  | 'eclipse-and-rotation'
  | 'sd1-measure'
  | 'sd1-tens-ones'
  | 'sd1-clock-chart'
  | 'sd1-syllables'
  | 'sd1-short-story'
  | 'sd1-en-greetings'
  | 'sd1-en-colors-family'
  | 'sd2-place-value'
  | 'sd2-multiply-divide'
  | 'sd2-rupiah-fraction'
  | 'sd2-shapes-ruler'
  | 'sd2-feelings'
  | 'sd2-eco-fable'
  | 'sd2-animals-home'
  | 'sd3-thousands'
  | 'sd3-angles-perimeter'
  | 'sd3-metamorphosis'
  | 'sd3-energy-map'
  | 'sd3-main-idea'
  | 'sd3-food-hobbies'
  | 'sd3-school-days'
  | 'sd4-ten-thousands'
  | 'sd4-area-volume'
  | 'sd4-force-culture'
  | 'sd4-homonym-desc'
  | 'sd4-infographic-majas'
  | 'sd4-present-cont'
  | 'sd4-time-transport'
  | 'sd5-tri-trap'
  | 'sd5-light-foodchain'
  | 'sd5-organs-map'
  | 'sd5-majas-nonfiksi'
  | 'sd5-email-speech'
  | 'sd5-taste-price'
  | 'sd5-health-compare'
  | 'sd6-ratio-fraction'
  | 'sd6-cube-chance'
  | 'sd6-skeleton-solar'
  | 'sd6-form-eksplanasi'
  | 'sd6-bio-argument'
  | 'sd6-past-holiday'
  | 'sd6-future-dreams'
  | 'sma-sosiologi-interaksi'
  | 'sma-sosiologi-konflik'
  | 'sma-geografi-sig'
  | 'sma-geografi-mitigasi'
  | 'sma-jepang-hiragana'
  | 'sma-jepang-masu-te';

export interface MultipleChoiceOption {
  id: string;
  label: string;
  emoji?: string;
}

export interface MultipleChoiceInteraction {
  type: 'multiple-choice';
  prompt: string;
  options: MultipleChoiceOption[];
  correctOptionId: string;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hint?: string;
  isBonus?: boolean;
}

export interface TrueFalseInteraction {
  type: 'true-false';
  statement: string;
  correctAnswer: boolean;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hint?: string;
  isBonus?: boolean;
}

export interface DragDropItem {
  id: string;
  label: string;
  emoji?: string;
  targetZoneId: string;
}

export interface DragDropZone {
  id: string;
  title: string;
  hint?: string;
}

export interface DragDropInteraction {
  type: 'drag-drop';
  prompt: string;
  zones: DragDropZone[];
  items: DragDropItem[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hint?: string;
  isBonus?: boolean;
}

export interface FillBlankInteraction {
  type: 'fill-blank';
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  wordBank?: string[];
  placeholder?: string;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hint?: string;
  isBonus?: boolean;
}

export type SceneInteraction =
  | MultipleChoiceInteraction
  | TrueFalseInteraction
  | DragDropInteraction
  | FillBlankInteraction;

export interface SceneMainContent {
  heading: string;
  subheading?: string;
  body?: string;
  bulletPoints?: string[];
  highlightFact?: string;
}

export interface LessonScene {
  id: string;
  order: number;
  type: SceneType;
  title: string;
  chapterTitle?: string;
  keyTakeaway?: string;
  backgroundTheme: BackgroundTheme;
  characterExpression: KikiExpression;
  dialogueText: string;
  speechLang?: 'id-ID' | 'en-US' | 'ja-JP';
  teacherPrompt?: string; // Optional discussion cue shown only in Classroom Mode (Guru)
  mainContent: SceneMainContent;
  visualIllustration: IllustrationKey;
  interaction?: SceneInteraction;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  subject: Subject;
  level: EducationLevel;
  grade: GradeLevel;
  semester: Semester;
  phase: CurriculumPhase;
  topics: string[];
  estimatedMinutes: number;
  coverTheme: 'purple' | 'yellow' | 'coral' | 'cyan' | 'mint';
  coverIllustration: IllustrationKey;
  summary: string;
  learningObjectives: string[];
  tags: string[];
  isFeatured?: boolean;
  isPreviewOnly?: boolean;
  scenes: LessonScene[];
}
