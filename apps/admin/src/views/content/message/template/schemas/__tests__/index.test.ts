import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

const source = readFileSync(
  resolve(process.cwd(), 'src/views/content/message/template/schemas/index.tsx'),
  'utf8',
);

describe('message template schema sync', () => {
  it('exposes key and source search fields', () => {
    expect(source).toContain("fieldName: 'EQ_key'");
    expect(source).toContain("fieldName: 'EQ_source'");
  });

  it('uses the dict tag renderer for the type column', () => {
    expect(source).toContain("cellRender: {");
    expect(source).toContain("name: 'CellDictTag'");
    expect(source).toContain("align: 'left'");
  });

  it('wires registered templates and restore action', () => {
    expect(source).toContain('TemplateService.registered()');
    expect(source).toContain('restoreSeed');
    expect(source).toContain('payload_template');
  });
});
