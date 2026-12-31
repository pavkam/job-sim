/** Share of this band’s spending that goes to one kind of spending: food for home, eating out, travel, leisure, paid care, housing, energy at home, home repairs, everyday goods, goods that can wait or everything else. */
import { SPENDINGS } from '../../kit/names';
import { measured, noneKnown, share, words } from '../../kit/number';
import { measures } from '../../kit/series';
import { grid } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'food_home',
  'travel',
  'leisure',
  'rent',
  'energy',
  'home_repair',
  'goods_everyday',
  'goods_durable',
  'eat_out',
] as const;
const list = measures(
  'share',
  from.eurostatHbs,
  words('Eurostat hbs_str_t223, {year}, fifth ', {
    'd1.travel d2.travel':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
    'd1.leisure d2.leisure':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
    'd1.care d2.care':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
    'd1.rent d2.rent':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
    'd1.energy d2.energy':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
    'd1.home_repair d2.home_repair':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
    'd1.goods_everyday d2.goods_everyday':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
    'd1.goods_durable d2.goods_durable':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
    'd1.other d2.other':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
    'd1.eat_out d2.eat_out':
      "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
    'd3.food_home d4.food_home':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
    'd3.travel d4.travel':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
    'd3.leisure d4.leisure':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
    'd3.care d4.care':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
    'd3.rent d4.rent':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
    'd3.energy d4.energy':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
    'd3.home_repair d4.home_repair':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
    'd3.goods_everyday d4.goods_everyday':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
    'd3.goods_durable d4.goods_durable':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
    'd3.other d4.other':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
    'd3.eat_out d4.eat_out':
      "2 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
    'd5.food_home d6.food_home':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
    'd5.travel d6.travel':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
    'd5.leisure d6.leisure':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
    'd5.care d6.care':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
    'd5.rent d6.rent':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
    'd5.energy d6.energy':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
    'd5.home_repair d6.home_repair':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
    'd5.goods_everyday d6.goods_everyday':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
    'd5.goods_durable d6.goods_durable':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
    'd5.other d6.other':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
    'd5.eat_out d6.eat_out':
      "3 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
    'd7.food_home d8.food_home':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
    'd7.travel d8.travel':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
    'd7.leisure d8.leisure':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
    'd7.care d8.care':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
    'd7.rent d8.rent':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
    'd7.energy d8.energy':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
    'd7.home_repair d8.home_repair':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
    'd7.goods_everyday d8.goods_everyday':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
    'd7.goods_durable d8.goods_durable':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
    'd7.other d8.other':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
    'd7.eat_out d8.eat_out':
      "4 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
    'd9.food_home d10.food_home':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
    'd9.travel d10.travel':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP096 + CP112 + CP073)",
    'd9.leisure d10.leisure':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP094)",
    'd9.care d10.care':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP124)",
    'd9.rent d10.rent':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP041 + CP042)",
    'd9.energy d10.energy':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP045)",
    'd9.home_repair d10.home_repair':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP043)",
    'd9.goods_everyday d10.goods_everyday':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP02 + CP03 + CP054 + CP055 + CP061 + CP093 + CP095)",
    'd9.goods_durable d10.goods_durable':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP051 + CP052 + CP053 + CP071 + CP082 + CP091 + CP092 + CP123)",
    'd9.other d10.other':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (the rest)",
    'd9.eat_out d10.eat_out':
      "5 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP111)",
    rest: "1 of equivalised income: COICOP groups of the kind, per mille of the fifth's spending (CP011 + CP012)",
  }),
  { error: noneKnown, note: note.spendingShareByBand, method: method.spendingShareByBand },
);

