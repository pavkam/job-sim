/** Written by scripts/world/convert.mjs. */
import { INCOME_KINDS, INDUSTRIES, SPENDINGS } from '../../kit/names';
import { estimated } from '../../kit/number';
import { table } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Baskets } from '../../kit/sections';

export const baskets: Baskets = {
  spending: estimated(
    table(
      'share',
      SPENDINGS,
    )({
      d1: [0.002, 0.189, 0.018, 0.017, 0.271, 0.08, 0.009, 0.117, 0.054, 0.207, 0.035],
      d2: [0.002, 0.189, 0.018, 0.017, 0.271, 0.08, 0.009, 0.117, 0.054, 0.207, 0.035],
      d3: [0.002, 0.173, 0.021, 0.015, 0.257, 0.072, 0.011, 0.12, 0.073, 0.222, 0.034],
      d4: [0.002, 0.173, 0.021, 0.015, 0.257, 0.072, 0.011, 0.12, 0.073, 0.222, 0.034],
      d5: [0.002, 0.163, 0.025, 0.016, 0.234, 0.058, 0.01, 0.124, 0.085, 0.244, 0.038],
      d6: [0.002, 0.163, 0.025, 0.016, 0.234, 0.058, 0.01, 0.124, 0.085, 0.244, 0.038],
      d7: [0.003, 0.15, 0.028, 0.018, 0.214, 0.053, 0.011, 0.124, 0.109, 0.246, 0.043],
      d8: [0.003, 0.15, 0.028, 0.018, 0.214, 0.053, 0.011, 0.124, 0.109, 0.246, 0.043],
      d9: [0.003, 0.131, 0.039, 0.023, 0.196, 0.041, 0.013, 0.123, 0.126, 0.25, 0.055],
      d10: [0.003, 0.131, 0.039, 0.023, 0.196, 0.041, 0.013, 0.123, 0.126, 0.25, 0.055],
    }),
    method.spendingShareFill,
    from.eurostatHbs.at(
      {
        'd3.food_home':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.eat_out':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.travel':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.leisure':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.care':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.rent':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.energy':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.home_repair':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.goods_durable':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd3.other':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.food_home':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.eat_out':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.travel':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.leisure':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.care':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.rent':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.energy':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.home_repair':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.goods_durable':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd4.other':
          'Median of the 29 measured countries of high income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.973)',
        'd5.food_home':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.eat_out':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.travel':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.leisure':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.care':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.rent':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.energy':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.home_repair':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.goods_durable':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd5.other':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.food_home':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.eat_out':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.travel':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.leisure':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.care':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.rent':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.energy':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.home_repair':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.goods_durable':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd6.other':
          'Median of the 29 measured countries of high income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.981)',
        'd7.food_home':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.eat_out':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.travel':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.leisure':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.care':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.rent':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.energy':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.home_repair':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.goods_durable':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd7.other':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.food_home':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.eat_out':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.travel':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.leisure':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.care':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.rent':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.energy':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.home_repair':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.goods_durable':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd8.other':
          'Median of the 29 measured countries of high income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.994)',
        'd9.food_home':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.eat_out':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.travel':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.leisure':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.care':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.rent':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.energy':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.home_repair':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.goods_durable':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd9.other':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.food_home':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.eat_out':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.travel':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.leisure':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.care':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.rent':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.energy':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.home_repair':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.goods_everyday':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.goods_durable':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        'd10.other':
          'Median of the 29 measured countries of high income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.984)',
        rest: 'Median of the 29 measured countries of high income for fifth 1, scaled so that the kinds add up to 1 (they added up to 0.962)',
      },
      2020,
      note.spendingShareByBand2,
    ),
  ),
  byIndustry: estimated(
    table(
      'ratio',
      INDUSTRIES,
    )({
      d1: [
        1.153, 1, 1.199, 0.7607, 0.9076, 0.6636, 0.5286, 1.412, 0.6592, 0.9157, 0.9157, 0.801, 1,
        0.4566, 0.7133, 1.048, 0.9971, 0.6647, 1.23, 0.7426, 1, 0.4432, 1, 0.396, 0.8043, 0.6578,
        0.8907, 0.9142,
      ],
      d2: [
        1.11, 1, 1.155, 0.7493, 0.9076, 0.6636, 0.5286, 1.412, 0.6592, 0.8959, 0.8959, 0.801, 1,
        0.4406, 0.7102, 1.048, 0.9971, 0.6647, 1.269, 0.7426, 1, 0.4432, 1, 0.396, 0.8043, 0.6578,
        0.8907, 0.9142,
      ],
      d3: [
        1.09, 1, 1.085, 0.8464, 0.9996, 0.8966, 0.699, 1.204, 0.8738, 0.9437, 0.9437, 0.8103, 1,
        0.5448, 0.8203, 1.049, 0.9988, 0.9095, 1.174, 0.8673, 1, 0.5622, 1, 0.4281, 0.9321, 0.8908,
        0.9135, 0.917,
      ],
      d4: [
        1.091, 1, 1.085, 0.8464, 0.9996, 0.8966, 0.6787, 1.204, 0.8738, 0.9437, 0.9492, 0.8103, 1,
        0.5448, 0.8203, 1.049, 0.9988, 0.9095, 1.174, 0.8673, 1, 0.5622, 1, 0.4379, 0.9924, 0.868,
        0.9135, 0.9225,
      ],
      d5: [
        1.057, 1, 1.052, 0.9522, 1.028, 0.9989, 0.8774, 1.06, 0.9955, 1, 1, 0.8969, 1, 0.7941,
        0.9203, 1.053, 1, 1.001, 1.035, 0.9981, 1, 0.9377, 1, 0.6978, 0.9995, 0.8617, 0.9184,
        0.9876,
      ],
      d6: [
        1.055, 1, 1.051, 0.9546, 1.028, 0.999, 0.8774, 1.059, 0.9955, 1, 1, 0.8969, 1, 0.7941,
        0.9236, 1.053, 1, 1.001, 1.031, 0.9965, 1, 0.877, 1, 0.7223, 0.9965, 0.877, 0.9184, 0.9876,
      ],
      d7: [
        0.997, 1, 0.9974, 1.051, 1.017, 1.005, 1.061, 0.9556, 1.003, 1.025, 1.025, 0.9412, 1,
        0.9651, 1.007, 1.022, 1.001, 1.066, 0.9387, 0.999, 1, 1.003, 1, 1.003, 0.9984, 1.003,
        0.9996, 1.001,
      ],
      d8: [
        0.997, 1, 0.9974, 1.051, 1.017, 1.005, 1.064, 0.9516, 1.003, 1.025, 1.025, 0.9412, 1,
        0.9651, 1.02, 1.018, 1.001, 1.066, 0.9387, 0.9996, 1, 1.003, 1, 1.003, 0.9984, 1.003,
        0.9996, 1.001,
      ],
      d9: [
        0.8872, 1, 0.8873, 1.139, 1.007, 1.007, 1.275, 0.8035, 1.094, 1.037, 1.037, 1.162, 1, 1.486,
        1.2, 0.9157, 1.001, 1.053, 0.8634, 1.008, 1, 1.272, 1, 1.489, 1.007, 1.044, 1.119, 1.063,
      ],
      d10: [
        0.8817, 1, 0.8858, 1.139, 1.007, 1.007, 1.275, 0.7965, 1.104, 1.032, 1.032, 1.162, 1, 1.511,
        1.2, 0.9132, 1, 1.053, 0.8634, 1.007, 1, 1.272, 1, 1.499, 1.007, 1.102, 1.119, 1.064,
      ],
    }),
    method.spendingRatioFill,
    from.eurostatHbs.at(
      'median of the 29 measured countries of high income (Eurostat hbs_str_t223; the United States from BLS CE 2023 Table 1110, source bls_ce_2023)',
      2020,
      note.spendingRatioByBand4,
    ),
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      d1: [0.33926, 0.062575, 0.15521, 0.44296],
      d2: [0.33926, 0.062575, 0.15521, 0.44296],
      d3: [0.45788, 0.071146, 0.14108, 0.3299],
      d4: [0.45788, 0.071146, 0.14108, 0.3299],
      d5: [0.57148, 0.07823, 0.12553, 0.22476],
      d6: [0.57148, 0.07823, 0.12553, 0.22476],
      d7: [0.6455, 0.077831, 0.12616, 0.15052],
      d8: [0.6455, 0.077831, 0.12616, 0.15052],
      d9: [0.60684, 0.10565, 0.19123, 0.096279],
      d10: [0.60684, 0.10565, 0.19123, 0.096279],
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median over 15 measured countries: High income',
      2025,
      note.incomeSourceByBand,
    ),
  ),
};
