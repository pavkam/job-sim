/**
 * Who makes the machines and the software that others buy, so that what one country pays abroad for them arrives in those that make them.
 * Design: docs/model/machines-abroad.md.
 */
import { factOf, type Country } from '../contract';
import { passBy, type PassMoney } from './owners';

/**
 * Turns what each country pays abroad for machines into what the makers in each get for them, dollars a year: by what each sells of
 * machines and software to others today. A country without that number is in none of the tables by name and gets nothing.
 */
export const linkMakers = (countries: readonly Country[]): PassMoney =>
  passBy(
    countries.map(country => Math.max(0, factOf(country, 'machine_export_share')?.value ?? 0)),
  );
