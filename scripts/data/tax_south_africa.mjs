// South Africa, outside OECD Taxing Wages. Run: node scripts/data/tax_south_africa.mjs.
// Use RESUME=1 to check the saved releases. Only 2025 has all four earnings observations
// and the matching annual exchange rate. The same schedule held on both sides of March.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';

const RAW = 'data/raw/tax_laws/';
const ME = 'job-shock-lead';
const DAY = '2027-01-01';
const year = '2025';
const iso3 = 'ZAF';
const sources = [];
mkdirSync(RAW, {recursive:true});

function read(source_id, file, title, publisher, url, licence, words) {
  const name = RAW + file;
  if (!process.env.RESUME || !existsSync(name)) {
    curl(['-fsSL','--max-time','120','-o',name,url]);
  }
  sources.push({ source_id, title, publisher, url, accessed: DAY, licence });
  if (file.endsWith('.pdf')) {
    const text = pdfText(name);
    for (const word of words) {
      quoteFrom(text, source_id, word);
    }
    return text;
  }
  return readFileSync(name,'utf8');
}

// These two pages are scanned. Read Schedule I and paragraph (b) on the pages themselves.
// The readable tax guide below independently checks the amounts in the schedule.
const legislation = 'Official legislation, Copyright Act 98 of 1978, section 12(8)(a)';
read('tax_law_zaf','zaf_rates25.pdf','Rates and Monetary Amounts and Amendment of Revenue Laws Act 3 of 2026, Schedule I','Parliament of South Africa',
  'https://www.parliament.gov.za/storage/app/media/Acts/2026/Act_3_of_2026_Rates_and_Monetary_Amounts_and_Amendment_of_Revenue_Laws_Act.pdf',legislation,['54446','Act No. 3 of 2026']);
read('tax_ceiling_zaf','zaf_ceiling.pdf','Notice 475, limit on remuneration for unemployment insurance','National Treasury of South Africa',
  'https://archive.treasury.gov.za/comm_media/press/2021/Determination%20of%20limit%20on%20amount%20of%20remuneration%20for%20purposes%20of%20determination%20of%20contributions%20in%20terms%20of%20section%206%20of%20the%20Unemployment%20Insurance%20Contribution%20Act%2C%202002-Government%20Gazette%204461.pdf',legislation,['44641','475','Unemployment Insurance Contributions Act']);
const guide = read('tax_guide_zaf','zaf_guide25.pdf','Budget tax guide, May 2025, individuals and payroll','National Treasury and South African Revenue Service',
  'https://www.treasury.gov.za/documents/National%20Budget/2025May/sars/Budget%202025%20Tax%20guide.pdf', 'Individual figures quoted for verification', [
    '1 March 2025 to 28 February 2026', 'Primary R17 235', 'Below age 65 R95 750',
    'An SDL is payable by employers at a rate of 1%','less than R500 000',
    '1% by employers and 1% by employees',
  ]);
const earnings = [28322,29402,29650,29738];
read('tax_pay_zaf','zaf_qes.pdf','Quarterly employment statistics, September 2026, P0277','Statistics South Africa',
  'https://www.statssa.gov.za/publications/P0277/P0277September2026.pdf','Stats SA permits reuse with attribution. Annual pay and conversions are our own calculations.', [
    '10.1 Total (all formal non-agricultural industries','Including bonuses and overtime',
    ...['2025 Feb','May','Aug','Nov'].map((month,i)=>month + ' ' + earnings[i]),
  ]);
const rate = JSON.parse(read('tax_exchange_zaf','ZAF_rate.json','Official exchange rate, rand per US dollar, period average','World Bank, World Development Indicators',
  'https://api.worldbank.org/v2/country/ZAF/indicator/PA.NUS.FCRF?format=json&date=2025','World Bank, CC BY 4.0', []))[1][0];
if (rate.date !== year || rate.countryiso3code !== iso3 || rate.indicator.id !== 'PA.NUS.FCRF' || !(rate.value > 0)) {
  throw new Error('No matching annual exchange rate');
}
const annual = 3 * earnings.reduce((sum,value)=>sum+value,0);
const facts = [];
const checks = [];
const add = (indicator,source_id,locator,method_id,note,unit,values) => {
  values.forEach((value,i)=>facts.push({
    iso3, indicator, category:values.length === 1 ? '' : 's'+(i+1), year, unit, value:String(value),
    quality:indicator === 'worker_contribution_rate' ? 'measured':'estimated',source_id,locator,method_id,note,
  }));
  checks.push({
    iso3,indicator,category:'',checked_by:ME,checked_on:DAY,check:'source_reread',result:'no_second_source',
    note: indicator === 'tax_average_pay' ? 'The four earnings figures and the annual currency conversion were read again. They are a proxy for full-time pay.'
      : 'Read against the published schedule and the 2025 budget guide. Tax and contributions checked at each threshold.',
  });
};
const payAt = 'P0277, table 10.1, February, May, August and November 2025. R' + annual + ' / PA.NUS.FCRF ' + rate.value.toFixed(5);
add('tax_average_pay','tax_pay_zaf',payAt,'m_tax_average_pay',
  'Our proxy for full-time pay uses three months at each reported level. Stats SA includes part-time jobs, bonuses and overtime in the formal non-agricultural sector. We use the World Bank annual exchange rate.',
  'usd_per_year',[Math.round(annual / rate.value)]);

