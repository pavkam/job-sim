import { isGroup, type Taxonomy } from '../contract';
import occupationsCsv from '../../data/taxonomy/occupations.csv?raw';
import sectorsCsv from '../../data/taxonomy/sectors.csv?raw';
import { parseCsv } from './csv';

function readTaxonomy(): Taxonomy {
  return {
    occupations: parseCsv(occupationsCsv).map(
      ({ id = '', name = '', group = '', isco08 = '', parent = '' }) => {
        if (!isGroup(group)) {
          throw new Error(`Occupation ${id} is in unknown group ${group}`);
        }
        return { id, name, group, isco08, ...(parent !== '' && { parent }) };
      },
    ),
    sectors: parseCsv(sectorsCsv).map(({ id = '', name = '' }) => ({ id, name })),
  };
}

export const TAXONOMY: Taxonomy = readTaxonomy();
