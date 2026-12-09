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
import { TemplateService } from '../index';

describe('TemplateService message template extensions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('restores a template through the restore endpoint', async () => {
    vi.mocked(requestClient.post).mockResolvedValue({ code: 0 });

    await TemplateService.restore('42');

    expect(requestClient.post).toHaveBeenCalledWith(
      '/content/message/template/42/restore',
    );
  });

  it('loads registered templates', async () => {
    vi.mocked(requestClient.get).mockResolvedValue([]);

    await TemplateService.registered();

    expect(requestClient.get).toHaveBeenCalledWith(
      '/content/message/template/registered',
    );
  });

  it('posts preview payloads', async () => {
    const payload = { key: 'email_verify', channel: 'email' };
    vi.mocked(requestClient.post).mockResolvedValue({ code: 0 });

    await TemplateService.preview(payload as any);

    expect(requestClient.post).toHaveBeenCalledWith(
      '/content/message/template/preview',
      payload,
    );
  });
});
