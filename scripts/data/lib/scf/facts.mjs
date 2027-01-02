// The facts that we take from the US Survey of Consumer Finances of 2025: who owns shares by tenth of income (wealth.mjs), and savings,
// shares and home loans by class of work (cohorts_facts.mjs). Both change together, so that they never come from two years.
// The file is SCFP2025.csv in https://www.federalreserve.gov/econres/files/scfp2025excel.zip, unpacked to data/raw/scf25.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { curl } from '../download.mjs';
import { employees, familiesIn, OF_CLASS, ownersByTenth, ownersOfAll, roughly } from './survey.ts';

export const YEAR = 2025;
const RAW = 'data/raw/scf25/';
export const SOURCE = 'fed_scf_2025';
export const PUBLISHED = {
  source_id: 'fed_changes_2025',
  title:
    'Changes in U.S. Family Finances from 2022 to 2025: Evidence from the Survey of Consumer Finances',
  publisher: 'Board of Governors of the Federal Reserve System',
  url: 'https://www.federalreserve.gov/publications/october-2026-changes-in-us-family-finances-from-2022-to-2025.htm',
  accessed: '2027-01-02',
  licence: 'Public domain (US government work)',
};
/** Families that own shares, by usual income, box 3 of the publication. It counts from a fuller file than the public one. */
const GROUPS = [
  { to: 5, share: 0.31, name: 'the lower half' },
  { to: 9, share: 0.77, name: 'the next four tenths' },
  { to: 10, share: 0.97, name: 'the top tenth' },
];
const ALL = 0.56;

export function survey(year) {
  const name = 'scfp' + year + 'excel.zip';
  mkdirSync(RAW, { recursive: true });
  if (!existsSync(RAW + name)) {
    curl([
      '-sS',
      '-f',
      '-L',
      '-m',
      '300',
      '-o',
      RAW + name,
      'https://www.federalreserve.gov/econres/files/' + name,
    ]);
  }
  return familiesIn(
    execFileSync('unzip', ['-p', RAW + name, 'SCFP' + year + '.csv'], {
      encoding: 'utf8',
      maxBuffer: 2 ** 27,
    }),
  );
}
const mean = list => list.reduce((sum, one) => sum + one, 0) / list.length;

export function byTenth(families, who, read) {
  const shares = ownersByTenth(families);
  const ends = roughly(families, one => ownersByTenth(one));
  const facts = shares.map((share, k) => ({
    iso3: 'USA',
    indicator: 'equity_share_by_band',
    category: 'd' + (k + 1),
    value: Number(share.toPrecision(5)),
    unit: 'share',
    year: YEAR,
    source_id: SOURCE,
    locator:
      'SCFP2025.csv: HEQUITY = 1, weighted by WGT, tenth ' + (k + 1) + ' of usual income NORMINC',
    quality: 'measured',
    method_id: 'm_equity_share_by_band',
    note:
      'Shares held directly, in funds, or in retirement and managed accounts. Families of every age. Roughly ' +
      (100 * ends[k].low).toFixed(0) +
      '% to ' +
      (100 * ends[k].high).toFixed(0) +
      '%, by drawing the families of the survey anew',
  }));
  const checks = shares.map((share, k) => {
    const from = k < 5 ? 0 : k < 9 ? 5 : 9;
    const group = GROUPS.find(({ to }) => k < to);
    const ours = mean(shares.slice(from, group.to));
    return {
      iso3: 'USA',
      indicator: 'equity_share_by_band',
      category: 'd' + (k + 1),
      check: 'second_source',
      second_source_id: PUBLISHED.source_id,
      second_value: group.share,
      second_year: YEAR,
      compared_value: Number(ours.toFixed(4)),
      difference_pct: (100 * (group.share / ours - 1)).toFixed(1),
      result: Math.abs(group.share - ours) < 0.01 ? 'agrees' : 'differs_open',
      checked_by: who,
      checked_on: read,
      note:
        'Published for ' +
        group.name +
        ' of families by usual income, against our tenths together. All families: ' +
        ALL +
        ' there, ' +
        ownersOfAll(families).toFixed(4) +
        " here. It can't confirm a single tenth, and it is the same survey",
    };
  });
  return { facts, checks };
}

const CLASSES = {
  1: {
    name: 'managerial or professional',
    cohorts: 'health teachers software business_pro knowledge_other managers health_teaching',
  },
  2: {
    name: 'technical, sales or services',
    cohorts:
      'cashiers shop_market fast_food hospitality cleaners care_workers protect_armed office_clerks call_centre clerks care_protect shops',
  },
  3: {
    name: 'other (production, craft, repair, operators, labourers, farm work)',
    cohorts:
      'builders_drivers farm_workers farm_labour farm_sellers factory builders drivers labourers',
  },
};
const WORDS = {
  liquid_savings_months: {
    unit: 'months',
    where: 'median of LIQ / (WAGEINC / 12)',
    what: 'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid)',
  },
  mortgage_share: {
    unit: 'share',
    where: 'HNH_MORT',
    what: 'Share of families with a mortgage or home-equity loan on their home',
  },
  equity_holding_share: {
    unit: 'share',
    where: 'HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
    what: 'Share of families holding any shares, directly or through funds or retirement accounts',
  },
};
/** The public file knows only three classes of work. Each cohort takes the one that most of its people are in. */
export const byCohort = families =>
  Object.entries(CLASSES).flatMap(([kind, { name, cohorts }]) => {
    const those = employees(families, Number(kind));
    return Object.entries(WORDS).flatMap(([indicator, { unit, where, what }]) => {
      const value = Number(OF_CLASS[indicator](those).toFixed(3));
      const [ends] = roughly(those, one => [OF_CLASS[indicator](one)]);
      return cohorts.split(' ').map(category => ({
        iso3: 'USA',
        indicator,
        category,
        value,
        unit,
        year: YEAR,
        source_id: SOURCE,
        locator:
          'SCFP2025.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "' +
          name +
          '", weight WGT over the five implicates; ' +
          where,
        quality: 'estimated',
        method_id: 'm_cohort_from_scf_class',
        note:
          what +
          ', roughly ' +
          ends.low.toFixed(2) +
          ' to ' +
          ends.high.toFixed(2) +
          ' by drawing the families anew. Same for every cohort of the class.',
      }));
    });
  });
