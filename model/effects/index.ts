/** Every effect, in the order of the topics. */
import type { Effect } from '../kit/effect';
import { aiCost } from './aiCost';
import { automationCost } from './automationCost';
import { bankRescues } from './bankRescues';
import { bondPremium } from './bondPremium';
import { centralBankStrain } from './centralBankStrain';
import { cohorts } from './cohorts';
import { commodityElasticities } from './commodityElasticities';
import { commodityPrices } from './commodityPrices';
import { costsTechnology } from './costsTechnology';
import { debtAbroad } from './debtAbroad';
import { debtCosts } from './debtCosts';
import { debtService } from './debtService';
import { earlyExit } from './earlyExit';
import { economies } from './economies';
import { economyCapitalCost } from './economyCapitalCost';
import { economyRents } from './economyRents';
import { effects } from './effects';
import { fiscalReaction } from './fiscalReaction';
import { fiscalSaving } from './fiscalSaving';
import { flows } from './flows';
import { householdDebt } from './householdDebt';
import { householdLending } from './householdLending';
import { industries } from './industries';
import { infantDeaths } from './infantDeaths';
import { informalAbsorption } from './informalAbsorption';
import { informalOutput } from './informalOutput';
import { informalPay } from './informalPay';
import { labourAiCountries } from './labourAiCountries';
import { labourBuilder } from './labourBuilder';
import { labourBuilding } from './labourBuilding';
import { labourBuys } from './labourBuys';
import { labourCapital } from './labourCapital';
import { labourLongrun } from './labourLongrun';
import { labourSpending } from './labourSpending';
import { labourUptake } from './labourUptake';
import { labourWorry } from './labourWorry';
import { markets } from './markets';
import { model } from './model';
import { money } from './money';
import { movingHome } from './movingHome';
import { nonwork } from './nonwork';
import { ownersWealth } from './ownersWealth';
import { paceCosts } from './paceCosts';
import { profitsAbroad } from './profitsAbroad';
import { profitsReceived } from './profitsReceived';
import { rateGap } from './rateGap';
import { slumpScar } from './slumpScar';
import { spending } from './spending';
import { spendingDrops } from './spendingDrops';
import { spendingTiers } from './spendingTiers';
import { stateRateDebt } from './stateRateDebt';
import { tourism } from './tourism';
import { tradeAgreements } from './tradeAgreements';
import { tradePrices } from './tradePrices';
import { wealth } from './wealth';
import { hiringCosts } from './hiringCosts';
import { starting } from './starting';

export { spans } from './spans';
export { ties } from './ties';
export const TOPICS = {
  aiCost,
  automationCost,
  bankRescues,
  bondPremium,
  centralBankStrain,
  cohorts,
  commodityElasticities,
  commodityPrices,
  costsTechnology,
  debtAbroad,
  debtCosts,
  debtService,
  earlyExit,
  economies,
  economyCapitalCost,
  economyRents,
  effects,
  fiscalReaction,
  fiscalSaving,
  flows,
  householdDebt,
  householdLending,
  industries,
  infantDeaths,
  informalAbsorption,
  informalOutput,
  informalPay,
  labourAiCountries,
  labourBuilder,
  labourBuilding,
  labourBuys,
  labourCapital,
  labourLongrun,
  labourSpending,
  labourUptake,
  labourWorry,
  markets,
  model,
  money,
  movingHome,
  nonwork,
  ownersWealth,
  paceCosts,
  profitsAbroad,
  profitsReceived,
  rateGap,
  slumpScar,
  spending,
  spendingDrops,
  spendingTiers,
  stateRateDebt,
  tourism,
  tradeAgreements,
  tradePrices,
  wealth,
  hiringCosts,
  starting,
} satisfies Readonly<Record<string, readonly Effect[]>>;
export const EFFECTS: readonly Effect[] = Object.values(TOPICS).flat();
/** Rules of ours. One gives way as soon as a study gives an effect with the same ID. */
export const OWN_RULES: readonly Effect[] = TOPICS.model;
