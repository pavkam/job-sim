import { check, type Check } from '../../kit/check';

export const weightInUnion: readonly Check[] = [
  check(
    'total',
    'agrees',
    'model-architect-2',
    '2026-12-29',
    'The weights of the members of ECCU add up to 1',
  ).of({ 'ATG DMA GRD KNA LCA VCT': 'whole' }),
  check(
    'total',
    'agrees',
    'model-architect-2',
    '2026-12-29',
    'The weights of the members of EMU add up to 1',
  ).of({
    'AUT BEL BGR CYP DEU ESP EST FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT NLD PRT SVK SVN': 'whole',
  }),
  check(
    'total',
    'agrees',
    'model-architect-2',
    '2026-12-29',
    'The weights of the members of WAEMU add up to 1',
  ).of({ 'BEN BFA CIV GNB MLI NER SEN TGO': 'whole' }),
  check(
    'total',
    'agrees',
    'model-architect-2',
    '2026-12-29',
    'The weights of the members of CEMAC add up to 1',
  ).of({ 'CAF CMR COG GAB GNQ TCD': 'whole' }),
];
