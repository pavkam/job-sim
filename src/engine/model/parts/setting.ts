/** What all parts of a run read and none of them changes: the country at its start, the rules, and the series that they write to. */
import {
  BAND_IDS,
  GROUP_IDS,
  yearCount,
  type Country,
  type Scenario,
  type Taxonomy,
} from '../../../contract';
import { readFacts } from '../readFacts';
import { valuesAtStart } from '../atStart';
import { Book } from '../book';
import type { CountryDefinition } from '../define';
import type { Effects } from '../effects';
import { sumOf } from '../numbers';
import { partPaid } from '../benefitsNow';
import { beginOpenDoors } from '../openDoors';
import { beginCareInRun } from '../careBought';
import { buildingsLack, madeByPeople } from '../buildingsStandOf';
import { childCareLacks, childCareOf } from '../childCareOf';
import { PASSED_WITHIN } from '../money';
import { beginOwnIncome } from '../ownIncome';
import { startingHere, startingLacks } from '../startingOwnOf';
import { splitHere } from '../closingOf';
import { employedOf } from '../ownWork';
import { readRules } from '../rules';
import { fundHere } from '../fundHere';
import { productionOf } from '../materials';
import { beginStateActs } from '../stateActs';
import { stateAnswersLack, stateAnswersOf } from '../stateAnswersOf';
import { higherBy, shopTaxes } from '../taxation';
import type { Abroad, Probe } from '../simulation';
import type { Start } from '../start';
import { beginOwnersSpending } from '../ownersSpending';
import { spentAtFirst } from '../ownBook';
import { beginPartners } from '../partners';
import { sharingHere } from '../sharedPay';
import { beginMigration } from '../migration';
import { beginOwnHere } from '../ownHere';
import { wantsLack, wantsToOwn } from '../wantsToOwn';
import { ofLastingDollar } from './ends';
import { costToFill, hiringHere, hiringLacks } from '../hiringHere';
import { lettingLacks, lettingOf } from '../lettingOf';
import { beginStateStaff, madeByState } from '../stateStaff';
import { beginGroupPay } from '../groupPay';
import { payOfWorkLacks } from '../payOfWorkOf';
import { beginMarkets } from '../markets';
import { beginHomeMarket } from '../homeMarket';
import { beginHolders } from '../incomeHolders';
import { beginLending } from '../lending';
import { beginLoansHere } from '../loansHere';
import { beginOwnersHere } from '../ownersHere';

export interface Given {
  readonly country: Country;
  readonly scenario: Scenario;
  readonly taxonomy: Taxonomy;
  readonly definition: CountryDefinition;
  readonly effects: Effects;
  readonly start: Start;
  readonly abroad: Abroad | undefined;
  readonly probe: Probe | undefined;
}

