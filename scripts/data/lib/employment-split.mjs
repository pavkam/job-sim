// The ILO section totals predate this split. Never use the rounded results
// as an input to the next split.
export const method = {
  method_id: 'm_tim_split',
  title: 'How manufacturing and transport jobs divide between industries',
  explanation:
    'We keep the share of all jobs in each section from the earlier ILO figures for 2025. Within manufacturing and within transport and storage, the OECD tells us how many people worked in each industry in 2022. These counts include employees and people working for themselves. We divide each section’s share in proportion to those counts.',
  formula:
    'Industry share of jobs = ILO share of jobs in the section × OECD workers in the industry / OECD workers in the section.',
  inputs: 'employment_by_sector|oecd_tim_2025',
};
export const maths = {
  method_id: method.method_id,
  formula_tex: String.raw`s_i = S_g^{\mathrm{ILO}} \times \dfrac{N_i^{\mathrm{OECD}}}{\sum_{j\in g} N_j^{\mathrm{OECD}}}`,
  where:
    's_i: share of all jobs in industry i [employment_by_sector]|S_g: earlier ILO share of all jobs in section g|N_i: OECD count of people working in industry i|j: industry within the same section',
};
export function industryShare(total, workers, section) {
  if (
    !Number.isFinite(total) ||
    total < 0 ||
    total > 1 ||
    !(section > 0) ||
    !Number.isFinite(section) ||
    !Number.isFinite(workers) ||
    workers < 0 ||
    workers > section
  ) {
    throw new Error('Review industry and section employment');
  }
  return Number(((total * workers) / section).toPrecision(5));
}
