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
      d1: [0, 0.391, 0.011, 0.003, 0.191, 0.116, 0.007, 0.11, 0.011, 0.15, 0.01],
      d2: [0, 0.391, 0.011, 0.003, 0.191, 0.116, 0.007, 0.11, 0.011, 0.15, 0.01],
      d3: [0, 0.342, 0.019, 0.005, 0.192, 0.097, 0.017, 0.121, 0.02, 0.169, 0.017],
      d4: [0, 0.342, 0.019, 0.005, 0.192, 0.097, 0.017, 0.121, 0.02, 0.169, 0.017],
      d5: [0, 0.332, 0.013, 0.006, 0.175, 0.091, 0.013, 0.126, 0.027, 0.197, 0.02],
      d6: [0, 0.332, 0.013, 0.006, 0.175, 0.091, 0.013, 0.126, 0.027, 0.197, 0.02],
      d7: [0.001, 0.303, 0.024, 0.005, 0.161, 0.085, 0.01, 0.137, 0.029, 0.216, 0.029],
      d8: [0.001, 0.303, 0.024, 0.005, 0.161, 0.085, 0.01, 0.137, 0.029, 0.216, 0.029],
      d9: [0.001, 0.281, 0.018, 0.006, 0.135, 0.072, 0.015, 0.156, 0.047, 0.231, 0.04],
      d10: [0.001, 0.281, 0.018, 0.006, 0.135, 0.072, 0.015, 0.156, 0.047, 0.231, 0.04],
    }),
    method.spendingShareFill,
    from.eurostatHbs.at(
      {
        'd3.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.care':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd3.other':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.care':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd4.other':
          'Median of the 5 measured countries of upper-middle income for fifth 2, scaled so that the kinds add up to 1 (they added up to 0.956)',
        'd5.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.care':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd5.other':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.care':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd6.other':
          'Median of the 5 measured countries of upper-middle income for fifth 3, scaled so that the kinds add up to 1 (they added up to 0.97)',
        'd7.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.care':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd7.other':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.care':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd8.other':
          'Median of the 5 measured countries of upper-middle income for fifth 4, scaled so that the kinds add up to 1 (they added up to 0.976)',
        'd9.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.care':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd9.other':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.food_home':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.eat_out':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.travel':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.leisure':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.care':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.rent':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.energy':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.home_repair':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.goods_everyday':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.goods_durable':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        'd10.other':
          'Median of the 5 measured countries of upper-middle income for fifth 5, scaled so that the kinds add up to 1 (they added up to 0.958)',
        rest: 'Median of the 5 measured countries of upper-middle income for fifth 1, scaled so that the kinds add up to 1 (they added up to 1.025)',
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
        1.212, 1, 1.167, 0.5093, 0.9564, 0.9848, 0.4364, 1.29, 0.4595, 0.9585, 0.9585, 0.9529, 1,
        0.2618, 0.308, 0.8197, 1, 0.4923, 1.232, 1.133, 1, 0.7438, 1, 0.2587, 0.7934, 0.4974,
        0.6632, 0.9917,
      ],
      d2: [
        1.212, 1, 1.167, 0.5093, 0.9564, 0.9848, 0.4364, 1.29, 0.4595, 0.9585, 0.9585, 0.9529, 1,
        0.2618, 0.308, 0.8197, 1, 0.4923, 1.232, 1.133, 1, 0.7438, 1, 0.2587, 0.7934, 0.4974,
        0.6632, 0.9917,
      ],
      d3: [
        1.066, 1, 1.07, 0.7245, 0.9303, 0.9977, 0.6349, 1.138, 1.124, 0.9742, 0.9742, 1.16, 1,
        0.4193, 0.5876, 0.9626, 1, 0.7469, 1.223, 0.8536, 1, 0.7469, 1, 0.3897, 0.99, 0, 0.99,
        0.9473,
      ],
      d4: [
        1.066, 1, 1.07, 0.7245, 0.9303, 0.9977, 0.6349, 1.138, 1.124, 0.9742, 0.9742, 1.16, 1,
        0.4193, 0.5876, 0.9626, 1, 0.7469, 1.223, 0.8536, 1, 0.7469, 1, 0.3897, 0.99, 0, 0.99,
        0.9473,
      ],
      d5: [
        1.045, 1, 1.033, 0.835, 1.001, 1, 0.9016, 1.092, 0.9299, 0.9987, 0.9987, 0.9936, 1, 0.5546,
        0.8192, 1.074, 1, 0.9947, 1.026, 1, 1, 0.7527, 1, 0.7949, 0.9964, 0.5018, 0.9947, 1.03,
      ],
      d6: [
        1.045, 1, 1.033, 0.835, 1.001, 1, 0.9016, 1.092, 0.9299, 0.9987, 0.9987, 0.9936, 1, 0.5546,
        0.8192, 1.074, 1, 0.9947, 1.026, 1, 1, 0.7527, 1, 0.7949, 0.9964, 0.5018, 0.9947, 1.03,
      ],
      d7: [
        0.9808, 1, 0.9977, 1.061, 1.003, 0.9992, 0.866, 0.989, 0.7327, 1.005, 1.005, 1.082, 1,
        1.003, 1.014, 1.084, 1, 0.9992, 0.9599, 1, 1, 1, 1, 1.09, 1.023, 1, 1.115, 0.9629,
      ],
      d8: [
        0.9808, 1, 0.9977, 1.061, 1.003, 0.9992, 0.866, 0.989, 0.7327, 1.005, 1.005, 1.082, 1,
        1.003, 1.014, 1.084, 1, 0.9992, 0.9599, 1, 1, 1, 1, 1.09, 1.023, 1, 1.115, 0.9629,
      ],
      d9: [
        0.8655, 1, 0.8706, 1.423, 1.029, 1.003, 1.333, 0.8235, 1.275, 1.018, 1.018, 0.9519, 1,
        1.456, 1.416, 0.971, 1, 1.51, 0.8925, 1, 1, 1, 1, 1.464, 1.006, 1.005, 1.063, 1.015,
      ],
      d10: [
        0.8655, 1, 0.8706, 1.423, 1.029, 1.003, 1.333, 0.8235, 1.275, 1.018, 1.018, 0.9519, 1,
        1.456, 1.416, 0.971, 1, 1.51, 0.8925, 1, 1, 1, 1, 1.464, 1.006, 1.005, 1.063, 1.015,
      ],
    }),
    method.spendingRatioFill,
    from.eurostatHbs.at(
      'median of the 5 measured countries of upper-middle income (Eurostat hbs_str_t223)',
      2020,
      note.spendingRatioByBand4,
    ),
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      d1: [0.34056, 0.066092, 0.16242, 0.43093],
      d2: [0.34056, 0.066092, 0.16242, 0.43093],
      d3: [0.46299, 0.073512, 0.1463, 0.3172],
      d4: [0.46299, 0.073512, 0.1463, 0.3172],
      d5: [0.57024, 0.079714, 0.12652, 0.22353],
      d6: [0.57024, 0.079714, 0.12652, 0.22353],
      d7: [0.64447, 0.081022, 0.12899, 0.14552],
      d8: [0.64447, 0.081022, 0.12899, 0.14552],
      d9: [0.59198, 0.12149, 0.19363, 0.092903],
      d10: [0.59198, 0.12149, 0.19363, 0.092903],
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median over 16 measured countries: Lower-middle income or Upper-middle income or High income',
      2025,
      note.incomeSourceByBand,
    ),
  ),
};