// The first rate applies only once the primary rebate runs out. The base amounts
// at later steps are the amounts before that rebate. Read separately from the guide.
const rebate = 17235;
const from = [0,237100,370500,512800,673000,857900,1817000];
const base = [0,42678,77362,121475,179147,251258,644489];
const rates = [18,26,31,36,39,41,45];
quoteFrom(guide, iso3, '237 100 18%');
for (const [i,amount] of from.entries()) {
  if (i > 0) {
    quoteFrom(guide, iso3, base[i] + ' + ' + rates[i] + '% of taxable income above ' + amount);
  }
}
const tax = pay => {
  const i = from.findLastIndex(amount => amount <= pay);
  return Math.max(0,base[i] + (pay - from[i]) * rates[i]/100 - rebate);
};
const ceiling = 12 * 17712;
const worker = pay => Math.min(pay,ceiling) / 100;
const employer = pay => worker(pay) + pay / 100;
const payroll = 'Budget tax guide, unemployment insurance and skills development. Gazette 44641, notice 475(b), page 3. R17712 a month over R'+annual+' a year';
const taxAt = 'Act 3 of 2026, schedule I, paragraph 1, p. 12. Primary rebate in the 2025 budget guide. Annual reference pay R'+annual;

function schedule(id,starts,parts,due,source,locator,note) {
  const method = id === 'income_tax' ? 'm_tax_laws' : 'm_contribution_steps';
  const thresholds = starts.map(start=>Number((start/annual).toFixed(6)));
  // Verify the numbers as published after rounding. Check either side of a threshold,
  // and a pay above the highest rate. Rounding must not move any bill by a rand.
  for(const pay of [annual/2,annual,2*annual,6*annual,...starts.flatMap(x=>[Math.max(x-1,0),x,x+1])]){
    const bill = thresholds.reduce((sum,x,i)=>{
      const end = Math.min(pay,(thresholds[i+1] ?? Infinity)*annual);
      return sum + parts[i] * Math.max(0,end-x*annual);
    },0);
    if(!(Math.abs(bill-due(pay))<1)){
      throw new Error(id+' at '+pay+': '+bill+' vs '+due(pay));
    }
  }
  add(id+'_from',source,locator,method,note,'ratio',thresholds);
  add(id+'_rate',source,locator,method,note,'share',parts);
}

schedule('income_tax',[0,rebate/0.18,...from.slice(1)],[0,...rates.map(x=>x/100)],tax,'tax_law_zaf',taxAt,
  'One employee below 65. The primary rebate of R17235 leaves the first R95750 free. No medical credits, retirement deductions or other income.');
schedule('worker_contribution',[0,ceiling],[0.01,0],worker,'tax_guide_zaf',payroll,
  'Unemployment insurance takes 1% up to R17712 each month. Pay is spread evenly over the year.');
schedule('company_contribution',[0,ceiling],[0.02,0.01],employer,'tax_guide_zaf',payroll,
  'We assume an employer liable for the 1% skills levy. Small payrolls up to R500000 a year are exempt. Employer unemployment insurance is 1% up to R17712 a month.');

const ids = new Set(facts.map(row=>row.indicator));
const mine = row => row.iso3 === iso3 && ids.has(row.indicator);
if(process.argv.includes('--check')){
  const kept=(await records('facts')).filter(mine);
  if (kept.length!==facts.length) {
    throw new Error('Missing South African tax facts');
  }
  for(const row of facts){
    const same = kept.find(r=>r.indicator===row.indicator && r.category===row.category);
    for(const key of Object.keys(row)){
      if (same?.[key]!==row[key]) {
        throw new Error(row.indicator+' '+row.category+' '+key+' differs from the source calculation');
      }
    }
  }
} else {
  await keep({by:ME,mine,facts,checks,sources});
}
console.log(facts.length, 'South African tax facts, annual pay R'+annual,'USD',facts[0].value);
