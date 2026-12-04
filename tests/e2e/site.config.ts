import { BASE_PATH } from '../../src/config/site.ts';
import { defineSite } from './standards/site.ts';

export default defineSite({
  name: 'CapXer',
  dir: 'dist',
  base: BASE_PATH,
});
