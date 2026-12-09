import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

const emailSource = readFileSync(
  resolve(process.cwd(), 'src/views/system/config/components/email.vue'),
  'utf8',
);
const smsSource = readFileSync(
  resolve(process.cwd(), 'src/views/system/config/components/sms.vue'),
  'utf8',
);

describe('system config test sending', () => {
  it('keeps the mono Page layout while adding test dialogs', () => {
    for (const source of [emailSource, smsSource]) {
      expect(source).toContain('<Page');
      expect(source).toContain('<ElDialog');
      expect(source).toContain('openTestDialog');
    }
  });

  it('calls the matching config test endpoints', () => {
    expect(emailSource).toContain('ConfigService.testEmail');
    expect(smsSource).toContain('ConfigService.testSms');
  });

  it('clears status messages before each test send', () => {
    expect(emailSource).toContain('ElMessage.closeAll();');
    expect(smsSource).toContain('ElMessage.closeAll();');
    expect(emailSource).toContain("testResult.value = '';");
    expect(smsSource).toContain("testResult.value = '';");
  });

  it('supports tencent sms fields', () => {
    expect(smsSource).toContain("fieldName: 'sdk_app_id'");
    expect(smsSource).toContain("fieldName: 'secret_id'");
    expect(smsSource).toContain("fieldName: 'secret_key'");
  });
});
