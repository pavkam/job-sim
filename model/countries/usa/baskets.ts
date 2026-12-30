/** Written by scripts/world/convert.mjs. */
import { INDUSTRIES, SPENDINGS } from '../../kit/names';
import { measured, modelled } from '../../kit/number';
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
    from.blsApiCe.at(
      {
        'd1.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.care':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd1.other':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.care':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd2.other':
          'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.care':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd3.other':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.care':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd4.other':
          'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.care':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd5.other':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.care':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd6.other':
          'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.care':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd7.other':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.care':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd8.other':
          'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.care':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd9.other':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.food_home':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.eat_out':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): food away from home, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.travel':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): other lodging + public and other transportation, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.leisure':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): fees and admissions, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.care':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): household operations - other household expenses, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.rent':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): owned dwellings + rented dwellings - maintenance and repair services of owned homes - maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.energy':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): natural gas + electricity + fuel oil and other fuels, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.home_repair':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): maintenance and repair services of owned homes + maintenance and repair commodities of owned homes, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.goods_everyday':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): apparel and services + housekeeping supplies + alcoholic beverages + tobacco + reading + drugs + medical supplies + pets, toys, hobbies and playground equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.goods_durable':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): vehicle purchases (net outlay) + household furnishings and equipment, over average annual expenditures less personal insurance, pensions and cash contributions',
        'd10.other':
          'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): the rest, over average annual expenditures less personal insurance, pensions and cash contributions',
        rest: 'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): food at home, over average annual expenditures less personal insurance, pensions and cash contributions',
      },
      2023,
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
        1.39, 1, 1.421, 0.9712, 0.9856, 0.7495, 0.7008, 1.235, 0.6766, 1.011, 0.9789, 0.6772, 1,
        0.5705, 0.8528, 1.072, 0.6793, 0.8858, 1.149, 0.6712, 1.059, 0.5815, 0.5815, 1.246, 0.9731,
        0.7287, 0.5966, 0.7751,
      ],
      d2: [
        1.023, 1, 1.052, 0.7375, 1.01, 0.7721, 0.5476, 1.34, 1.124, 0.8397, 0.8456, 0.5868, 1,
        0.3709, 0.6988, 1.1, 0.6148, 1.196, 1.277, 0.7334, 0.6484, 0.7425, 0.7425, 0.5486, 1.214,
        0.8054, 0.4505, 0.8003,
      ],
      d3: [
        1.086, 1, 1.093, 0.8851, 1.078, 0.8534, 0.7335, 1.263, 1.03, 0.9395, 0.9393, 0.6736, 1,
        0.5038, 0.84, 1.133, 0.7945, 1.11, 1.154, 0.9315, 0.965, 0.8882, 0.8882, 0.4075, 0.8897,
        0.8908, 0.6146, 0.9008,
      ],
      d4: [
        1.102, 1, 1.091, 0.844, 1.14, 0.8946, 0.6452, 1.232, 0.9935, 0.9208, 0.9492, 0.7115, 1,
        0.518, 0.8795, 1.151, 0.9043, 1.119, 1.109, 1.029, 0.7358, 0.9614, 0.9614, 0.8571, 1.074,
        0.868, 0.6329, 0.9355,
      ],
      d5: [
        1.107, 1, 1.121, 0.7973, 1.102, 0.8372, 1.005, 1.118, 1.113, 1.008, 1, 0.7671, 1, 0.6291,
        0.8817, 1.103, 1.116, 1.089, 1.035, 1.14, 0.7808, 0.9377, 0.9377, 0.6665, 1.122, 0.8617,
        0.6535, 0.9376,
      ],
      d6: [
        1.053, 1, 1.048, 0.9899, 1.087, 1.001, 0.9659, 1.056, 1.029, 1.01, 1.017, 0.7938, 1, 0.6647,
        0.9567, 1.096, 1.057, 1.099, 1.016, 0.957, 0.8861, 0.8428, 0.8428, 0.8163, 0.8881, 0.8922,
        0.7852, 0.9714,
      ],
      d7: [
        1.045, 1, 1.046, 1.051, 1.119, 1.123, 1.051, 1.038, 0.8621, 1.049, 1.062, 0.8264, 1, 0.7284,
        0.9757, 1.033, 1.063, 1.054, 0.9842, 0.9042, 0.8708, 1.059, 1.059, 0.5673, 0.9772, 1.071,
        0.8612, 1.017,
      ],
      d8: [
        1.005, 1, 1.002, 1.071, 1.057, 1.029, 1.089, 0.9457, 0.9554, 1.05, 1.051, 0.851, 1, 0.8241,
        1.127, 1.006, 1.195, 1.037, 0.9441, 1.009, 1.073, 1.093, 1.093, 0.759, 0.9711, 1.02, 0.9767,
        1.035,
      ],
      d9: [
        0.9741, 1, 0.9688, 1.085, 0.9734, 1.135, 1.203, 0.8609, 0.8698, 1.072, 1.073, 1.272, 1,
        1.099, 1.167, 0.9157, 1.155, 0.8864, 0.9194, 1.051, 1.193, 1.15, 1.15, 0.8435, 1.084, 1.044,
        1.229, 1.042,
      ],
      d10: [
        0.7695, 1, 0.758, 1.125, 0.782, 1.092, 1.189, 0.7279, 1.156, 0.9816, 0.9688, 1.547, 1,
        2.044, 1.093, 0.8212, 0.8692, 0.8466, 0.8784, 0.9622, 1.208, 1.12, 1.12, 2.061, 1.039,
        1.216, 1.64, 1.1,
      ],
    }),
    from.blsCe2023.at(
      'BLS Consumer Expenditure Surveys 2023, Table 1110 (deciles of income before taxes), annual means; cash contributions, pensions and personal insurance left out',
      2023,
      note.spendingRatioByBand5,
    ),
    method.spendingRatioByBand,
  ),
  incomeFrom: modelled(
    table('share', ['wages', 'capital', 'benefits'])({
      d1: [0.51073, 0.15755, 0.33172],
      d2: [0.51073, 0.15755, 0.33172],
      d3: [0.57075, 0.18129, 0.24797],
      d4: [0.57075, 0.18129, 0.24797],
      d5: [0.61531, 0.17968, 0.20501],
      d6: [0.61531, 0.17968, 0.20501],
      d7: [0.6239, 0.19539, 0.18071],
      d8: [0.6239, 0.19539, 0.18071],
      d9: [0.49646, 0.39144, 0.1121],
      d10: [0.49646, 0.39144, 0.1121],
    }),
    from.oecdDna.at(
      {
        'd1.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG1; capital',
        'd2.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG1; capital',
        'd1.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG1; benefits',
        'd2.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG1; benefits',
        'd3.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG2; wages',
        'd4.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG2; wages',
        'd3.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG2; capital',
        'd4.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG2; capital',
        'd3.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG2; benefits',
        'd4.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG2; benefits',
        'd5.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG3; wages',
        'd6.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG3; wages',
        'd5.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG3; capital',
        'd6.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG3; capital',
        'd5.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG3; benefits',
        'd6.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG3; benefits',
        'd7.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG4; wages',
        'd8.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG4; wages',
        'd7.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG4; capital',
        'd8.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG4; capital',
        'd7.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG4; benefits',
        'd8.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG4; benefits',
        'd9.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG5; wages',
        'd10.wages':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG5; wages',
        'd9.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG5; capital',
        'd10.capital':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG5; capital',
        'd9.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG5; benefits',
        'd10.benefits':
          'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG5; benefits',
        rest: 'OECD Distributional National Accounts DF_INC_INC, national currency, income group QG1; wages',
      },
      2023,
      {
        'd1.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd2.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd1.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd2.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd3.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd4.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd3.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd4.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd5.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd6.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd5.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd6.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd7.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd8.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd7.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd8.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd9.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd10.capital':
          'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves. The source gives income from own work or business only in one sum with it, so both stand here.',
        'd9.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        'd10.benefits':
          'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ',
        rest: 'Figure of the fifth of households this tenth belongs to. ',
      },
    ),
    method.quintileToDecile,
  ),
};
