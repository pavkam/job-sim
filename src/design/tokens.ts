/** The colours of tokens.css for canvas and charts. tokens.test.ts keeps both in step. Explained in DESIGN.md. */
import type { GroupId } from '../contract/ids';

export const color = {
  ground: '#d3e2e1',
  plate: '#f3f7f6',
  plateNear: '#e3ecec',
  land: '#b5cdcc',
  ghost: '#c3d4d4',
  line: '#b3c6c6',
  deep: '#0d3b45',
  deepRaised: '#1d5661',
  deepLine: '#2f606a',
  ink: '#12282e',
  inkSoft: '#435b64',
  onDeep: '#f0f6f5',
  onDeepSoft: '#b8d0d0',
  sun: '#ffc62e',
  lost: '#12282e',
  created: '#ffc62e',
  createdPale: '#ffe9ae',
  createdLine: '#a87a00',
  markSober: '#41525a',
  kept: '#1d5661',
  gone: '#b86a34',
  keptOnDeep: '#e6f1ee',
  goneOnDeep: '#d97f4a',
} as const;

/** Where a person came from. A figure keeps this colour for life. */
export const groupColor: Readonly<Record<GroupId, string>> = {
  farming: '#0c6d04',
  factory: '#c9213b',
  trades: '#c07400',
  services: '#e757ae',
  care: '#019285',
  office: '#248aef',
  knowledge: '#5a3eb7',
  executive: '#442a00',
};

/** Names that fit beside a row or above a small graph. The full names are in the contract. */
export const groupShortName: Readonly<Record<GroupId, string>> = {
  farming: 'Farming and fishing',
  factory: 'Factory and production',
  trades: 'Building and transport',
  services: 'Shops, food and hotels',
  care: 'Care, health, teaching',
  office: 'Office and clerical',
  knowledge: 'Professionals',
  executive: 'Managers, lawmakers',
};

/** World map, from low to high. */
export const mapRamp = ['#35707a', '#56929a', '#83b2b6', '#b4d1d1', '#e6f1ee'] as const;
export const mapNone = '#2b5661';
