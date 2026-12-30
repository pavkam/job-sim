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
      d1: [0, 0.189, 0.03, 0.003, 0.222, 0.071, 0.021, 0.108, 0.085, 0.222, 0.049],
      d2: [0, 0.189, 0.03, 0.003, 0.222, 0.071, 0.021, 0.108, 0.085, 0.222, 0.049],
      d3: [0, 0.163, 0.032, 0.003, 0.217, 0.061, 0.023, 0.109, 0.089, 0.249, 0.054],
      d4: [0, 0.163, 0.032, 0.003, 0.217, 0.061, 0.023, 0.109, 0.089, 0.249, 0.054],
      d5: [0, 0.14, 0.033, 0.004, 0.197, 0.05, 0.022, 0.105, 0.101, 0.289, 0.059],
      d6: [0, 0.14, 0.033, 0.004, 0.197, 0.05, 0.022, 0.105, 0.101, 0.289, 0.059],
      d7: [0.001, 0.125, 0.033, 0.005, 0.186, 0.044, 0.023, 0.1, 0.111, 0.313, 0.059],
      d8: [0.001, 0.125, 0.033, 0.005, 0.186, 0.044, 0.023, 0.1, 0.111, 0.313, 0.059],
      d9: [0.001, 0.084, 0.037, 0.007, 0.169, 0.027, 0.045, 0.079, 0.129, 0.363, 0.058],
      d10: [0.001, 0.084, 0.037, 0.007, 0.169, 0.027, 0.045, 0.079, 0.129, 0.363, 0.058],
    }),
    method.spendingShareSurveyEstimate,
    from.ibgePof.at(
      {
        'd1.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd1.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd1.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd1.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd1.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd1.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd1.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd1.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd1.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd1.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: the rest, over consumption spending (2.1)',
        'd2.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd2.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd2.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd2.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd2.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd2.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd2.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd2.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd2.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd2.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: the rest, over consumption spending (2.1)',
        'd3.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd3.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd3.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd3.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd3.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd3.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd3.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd3.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd3.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd3.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd3.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: the rest, over consumption spending (2.1)',
        'd4.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd4.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd4.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd4.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd4.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd4.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd4.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd4.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd4.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd4.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd4.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 2 of families by their number: the rest, over consumption spending (2.1)',
        'd5.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd5.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd5.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd5.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd5.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd5.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd5.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd5.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd5.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd5.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd5.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: the rest, over consumption spending (2.1)',
        'd6.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd6.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd6.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd6.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd6.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd6.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd6.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd6.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd6.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd6.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd6.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 3 of families by their number: the rest, over consumption spending (2.1)',
        'd7.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd7.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd7.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd7.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd7.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd7.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd7.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd7.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd7.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd7.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd7.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: the rest, over consumption spending (2.1)',
        'd8.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd8.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd8.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd8.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd8.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd8.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd8.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd8.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd8.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd8.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd8.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 4 of families by their number: the rest, over consumption spending (2.1)',
        'd9.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd9.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd9.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd9.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd9.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd9.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd9.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd9.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd9.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd9.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd9.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: the rest, over consumption spending (2.1)',
        'd10.food_home':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
        'd10.eat_out':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: food (2.1.1) times the share eaten out (table 6972), over consumption spending (2.1)',
        'd10.travel':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1), over consumption spending (2.1)',
        'd10.leisure':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: recreation and sports (2.1.8.4), over consumption spending (2.1)',
        'd10.care':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: not shown apart: the median of the measured upper-middle income countries, over consumption spending (2.1)',
        'd10.rent':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: rent, paid or that owners save (2.1.2.1), over consumption spending (2.1)',
        'd10.energy':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5), over consumption spending (2.1)',
        'd10.home_repair':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: upkeep of the home (2.1.2.4), over consumption spending (2.1)',
        'd10.goods_everyday':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines, over consumption spending (2.1)',
        'd10.goods_durable':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories, over consumption spending (2.1)',
        'd10.other':
          'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 5 of families by their number: the rest, over consumption spending (2.1)',
        rest: 'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth 1 of families by their number: food (2.1.1) times the share eaten at home (table 6972), over consumption spending (2.1)',
      },
      2018,
      note.spendingShareByBand,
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
