/** Share of the people at work in this industry whom the state employs. Not read yet. */
import { ISIC_SECTIONS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { measures } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns2 = [
  'B',
  'C',
  'D',
  'E',
  'F',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'U',
] as const;
const columns3 = [
  'B',
  'C',
  'D',
  'E',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns4 = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns5 = ['B', 'D', 'F', 'G', 'H', 'I', 'M', 'O', 'P', 'Q', 'R', 'S', 'T'] as const;
const columns6 = ['A', 'C', 'G', 'I', 'K', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'] as const;
const columns7 = ['B', 'E', 'F', 'G', 'I', 'L', 'M', 'N', 'O', 'P', 'Q', 'S', 'T'] as const;
const columns8 = [
  'A',
  'C',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
  'U',
] as const;
const columns9 = [
  'A',
  'B',
  'C',
  'D',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns10 = [
  'A',
  'B',
  'C',
  'F',
  'G',
  'I',
  'J',
  'K',
  'L',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
  'U',
] as const;
const columns11 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns12 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns13 = [
  'A',
  'D',
  'E',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns14 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'G',
  'I',
  'J',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns15 = [
  'A',
  'B',
  'C',
  'D',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'U',
] as const;
const columns16 = [
  'B',
  'C',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns17 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns18 = [
  'A',
  'B',
  'C',
  'D',
  'H',
  'I',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns19 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'T',
] as const;
const columns20 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns21 = ['B', 'D', 'F', 'H', 'J', 'K', 'L', 'O', 'P', 'Q', 'R', 'S', 'T', 'U'] as const;
const columns22 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'I',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'T',
] as const;
const columns23 = ['A', 'F', 'H', 'I', 'J', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U'] as const;
const columns24 = [
  'A',
  'B',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
] as const;
const columns25 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns26 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns27 = [
  'A',
  'C',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
  'U',
] as const;
const columns28 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'U',
] as const;
const columns29 = [
  'A',
  'B',
  'D',
  'E',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
  'U',
] as const;
const columns30 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'H',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
] as const;
const columns31 = ['A', 'B', 'C', 'E', 'F', 'G', 'H', 'I', 'K', 'L', 'O', 'P', 'Q', 'S'] as const;
const columns32 = ['A', 'B', 'D', 'G', 'H', 'J', 'L', 'M', 'N', 'O', 'P', 'Q', 'S', 'T'] as const;
const columns33 = ['B', 'F', 'H', 'I', 'J', 'K', 'M', 'N', 'O', 'P', 'Q', 'R', 'S'] as const;
const columns34 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns35 = [
  'A',
  'B',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
] as const;
const columns36 = ['A', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'M', 'N', 'O', 'P', 'Q', 'S'] as const;
const columns37 = [
  'A',
  'B',
  'C',
  'D',
  'F',
  'G',
  'I',
  'J',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
] as const;
const columns38 = ['A', 'B', 'E', 'F', 'H', 'I', 'L', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'] as const;
const columns39 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
] as const;
const columns40 = [
  'A',
  'B',
  'C',
  'E',
  'F',
  'G',
  'H',
  'I',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
] as const;
const columns41 = [
  'A',
  'B',
  'C',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns42 = [
  'A',
  'B',
  'D',
  'E',
  'F',
  'H',
  'I',
  'J',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'U',
] as const;
const columns43 = [
  'A',
  'C',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
] as const;
const columns44 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
  'U',
] as const;
const columns45 = [
  'B',
  'C',
  'E',
  'F',
  'G',
  'H',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns46 = [
  'A',
  'C',
  'F',
  'G',
  'H',
  'I',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
  'U',
] as const;
const columns47 = ['A', 'D', 'F', 'H', 'I', 'K', 'L', 'O', 'P', 'Q', 'R', 'T', 'U'] as const;
const columns48 = ['A', 'B', 'F', 'G', 'I', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'] as const;
const columns49 = [
  'A',
  'D',
  'E',
  'G',
  'H',
  'I',
  'J',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns50 = ['A', 'D', 'E', 'F', 'G', 'H', 'K', 'M', 'O', 'P', 'Q', 'S', 'T'] as const;
const columns51 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns52 = ['A', 'C', 'G', 'H', 'I', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'] as const;
const columns53 = [
  'A',
  'B',
  'C',
  'D',
  'F',
  'G',
  'H',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
] as const;
const columns54 = [
  'A',
  'B',
  'D',
  'E',
  'G',
  'H',
  'I',
  'J',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns55 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'G',
  'H',
  'J',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns56 = [
  'A',
  'B',
  'C',
  'D',
  'F',
  'H',
  'I',
  'K',
  'L',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns57 = [
  'A',
  'B',
  'C',
  'D',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
] as const;
const columns58 = [
  'A',
  'B',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns59 = ['A', 'D', 'E', 'F', 'H', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'S'] as const;
const columns60 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns61 = [
  'A',
  'B',
  'D',
  'F',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
] as const;
const columns62 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns63 = [
  'B',
  'C',
  'E',
  'F',
  'G',
  'H',
  'I',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns64 = [
  'A',
  'C',
  'D',
  'E',
  'G',
  'I',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns65 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
] as const;
const columns66 = [
  'A',
  'B',
  'D',
  'F',
  'G',
  'H',
  'I',
  'J',
  'L',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns67 = [
  'A',
  'B',
  'C',
  'E',
  'F',
  'G',
  'I',
  'J',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns68 = ['A', 'B', 'C', 'H', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'S', 'T'] as const;
const columns69 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns70 = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'O',
  'P',
  'Q',
  'R',
] as const;
const columns71 = ['A', 'B', 'C', 'F', 'G', 'H', 'K', 'M', 'N', 'O', 'P', 'Q', 'R', 'S'] as const;
const columns72 = ['A', 'F', 'G', 'H', 'I', 'K', 'M', 'N', 'O', 'P', 'Q', 'S', 'T', 'U'] as const;
const columns73 = ['A', 'D', 'E', 'F', 'G', 'H', 'L', 'M', 'N', 'O', 'P', 'Q', 'S'] as const;
const columns74 = [
  'A',
  'B',
  'F',
  'G',
  'H',
  'I',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns75 = [
  'A',
  'B',
  'D',
  'F',
  'G',
  'H',
  'I',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const;
const columns76 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns77 = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'M',
  'O',
  'P',
  'Q',
  'R',
  'S',
] as const;
const columns78 = ['A', 'B', 'C', 'F', 'G', 'H', 'I', 'J', 'M', 'N', 'O', 'P', 'Q', 'T'] as const;
const columns79 = ['B', 'D', 'E', 'G', 'H', 'I', 'J', 'K', 'N', 'O', 'P', 'Q', 'S', 'T'] as const;
const columns80 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns81 = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
  'T',
] as const;
const columns82 = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns83 = [
  'A',
  'D',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns84 = [
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'I',
  'J',
  'K',
  'M',
  'O',
  'P',
  'Q',
  'R',
  'T',
] as const;
const columns85 = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
const columns86 = [
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'T',
  'U',
] as const;
const columns87 = [
  'A',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'S',
] as const;
const columns88 = ['A', 'B', 'C', 'D', 'F', 'G', 'H', 'I', 'J', 'K', 'N', 'O', 'P', 'Q'] as const;
const list = measures(
  'share',
  from.ilostatStateEmploys,
  'EMP_TEMP_SEX_ECO_INS_NB_A, {code}, BA:13951, both sexes, public over all, ISIC rev. 4 sections',
  { error: noneKnown, method: method.stateEmploys },
);

export const stateByIsic = {
  AGO: list.of(
    row(columns)([
      0.0006, 0.0268, 0.2846, 0.2079, 0.0255, 0.0476, 0, 0.1812, 0.1011, 0, 0.1464, 0.0544, 0.9643,
      0.7067, 0.5588, 0, 0.0302, 0,
    ]),
    2025,
  ),
  ALB: list.of(
    row(columns2)([
      0.1699, 0.008, 0.7582, 0.6643, 0.0093, 0.1742, 0.0123, 0.0654, 0.0979, 0, 0.0391, 0.0508,
      0.9754, 0.7807, 0.7246, 0.3938, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ALB, BA:480, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  ARE: list.of(
    row(columns3)([
      0.1709, 0.0091, 0.078, 0, 0.0038, 0.0682, 0, 0.0312, 0.0227, 0, 0.0157, 0.0185, 0.9711,
      0.2199, 0.1269, 0.0696, 0.3331, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ARE, BA:716, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  ARG: list.of(
    row(columns4)([
      0.0463, 0.0066, 0.0771, 0.2936, 0.0138, 0.0024, 0.0585, 0.0249, 0.0798, 0, 0.0755, 0.0387,
      0.9979, 0.6418, 0.3415, 0.1364, 0.0192, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ARG, BA:150, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  ARM: list.of(
    row(columns5)([0, 0.1587, 0, 0, 0.1065, 0, 0.2326, 0.9883, 0.866, 0.5089, 0.3588, 0, 0]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ARM, BB:173, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BDI: list.of(
    row(columns6)([
      0.0024, 0.0408, 0.0261, 0, 0.4374, 0.4142, 0.5335, 0.9534, 0.8909, 0.7066, 0, 0.0981, 0,
    ]),
    2020,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BDI, BB:7040, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BEN: list.of(
    row(columns7)([0, 0, 0, 0, 0, 0, 0.2647, 0.2799, 0.8197, 0.5609, 0.2176, 0, 0]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BEN, BB:426, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BFA: list.of(
    row(columns8)([
      0.0032, 0.0189, 0, 0.0525, 0, 0.5397, 0.5704, 0.42, 0.2632, 0.7458, 0.7703, 0.6633, 0.0518, 0,
      0.0663,
    ]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BFA, BA:15678, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BGD: list.of(
    row(columns9)([
      0.0013, 0, 0.009, 0.4313, 0.0142, 0.0058, 0.0249, 0.005, 0.111, 0.2981, 0.3327, 0.1239,
      0.9089, 0.4598, 0.326, 0.1269, 0.1107, 0.0114,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BGD, BA:673, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BIH: list.of(
    row(ISIC_SECTIONS)([
      0.0896, 0.5695, 0.0377, 0.7822, 0.8222, 0.0308, 0.0153, 0.2597, 0.036, 0.2241, 0.0555, 0,
      0.1834, 0.2715, 0.9475, 0.8838, 0.7444, 0.3911, 0.148, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BIH, BA:493, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BLZ: list.of(
    row(columns10)([0, 0, 0, 0, 0, 0, 0.216, 0, 0, 0, 0.8475, 0.3436, 0.4574, 0, 0, 0]),
    2014,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BLZ, BA:934, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BOL: list.of(
    row(columns11)([
      0, 0.0964, 0.0041, 0.4002, 0.3808, 0.0036, 0.0019, 0.0119, 0, 0.0346, 0.1611, 0, 0.0063,
      0.0344, 0.9997, 0.8224, 0.5871, 0.0231, 0.1677, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BOL, BA:74, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BRA: list.of(
    row(columns12)([
      0, 0.0689, 0.0011, 0.0849, 0.2803, 0.0018, 0.0004, 0.0251, 0.0007, 0.011, 0.1392, 0.0126,
      0.0102, 0.9977, 0.6336, 0.3587, 0.0274, 0.0068, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BRA, BX:6355, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BRB: list.of(
    row(columns13)([
      0, 0, 0.6896, 0, 0.2211, 0, 0, 0.0778, 0, 0.1195, 0.8788, 0.7019, 0.4566, 0, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BRB, BA:338, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BRN: list.of(
    row(columns14)([
      0, 0.1173, 0, 0.6213, 0.3179, 0, 0, 0.237, 0, 0, 0, 0.9988, 0.6656, 0.6898, 0.2901, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BRN, BA:8230, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BTN: list.of(
    row(columns15)([
      0.0077, 0.5028, 0.1446, 0.9891, 0.1848, 0.0424, 0.0588, 0, 0.3695, 0.9106, 0.2929, 0.0404,
      0.985, 0.8887, 0.9233, 0.0982, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BTN, BA:625, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  BWA: list.of(row(columns16)([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5225, 0.7131, 0.6517, 0, 0]), 2024, {
    at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BWA, BX:15710, both sexes, public over all, ISIC rev. 4 sections',
  }),
  CHE: list.of(
    row(columns17)([
      0.0531, 0, 0, 0.2124, 0.2073, 0.0063, 0, 0.2158, 0.1232, 0.034, 0.0671, 1, 0.6566, 0.2037,
      0.1761, 0.0335, 0, 0.6817,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, CHE, BA:253, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  CHL: list.of(
    row(columns18)([
      0.0017, 0.0485, 0.0047, 0, 0.012, 0, 0.0749, 0, 0.0029, 0.0019, 0.6622, 0.2989, 0.3498,
      0.0406, 0.0074, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, CHL, BA:460, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  CMR: list.of(
    row(columns19)([
      0.0054, 0, 0.032, 0.2643, 0.305, 0.0377, 0.0093, 0.0628, 0, 0.1225, 0.2295, 0, 0.5205, 0.1433,
      0.8819, 0.6264, 0.3998, 0.0151,
    ]),
    2014,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, CMR, BX:7419, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  COL: list.of(
    row(columns20)([
      0, 0, 0, 0.0085, 0.0199, 0, 0.0006, 0, 0, 0.0141, 0, 0.0019, 0, 0.5138, 0.3658, 0.0546,
      0.0015, 0.0013, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, COL, BA:358, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  COM: list.of(
    row(columns21)([
      0, 0.6923, 0.088, 0.1752, 0.6901, 0.4959, 0, 0.9637, 0.7332, 0.7658, 0, 0.0901, 0.2077,
      0.4888,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, COM, BA:14125, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  CRI: list.of(
    row(columns22)([
      0, 0, 0, 0.8232, 0.3744, 0, 0.0024, 0, 0.2879, 0, 0, 0, 0.9393, 0.7776, 0.5673, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, CRI, BA:12883, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  DJI: list.of(
    row(columns23)([
      0, 0.0294, 0.2096, 0, 0.1821, 0.2301, 0.1697, 0.3266, 0.2512, 0.2791, 0, 0.1433, 0, 0.6088,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, DJI, BA:16955, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  DOM: list.of(
    row(columns24)([
      0.0063, 0, 0.8858, 0.7347, 0, 0.0063, 0.0181, 0.0075, 0.1098, 0, 0, 0, 1, 0.7029, 0.5899,
      0.021, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, DOM, BA:13413, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  ECU: list.of(
    row(columns25)([
      0, 0, 0.017, 0.7378, 0.4976, 0.0038, 0.0003, 0.0076, 0, 0.063, 0.07, 0.0146, 0.9747, 0.5993,
      0.3841, 0.0872, 0.0018, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ECU, BA:19, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  EGY: list.of(
    row(columns12)([
      0.0119, 0.3593, 0.0731, 0.8068, 0.5977, 0.0252, 0.0094, 0.0945, 0.0114, 0.3218, 0.5686,
      0.0938, 0.0589, 0.9543, 0.7926, 0.6367, 0.3094, 0.2244, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, EGY, BA:582, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  ETH: list.of(
    row(columns26)([
      0.0013, 0.0269, 0.0501, 0.5821, 0.304, 0.0673, 0.102, 0.0276, 0.7052, 0.7937, 0.7368, 0.8372,
      0.9614, 0.8926, 0.7705, 0.3735, 0.0282, 0.0007,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ETH, BA:1126, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  FJI: list.of(
    row(columns27)([
      0.0099, 0.1027, 0.673, 0.0539, 0.0361, 0.1432, 0.0385, 0.2036, 0.2488, 0.2946, 0.1544, 0.8393,
      0.8063, 0.5892, 0.4529, 0, 0.7543,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, FJI, BA:1135, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  FRA: list.of(
    row(ISIC_SECTIONS)([
      0.0185, 0, 0.0016, 0.1031, 0.2915, 0.0158, 0.0011, 0.0083, 0.0586, 0.0066, 0.0727, 0.0194,
      0.0441, 0.0082, 0.8825, 0.7957, 0.3189, 0.179, 0.0172, 0, 0.1595,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, FRA, BA:148, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GBR: list.of(
    row(columns28)([
      0.0299, 0.019, 0.0138, 0.026, 0.205, 0.0516, 0.0088, 0.0815, 0.0265, 0.0388, 0.0254, 0.0741,
      0.0632, 0.0609, 0.7877, 0.6741, 0.4757, 0.1242, 0.1172, 0.6816,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GBR, BA:666, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GEO: list.of(
    row(columns29)([
      0.0021, 0, 0.1226, 0.9159, 0, 0.2436, 0.1152, 0, 0, 0.1733, 0.0607, 1, 0.8319, 0.228, 0.5725,
      0, 1,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GEO, BA:13950, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GHA: list.of(
    row(columns30)([
      0.0054, 0.061, 0.0065, 0.5252, 0.2368, 0.0108, 0.0348, 0.1555, 0, 0.16, 0.237, 0.854, 0.5231,
      0.5686, 0.082,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GHA, BA:1163, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GIN: list.of(
    row(columns31)([
      0.0013, 0.0099, 0.0058, 0.1429, 0.0173, 0.0033, 0.0275, 0.064, 0.1702, 0.1495, 0.6972, 0.489,
      0.3332, 0.0222,
    ]),
    2014,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GIN, AA:14067, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GMB: list.of(
    row(columns32)([
      0.0045, 0, 0.601, 0.0024, 0.0824, 0.2545, 0, 0.1769, 0.0951, 0.9912, 0.5358, 0.5801, 0, 0,
    ]),
    2026,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GMB, BA:7014, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GNB: list.of(
    row(columns33)([0, 0, 0.0717, 0, 0.5252, 0, 0.5304, 0.4366, 0.8746, 0.6475, 0.72, 0, 0.086]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GNB, BB:15952, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GRC: list.of(
    row(columns34)([
      0.0084, 0.3229, 0.0146, 0.6233, 0.7198, 0.0075, 0.0054, 0.1283, 0.0657, 0.1503, 0, 0.0251,
      0.0549, 1, 0.7004, 0.4974, 0.2108, 0.1826, 0, 0.569,
    ]),
    2020,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GRC, BA:317, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GTM: list.of(
    row(columns35)([
      0, 0, 0.161, 0.1247, 0, 0, 0.0118, 0, 0.029, 0, 0, 0, 0.9821, 0.6769, 0.3459, 0.0347, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GTM, BA:660, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GUY: list.of(
    row(columns36)([
      0.1154, 0.1868, 0.6147, 0.6755, 0.0541, 0.021, 0.1078, 0.0435, 0.293, 0.2024, 0.9501, 0.8394,
      0.7151, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GUY, BA:1214, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  HND: list.of(
    row(columns37)([0, 0, 0, 0.542, 0, 0, 0, 0, 0, 0, 0.984, 0.687, 0.4033, 0, 0]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, HND, BX:504, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  HTI: list.of(
    row(columns38)([0, 0, 0, 0.1552, 0.055, 0, 0, 0.3724, 0.9746, 0.2468, 0.6407, 0, 0.0679, 0]),
    2012,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, HTI, BB:7725, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  IDN: list.of(
    row(columns11)([
      0.0011, 0.007, 0.0034, 0.0894, 0.0688, 0.0102, 0.002, 0.016, 0.0039, 0.0377, 0.051, 0.023,
      0.0994, 0.1259, 0.9908, 0.7985, 0.583, 0.1099, 0.0647, 0.0069,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, IDN, BA:510, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  IRN: list.of(
    row(columns12)([
      0.0056, 0.2922, 0.0328, 0.6486, 0.3271, 0.0047, 0.0044, 0.0422, 0.0144, 0.2433, 0.4854,
      0.0749, 0.0094, 0.8482, 0.7292, 0.56, 0.1371, 0.0529, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, IRN, BA:675, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  IRQ: list.of(
    row(columns39)([
      0.0085, 0.7118, 0.1651, 0.8439, 0.7085, 0.0241, 0.0154, 0.0853, 0.2247, 0.4772, 0, 0.5004,
      0.7227, 0.9773, 0.9642, 0.9234, 0.2261,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, IRQ, BA:16073, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  ISR: list.of(
    row(ISIC_SECTIONS)([
      0.0782, 0, 0.1045, 0.6938, 0.4949, 0.0353, 0.0166, 0.1847, 0.024, 0.0656, 0.104, 0.0492,
      0.0573, 0.1176, 0.9554, 0.7582, 0.4733, 0.2435, 0.3228, 0.0232, 0.7419,
    ]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ISR, BA:706, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  JAM: list.of(
    row(columns40)([
      0.0031, 0, 0.0124, 0.722, 0.0067, 0.0047, 0.1107, 0.0134, 0.0649, 0, 0.0706, 0.0315, 0.9744,
      0.7395, 0.597, 0.0761, 0.0765,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, JAM, BA:65, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  JOR: list.of(
    row(columns41)([
      0, 0, 0, 0, 0.0072, 0.009, 0.0452, 0, 0.0343, 0.0329, 0, 0, 0, 1, 0.6654, 0.5293, 0.1015,
      0.0661, 0, 0.9975,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, JOR, BA:682, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  JPN: list.of(
    row(columns42)([
      0.0043, 0, 0.1038, 0.0829, 0, 0.0067, 0.0072, 0.0143, 0.0022, 0.05, 0.0042, 0.9866, 0.4675,
      0.0933, 0.02, 0.0035, 0.017,
    ]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, JPN, BA:259, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  KEN: list.of(
    row(columns43)([
      0.0101, 0.2346, 0.2906, 0.0785, 0.0494, 0.1008, 0.2483, 0.4318, 0.4931, 0, 0.5547, 0.3037,
      0.8771, 0.6514, 0.6483, 0.059,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, KEN, BX:3465, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  KGZ: list.of(
    row(columns44)([
      0.0116, 0.307, 0.0848, 0.8203, 0.8746, 0.0338, 0.0166, 0.0708, 0.0103, 0.4095, 0.1926, 0.3706,
      0.098, 0.9581, 0.6597, 0.6271, 0.5373, 0, 0,
    ]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, KGZ, BA:496, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  KHM: list.of(
    row(columns45)([
      0, 0.049, 0, 0.0261, 0.0071, 0.0263, 0.1345, 0, 0.2055, 0.2572, 0.9671, 0.7496, 0.5755,
      0.0948, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, KHM, BA:1321, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  LAO: list.of(
    row(columns46)([
      0.0365, 0.0421, 0.0233, 0.0199, 0.1349, 0, 0.4888, 0.865, 0.6512, 0.8791, 0.904, 0.8742,
      0.0875, 0, 0.0079,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, LAO, BA:6651, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  LBN: list.of(
    row(columns47)([0, 0.0833, 0, 0.0148, 0, 0.0137, 0, 0.9999, 0.3565, 0.0888, 0.0418, 0, 0.6733]),
    2019,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, LBN, BA:14074, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  LKA: list.of(
    row(columns4)([
      0.0088, 0.0241, 0.7604, 0.3283, 0.0373, 0.0131, 0.1569, 0.0848, 0.2956, 0, 0.1833, 0.1625,
      0.9856, 0.7102, 0.6589, 0.2304, 0.0258, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, LKA, BA:1359, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  LSO: list.of(
    row(columns48)([
      0.0022, 0.1299, 0.0463, 0, 0, 0, 0, 0.1168, 0.9936, 0.7403, 0.6769, 0, 0.0676, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, LSO, BA:13, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MAR: list.of(
    row(ISIC_SECTIONS)([
      0.0041, 0.267, 0.0078, 0.3453, 0.2409, 0.0082, 0.0059, 0.0517, 0.0135, 0.0777, 0.0928, 0.0448,
      0.0581, 0.0321, 0.9508, 0.6742, 0.4168, 0.0497, 0.0194, 0.007, 0.2015,
    ]),
    2014,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MAR, AA:1383, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MDA: list.of(
    row(columns49)([
      0.0061, 0.3901, 0.9485, 0, 0.3401, 0.1081, 0.2178, 0.3367, 0.2811, 0.1832, 1, 0.9457, 0.8979,
      0.8056, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MDA, BA:571, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MDV: list.of(
    row(columns50)([
      0, 0.9848, 0.8655, 0.0466, 0.0449, 0.5907, 0.5221, 0.3035, 0.9804, 0.477, 0.5797, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MDV, BA:17293, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MEX: list.of(
    row(ISIC_SECTIONS)([
      0.0036, 0.0903, 0.0064, 0.3986, 0.4917, 0.0011, 0.0016, 0.0231, 0.0004, 0.0384, 0.0297,
      0.0049, 0.0128, 0.0165, 0.9679, 0.7198, 0.5143, 0.043, 0.0056, 0, 0.9324,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MEX, BA:463, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MKD: list.of(
    row(columns51)([
      0.0303, 0.1933, 0.0059, 0.5146, 0.8665, 0.0353, 0.1596, 0.0233, 0.0337, 0.0539, 0.076, 0.132,
      0.982, 0.9211, 0.6482, 0.3134, 0.1446, 0, 0.6236,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MKD, BA:501, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MLI: list.of(
    row(columns52)([
      0.0011, 0.0201, 0.0026, 0.0245, 0, 0.3506, 0.3313, 0.6172, 0.4882, 0.4134, 0, 0.0753, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MLI, BA:219, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MMR: list.of(
    row(columns53)([
      0.0042, 0.0893, 0.0372, 0.8022, 0.0385, 0.0066, 0.0635, 0.1667, 0.1698, 0.2909, 0.5207,
      0.9891, 0.8532, 0.4673, 0, 0.0083,
    ]),
    2020,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MMR, BA:7009, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MNE: list.of(
    row(columns54)([
      0.0865, 0.5751, 0.9028, 0.9985, 0.0196, 0.3674, 0, 0.3035, 0.0975, 0.1552, 1, 0.9326, 0.7928,
      0.4714, 0.3705, 0,
    ]),
    2020,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MNE, BA:14129, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MNG: list.of(
    row(columns55)([
      0.0028, 0.1084, 0.007, 0.4513, 0.6172, 0, 0.0833, 0.0865, 0, 0.22, 0.1165, 0.9908, 0.8469,
      0.6231, 0.4873, 0.028, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MNG, BA:702, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MOZ: list.of(
    row(columns56)([0, 0, 0, 1, 0, 0.0436, 0, 0, 0, 0, 1, 0.9376, 0.6456, 0, 0.3828, 0]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MOZ, BB:8363, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MRT: list.of(
    row(columns57)([
      0.0173, 0.274, 0.0545, 0.3305, 0.0259, 0.0296, 0, 0.3048, 0.4409, 0, 0.1978, 0.4204, 0.9075,
      0.5331, 0.6316, 0, 0.0967,
    ]),
    2019,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MRT, BB:16077, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MUS: list.of(
    row(columns58)([
      0.0664, 0, 0.801, 0.7131, 0.033, 0.0093, 0.2429, 0, 0.1135, 0.2422, 0.0689, 0.0216, 0.992,
      0.5011, 0.6593, 0.1322, 0, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MUS, BA:82, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MWI: list.of(
    row(columns59)([
      0.0105, 0.1781, 0.2824, 0.0421, 0.0506, 0.2504, 0.1455, 0, 0.4659, 0.3869, 0.6613, 0.7758,
      0.7462, 0.0236,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MWI, BA:1448, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  NAM: list.of(
    row(columns60)([
      0.0264, 0.2144, 0.0691, 0.3539, 0.549, 0.0636, 0.0349, 0.1773, 0.015, 0.4997, 0.1659, 0.4288,
      0.1977, 0.8604, 0.7488, 0.5993, 0.0601, 0,
    ]),
    2018,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NAM, BA:1468, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  NPL: list.of(
    row(columns61)([
      0.0143, 0, 0.5266, 0.1053, 0.0394, 0, 0.1863, 0.1348, 0.2633, 0.3494, 0.8692, 0.5972, 0.4368,
      0, 0,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NPL, BB:7344, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  PAK: list.of(
    row(columns62)([
      0, 0.0585, 0.0049, 0.846, 0.7212, 0.0011, 0, 0.0251, 0.0474, 0.1399, 0, 0.2519, 0.036, 0.9959,
      0.4799, 0.3973, 0.0785, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, PAK, BA:538, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  PAN: list.of(
    row(columns63)([
      0, 0, 0.5677, 0.014, 0, 0.1351, 0, 0.2095, 0.0539, 0, 1, 0.7437, 0.5759, 0.1936, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, PAN, BA:511, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  PER: list.of(
    row(columns64)([0, 0, 0.176, 0.1271, 0, 0, 0.1186, 0, 0.0092, 0, 1, 0.5552, 0.5973, 0, 0]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, PER, BA:16208, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  PHL: list.of(
    row(columns65)([
      0, 0, 0, 0.0503, 0.2905, 0, 0, 0.0018, 0, 0.0537, 0.0093, 0, 0.9999, 0.7146, 0.3487, 0.0108,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, PHL, BA:629, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  POL: list.of(
    row(columns11)([
      0.0207, 0.6356, 0.0274, 0.5259, 0.5935, 0.0169, 0.0097, 0.1915, 0.0334, 0.0377, 0.1248,
      0.1655, 0.0793, 0.0462, 1, 0.8193, 0.6353, 0.4876, 0.0779, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, POL, BA:432, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  PSE: list.of(
    row(columns66)([
      0, 0, 0, 0, 0, 0.0131, 0, 0.1144, 0, 0, 0.9633, 0.653, 0.3941, 0, 0.0622, 0, 0.8105,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, PSE, BA:592, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  RWA: list.of(
    row(columns67)([
      0.0027, 0, 0, 0.3087, 0.0207, 0, 0, 0, 0, 0.0614, 0.0867, 0.9841, 0.7477, 0.7236, 0, 0.0715,
      0, 1,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, RWA, BA:1590, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SDN: list.of(
    row(columns68)([
      0.0301, 0, 0, 0.1099, 0.9314, 0, 0.2529, 0.463, 0.9686, 0.7507, 0.6479, 0.0763, 0,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SDN, BA:1603, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SEN: list.of(
    row(columns69)([
      0.0103, 0.0901, 0.0615, 0.2563, 0.4565, 0.0311, 0.0067, 0.0884, 0.163, 0.2228, 0, 0.5385,
      0.3094, 0.8751, 0.5835, 0.753, 0.1035, 0.0446,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SEN, BA:13368, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SGP: list.of(
    row(columns70)([0, 0, 0, 0.489, 0, 0, 0, 0, 0, 0.0179, 0.0616, 0, 1, 0.3035, 0.0144, 0.0842]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SGP, BA:5873, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SLB: list.of(
    row(columns71)([
      0.0113, 0, 0.036, 0.0825, 0.0236, 0.1697, 0.2178, 0.4614, 0.2143, 0.8015, 0.8067, 0.4539, 0,
      0.1037,
    ]),
    2013,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SLB, BB:14050, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SLE: list.of(
    row(columns72)([
      0, 0.0386, 0, 0.0431, 0, 0.3738, 0.2993, 0.2991, 0.8878, 0.7195, 0.5848, 0, 0, 0,
    ]),
    2018,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SLE, BX:15953, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SOM: list.of(
    row(columns73)([
      0.0159, 0, 0, 0.0404, 0.029, 0.0706, 0, 0.2858, 0.4902, 0.9024, 0.3133, 0.6005, 0.1003,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SOM, BB:16925, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SRB: list.of(
    row(columns11)([
      0.0207, 0.5733, 0.05, 0.9248, 0.807, 0.073, 0.014, 0.3194, 0.0515, 0.1959, 0.2018, 0.3275,
      0.1207, 0.3283, 0.9982, 0.8887, 0.8464, 0.3423, 0.0847, 0,
    ]),
    2020,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SRB, BA:467, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SVK: list.of(
    row(columns28)([
      0.2159, 0.1465, 0.0885, 0.3905, 0.4247, 0.0579, 0.0688, 0.3756, 0.0953, 0.0796, 0.1263,
      0.0801, 0.1636, 0.1228, 0.9856, 0.9134, 0.5883, 0.423, 0.0624, 0,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SVK, BA:398, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TCD: list.of(
    row(columns74)([
      0, 0, 0, 0, 0.0462, 0, 0, 0.3582, 0.2352, 0.9416, 0.5288, 0.4998, 0, 0.0511, 0,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TCD, BB:15712, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TGO: list.of(
    row(columns75)([
      0, 0, 0, 0, 0, 0.0505, 0, 0.3029, 0.5611, 0.6937, 0.5544, 0.2936, 0, 0.0287, 0,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TGO, BB:16196, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  THA: list.of(
    row(columns76)([
      0.0002, 0, 0.0019, 0.8079, 0.5651, 0.067, 0.0005, 0.1066, 0.1238, 0, 0.0843, 0.0063, 0.9991,
      0.7607, 0.6982, 0.069, 0.004, 0, 1,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, THA, BA:741, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TJK: list.of(
    row(columns77)([
      0.0233, 0.1773, 0.9054, 0.8758, 0.0395, 0.0328, 0.125, 0.6314, 0.6702, 0.5858, 0.9255, 0.9592,
      0.918, 0.7757, 0.2476,
    ]),
    2016,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TJK, BA:498, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TLS: list.of(
    row(columns78)([
      0.0381, 0, 0.1072, 0.352, 0.1039, 0.4097, 0.5719, 0.9519, 0.9662, 0.8499, 0.9356, 0.9866,
      0.969, 0.2642,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TLS, BA:3050, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TON: list.of(
    row(columns79)([
      0, 0.9641, 0.7876, 0.0471, 0.4566, 0, 0.5771, 0.5499, 0.2479, 0.9958, 0.9159, 0.8593, 0.6748,
      0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TON, BB:16119, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TUN: list.of(
    row(columns80)([
      0.0324, 0.5858, 0.0269, 0.8187, 0.5842, 0.0124, 0.0167, 0.3002, 0.0336, 0.214, 0.307, 0.0993,
      0.1539, 0.9686, 0.7809, 0.5623, 0.3762, 0.0377, 0, 0,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TUN, BB:16926, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TUR: list.of(
    row(ISIC_SECTIONS)([
      0.0048, 0.1185, 0.0058, 0.0632, 0.1894, 0.0031, 0.0009, 0.0496, 0.021, 0.0194, 0.155, 0,
      0.0274, 0.0719, 1, 0.7033, 0.4714, 0.1215, 0.1102, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TUR, BA:622, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TZA: list.of(
    row(columns81)([
      0.003, 0.0183, 0.4647, 0.4329, 0.0255, 0.0036, 0.0321, 0.0106, 0.3459, 0.2259, 0.7334, 0.0853,
      0.8738, 0.8402, 0.6521, 0.0964, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TZA, BA:1743, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  URY: list.of(
    row(columns82)([
      0, 0, 0.0151, 0.64, 0.3681, 0.04, 0.0294, 0.012, 0.1482, 0.2684, 0, 0.0673, 0.0246, 0.9416,
      0.6383, 0.2369, 0.1202, 0.0107, 0, 0,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, URY, BA:348, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  USA: list.of(
    row(ISIC_SECTIONS)([
      0.0196, 0.0086, 0.008, 0.1096, 0.249, 0.0286, 0.0047, 0.2462, 0.0073, 0.0148, 0.0145, 0.0238,
      0.0253, 0.0625, 0.9377, 0.6086, 0.0729, 0.142, 0.0042, 0, 1,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, USA, BA:453, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  VNM: list.of(
    row(columns28)([
      0.0059, 0.5383, 0.0153, 0.6738, 0.3479, 0.0066, 0.0069, 0.0633, 0.0052, 0.3207, 0.3242,
      0.0123, 0.1407, 0.0567, 0.8645, 0.7923, 0.6817, 0.1023, 0.0046, 0.8978,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, VNM, BA:1788, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  VUT: list.of(
    row(columns83)([
      0.0072, 0, 0.1181, 0.0121, 0.0958, 0.2855, 0.4714, 0, 0.5023, 0.2964, 0.887, 0.8615, 0.7302,
      0.1093, 0.279, 0, 0.6137,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, VUT, BA:16938, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  GNQ: list.of(
    row(columns84)([0, 0, 0.2435, 0, 0, 0, 0, 0.1793, 0, 0, 0.7764, 0.5376, 0.3945, 0, 0]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GNQ, BB:16937, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  MHL: list.of(
    row(columns85)([
      0.2056, 0.5019, 0.8203, 0.7143, 0.462, 0.225, 0.5128, 0.3132, 0.843, 0.6738, 0.7235, 0.5182,
      0.8863, 0.8669, 0.9244, 0.7234, 0.2185, 0.0459, 0.641,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MHL, AA:1406, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  SYC: list.of(
    row(columns86)([
      0.9705, 0.7685, 0, 0.1713, 0.4267, 0.2532, 0.4208, 0.3187, 0.182, 0.0413, 0.971, 0.7988,
      0.7234, 0.201, 0, 0.764,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SYC, BA:2524, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  TUV: list.of(
    row(columns87)([
      0.3871, 0.5812, 0.8438, 0.9565, 0.7379, 0.1826, 0.7739, 0.7297, 0.7866, 0.7273, 0.6416,
      0.9272, 0.948, 0.8872, 0.473,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, TUV, AA:1732, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
  WLF: list.of(
    row(columns88)([0, 0, 0, 0, 0, 0, 0.3529, 0, 0.8837, 0.587, 0, 0.9679, 0.9575, 0.8739]),
    2023,
    {
      at: 'EMP_TEMP_SEX_ECO_INS_NB_A, WLF, AA:12841, both sexes, public over all, ISIC rev. 4 sections',
    },
  ),
} satisfies ByCountry;
