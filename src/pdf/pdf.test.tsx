// @vitest-environment node
import { renderToBuffer } from '@react-pdf/renderer';
import { beforeAll, describe, expect, it } from 'vitest';
import { DESIGN_IDS, PAPER_SIZES, type Cv } from '../domain/cv';
import { EXAMPLE_CV } from '../domain/example';
import { countPages } from './countPages';
import { CvDocument } from './CvDocument';
import { registerFonts } from './fonts';

beforeAll(() => registerFonts((url) => process.cwd() + url));

const render = async (cv: Cv) => (await renderToBuffer(<CvDocument cv={cv} />)).toString('latin1');

describe('PDF', () => {
  it.each(DESIGN_IDS.flatMap((design) => PAPER_SIZES.map((paper) => [design, paper] as const)))(
    'un currículum corto ocupa una sola hoja (%s, %s)', async (design, paper) => {
      const pdf = await render({ ...EXAMPLE_CV, style: { ...EXAMPLE_CV.style, design, paper } });
      expect(countPages(pdf)).toBe(1);
      expect(pdf).toContain(paper === 'carta' ? '[0 0 612 792]' : '[0 0 595');
    });

  it('uno largo pasa a más hojas', async () => {
    const jobs = Array.from({ length: 12 }, (_, i) => ({ ...EXAMPLE_CV.jobs[0], id: `j${i}` }));
    expect(countPages(await render({ ...EXAMPLE_CV, jobs }))).toBeGreaterThan(1);
  });
});
