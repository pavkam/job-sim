import type { Taxonomy } from '../contract';
import { occupations } from '../../model/kit/taxonomy/occupations';
import { sectors } from '../../model/kit/taxonomy/sectors';

export const TAXONOMY: Taxonomy = {
  occupations: occupations.map(({ id, name, group, isco08, parent }) => ({
    id,
    name,
    group,
    isco08: isco08.join(';'),
    ...(parent !== '' && { parent }),
  })),
  sectors: sectors.map(({ id, name }) => ({ id, name })),
};
