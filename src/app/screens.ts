/** Every screen of the app, and what an address leads to. */
import { WELCOME } from '../stage/welcome';
import { later, type Later } from './later';

export const MAP = later(async () => (await import('./MapScreen')).MapScreen);
export const SHAPE = later(async () => (await import('../curves/ShapeRoute')).ShapeRoute);
export const SCENARIO = later(
  async () => (await import('../scenario/ScenarioRoute')).ScenarioRoute,
);
export const WATCH = later(async () => (await import('../stage/WatchRoute')).WatchRoute);
export const ABROAD = later(async () => (await import('../world/AbroadRoute')).AbroadRoute);
export const FIRST = later(async () => (await import('../stage/FirstVisit')).FirstVisit);
export const TABLES = later(async () => (await import('../tables/TablesScreen')).TablesScreen);
export const QUESTIONS = later(
  async () => (await import('../lessons/QuestionsScreen')).QuestionsScreen,
);
export const QUESTION = later(
  async () => (await import('../lessons/QuestionScreen')).QuestionScreen,
);
export const SOURCES = later(async () => (await import('../sources/SourcesScreen')).SourcesScreen);
export const HOW = later(async () => (await import('../how/HowScreen')).HowScreen);

/** All kinds of numbers on one page, only while developing. */
export const NUMBERS = import.meta.env.DEV
  ? later(async () => (await import('../design/values/NumbersPage')).NumbersPage)
  : undefined;

/** Every formula in a box as wide as the panel, for the test of their width. Not linked. */
export const FORMULAS = later(
  async () => (await import('../provenance/FormulasPage')).FormulasPage,
);

export const SCREENS: readonly Later[] = [
  MAP,
  SCENARIO,
  SHAPE,
  WATCH,
  ABROAD,
  TABLES,
  QUESTIONS,
  QUESTION,
  HOW,
  SOURCES,
  FIRST,
];

export interface Place {
  /** None for an address that doesn't exist. */
  readonly screen: Later | undefined;
  readonly iso3: string | undefined;
}

export function placeAt(pathname: string): Place {
  const [area, name, step] = pathname.split('/').filter(Boolean);
  if (area === undefined) {
    return { screen: MAP, iso3: undefined };
  }
  if (area === 'country') {
    const screens: Readonly<Record<string, Later>> = {
      scenario: SCENARIO,
      shape: SHAPE,
      watch: WATCH,
      abroad: ABROAD,
    };
    return { screen: step === undefined ? MAP : screens[step], iso3: name };
  }
  if (area === 'questions') {
    return { screen: name === undefined ? QUESTIONS : QUESTION, iso3: undefined };
  }
  if (area === 'tables') {
    return { screen: TABLES, iso3: step };
  }
  const others: Readonly<Record<string, Later>> = {
    'how-it-works': HOW,
    sources: SOURCES,
    [WELCOME.slice(1)]: FIRST,
    ...(NUMBERS && { numbers: NUMBERS }),
  };
  return { screen: others[area], iso3: undefined };
}