export const spending = {
  AUT: list.of(
    grid(SPENDINGS)({
      d1: [0.007, 0.141, 0.049, 0.02, 0.195, 0.055, 0.01, 0.131, 0.089, 0.25, 0.053],
      d2: [0.007, 0.141, 0.049, 0.02, 0.195, 0.055, 0.01, 0.131, 0.089, 0.25, 0.053],
      d3: [0.013, 0.127, 0.061, 0.023, 0.171, 0.049, 0.013, 0.128, 0.103, 0.257, 0.055],
      d4: [0.013, 0.127, 0.061, 0.023, 0.171, 0.049, 0.013, 0.128, 0.103, 0.257, 0.055],
      d5: [0.014, 0.129, 0.067, 0.022, 0.15, 0.042, 0.018, 0.132, 0.118, 0.256, 0.052],
      d6: [0.014, 0.129, 0.067, 0.022, 0.15, 0.042, 0.018, 0.132, 0.118, 0.256, 0.052],
      d7: [0.006, 0.118, 0.07, 0.026, 0.138, 0.038, 0.023, 0.134, 0.138, 0.256, 0.053],
      d8: [0.006, 0.118, 0.07, 0.026, 0.138, 0.038, 0.023, 0.134, 0.138, 0.256, 0.053],
      d9: [0.011, 0.106, 0.092, 0.026, 0.115, 0.033, 0.024, 0.136, 0.154, 0.246, 0.057],
      d10: [0.011, 0.106, 0.092, 0.026, 0.115, 0.033, 0.024, 0.136, 0.154, 0.246, 0.057],
    }),
    2020,
  ),
  BEL: list.of(
    grid(SPENDINGS)({
      d1: [0.007, 0.149, 0.008, 0.01, 0.291, 0.059, 0.006, 0.111, 0.068, 0.265, 0.026],
      d2: [0.007, 0.149, 0.008, 0.01, 0.291, 0.059, 0.006, 0.111, 0.068, 0.265, 0.026],
      d3: [0.008, 0.157, 0.011, 0.009, 0.282, 0.053, 0.008, 0.118, 0.07, 0.255, 0.029],
      d4: [0.008, 0.157, 0.011, 0.009, 0.282, 0.053, 0.008, 0.118, 0.07, 0.255, 0.029],
      d5: [0.008, 0.16, 0.016, 0.012, 0.259, 0.049, 0.009, 0.117, 0.089, 0.246, 0.035],
      d6: [0.008, 0.16, 0.016, 0.012, 0.259, 0.049, 0.009, 0.117, 0.089, 0.246, 0.035],
      d7: [0.005, 0.158, 0.019, 0.013, 0.227, 0.042, 0.014, 0.123, 0.12, 0.238, 0.041],
      d8: [0.005, 0.158, 0.019, 0.013, 0.227, 0.042, 0.014, 0.123, 0.12, 0.238, 0.041],
      d9: [0.007, 0.164, 0.03, 0.017, 0.207, 0.036, 0.01, 0.123, 0.12, 0.241, 0.045],
      d10: [0.007, 0.164, 0.03, 0.017, 0.207, 0.036, 0.01, 0.123, 0.12, 0.241, 0.045],
    }),
    2020,
  ),
  BGR: list.of(
    grid(SPENDINGS)({
      d1: [0.002, 0.325, 0.008, 0.014, 0.244, 0.145, 0.004, 0.125, 0.01, 0.111, 0.012],
      d2: [0.002, 0.325, 0.008, 0.014, 0.244, 0.145, 0.004, 0.125, 0.01, 0.111, 0.012],
      d3: [0.001, 0.285, 0.017, 0.011, 0.269, 0.117, 0.007, 0.131, 0.012, 0.131, 0.019],
      d4: [0.001, 0.285, 0.017, 0.011, 0.269, 0.117, 0.007, 0.131, 0.012, 0.131, 0.019],
      d5: [0.001, 0.267, 0.025, 0.009, 0.245, 0.097, 0.009, 0.128, 0.023, 0.165, 0.031],
      d6: [0.001, 0.267, 0.025, 0.009, 0.245, 0.097, 0.009, 0.128, 0.023, 0.165, 0.031],
      d7: [0.002, 0.243, 0.033, 0.008, 0.227, 0.086, 0.01, 0.131, 0.033, 0.186, 0.041],
      d8: [0.002, 0.243, 0.033, 0.008, 0.227, 0.086, 0.01, 0.131, 0.033, 0.186, 0.041],
      d9: [0.003, 0.202, 0.065, 0.01, 0.183, 0.07, 0.014, 0.132, 0.043, 0.216, 0.062],
      d10: [0.003, 0.202, 0.065, 0.01, 0.183, 0.07, 0.014, 0.132, 0.043, 0.216, 0.062],
    }),
    2020,
  ),
  CYP: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.224, 0.013, 0.007, 0.242, 0.046, 0.015, 0.106, 0.036, 0.27, 0.04],
      d2: [0.001, 0.224, 0.013, 0.007, 0.242, 0.046, 0.015, 0.106, 0.036, 0.27, 0.04],
      d3: [0.003, 0.194, 0.011, 0.011, 0.215, 0.043, 0.015, 0.116, 0.042, 0.289, 0.061],
      d4: [0.003, 0.194, 0.011, 0.011, 0.215, 0.043, 0.015, 0.116, 0.042, 0.289, 0.061],
      d5: [0.003, 0.167, 0.015, 0.013, 0.185, 0.039, 0.014, 0.118, 0.058, 0.31, 0.078],
      d6: [0.003, 0.167, 0.015, 0.013, 0.185, 0.039, 0.014, 0.118, 0.058, 0.31, 0.078],
      d7: [0.002, 0.143, 0.022, 0.016, 0.174, 0.036, 0.019, 0.124, 0.063, 0.315, 0.086],
      d8: [0.002, 0.143, 0.022, 0.016, 0.174, 0.036, 0.019, 0.124, 0.063, 0.315, 0.086],
      d9: [0.003, 0.114, 0.034, 0.017, 0.179, 0.034, 0.017, 0.115, 0.073, 0.315, 0.099],
      d10: [0.003, 0.114, 0.034, 0.017, 0.179, 0.034, 0.017, 0.115, 0.073, 0.315, 0.099],
    }),
    2020,
  ),
  CZE: list.of(
    grid(SPENDINGS)({
      d1: [0.002, 0.237, 0.034, 0.028, 0.112, 0.177, 0.015, 0.13, 0.042, 0.187, 0.036],
      d2: [0.002, 0.237, 0.034, 0.028, 0.112, 0.177, 0.015, 0.13, 0.042, 0.187, 0.036],
      d3: [0.002, 0.232, 0.035, 0.025, 0.092, 0.147, 0.015, 0.145, 0.061, 0.21, 0.036],
      d4: [0.002, 0.232, 0.035, 0.025, 0.092, 0.147, 0.015, 0.145, 0.061, 0.21, 0.036],
      d5: [0, 0.228, 0.045, 0.024, 0.065, 0.127, 0.019, 0.151, 0.075, 0.228, 0.038],
      d6: [0, 0.228, 0.045, 0.024, 0.065, 0.127, 0.019, 0.151, 0.075, 0.228, 0.038],
      d7: [0.001, 0.208, 0.051, 0.025, 0.05, 0.109, 0.017, 0.157, 0.087, 0.243, 0.052],
      d8: [0.001, 0.208, 0.051, 0.025, 0.05, 0.109, 0.017, 0.157, 0.087, 0.243, 0.052],
      d9: [0.002, 0.187, 0.065, 0.03, 0.041, 0.087, 0.018, 0.16, 0.115, 0.236, 0.059],
      d10: [0.002, 0.187, 0.065, 0.03, 0.041, 0.087, 0.018, 0.16, 0.115, 0.236, 0.059],
    }),
    2015,
  ),
  DEU: list.of(
    grid(SPENDINGS)({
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
    2020,
  ),
  DNK: list.of(
    grid(SPENDINGS)({
      d1: [0.002, 0.124, 0.02, 0.032, 0.302, 0.095, 0.006, 0.125, 0.08, 0.179, 0.035],
      d2: [0.002, 0.124, 0.02, 0.032, 0.302, 0.095, 0.006, 0.125, 0.08, 0.179, 0.035],
      d3: [0.003, 0.131, 0.021, 0.029, 0.273, 0.08, 0.008, 0.117, 0.1, 0.205, 0.033],
      d4: [0.003, 0.131, 0.021, 0.029, 0.273, 0.08, 0.008, 0.117, 0.1, 0.205, 0.033],
      d5: [0.005, 0.13, 0.031, 0.029, 0.241, 0.063, 0.009, 0.127, 0.122, 0.208, 0.035],
      d6: [0.005, 0.13, 0.031, 0.029, 0.241, 0.063, 0.009, 0.127, 0.122, 0.208, 0.035],
      d7: [0.015, 0.125, 0.034, 0.027, 0.219, 0.06, 0.01, 0.123, 0.123, 0.225, 0.039],
      d8: [0.015, 0.125, 0.034, 0.027, 0.219, 0.06, 0.01, 0.123, 0.123, 0.225, 0.039],
      d9: [0.015, 0.115, 0.048, 0.024, 0.2, 0.048, 0.011, 0.109, 0.172, 0.217, 0.041],
      d10: [0.015, 0.115, 0.048, 0.024, 0.2, 0.048, 0.011, 0.109, 0.172, 0.217, 0.041],
    }),
    2020,
  ),
  ESP: list.of(
    grid(SPENDINGS)({
      d1: [0.003, 0.197, 0.013, 0.007, 0.335, 0.054, 0.008, 0.095, 0.041, 0.211, 0.036],
      d2: [0.003, 0.197, 0.013, 0.007, 0.335, 0.054, 0.008, 0.095, 0.041, 0.211, 0.036],
      d3: [0.003, 0.188, 0.013, 0.01, 0.28, 0.048, 0.008, 0.105, 0.063, 0.233, 0.049],
      d4: [0.003, 0.188, 0.013, 0.01, 0.28, 0.048, 0.008, 0.105, 0.063, 0.233, 0.049],
      d5: [0.001, 0.177, 0.015, 0.01, 0.271, 0.045, 0.008, 0.112, 0.07, 0.238, 0.053],
      d6: [0.001, 0.177, 0.015, 0.01, 0.271, 0.045, 0.008, 0.112, 0.07, 0.238, 0.053],
      d7: [0.002, 0.169, 0.019, 0.012, 0.263, 0.042, 0.008, 0.11, 0.081, 0.233, 0.061],
      d8: [0.002, 0.169, 0.019, 0.012, 0.263, 0.042, 0.008, 0.11, 0.081, 0.233, 0.061],
      d9: [0.002, 0.148, 0.023, 0.012, 0.268, 0.036, 0.007, 0.103, 0.079, 0.253, 0.069],
      d10: [0.002, 0.148, 0.023, 0.012, 0.268, 0.036, 0.007, 0.103, 0.079, 0.253, 0.069],
    }),
    2020,
  ),
  EST: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.272, 0.016, 0.023, 0.104, 0.107, 0.029, 0.192, 0.04, 0.199, 0.018],
      d2: [0, 0.272, 0.016, 0.023, 0.104, 0.107, 0.029, 0.192, 0.04, 0.199, 0.018],
      d3: [0, 0.212, 0.021, 0.015, 0.199, 0.07, 0.03, 0.162, 0.08, 0.194, 0.017],
      d4: [0, 0.212, 0.021, 0.015, 0.199, 0.07, 0.03, 0.162, 0.08, 0.194, 0.017],
      d5: [0, 0.203, 0.028, 0.016, 0.207, 0.057, 0.028, 0.151, 0.084, 0.202, 0.024],
      d6: [0, 0.203, 0.028, 0.016, 0.207, 0.057, 0.028, 0.151, 0.084, 0.202, 0.024],
      d7: [0.001, 0.19, 0.033, 0.02, 0.2, 0.053, 0.025, 0.137, 0.112, 0.2, 0.029],
      d8: [0.001, 0.19, 0.033, 0.02, 0.2, 0.053, 0.025, 0.137, 0.112, 0.2, 0.029],
      d9: [0, 0.143, 0.047, 0.023, 0.258, 0.04, 0.019, 0.121, 0.148, 0.166, 0.035],
      d10: [0, 0.143, 0.047, 0.023, 0.258, 0.04, 0.019, 0.121, 0.148, 0.166, 0.035],
    }),
    2020,
  ),
  FIN: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.159, 0.025, 0.019, 0.329, 0.027, 0.01, 0.133, 0.052, 0.216, 0.029],
      d2: [0.001, 0.159, 0.025, 0.019, 0.329, 0.027, 0.01, 0.133, 0.052, 0.216, 0.029],
      d3: [0.002, 0.141, 0.021, 0.017, 0.268, 0.039, 0.016, 0.124, 0.085, 0.254, 0.033],
      d4: [0.002, 0.141, 0.021, 0.017, 0.268, 0.039, 0.016, 0.124, 0.085, 0.254, 0.033],
      d5: [0.001, 0.154, 0.02, 0.022, 0.23, 0.04, 0.013, 0.122, 0.091, 0.277, 0.03],
      d6: [0.001, 0.154, 0.02, 0.022, 0.23, 0.04, 0.013, 0.122, 0.091, 0.277, 0.03],
      d7: [0.001, 0.144, 0.034, 0.021, 0.209, 0.038, 0.014, 0.124, 0.108, 0.275, 0.032],
      d8: [0.001, 0.144, 0.034, 0.021, 0.209, 0.038, 0.014, 0.124, 0.108, 0.275, 0.032],
      d9: [0.001, 0.129, 0.028, 0.023, 0.193, 0.038, 0.013, 0.124, 0.13, 0.284, 0.037],
      d10: [0.001, 0.129, 0.028, 0.023, 0.193, 0.038, 0.013, 0.124, 0.13, 0.284, 0.037],
    }),
    2020,
  ),
  FRA: list.of(
    grid(SPENDINGS)({
      d1: [0.004, 0.147, 0.026, 0.024, 0.244, 0.055, 0.003, 0.119, 0.064, 0.278, 0.036],
      d2: [0.004, 0.147, 0.026, 0.024, 0.244, 0.055, 0.003, 0.119, 0.064, 0.278, 0.036],
      d3: [0.005, 0.149, 0.025, 0.023, 0.237, 0.052, 0.004, 0.113, 0.073, 0.284, 0.035],
      d4: [0.005, 0.149, 0.025, 0.023, 0.237, 0.052, 0.004, 0.113, 0.073, 0.284, 0.035],
      d5: [0.006, 0.154, 0.021, 0.028, 0.225, 0.046, 0.005, 0.11, 0.083, 0.285, 0.037],
      d6: [0.006, 0.154, 0.021, 0.028, 0.225, 0.046, 0.005, 0.11, 0.083, 0.285, 0.037],
      d7: [0.01, 0.149, 0.025, 0.023, 0.208, 0.041, 0.008, 0.11, 0.111, 0.272, 0.043],
      d8: [0.01, 0.149, 0.025, 0.023, 0.208, 0.041, 0.008, 0.11, 0.111, 0.272, 0.043],
      d9: [0.015, 0.129, 0.038, 0.029, 0.194, 0.036, 0.006, 0.107, 0.124, 0.268, 0.054],
      d10: [0.015, 0.129, 0.038, 0.029, 0.194, 0.036, 0.006, 0.107, 0.124, 0.268, 0.054],
    }),
    2020,
  ),
  GBR: list.of(
    grid(SPENDINGS)({
      d1: [0.003, 0.135, 0.046, 0.031, 0.275, 0.076, 0.016, 0.111, 0.082, 0.18, 0.045],
      d2: [0.003, 0.135, 0.046, 0.031, 0.275, 0.076, 0.016, 0.111, 0.082, 0.18, 0.045],
      d3: [0.006, 0.138, 0.063, 0.042, 0.167, 0.065, 0.013, 0.125, 0.101, 0.216, 0.064],
      d4: [0.006, 0.138, 0.063, 0.042, 0.167, 0.065, 0.013, 0.125, 0.101, 0.216, 0.064],
      d5: [0.006, 0.13, 0.086, 0.046, 0.102, 0.052, 0.012, 0.132, 0.135, 0.225, 0.074],
      d6: [0.006, 0.13, 0.086, 0.046, 0.102, 0.052, 0.012, 0.132, 0.135, 0.225, 0.074],
      d7: [0.009, 0.123, 0.105, 0.046, 0.074, 0.045, 0.014, 0.131, 0.138, 0.23, 0.085],
      d8: [0.009, 0.123, 0.105, 0.046, 0.074, 0.045, 0.014, 0.131, 0.138, 0.23, 0.085],
      d9: [0.014, 0.102, 0.126, 0.043, 0.044, 0.037, 0.021, 0.126, 0.158, 0.241, 0.088],
      d10: [0.014, 0.102, 0.126, 0.043, 0.044, 0.037, 0.021, 0.126, 0.158, 0.241, 0.088],
    }),
    2015,
  ),
  GRC: list.of(
    grid(SPENDINGS)({
      d1: [0.002, 0.222, 0.01, 0.007, 0.269, 0.086, 0.003, 0.112, 0.033, 0.197, 0.059],
      d2: [0.002, 0.222, 0.01, 0.007, 0.269, 0.086, 0.003, 0.112, 0.033, 0.197, 0.059],
      d3: [0.001, 0.227, 0.009, 0.007, 0.258, 0.079, 0.005, 0.111, 0.035, 0.214, 0.054],
      d4: [0.001, 0.227, 0.009, 0.007, 0.258, 0.079, 0.005, 0.111, 0.035, 0.214, 0.054],
      d5: [0.001, 0.211, 0.01, 0.007, 0.232, 0.072, 0.005, 0.113, 0.046, 0.242, 0.061],
      d6: [0.001, 0.211, 0.01, 0.007, 0.232, 0.072, 0.005, 0.113, 0.046, 0.242, 0.061],
      d7: [0.001, 0.197, 0.009, 0.008, 0.225, 0.06, 0.004, 0.109, 0.057, 0.264, 0.066],
      d8: [0.001, 0.197, 0.009, 0.008, 0.225, 0.06, 0.004, 0.109, 0.057, 0.264, 0.066],
      d9: [0.001, 0.176, 0.013, 0.007, 0.212, 0.048, 0.008, 0.107, 0.068, 0.291, 0.069],
      d10: [0.001, 0.176, 0.013, 0.007, 0.212, 0.048, 0.008, 0.107, 0.068, 0.291, 0.069],
    }),
    2020,
  ),
  HRV: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.276, 0.006, 0.018, 0.284, 0.115, 0.007, 0.09, 0.022, 0.175, 0.007],
      d2: [0, 0.276, 0.006, 0.018, 0.284, 0.115, 0.007, 0.09, 0.022, 0.175, 0.007],
      d3: [0.001, 0.236, 0.011, 0.017, 0.25, 0.09, 0.007, 0.106, 0.048, 0.223, 0.011],
      d4: [0.001, 0.236, 0.011, 0.017, 0.25, 0.09, 0.007, 0.106, 0.048, 0.223, 0.011],
      d5: [0, 0.221, 0.017, 0.017, 0.208, 0.075, 0.006, 0.128, 0.059, 0.249, 0.02],
      d6: [0, 0.221, 0.017, 0.017, 0.208, 0.075, 0.006, 0.128, 0.059, 0.249, 0.02],
      d7: [0.005, 0.198, 0.019, 0.018, 0.191, 0.068, 0.008, 0.128, 0.075, 0.263, 0.027],
      d8: [0.005, 0.198, 0.019, 0.018, 0.191, 0.068, 0.008, 0.128, 0.075, 0.263, 0.027],
      d9: [0.002, 0.182, 0.023, 0.019, 0.181, 0.06, 0.01, 0.132, 0.11, 0.253, 0.028],
      d10: [0.002, 0.182, 0.023, 0.019, 0.181, 0.06, 0.01, 0.132, 0.11, 0.253, 0.028],
    }),
    2020,
  ),
  HUN: list.of(
    grid(SPENDINGS)({
      d1: [0.005, 0.174, 0.012, 0.008, 0.459, 0.077, 0.005, 0.081, 0.015, 0.149, 0.015],
      d2: [0.005, 0.174, 0.012, 0.008, 0.459, 0.077, 0.005, 0.081, 0.015, 0.149, 0.015],
      d3: [0.002, 0.169, 0.007, 0.009, 0.439, 0.075, 0.011, 0.086, 0.018, 0.168, 0.016],
      d4: [0.002, 0.169, 0.007, 0.009, 0.439, 0.075, 0.011, 0.086, 0.018, 0.168, 0.016],
      d5: [0.001, 0.171, 0.012, 0.007, 0.398, 0.067, 0.013, 0.094, 0.026, 0.193, 0.018],
      d6: [0.001, 0.171, 0.012, 0.007, 0.398, 0.067, 0.013, 0.094, 0.026, 0.193, 0.018],
      d7: [0.001, 0.162, 0.013, 0.008, 0.383, 0.066, 0.016, 0.096, 0.034, 0.2, 0.021],
      d8: [0.001, 0.162, 0.013, 0.008, 0.383, 0.066, 0.016, 0.096, 0.034, 0.2, 0.021],
      d9: [0, 0.152, 0.023, 0.012, 0.337, 0.055, 0.014, 0.109, 0.044, 0.227, 0.027],
      d10: [0, 0.152, 0.023, 0.012, 0.337, 0.055, 0.014, 0.109, 0.044, 0.227, 0.027],
    }),
    2020,
  ),
  IRL: list.of(
    grid(SPENDINGS)({
      d1: [0.002, 0.135, 0.024, 0.025, 0.34, 0.08, 0.011, 0.109, 0.053, 0.184, 0.037],
      d2: [0.002, 0.135, 0.024, 0.025, 0.34, 0.08, 0.011, 0.109, 0.053, 0.184, 0.037],
      d3: [0.004, 0.132, 0.031, 0.024, 0.332, 0.063, 0.014, 0.104, 0.071, 0.188, 0.037],
      d4: [0.004, 0.132, 0.031, 0.024, 0.332, 0.063, 0.014, 0.104, 0.071, 0.188, 0.037],
      d5: [0.007, 0.128, 0.042, 0.031, 0.285, 0.055, 0.014, 0.108, 0.066, 0.215, 0.049],
      d6: [0.007, 0.128, 0.042, 0.031, 0.285, 0.055, 0.014, 0.108, 0.066, 0.215, 0.049],
      d7: [0.009, 0.119, 0.052, 0.038, 0.257, 0.049, 0.011, 0.104, 0.089, 0.217, 0.055],
      d8: [0.009, 0.119, 0.052, 0.038, 0.257, 0.049, 0.011, 0.104, 0.089, 0.217, 0.055],
      d9: [0.014, 0.109, 0.064, 0.047, 0.239, 0.036, 0.013, 0.108, 0.085, 0.222, 0.063],
      d10: [0.014, 0.109, 0.064, 0.047, 0.239, 0.036, 0.013, 0.108, 0.085, 0.222, 0.063],
    }),
    2020,
  ),
  JPN: measured(
    share(
      grid(columns)({
        d1: [0.307, 0.011, 0.046, 0.027, 0.088, 0.045, 0.075, 0.043, 0.026],
        d2: [0.307, 0.011, 0.046, 0.027, 0.088, 0.045, 0.075, 0.043, 0.026],
        d3: [0.277, 0.013, 0.055, 0.027, 0.077, 0.046, 0.078, 0.043, 0.034],
        d4: [0.277, 0.013, 0.055, 0.027, 0.077, 0.046, 0.078, 0.043, 0.034],
        d5: [0.25, 0.016, 0.054, 0.032, 0.069, 0.039, 0.079, 0.043, 0.044],
        d6: [0.25, 0.016, 0.054, 0.032, 0.069, 0.039, 0.079, 0.043, 0.044],
        d7: [0.229, 0.018, 0.06, 0.03, 0.062, 0.028, 0.087, 0.044, 0.049],
        d8: [0.229, 0.018, 0.06, 0.03, 0.062, 0.028, 0.087, 0.044, 0.049],
        d9: [0.203, 0.027, 0.07, 0.026, 0.051, 0.029, 0.095, 0.042, 0.058],
        d10: [0.203, 0.027, 0.07, 0.026, 0.051, 0.029, 0.095, 0.042, 0.058],
      }),
    ),
    from.statJapanFies.at(
      words(
        'Japan Statistical Yearbook 2025, table 22-2 (Family Income and Expenditure Survey, two-or-more-person households, 2023), yearly income fifth ',
        {
          'd1.travel d2.travel':
            'I: transportation and communication less private transport and communication (fares),',
          'd1.leisure d2.leisure':
            'I: recreational services (they include package tours and lodging),',
          'd1.rent d2.rent': 'I: rents for dwelling and land (owners count nothing),',
          'd1.energy d2.energy': 'I: fuel, light and water less water,',
          'd1.home_repair d2.home_repair': 'I: housing less rents (repairs and upkeep),',
          'd1.goods_everyday d2.goods_everyday':
            'I: clothing and footwear, medicines, and culture and recreation less recreational services (this includes TVs, computers, toys and books),',
          'd1.goods_durable d2.goods_durable':
            'I: furniture and household utensils (cars are not shown apart from their running costs and stay in the rest),',
          'd1.eat_out d2.eat_out': 'I: meals outside the home,',
          'd3.food_home d4.food_home': 'II: food less meals outside the home,',
          'd3.travel d4.travel':
            'II: transportation and communication less private transport and communication (fares),',
          'd3.leisure d4.leisure':
            'II: recreational services (they include package tours and lodging),',
          'd3.rent d4.rent': 'II: rents for dwelling and land (owners count nothing),',
          'd3.energy d4.energy': 'II: fuel, light and water less water,',
          'd3.home_repair d4.home_repair': 'II: housing less rents (repairs and upkeep),',
          'd3.goods_everyday d4.goods_everyday':
            'II: clothing and footwear, medicines, and culture and recreation less recreational services (this includes TVs, computers, toys and books),',
          'd3.goods_durable d4.goods_durable':
            'II: furniture and household utensils (cars are not shown apart from their running costs and stay in the rest),',
          'd3.eat_out d4.eat_out': 'II: meals outside the home,',
          'd5.food_home d6.food_home': 'III: food less meals outside the home,',
          'd5.travel d6.travel':
            'III: transportation and communication less private transport and communication (fares),',
          'd5.leisure d6.leisure':
            'III: recreational services (they include package tours and lodging),',
          'd5.rent d6.rent': 'III: rents for dwelling and land (owners count nothing),',
          'd5.energy d6.energy': 'III: fuel, light and water less water,',
          'd5.home_repair d6.home_repair': 'III: housing less rents (repairs and upkeep),',
          'd5.goods_everyday d6.goods_everyday':
            'III: clothing and footwear, medicines, and culture and recreation less recreational services (this includes TVs, computers, toys and books),',
          'd5.goods_durable d6.goods_durable':
            'III: furniture and household utensils (cars are not shown apart from their running costs and stay in the rest),',
          'd5.eat_out d6.eat_out': 'III: meals outside the home,',
          'd7.food_home d8.food_home': 'IV: food less meals outside the home,',
          'd7.travel d8.travel':
            'IV: transportation and communication less private transport and communication (fares),',
          'd7.leisure d8.leisure':
            'IV: recreational services (they include package tours and lodging),',
          'd7.rent d8.rent': 'IV: rents for dwelling and land (owners count nothing),',
          'd7.energy d8.energy': 'IV: fuel, light and water less water,',
          'd7.home_repair d8.home_repair': 'IV: housing less rents (repairs and upkeep),',
          'd7.goods_everyday d8.goods_everyday':
            'IV: clothing and footwear, medicines, and culture and recreation less recreational services (this includes TVs, computers, toys and books),',
          'd7.goods_durable d8.goods_durable':
            'IV: furniture and household utensils (cars are not shown apart from their running costs and stay in the rest),',
          'd7.eat_out d8.eat_out': 'IV: meals outside the home,',
          'd9.food_home d10.food_home': 'V: food less meals outside the home,',
          'd9.travel d10.travel':
            'V: transportation and communication less private transport and communication (fares),',
          'd9.leisure d10.leisure':
            'V: recreational services (they include package tours and lodging),',
          'd9.rent d10.rent': 'V: rents for dwelling and land (owners count nothing),',
          'd9.energy d10.energy': 'V: fuel, light and water less water,',
          'd9.home_repair d10.home_repair': 'V: housing less rents (repairs and upkeep),',
          'd9.goods_everyday d10.goods_everyday':
            'V: clothing and footwear, medicines, and culture and recreation less recreational services (this includes TVs, computers, toys and books),',
          'd9.goods_durable d10.goods_durable':
            'V: furniture and household utensils (cars are not shown apart from their running costs and stay in the rest),',
          'd9.eat_out d10.eat_out': 'V: meals outside the home,',
          rest: 'I: food less meals outside the home,',
        },
        ' over consumption expenditures less money gifts and remittances',
      ),
      2023,
      note.spendingShareByBand,
    ),
    method.spendingShareByBand,
  ),
  LTU: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.282, 0.004, 0.005, 0.231, 0.118, 0.011, 0.142, 0.035, 0.152, 0.019],
      d2: [0.001, 0.282, 0.004, 0.005, 0.231, 0.118, 0.011, 0.142, 0.035, 0.152, 0.019],
      d3: [0.001, 0.241, 0.008, 0.007, 0.263, 0.094, 0.019, 0.126, 0.059, 0.163, 0.019],
      d4: [0.001, 0.241, 0.008, 0.007, 0.263, 0.094, 0.019, 0.126, 0.059, 0.163, 0.019],
      d5: [0, 0.237, 0.008, 0.005, 0.235, 0.082, 0.019, 0.129, 0.063, 0.186, 0.036],
      d6: [0, 0.237, 0.008, 0.005, 0.235, 0.082, 0.019, 0.129, 0.063, 0.186, 0.036],
      d7: [0.003, 0.242, 0.011, 0.007, 0.241, 0.08, 0.016, 0.109, 0.06, 0.19, 0.041],
      d8: [0.003, 0.242, 0.011, 0.007, 0.241, 0.08, 0.016, 0.109, 0.06, 0.19, 0.041],
      d9: [0.003, 0.213, 0.021, 0.011, 0.175, 0.061, 0.017, 0.116, 0.121, 0.202, 0.06],
      d10: [0.003, 0.213, 0.021, 0.011, 0.175, 0.061, 0.017, 0.116, 0.121, 0.202, 0.06],
    }),
    2020,
  ),
  LUX: list.of(
    grid(SPENDINGS)({
      d1: [0.003, 0.123, 0.024, 0.015, 0.307, 0.041, 0.009, 0.108, 0.114, 0.207, 0.049],
      d2: [0.003, 0.123, 0.024, 0.015, 0.307, 0.041, 0.009, 0.108, 0.114, 0.207, 0.049],
      d3: [0.003, 0.099, 0.028, 0.012, 0.277, 0.028, 0.012, 0.1, 0.191, 0.203, 0.047],
      d4: [0.003, 0.099, 0.028, 0.012, 0.277, 0.028, 0.012, 0.1, 0.191, 0.203, 0.047],
      d5: [0.003, 0.098, 0.036, 0.012, 0.284, 0.027, 0.03, 0.102, 0.155, 0.206, 0.047],
      d6: [0.003, 0.098, 0.036, 0.012, 0.284, 0.027, 0.03, 0.102, 0.155, 0.206, 0.047],
      d7: [0.009, 0.093, 0.033, 0.012, 0.29, 0.026, 0.015, 0.097, 0.183, 0.197, 0.045],
      d8: [0.009, 0.093, 0.033, 0.012, 0.29, 0.026, 0.015, 0.097, 0.183, 0.197, 0.045],
      d9: [0.01, 0.082, 0.044, 0.016, 0.279, 0.021, 0.027, 0.111, 0.162, 0.2, 0.048],
      d10: [0.01, 0.082, 0.044, 0.016, 0.279, 0.021, 0.027, 0.111, 0.162, 0.2, 0.048],
    }),
    2020,
  ),
  LVA: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.265, 0.009, 0.014, 0.219, 0.129, 0.005, 0.155, 0.019, 0.172, 0.013],
      d2: [0, 0.265, 0.009, 0.014, 0.219, 0.129, 0.005, 0.155, 0.019, 0.172, 0.013],
      d3: [0.002, 0.238, 0.019, 0.011, 0.195, 0.091, 0.008, 0.152, 0.05, 0.21, 0.024],
      d4: [0.002, 0.238, 0.019, 0.011, 0.195, 0.091, 0.008, 0.152, 0.05, 0.21, 0.024],
      d5: [0, 0.218, 0.03, 0.016, 0.147, 0.076, 0.007, 0.151, 0.078, 0.239, 0.038],
      d6: [0, 0.218, 0.03, 0.016, 0.147, 0.076, 0.007, 0.151, 0.078, 0.239, 0.038],
      d7: [0.001, 0.217, 0.027, 0.018, 0.115, 0.067, 0.006, 0.145, 0.109, 0.254, 0.041],
      d8: [0.001, 0.217, 0.027, 0.018, 0.115, 0.067, 0.006, 0.145, 0.109, 0.254, 0.041],
      d9: [0.001, 0.167, 0.048, 0.033, 0.102, 0.051, 0.009, 0.157, 0.128, 0.249, 0.055],
      d10: [0.001, 0.167, 0.048, 0.033, 0.102, 0.051, 0.009, 0.157, 0.128, 0.249, 0.055],
    }),
    2020,
  ),
  MKD: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.527, 0.007, 0.006, 0, 0.139, 0.002, 0.125, 0.028, 0.154, 0.011],
      d2: [0.001, 0.527, 0.007, 0.006, 0, 0.139, 0.002, 0.125, 0.028, 0.154, 0.011],
      d3: [0, 0.487, 0.011, 0.005, 0.008, 0.14, 0.005, 0.144, 0.019, 0.155, 0.026],
      d4: [0, 0.487, 0.011, 0.005, 0.008, 0.14, 0.005, 0.144, 0.019, 0.155, 0.026],
      d5: [0.001, 0.462, 0.007, 0.008, 0.001, 0.116, 0.002, 0.137, 0.041, 0.191, 0.034],
      d6: [0.001, 0.462, 0.007, 0.008, 0.001, 0.116, 0.002, 0.137, 0.041, 0.191, 0.034],
      d7: [0.002, 0.429, 0.023, 0.01, 0.002, 0.117, 0.006, 0.147, 0.017, 0.211, 0.036],
      d8: [0.002, 0.429, 0.023, 0.01, 0.002, 0.117, 0.006, 0.147, 0.017, 0.211, 0.036],
      d9: [0.002, 0.368, 0.012, 0.01, 0.003, 0.115, 0.019, 0.166, 0.055, 0.2, 0.05],
      d10: [0.002, 0.368, 0.012, 0.01, 0.003, 0.115, 0.019, 0.166, 0.055, 0.2, 0.05],
    }),
    2015,
  ),
  MLT: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.256, 0.033, 0.01, 0.069, 0.039, 0.037, 0.164, 0.07, 0.258, 0.064],
      d2: [0, 0.256, 0.033, 0.01, 0.069, 0.039, 0.037, 0.164, 0.07, 0.258, 0.064],
      d3: [0, 0.252, 0.037, 0.01, 0.027, 0.038, 0.03, 0.174, 0.081, 0.278, 0.073],
      d4: [0, 0.252, 0.037, 0.01, 0.027, 0.038, 0.03, 0.174, 0.081, 0.278, 0.073],
      d5: [0, 0.206, 0.042, 0.013, 0.018, 0.029, 0.023, 0.186, 0.115, 0.288, 0.08],
      d6: [0, 0.206, 0.042, 0.013, 0.018, 0.029, 0.023, 0.186, 0.115, 0.288, 0.08],
      d7: [0, 0.186, 0.049, 0.022, 0.008, 0.025, 0.024, 0.181, 0.133, 0.294, 0.078],
      d8: [0, 0.186, 0.049, 0.022, 0.008, 0.025, 0.024, 0.181, 0.133, 0.294, 0.078],
      d9: [0, 0.161, 0.045, 0.014, 0.005, 0.022, 0.028, 0.173, 0.165, 0.303, 0.084],
      d10: [0, 0.161, 0.045, 0.014, 0.005, 0.022, 0.028, 0.173, 0.165, 0.303, 0.084],
    }),
    2020,
  ),
  MNE: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.401, 0.016, 0.002, 0.196, 0.119, 0.008, 0.116, 0.008, 0.129, 0.004],
      d2: [0.001, 0.401, 0.016, 0.002, 0.196, 0.119, 0.008, 0.116, 0.008, 0.129, 0.004],
      d3: [0, 0.327, 0.018, 0.003, 0.207, 0.093, 0.02, 0.136, 0.023, 0.162, 0.011],
      d4: [0, 0.327, 0.018, 0.003, 0.207, 0.093, 0.02, 0.136, 0.023, 0.162, 0.011],
      d5: [0, 0.322, 0.013, 0.004, 0.188, 0.088, 0.016, 0.14, 0.026, 0.189, 0.014],
      d6: [0, 0.322, 0.013, 0.004, 0.188, 0.088, 0.016, 0.14, 0.026, 0.189, 0.014],
      d7: [0, 0.296, 0.015, 0.004, 0.177, 0.083, 0.01, 0.156, 0.028, 0.209, 0.022],
      d8: [0, 0.296, 0.015, 0.004, 0.177, 0.083, 0.01, 0.156, 0.028, 0.209, 0.022],
      d9: [0.001, 0.267, 0.017, 0.003, 0.166, 0.069, 0.014, 0.164, 0.04, 0.228, 0.031],
      d10: [0.001, 0.267, 0.017, 0.003, 0.166, 0.069, 0.014, 0.164, 0.04, 0.228, 0.031],
    }),
    2020,
  ),
  NLD: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.118, 0.016, 0.016, 0.295, 0.05, 0.003, 0.133, 0.066, 0.281, 0.021],
      d2: [0.001, 0.118, 0.016, 0.016, 0.295, 0.05, 0.003, 0.133, 0.066, 0.281, 0.021],
      d3: [0.001, 0.115, 0.015, 0.018, 0.275, 0.045, 0.006, 0.114, 0.089, 0.298, 0.024],
      d4: [0.001, 0.115, 0.015, 0.018, 0.275, 0.045, 0.006, 0.114, 0.089, 0.298, 0.024],
      d5: [0.002, 0.117, 0.022, 0.021, 0.251, 0.041, 0.007, 0.114, 0.093, 0.304, 0.028],
      d6: [0.002, 0.117, 0.022, 0.021, 0.251, 0.041, 0.007, 0.114, 0.093, 0.304, 0.028],
      d7: [0.006, 0.116, 0.022, 0.023, 0.213, 0.039, 0.009, 0.118, 0.117, 0.307, 0.03],
      d8: [0.006, 0.116, 0.022, 0.023, 0.213, 0.039, 0.009, 0.118, 0.117, 0.307, 0.03],
      d9: [0.011, 0.114, 0.029, 0.027, 0.183, 0.034, 0.008, 0.117, 0.135, 0.307, 0.035],
      d10: [0.011, 0.114, 0.029, 0.027, 0.183, 0.034, 0.008, 0.117, 0.135, 0.307, 0.035],
    }),
    2020,
  ),
  NOR: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.111, 0.035, 0.028, 0.319, 0.071, 0.003, 0.102, 0.117, 0.171, 0.042],
      d2: [0.001, 0.111, 0.035, 0.028, 0.319, 0.071, 0.003, 0.102, 0.117, 0.171, 0.042],
      d3: [0.004, 0.116, 0.028, 0.025, 0.299, 0.071, 0.005, 0.116, 0.096, 0.208, 0.032],
      d4: [0.004, 0.116, 0.028, 0.025, 0.299, 0.071, 0.005, 0.116, 0.096, 0.208, 0.032],
      d5: [0.007, 0.117, 0.029, 0.024, 0.247, 0.066, 0.006, 0.107, 0.157, 0.208, 0.032],
      d6: [0.007, 0.117, 0.029, 0.024, 0.247, 0.066, 0.006, 0.107, 0.157, 0.208, 0.032],
      d7: [0.015, 0.126, 0.028, 0.025, 0.225, 0.064, 0.008, 0.112, 0.174, 0.196, 0.027],
      d8: [0.015, 0.126, 0.028, 0.025, 0.225, 0.064, 0.008, 0.112, 0.174, 0.196, 0.027],
      d9: [0.012, 0.118, 0.037, 0.027, 0.217, 0.06, 0.007, 0.114, 0.189, 0.182, 0.037],
      d10: [0.012, 0.118, 0.037, 0.027, 0.217, 0.06, 0.007, 0.114, 0.189, 0.182, 0.037],
    }),
    2020,
  ),
  POL: list.of(
    grid(SPENDINGS)({
      d1: [0.003, 0.245, 0.01, 0.011, 0.23, 0.105, 0.007, 0.117, 0.044, 0.194, 0.034],
      d2: [0.003, 0.245, 0.01, 0.011, 0.23, 0.105, 0.007, 0.117, 0.044, 0.194, 0.034],
      d3: [0.001, 0.259, 0.009, 0.011, 0.211, 0.106, 0.007, 0.119, 0.034, 0.216, 0.027],
      d4: [0.001, 0.259, 0.009, 0.011, 0.211, 0.106, 0.007, 0.119, 0.034, 0.216, 0.027],
      d5: [0.001, 0.263, 0.011, 0.011, 0.178, 0.099, 0.01, 0.127, 0.047, 0.229, 0.024],
      d6: [0.001, 0.263, 0.011, 0.011, 0.178, 0.099, 0.01, 0.127, 0.047, 0.229, 0.024],
      d7: [0.002, 0.255, 0.015, 0.012, 0.156, 0.089, 0.011, 0.138, 0.051, 0.245, 0.026],
      d8: [0.002, 0.255, 0.015, 0.012, 0.156, 0.089, 0.011, 0.138, 0.051, 0.245, 0.026],
      d9: [0.003, 0.225, 0.023, 0.015, 0.132, 0.075, 0.016, 0.141, 0.082, 0.252, 0.036],
      d10: [0.003, 0.225, 0.023, 0.015, 0.132, 0.075, 0.016, 0.141, 0.082, 0.252, 0.036],
    }),
    2020,
  ),
  PRT: list.of(
    grid(SPENDINGS)({
      d1: [0.019, 0.182, 0.018, 0.008, 0.261, 0.095, 0.011, 0.113, 0.026, 0.206, 0.061],
      d2: [0.019, 0.182, 0.018, 0.008, 0.261, 0.095, 0.011, 0.113, 0.026, 0.206, 0.061],
      d3: [0.009, 0.168, 0.017, 0.009, 0.251, 0.077, 0.011, 0.107, 0.044, 0.235, 0.072],
      d4: [0.009, 0.168, 0.017, 0.009, 0.251, 0.077, 0.011, 0.107, 0.044, 0.235, 0.072],
      d5: [0.01, 0.156, 0.017, 0.011, 0.236, 0.066, 0.009, 0.102, 0.054, 0.265, 0.074],
      d6: [0.01, 0.156, 0.017, 0.011, 0.236, 0.066, 0.009, 0.102, 0.054, 0.265, 0.074],
      d7: [0.009, 0.144, 0.02, 0.013, 0.226, 0.058, 0.009, 0.102, 0.063, 0.275, 0.081],
      d8: [0.009, 0.144, 0.02, 0.013, 0.226, 0.058, 0.009, 0.102, 0.063, 0.275, 0.081],
      d9: [0.009, 0.116, 0.033, 0.017, 0.203, 0.05, 0.012, 0.102, 0.078, 0.287, 0.093],
      d10: [0.009, 0.116, 0.033, 0.017, 0.203, 0.05, 0.012, 0.102, 0.078, 0.287, 0.093],
    }),
    2015,
  ),
  ROU: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.386, 0.009, 0.022, 0.234, 0.126, 0.003, 0.114, 0.005, 0.097, 0.004],
      d2: [0, 0.386, 0.009, 0.022, 0.234, 0.126, 0.003, 0.114, 0.005, 0.097, 0.004],
      d3: [0.001, 0.341, 0.013, 0.016, 0.246, 0.12, 0.004, 0.127, 0.008, 0.119, 0.005],
      d4: [0.001, 0.341, 0.013, 0.016, 0.246, 0.12, 0.004, 0.127, 0.008, 0.119, 0.005],
      d5: [0.001, 0.318, 0.016, 0.013, 0.23, 0.111, 0.005, 0.141, 0.014, 0.146, 0.005],
      d6: [0.001, 0.318, 0.016, 0.013, 0.23, 0.111, 0.005, 0.141, 0.014, 0.146, 0.005],
      d7: [0, 0.292, 0.02, 0.011, 0.222, 0.103, 0.004, 0.15, 0.023, 0.167, 0.008],
      d8: [0, 0.292, 0.02, 0.011, 0.222, 0.103, 0.004, 0.15, 0.023, 0.167, 0.008],
      d9: [0.001, 0.26, 0.029, 0.01, 0.2, 0.085, 0.005, 0.163, 0.032, 0.2, 0.015],
      d10: [0.001, 0.26, 0.029, 0.01, 0.2, 0.085, 0.005, 0.163, 0.032, 0.2, 0.015],
    }),
    2015,
  ),
  SRB: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.351, 0.011, 0.006, 0.209, 0.132, 0.007, 0.102, 0.011, 0.161, 0.01],
      d2: [0, 0.351, 0.011, 0.006, 0.209, 0.132, 0.007, 0.102, 0.011, 0.161, 0.01],
      d3: [0, 0.309, 0.019, 0.007, 0.206, 0.12, 0.017, 0.111, 0.016, 0.179, 0.016],
      d4: [0, 0.309, 0.019, 0.007, 0.206, 0.12, 0.017, 0.111, 0.016, 0.179, 0.016],
      d5: [0, 0.285, 0.019, 0.006, 0.196, 0.11, 0.014, 0.122, 0.024, 0.205, 0.019],
      d6: [0, 0.285, 0.019, 0.006, 0.196, 0.11, 0.014, 0.122, 0.024, 0.205, 0.019],
      d7: [0.001, 0.284, 0.028, 0.005, 0.169, 0.099, 0.011, 0.134, 0.028, 0.213, 0.028],
      d8: [0.001, 0.284, 0.028, 0.005, 0.169, 0.099, 0.011, 0.134, 0.028, 0.213, 0.028],
      d9: [0.001, 0.269, 0.041, 0.006, 0.129, 0.082, 0.019, 0.149, 0.045, 0.221, 0.038],
      d10: [0.001, 0.269, 0.041, 0.006, 0.129, 0.082, 0.019, 0.149, 0.045, 0.221, 0.038],
    }),
    2020,
  ),
  SVK: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.224, 0.012, 0.011, 0.209, 0.15, 0.01, 0.109, 0.036, 0.209, 0.03],
      d2: [0, 0.224, 0.012, 0.011, 0.209, 0.15, 0.01, 0.109, 0.036, 0.209, 0.03],
      d3: [0.001, 0.214, 0.019, 0.01, 0.175, 0.119, 0.014, 0.106, 0.074, 0.234, 0.034],
      d4: [0.001, 0.214, 0.019, 0.01, 0.175, 0.119, 0.014, 0.106, 0.074, 0.234, 0.034],
      d5: [0, 0.206, 0.023, 0.01, 0.16, 0.103, 0.017, 0.107, 0.073, 0.252, 0.049],
      d6: [0, 0.206, 0.023, 0.01, 0.16, 0.103, 0.017, 0.107, 0.073, 0.252, 0.049],
      d7: [0, 0.199, 0.027, 0.01, 0.158, 0.096, 0.017, 0.101, 0.076, 0.267, 0.049],
      d8: [0, 0.199, 0.027, 0.01, 0.158, 0.096, 0.017, 0.101, 0.076, 0.267, 0.049],
      d9: [0, 0.185, 0.034, 0.009, 0.165, 0.088, 0.012, 0.097, 0.073, 0.283, 0.054],
      d10: [0, 0.185, 0.034, 0.009, 0.165, 0.088, 0.012, 0.097, 0.073, 0.283, 0.054],
    }),
    2020,
  ),
  SVN: list.of(
    grid(SPENDINGS)({
      d1: [0.002, 0.182, 0.017, 0.022, 0.225, 0.096, 0.013, 0.108, 0.061, 0.248, 0.026],
      d2: [0.002, 0.182, 0.017, 0.022, 0.225, 0.096, 0.013, 0.108, 0.061, 0.248, 0.026],
      d3: [0.002, 0.158, 0.02, 0.021, 0.186, 0.081, 0.009, 0.121, 0.092, 0.278, 0.032],
      d4: [0.002, 0.158, 0.02, 0.021, 0.186, 0.081, 0.009, 0.121, 0.092, 0.278, 0.032],
      d5: [0.003, 0.141, 0.028, 0.021, 0.143, 0.07, 0.009, 0.124, 0.117, 0.308, 0.036],
      d6: [0.003, 0.141, 0.028, 0.021, 0.143, 0.07, 0.009, 0.124, 0.117, 0.308, 0.036],
      d7: [0.003, 0.13, 0.034, 0.021, 0.121, 0.059, 0.011, 0.126, 0.139, 0.308, 0.048],
      d8: [0.003, 0.13, 0.034, 0.021, 0.121, 0.059, 0.011, 0.126, 0.139, 0.308, 0.048],
      d9: [0.004, 0.116, 0.047, 0.026, 0.103, 0.052, 0.011, 0.133, 0.152, 0.299, 0.057],
      d10: [0.004, 0.116, 0.047, 0.026, 0.103, 0.052, 0.011, 0.133, 0.152, 0.299, 0.057],
    }),
    2020,
  ),
  SWE: list.of(
    grid(SPENDINGS)({
      d1: [0.001, 0.122, 0.063, 0.026, 0.329, 0.035, 0.01, 0.108, 0.113, 0.167, 0.026],
      d2: [0.001, 0.122, 0.063, 0.026, 0.329, 0.035, 0.01, 0.108, 0.113, 0.167, 0.026],
      d3: [0.002, 0.119, 0.057, 0.031, 0.299, 0.033, 0.013, 0.116, 0.121, 0.18, 0.029],
      d4: [0.002, 0.119, 0.057, 0.031, 0.299, 0.033, 0.013, 0.116, 0.121, 0.18, 0.029],
      d5: [0.003, 0.124, 0.059, 0.036, 0.267, 0.038, 0.014, 0.111, 0.111, 0.205, 0.032],
      d6: [0.003, 0.124, 0.059, 0.036, 0.267, 0.038, 0.014, 0.111, 0.111, 0.205, 0.032],
      d7: [0.007, 0.118, 0.061, 0.029, 0.237, 0.04, 0.024, 0.118, 0.134, 0.2, 0.032],
      d8: [0.007, 0.118, 0.061, 0.029, 0.237, 0.04, 0.024, 0.118, 0.134, 0.2, 0.032],
      d9: [0.007, 0.11, 0.08, 0.03, 0.204, 0.036, 0.023, 0.126, 0.151, 0.195, 0.038],
      d10: [0.007, 0.11, 0.08, 0.03, 0.204, 0.036, 0.023, 0.126, 0.151, 0.195, 0.038],
    }),
    2015,
  ),
  TUR: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.3, 0.035, 0.003, 0.206, 0.078, 0.014, 0.112, 0.078, 0.133, 0.041],
      d2: [0, 0.3, 0.035, 0.003, 0.206, 0.078, 0.014, 0.112, 0.078, 0.133, 0.041],
      d3: [0, 0.256, 0.039, 0.005, 0.184, 0.064, 0.016, 0.116, 0.115, 0.155, 0.05],
      d4: [0, 0.256, 0.039, 0.005, 0.184, 0.064, 0.016, 0.116, 0.115, 0.155, 0.05],
      d5: [0.001, 0.228, 0.04, 0.006, 0.17, 0.055, 0.013, 0.121, 0.143, 0.168, 0.055],
      d6: [0.001, 0.228, 0.04, 0.006, 0.17, 0.055, 0.013, 0.121, 0.143, 0.168, 0.055],
      d7: [0.002, 0.201, 0.044, 0.009, 0.157, 0.047, 0.013, 0.121, 0.169, 0.178, 0.059],
      d8: [0.002, 0.201, 0.044, 0.009, 0.157, 0.047, 0.013, 0.121, 0.169, 0.178, 0.059],
      d9: [0.004, 0.151, 0.045, 0.013, 0.145, 0.034, 0.011, 0.113, 0.201, 0.216, 0.067],
      d10: [0.004, 0.151, 0.045, 0.013, 0.145, 0.034, 0.011, 0.113, 0.201, 0.216, 0.067],
    }),
    2020,
  ),
  USA: measured(
    share(
      grid(SPENDINGS)({
        d1: [0.002, 0.115, 0.021, 0.005, 0.237, 0.051, 0.023, 0.1, 0.079, 0.317, 0.049],
        d2: [0.002, 0.115, 0.021, 0.005, 0.237, 0.051, 0.023, 0.1, 0.079, 0.317, 0.049],
        d3: [0.004, 0.104, 0.024, 0.008, 0.212, 0.049, 0.026, 0.09, 0.087, 0.343, 0.054],
        d4: [0.004, 0.104, 0.024, 0.008, 0.212, 0.049, 0.026, 0.09, 0.087, 0.343, 0.054],
        d5: [0.005, 0.1, 0.027, 0.01, 0.196, 0.041, 0.03, 0.09, 0.119, 0.327, 0.056],
        d6: [0.005, 0.1, 0.027, 0.01, 0.196, 0.041, 0.03, 0.09, 0.119, 0.327, 0.056],
        d7: [0.011, 0.094, 0.031, 0.013, 0.182, 0.036, 0.024, 0.093, 0.132, 0.321, 0.063],
        d8: [0.011, 0.094, 0.031, 0.013, 0.182, 0.036, 0.024, 0.093, 0.132, 0.321, 0.063],
        d9: [0.012, 0.078, 0.06, 0.023, 0.165, 0.028, 0.03, 0.086, 0.145, 0.307, 0.066],
        d10: [0.012, 0.078, 0.06, 0.023, 0.165, 0.028, 0.03, 0.086, 0.145, 0.307, 0.066],
      }),
    ),
    from.blsApiCe.at(
      words(
        'BLS CE 2023 annual means, series ',
        {
          'd1.travel d2.travel':
            'CXU<item>LB0102M (fifth 1 of income before taxes): other lodging + public and other transportation,',
          'd1.leisure d2.leisure':
            'CXU<item>LB0102M (fifth 1 of income before taxes): fees and admissions,',
          'd1.care d2.care':
            'CXU<item>LB0102M (fifth 1 of income before taxes): household operations - other household expenses,',
          'd1.rent d2.rent':
            'CXU<item>LB0102M (fifth 1 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes,',
          'd1.energy d2.energy':
            'CXU<item>LB0102M (fifth 1 of income before taxes): natural gas + electricity + fuel oil and other fuels,',
          'd1.home_repair d2.home_repair':
            'CXU<item>LB0102M (fifth 1 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes,',
          'd1.goods_everyday d2.goods_everyday':
            'CXU<item>LB0102M (fifth 1 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment,',
          'd1.goods_durable d2.goods_durable':
            'CXU<item>LB0102M (fifth 1 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment,',
          'd1.other d2.other': 'CXU<item>LB0102M (fifth 1 of income before taxes): the rest,',
          'd1.eat_out d2.eat_out':
            'CXU<item>LB0102M (fifth 1 of income before taxes): food away from home,',
          'd3.food_home d4.food_home':
            'CXU<item>LB0103M (fifth 2 of income before taxes): food at home,',
          'd3.travel d4.travel':
            'CXU<item>LB0103M (fifth 2 of income before taxes): other lodging + public and other transportation,',
          'd3.leisure d4.leisure':
            'CXU<item>LB0103M (fifth 2 of income before taxes): fees and admissions,',
          'd3.care d4.care':
            'CXU<item>LB0103M (fifth 2 of income before taxes): household operations - other household expenses,',
          'd3.rent d4.rent':
            'CXU<item>LB0103M (fifth 2 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes,',
          'd3.energy d4.energy':
            'CXU<item>LB0103M (fifth 2 of income before taxes): natural gas + electricity + fuel oil and other fuels,',
          'd3.home_repair d4.home_repair':
            'CXU<item>LB0103M (fifth 2 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes,',
          'd3.goods_everyday d4.goods_everyday':
            'CXU<item>LB0103M (fifth 2 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment,',
          'd3.goods_durable d4.goods_durable':
            'CXU<item>LB0103M (fifth 2 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment,',
          'd3.other d4.other': 'CXU<item>LB0103M (fifth 2 of income before taxes): the rest,',
          'd3.eat_out d4.eat_out':
            'CXU<item>LB0103M (fifth 2 of income before taxes): food away from home,',
          'd5.food_home d6.food_home':
            'CXU<item>LB0104M (fifth 3 of income before taxes): food at home,',
          'd5.travel d6.travel':
            'CXU<item>LB0104M (fifth 3 of income before taxes): other lodging + public and other transportation,',
          'd5.leisure d6.leisure':
            'CXU<item>LB0104M (fifth 3 of income before taxes): fees and admissions,',
          'd5.care d6.care':
            'CXU<item>LB0104M (fifth 3 of income before taxes): household operations - other household expenses,',
          'd5.rent d6.rent':
            'CXU<item>LB0104M (fifth 3 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes,',
          'd5.energy d6.energy':
            'CXU<item>LB0104M (fifth 3 of income before taxes): natural gas + electricity + fuel oil and other fuels,',
          'd5.home_repair d6.home_repair':
            'CXU<item>LB0104M (fifth 3 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes,',
          'd5.goods_everyday d6.goods_everyday':
            'CXU<item>LB0104M (fifth 3 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment,',
          'd5.goods_durable d6.goods_durable':
            'CXU<item>LB0104M (fifth 3 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment,',
          'd5.other d6.other': 'CXU<item>LB0104M (fifth 3 of income before taxes): the rest,',
          'd5.eat_out d6.eat_out':
            'CXU<item>LB0104M (fifth 3 of income before taxes): food away from home,',
          'd7.food_home d8.food_home':
            'CXU<item>LB0105M (fifth 4 of income before taxes): food at home,',
          'd7.travel d8.travel':
            'CXU<item>LB0105M (fifth 4 of income before taxes): other lodging + public and other transportation,',
          'd7.leisure d8.leisure':
            'CXU<item>LB0105M (fifth 4 of income before taxes): fees and admissions,',
          'd7.care d8.care':
            'CXU<item>LB0105M (fifth 4 of income before taxes): household operations - other household expenses,',
          'd7.rent d8.rent':
            'CXU<item>LB0105M (fifth 4 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes,',
          'd7.energy d8.energy':
            'CXU<item>LB0105M (fifth 4 of income before taxes): natural gas + electricity + fuel oil and other fuels,',
          'd7.home_repair d8.home_repair':
            'CXU<item>LB0105M (fifth 4 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes,',
          'd7.goods_everyday d8.goods_everyday':
            'CXU<item>LB0105M (fifth 4 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment,',
          'd7.goods_durable d8.goods_durable':
            'CXU<item>LB0105M (fifth 4 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment,',
          'd7.other d8.other': 'CXU<item>LB0105M (fifth 4 of income before taxes): the rest,',
          'd7.eat_out d8.eat_out':
            'CXU<item>LB0105M (fifth 4 of income before taxes): food away from home,',
          'd9.food_home d10.food_home':
            'CXU<item>LB0106M (fifth 5 of income before taxes): food at home,',
          'd9.travel d10.travel':
            'CXU<item>LB0106M (fifth 5 of income before taxes): other lodging + public and other transportation,',
          'd9.leisure d10.leisure':
            'CXU<item>LB0106M (fifth 5 of income before taxes): fees and admissions,',
          'd9.care d10.care':
            'CXU<item>LB0106M (fifth 5 of income before taxes): household operations - other household expenses,',
          'd9.rent d10.rent':
            'CXU<item>LB0106M (fifth 5 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes,',
          'd9.energy d10.energy':
            'CXU<item>LB0106M (fifth 5 of income before taxes): natural gas + electricity + fuel oil and other fuels,',
          'd9.home_repair d10.home_repair':
            'CXU<item>LB0106M (fifth 5 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes,',
          'd9.goods_everyday d10.goods_everyday':
            'CXU<item>LB0106M (fifth 5 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment,',
          'd9.goods_durable d10.goods_durable':
            'CXU<item>LB0106M (fifth 5 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment,',
          'd9.other d10.other': 'CXU<item>LB0106M (fifth 5 of income before taxes): the rest,',
          'd9.eat_out d10.eat_out':
            'CXU<item>LB0106M (fifth 5 of income before taxes): food away from home,',
          rest: 'CXU<item>LB0102M (fifth 1 of income before taxes): food at home,',
        },
        ' over average annual expenditures less personal insurance, pensions and cash contributions',
      ),
      2023,
      note.spendingShareByBand,
    ),
    method.spendingShareByBand,
  ),
  XKX: list.of(
    grid(SPENDINGS)({
      d1: [0, 0.438, 0.01, 0.003, 0.083, 0.057, 0, 0.113, 0.006, 0.284, 0.006],
      d2: [0, 0.438, 0.01, 0.003, 0.083, 0.057, 0, 0.113, 0.006, 0.284, 0.006],
      d3: [0, 0.41, 0.008, 0.003, 0.039, 0.055, 0.001, 0.098, 0.006, 0.371, 0.009],
      d4: [0, 0.41, 0.008, 0.003, 0.039, 0.055, 0.001, 0.098, 0.006, 0.371, 0.009],
      d5: [0, 0.398, 0.009, 0.002, 0.02, 0.054, 0.001, 0.097, 0.008, 0.397, 0.014],
      d6: [0, 0.398, 0.009, 0.002, 0.02, 0.054, 0.001, 0.097, 0.008, 0.397, 0.014],
      d7: [0, 0.394, 0.006, 0.003, 0.01, 0.047, 0.002, 0.102, 0.009, 0.411, 0.016],
      d8: [0, 0.394, 0.006, 0.003, 0.01, 0.047, 0.002, 0.102, 0.009, 0.411, 0.016],
      d9: [0, 0.357, 0.007, 0.002, 0.006, 0.039, 0.003, 0.106, 0.014, 0.436, 0.03],
      d10: [0, 0.357, 0.007, 0.002, 0.006, 0.039, 0.003, 0.106, 0.014, 0.436, 0.03],
    }),
    2015,
  ),
} satisfies ByCountry;
