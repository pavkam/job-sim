/** Written by scripts/world/convert.mjs. */
import { INCOME_KINDS, INDUSTRIES, SPENDINGS } from '../../kit/names';
import { estimated, measured } from '../../kit/number';
import { table } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Baskets } from '../../kit/sections';

export const baskets: Baskets = {
  spending: measured(
    table(
      'share',
      SPENDINGS,
    )({
      d1: [0.001, 0.14, 0.049, 0.031, 0.276, 0.077, 0.003, 0.114, 0.055, 0.22, 0.034],
      d2: [0.001, 0.14, 0.049, 0.031, 0.276, 0.077, 0.003, 0.114, 0.055, 0.22, 0.034],
      d3: [0.001, 0.125, 0.056, 0.033, 0.246, 0.065, 0.004, 0.122, 0.066, 0.242, 0.04],
      d4: [0.001, 0.125, 0.056, 0.033, 0.246, 0.065, 0.004, 0.122, 0.066, 0.242, 0.04],
      d5: [0.002, 0.116, 0.06, 0.031, 0.234, 0.057, 0.008, 0.123, 0.087, 0.241, 0.041],
      d6: [0.002, 0.116, 0.06, 0.031, 0.234, 0.057, 0.008, 0.123, 0.087, 0.241, 0.041],
      d7: [0.002, 0.113, 0.063, 0.03, 0.218, 0.051, 0.01, 0.127, 0.096, 0.245, 0.045],
      d8: [0.002, 0.113, 0.063, 0.03, 0.218, 0.051, 0.01, 0.127, 0.096, 0.245, 0.045],
      d9: [0.002, 0.098, 0.071, 0.031, 0.196, 0.039, 0.01, 0.123, 0.138, 0.244, 0.048],
      d10: [0.002, 0.098, 0.071, 0.031, 0.196, 0.039, 0.01, 0.123, 0.138, 0.244, 0.048],
    }),
    from.eurostatHbs.at(
      {
        'd1.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd1.travel':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd1.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd1.care':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd1.rent':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd1.energy':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd1.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd1.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd1.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd1.other':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd2.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd2.travel':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd2.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd2.care':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd2.rent':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd2.energy':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd2.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd2.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd2.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd2.other':
          "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd3.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd3.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd3.travel':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd3.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd3.care':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd3.rent':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd3.energy':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd3.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd3.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd3.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd3.other':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd4.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd4.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd4.travel':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd4.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd4.care':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd4.rent':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd4.energy':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd4.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd4.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd4.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd4.other':
          "Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd5.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd5.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd5.travel':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd5.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd5.care':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd5.rent':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd5.energy':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd5.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd5.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd5.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd5.other':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd6.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd6.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd6.travel':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd6.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd6.care':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd6.rent':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd6.energy':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd6.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd6.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd6.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd6.other':
          "Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd7.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd7.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd7.travel':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd7.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd7.care':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd7.rent':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd7.energy':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd7.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd7.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd7.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd7.other':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd8.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd8.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd8.travel':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd8.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd8.care':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd8.rent':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd8.energy':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd8.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd8.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd8.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd8.other':
          "Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd9.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd9.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd9.travel':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd9.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd9.care':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd9.rent':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd9.energy':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd9.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd9.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd9.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd9.other':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        'd10.food_home':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
        'd10.eat_out':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
        'd10.travel':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
        'd10.leisure':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
        'd10.care':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
        'd10.rent':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
        'd10.energy':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
        'd10.home_repair':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
        'd10.goods_everyday':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
        'd10.goods_durable':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
        'd10.other':
          "Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
        rest: "Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
      },
      2020,
      note.spendingShareByBand,
    ),
    method.spendingShareByBand,
  ),
  byIndustry: measured(
    table(
      'ratio',
      INDUSTRIES,
    )({
      d1: [
        1.231, 1, 1.264, 0.7607, 0.8173, 0.6593, 0.4877, 1.578, 0.3709, 0.8765, 0.8765, 1.057,
        0.989, 0.5793, 0.7642, 1.26, 0.989, 0.6593, 1.23, 0.6593, 1, 0.5275, 1, 0.1648, 0.5651,
        0.4945, 0.989, 0.989,
      ],
      d2: [
        1.231, 1, 1.264, 0.7607, 0.8173, 0.6593, 0.4877, 1.578, 0.3709, 0.8765, 0.8765, 1.057,
        0.989, 0.5793, 0.7642, 1.26, 0.989, 0.6593, 1.23, 0.6593, 1, 0.5275, 1, 0.1648, 0.5651,
        0.4945, 0.989, 0.989,
      ],
      d3: [
        1.113, 1, 1.126, 0.9086, 0.9824, 0.8302, 0.5732, 1.316, 0.4981, 0.9361, 0.9361, 1.027,
        0.9962, 0.7614, 0.9057, 1.156, 0.9962, 0.9132, 1.104, 0.8302, 1, 0.8634, 1, 0.3321, 0.7116,
        0.4981, 1.061, 1.05,
      ],
      d4: [
        1.113, 1, 1.126, 0.9086, 0.9824, 0.8302, 0.5732, 1.316, 0.4981, 0.9361, 0.9361, 1.027,
        0.9962, 0.7614, 0.9057, 1.156, 0.9962, 0.9132, 1.104, 0.8302, 1, 0.8634, 1, 0.3321, 0.7116,
        0.4981, 1.061, 1.05,
      ],
      d5: [
        1.038, 1, 1.049, 0.9546, 1.026, 0.9985, 0.8207, 1.105, 0.9985, 0.9799, 0.9799, 0.9601,
        0.9985, 0.9271, 0.9304, 1.04, 0.9985, 0.9777, 1.052, 0.9985, 1, 0.9985, 1, 0.4992, 0.8558,
        0.9985, 0.9985, 1.025,
      ],
      d6: [
        1.038, 1, 1.049, 0.9546, 1.026, 0.9985, 0.8207, 1.105, 0.9985, 0.9799, 0.9799, 0.9601,
        0.9985, 0.9271, 0.9304, 1.04, 0.9985, 0.9777, 1.052, 0.9985, 1, 0.9985, 1, 0.4992, 0.8558,
        0.9985, 0.9985, 1.025,
      ],
      d7: [
        0.997, 1, 1.02, 0.997, 1.025, 1.163, 0.9424, 0.9496, 1.246, 1.004, 1.004, 0.9434, 0.997,
        1.026, 1.02, 0.979, 0.997, 1.08, 0.9791, 0.997, 1, 1.064, 1, 1.163, 1.139, 0.997, 0.9649,
        0.9701,
      ],
      d8: [
        0.997, 1, 1.02, 0.997, 1.025, 1.163, 0.9424, 0.9496, 1.246, 1.004, 1.004, 0.9434, 0.997,
        1.026, 1.02, 0.979, 0.997, 1.08, 0.9791, 0.997, 1, 1.064, 1, 1.163, 1.139, 0.997, 0.9649,
        0.9701,
      ],
      d9: [
        0.8791, 1, 0.8813, 1.129, 1.022, 1.343, 1.422, 0.7197, 1.259, 1.078, 1.078, 1.015, 0.5038,
        1.245, 1.099, 0.8617, 1.008, 1.07, 0.8895, 1.008, 1, 1.142, 1, 1.343, 1.103, 1.008, 1.008,
        0.9803,
      ],
      d10: [
        0.8791, 1, 0.8813, 1.129, 1.022, 1.343, 1.422, 0.7197, 1.259, 1.078, 1.078, 1.015, 0.5038,
        1.245, 1.099, 0.8617, 1.008, 1.07, 0.8895, 1.008, 1, 1.142, 1, 1.343, 1.103, 1.008, 1.008,
        0.9803,
      ],
    }),
    from.eurostatHbs.at(
      'Eurostat hbs_str_t223 (income fifths QU1-QU5, per mille) over hbs_str_t211 (all households), COICOP 3 digit, 2020; both tenths of a fifth get its ratio',
      2020,
      note.spendingRatioByBand5,
    ),
    method.spendingRatioByBand,
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      d1: [0.31851, 0.056434, 0.16108, 0.46397],
      d2: [0.31851, 0.056434, 0.16108, 0.46397],
      d3: [0.45596, 0.056855, 0.13729, 0.3499],
      d4: [0.45596, 0.056855, 0.13729, 0.3499],
      d5: [0.56349, 0.062598, 0.12483, 0.24908],
      d6: [0.56349, 0.062598, 0.12483, 0.24908],
      d7: [0.64041, 0.067699, 0.11968, 0.17221],
      d8: [0.64041, 0.067699, 0.11968, 0.17221],
      d9: [0.59624, 0.12236, 0.17575, 0.10564],
      d10: [0.59624, 0.12236, 0.17575, 0.10564],
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median over 10 measured countries: Europe and Central Asia, High income',
      2025,
      note.incomeSourceByBand,
    ),
  ),
};
