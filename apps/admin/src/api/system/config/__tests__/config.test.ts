import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('#/api/request', () => ({
  requestClient: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

import { requestClient } from '#/api/request';
import { ConfigService } from '../index';

describe('ConfigService test sending', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sends an email test with a 30s timeout', async () => {
    vi.mocked(requestClient.post).mockResolvedValue({ code: 0 });

    await ConfigService.testEmail('user@example.com', 'email_verify');

    expect(requestClient.post).toHaveBeenCalledWith(
      '/system/config/test/email',
      { email: 'user@example.com', template: 'email_verify' },
      { timeout: 30_000 },
    );
  });

  it('sends an sms test with a 30s timeout', async () => {
    vi.mocked(requestClient.post).mockResolvedValue({ code: 0 });

    await ConfigService.testSms('13800138000');

    expect(requestClient.post).toHaveBeenCalledWith(
      '/system/config/test/sms',
      { mobile: '13800138000', template: '' },
      { timeout: 30_000 },
    );
  });
});