export function settingOf(given: Given) {
  const { country, scenario, taxonomy, definition, effects, start, probe } = given;
  const inputs = readFacts(country, start.factGaps);
  const fact = inputs.need;
  const months = yearCount(scenario) * 12;
  const { total, income, gdp: gdp0, sectors } = start;
  const jobs0 = Float64Array.from(start.jobs);
  const working0 = sumOf(jobs0);

  const e = readRules(effects);
  const unemployed0 = start.onBenefits + start.noIncome;

  const atStart = valuesAtStart(
    country,
    start,
    e,
    effects,
    fact,
    definition.money.currency.rate ?? 0,
    inputs,
  );
  const { taxes } = start;
  const bankTerms = probe?.newRules?.lending;
  const base = bankTerms
    ? {
        ...atStart.base,
        bankLosses: bankTerms.credit * gdp0 * atStart.base.badLoans * bankTerms.yearlyLoss,
      }
    : atStart.base;
  const book = new Book(base, months, !!probe?.newRules?.markets, country.iso3);
  const groupPay = GROUP_IDS.map((_, g) =>
    new Float64Array(months + 1).fill(income[g]! * start.payPart),
  );
  const groupMarketPay = groupPay.map(pay => Float64Array.from(pay));
  /** How much prices, and pay with them, usually rise a year. */
  const usualRise =
    inputs.whenKnown(
      'inflation_expected',
      'the inflation target or the observed rate for usual price changes',
    ) ??
    inputs.optionalFact('inflation_target') ??
    inputs.or(0, 'inflation');
  /** Part of what is bought that is made at home. */
  const kept = start.gdp / (start.gdp + Math.max(0, start.imports));
  const missing = probe?.missing;
  if (missing?.financed) {
    if (missing.homes && missing.financed.homes) {
      throw new Error('Either give actual home building or give credit for new homes');
    }
    for (const [kind, path] of Object.entries(missing.financed)) {
      for (let month = 1; month <= months; month++) {
        const share = path[month]!;
        if (!(share >= 0 && share <= 1)) {
          throw new Error(
            'Missing or invalid financing for ' + kind + ' in month ' + String(month),
          );
        }
      }
    }
  }
  /** Under the new rules only: who has an employer who could lay them off. */
  const forThemselves = probe?.newRules?.ownWork
    ? taxonomy.sectors.map(({ id }, s) =>
        GROUP_IDS.some((_, g) => sectors.jobs[s * GROUP_IDS.length + g]! > 0)
          ? start.farms && id === 'agri'
            ? 1 - start.farms.hired
            : fact('sector_self_employed_share', id)
          : 0,
      )
    : undefined;
  /** What who works alone earns at the start, by kind of business and by group. Nothing where nobody does. */
  const ownWork = forThemselves?.some(part => part > 0)
    ? splitHere(country, start, taxonomy, undefined, inputs)
    : undefined;
  const employed = forThemselves && employedOf(sectors.jobs, forThemselves, jobs0, ownWork);
  if (probe?.newRules?.ownEarns && !probe.newRules.ownWork) {
    throw new Error(
      'Who can be laid off has no earnings of their own: turn on `ownWork` with `ownEarns`',
    );
  }
  /** Under the new rules only: their earnings follow their customers and the price that they get. */
  const ownIncome =
    probe?.newRules?.ownEarns &&
    ownWork &&
    forThemselves &&
    beginOwnIncome({
      sectors,
      ids: taxonomy.sectors.map(({ id }) => id),
      gdp: gdp0,
      split: ownWork,
      alone: forThemselves,
      buyers: probe.newRules.ownEarns,
      passOn: effects.of('cost_price_pass_through'),
      within: PASSED_WITHIN,
    });
  const ownPay =
    ownWork &&
    GROUP_IDS.map((_, g) =>
      ownWork.reduce((sum, { ofPay }, s) => {
        const at = s * GROUP_IDS.length + g;
        return sum + sectors.jobs[at]! * sectors.pay[at]! * ofPay;
      }, 0),
    );
  if (probe?.newRules?.closing && !employed) {
    throw new Error(
      'Only businesses with employees close by this rule: turn on `ownWork` with `closing`',
    );
  }
  /** Under the new rules only, and where every fact is known: child care by who is at work. */
  const careHere = probe?.newRules?.childCare && childCareOf(country);
  const childCare =
    careHere && probe.newRules?.childCare
      ? beginCareInRun({
          care: careHere,
          staysHome: probe.newRules.childCare,
          sector: taxonomy.sectors.findIndex(({ id }) => id === 'social_care'),
          start,
          months,
        })
      : undefined;
  /** Under the new rules only: the places of each kind of business, open and shut. */
  if (probe?.newRules?.businessTerms && !(probe.newRules.closing && employed)) {
    throw new Error('Commercial leases and supplier credit need whole places and ownWork');
  }
  const doors =
    probe?.newRules?.closing && employed
      ? beginOpenDoors({
          country,
          start,
          taxonomy,
          months,
          employed,
          childCare,
          expectMonths: e.salesExpectedMonths,
          buildMonths: e.capitalGapMonths,
          uncounted: probe.newRules.uncounted,
          debtsBySize: probe.newRules.debtsBySize,
          lostOfDebt: e.bankLoss,
          ...(probe.newRules.businessTerms && {
            contracts: { terms: probe.newRules.businessTerms, vacancy: atStart.vacancy0 },
          }),
        })
      : undefined;
  /** Under the new rules only: the part of what a kind of business makes that needs its people. */
  const byPeople: ReadonlyMap<string, number> = probe?.newRules?.buildings
    ? madeByPeople(country)
    : new Map();
  if (probe?.newRules?.buildings && byPeople.size === 0) {
    throw new Error(
      `${country.iso3} lacks what property makes by its people: ${buildingsLack(country).join(', ')}`,
    );
  }
  /** Under the new rules only: in which kinds of business one more person pays. */
  const hiring = probe?.newRules?.hiring
    ? hiringHere(
        country,
        start,
        taxonomy.occupations,
        effects,
        s => byPeople.get(taxonomy.sectors[s]!.id) ?? 1,
      )
    : undefined;
  if (probe?.newRules?.hiring && !hiring) {
    throw new Error(
      `${country.iso3} lacks what hiring goes by: ${hiringLacks(country).join(', ') || 'pay by occupation'}`,
    );
  }
  if (probe?.newRules?.letting && !(hiring && doors)) {
    throw new Error(
      'Who is let go hangs on open doors and on who is hired back: turn on `closing` and `hiring` with `letting`',
    );
  }
  /** Under the new rules only: by what law companies let each group go. */
  const toFill = probe?.newRules?.letting && costToFill(country, taxonomy.occupations, effects);
  const lettingBy = toFill && lettingOf(country, id => toFill[GROUP_IDS.indexOf(id)]!, inputs);
  if (probe?.newRules?.letting && !lettingBy) {
    throw new Error(
      `${country.iso3} lacks what letting people go hangs on: ${lettingLacks(country).join(', ')}`,
    );
  }
  const letting = lettingBy ? GROUP_IDS.map(lettingBy) : undefined;
  /** Whom the state employs goes with what it buys. */
  const stateStaff = beginStateStaff(() => madeByState(country, taxonomy, sectors, inputs), months);
  const leaves = probe?.newRules?.ownLeaves;
  const ownLeaves = leaves !== undefined;
  if (ownLeaves && !(probe?.newRules?.payOfWork && ownIncome)) {
    throw new Error(
      'Who works alone leaves by what a job and their own work are worth: turn on `payOfWork` and `ownEarns` with `ownLeaves`',
    );
  }
  const starts = probe?.newRules?.starting;
  if (starts && !(probe.newRules?.payOfWork && ownIncome)) {
    throw new Error(
      'Who starts for themselves goes by what a job and own work are worth: turn on `payOfWork` and `ownEarns` with `starting`',
    );
  }
  if (starts && ownLeaves) {
    throw new Error('Who starts for themselves is not tied to who leaves their own work yet');
  }
  /** Under the new rules only: what each kind of work pays, and who does it now, as far as the shock is drawn. */
  const payOfWork = probe?.newRules?.payOfWork
    ? beginGroupPay({
        inputs,
        country,
        scenario,
        taxonomy,
        start,
        effects,
        usualRise,
        end: probe.newRules.payOfWork,
        months,
        alone: employed?.forThemselves,
        ...(ownLeaves &&
          ownIncome &&
          employed && {
            own: {
              turn: leaves.turn,
              people: ownIncome.people,
              industries: GROUP_IDS.map((_, g) => {
                const staff = jobs0[g]! - employed.forThemselves[g]!;
                const aJob =
                  staff > 0 ? (jobs0[g]! * income[g]! - (ownPay?.[g] ?? 0)) / staff : income[g]!;
                return ownIncome.kinds.flatMap(kind => {
                  const people = kind.people[g]!;
                  return people > 0 && aJob > 0
                    ? [{ people, earned: kind.own[g]! / people / aJob }]
                    : [];
                });
              }),
            },
          }),
      })
    : undefined;
  if (probe?.newRules?.payOfWork && !payOfWork) {
    throw new Error(
      `${country.iso3} lacks what pay by kind of work goes by: ${payOfWorkLacks(country, taxonomy.occupations).join(', ') || 'pay by occupation'}`,
    );
  }
  /** Under the new rules only: who starts for themselves for want of a job. */
  const starting =
    starts &&
    ownIncome &&
    payOfWork &&
    startingHere({
      inputs,
      workLeft:
        starts.cheaper?.workLeft === 'as estimated' ? effects.of('ai_start_work_left') : undefined,
      consumption: start.consumption / gdp0,
      country,
      ids: taxonomy.sectors.map(({ id }) => id),
      occupations: taxonomy.occupations,
      sectors,
      ownIncome,
      asked: payOfWork.kinds.asked,
      finding: fact('job_finding_rate'),
      end: starts,
    });
  if (starts && !starting) {
    throw new Error(
      `${country.iso3} lacks what starting for oneself goes by: ${startingLacks(
        country,
        taxonomy.sectors.map(({ id }) => id),
        starts.noChoice,
      ).join(', ')}`,
    );
  }
  const childCareMissing = probe?.newRules?.childCare ? childCareLacks(country) : undefined;
  const closes = probe?.newRules?.state;
  if (probe?.newRules?.debtFalls && !closes) {
    throw new Error('Counting interest as debt falls needs a state that answers');
  }
  const extraction =
    given.abroad?.materials && productionOf(start, taxonomy, given.abroad.materials.net, inputs);
  const fund =
    extraction &&
    fundHere(
      inputs,
      gdp0,
      extraction.state * (extraction.made.fuel + extraction.made.metals),
      months,
    );
  const answers = closes && stateAnswersOf(country, closes, !!fund);
  if (
    answers &&
    Object.keys(country.facts).some(key => key.startsWith('budget_rule_years:union|'))
  ) {
    inputs.whenKnown(
      'budget_rule_years',
      'the scenario’s years to balance the budget',
      'union',
      closes === 'soon' ? 'plan' : 'plan_longest',
    );
  }
  if (closes && (!answers || !probe?.newRules?.rate)) {
    throw new Error(
      `${country.iso3} lacks what the state's answer goes by: ${stateAnswersLack(country, !!fund).join(', ') || 'what lenders expect of the rate'}`,
    );
  }
  /** Under the new rules only: a state that closes its books. */
  const stateActs = answers
    ? beginStateActs({
        here: probe?.newRules?.debtFalls
          ? { ...answers, law: { ...answers.law, afterPayingBack: true } }
          : answers,
        takes: { pay: atStart.taxOnPay, profits: start.taxes.profit },
        spends: {
          people: atStart.base.welfareCost,
          // Of all it spends without interest, what it buys and what its staff earns. What it pays companies is no lever yet.
          buys: Math.max(0, start.state),
        },
        years: inputs.or(1, 'debt_maturity'),
      })
    : undefined;
  const cutOutside = (month: number): number =>
    (probe?.stateCut ?? 0) - (missing?.state[month] ?? 0);
  const stateCut = stateActs
    ? (month: number): number => cutOutside(month) + stateActs.buysLess() / gdp0
    : cutOutside;
  /** What moves from outside and what the state does itself, together. */
  const withAnswer = (
    outside: ((month: number) => number) | undefined,
    own: (() => number) | undefined,
  ): ((month: number) => number) | undefined =>
    own ? month => (outside?.(month) ?? 0) + own() : outside;
  const lasting = probe?.newRules?.lasting;
  /** Of a dollar that lasts, what people spend. Under the new rules only. */
  const wants = probe?.newRules?.wants;
  /** What people own is counted against the same growth as what the state owes. */
  const owning = wants && {
    perOwned: effects.of('wealth_effect_stocks'),
    grows: answers?.grows ?? 0,
  };
  const years = wants && wantsToOwn(country, start.consumption / atStart.partSpent() / gdp0, wants);
  if (wants && !years) {
    throw new Error(
      `${country.iso3} lacks what people want to own: ${wantsLack(country).join(', ')}`,
    );
  }
  const spentOfLasting =
    owning && years
      ? {
          workers: spentAtFirst(years.pay, owning),
          fromState: spentAtFirst(years.fromState, owning),
          owners: spentAtFirst(years.profit, owning),
        }
      : lasting && ofLastingDollar(lasting, atStart.partSpent());
  const passThrough = probe?.newRules?.passThrough;
  const holders = passThrough && beginHolders(passThrough, months);
  const plan = probe?.newRules?.sharing;
  const sharing = plan && sharingHere(inputs, taxonomy.occupations, plan);
  if (probe?.newRules?.partners && !sharing) {
    throw new Error('Work taken by partners needs household sharing');
  }
  const partners =
    probe?.newRules?.partners &&
    sharing &&
    beginPartners(probe.newRules.partners, sharing, inputs, months);
  const migration =
    probe?.newRules?.migration && beginMigration(probe.newRules.migration, months, inputs, start);
  const ownHere =
    owning &&
    beginOwnHere({
      ...owning,
      months,
      abroad: atStart.ownedAbroad,
      fromAbroad: given.abroad?.profitsReceived,
      ...(migration && { sentHome: migration.received }),
      ...(holders && { holders }),
      homesWear: fact('dwellings_wear'),
    });
  /** One for spending and for the gap between rich and poor, so that both read one amount. */
  const ownersSpending =
    spentOfLasting &&
    beginOwnersSpending({
      learnMonths: fact('slump_months'),
      ofLasting: spentOfLasting.owners,
      abroad: atStart.ownedAbroad,
      ownWhatIsBuilt: ownHere !== undefined,
    });
  /** Under the new rules only: the loans that people and companies already have. */
  if (probe?.newRules?.homeReference && !probe.newRules.interest) {
    throw new Error('The statutory home loan rate needs interest on running loans');
  }
  const loansHere = probe?.newRules?.interest
    ? beginLoansHere({
        byLaw: probe.newRules.homeReference === 'by law',
        inputs,
        country,
        from: scenario.from,
        months,
        gdp0,
        usualRise,
        spentByShort: probe.newRules.shortSpend ? 1 : effects.ofBand('mpc_by_band', BAND_IDS[0]),
      })
    : undefined;
  /** Under the new rules only: people who aren't short of money. */
  const bonds = probe?.newRules?.owners;
  if (probe?.newRules?.borrowers && !bonds) {
    throw new Error('Indirect loan payments need owners to value them');
  }
  if (probe?.newRules?.borrowers === 'companies and taxpayers' && stateActs) {
    throw new Error(
      'Future taxes and the immediate state response would count the same interest saving twice',
    );
  }
  const ownersHere = bonds
    ? beginOwnersHere({
        country,
        months,
        consumption0: start.consumption,
        moves: effects.of('spending_put_off'),
        borrowers: probe?.newRules?.borrowers,
        bonds,
      })
    : undefined;
  const alone = probe?.alone ?? (probe?.stateCut !== undefined || missing !== undefined);

  return {
    ...given,
    sharing,
    partners,
    migration,
    fund,
    inputs,
    ...atStart,
    markets:
      probe?.newRules?.markets &&
      beginMarkets(
        {
          country,
          taxonomy,
          start,
          effects,
          e,
          inputs,
          months,
          care: childCare?.sector,
          kept,
          isolated: alone && given.abroad === undefined,
        },
        probe.newRules.markets,
      ),
    saving: probe?.newRules?.savings ? inputs : undefined,
    homeMarket:
      probe?.newRules?.housing &&
      beginHomeMarket(
        country,
        inputs,
        probe.newRules.housing,
        probe.newRules.rate,
        months,
        gdp0,
        e.capitalGapMonths,
        effects.of('rent_new_contract_income'),
        taxes.property,
        scenario.from,
      ),
    holders,
    base,
    banks:
      bankTerms &&
      beginLending(bankTerms, inputs, gdp0, months, atStart.allDebts, e.bankLoss, doors),
    fact,
    months,
    total,
    income,
    gdp0,
    sectors,
    jobs0,
    working0,
    e,
    unemployed0,
    taxes,
    book,
    groupPay,
    groupMarketPay,
    usualRise,
    kept,
    missing,
    stateCut,
    stateActs,
    /** How fast the country grows without the shock, where the state goes by it. */
    stateGrows: answers?.grows,
    benefitsPart: partPaid(withAnswer(probe?.benefitsLower, stateActs?.benefitsLower)),
    shopPrices:
      probe?.taxesHigher && (probe.taxesHigher.consumption || probe.taxesHigher.customs)
        ? shopTaxes(
            taxes,
            start.consumption,
            start.imports,
            probe.taxesHigher.customs
              ? Math.max(0, Math.min(1, inputs.or(1 - kept, 'consumption_import_share')))
              : 0,
            probe.taxesHigher,
          )
        : undefined,
    payTaxHigher: higherBy(withAnswer(probe?.taxesHigher?.pay, stateActs?.payTaxHigher)),
    profitTaxHigher: higherBy(withAnswer(probe?.taxesHigher?.profits, stateActs?.profitTaxHigher)),
    spentOfLasting,
    ownersSpending,
    ownHere,
    loansHere,
    ownersHere,
    ofLasting: spentOfLasting?.workers,
    employed,
    ownPay,
    /** Kinds of business in which everybody is taken to earn the same, since their accounts contradict each other. */
    ownAlike: taxonomy.sectors.flatMap(({ id }, s) => (ownWork?.[s]?.alike ? [id] : [])),
    ownIncome,
    doors,
    hiring,
    letting,
    stateStaff,
    payOfWork,
    lessPressure: !!probe?.newRules?.payPressure,
    skillLoss: probe?.newRules?.skillLoss,
    hearFallback: !!(probe?.newRules?.bankSees ?? probe?.newRules?.payPressure),
    ownLeaves,
    starting,
    childCare,
    childCareMissing,
    byPeople,
    alone,
  };
}
export type Setting = ReturnType<typeof settingOf>;
