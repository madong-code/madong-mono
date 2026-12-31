import type { LoginRecordRow } from './types'

import BaseService from '#/api/core/base'

const baseUrl = '/monitor/login-log'

export const LoginLogService = {
  ...BaseService<LoginRecordRow>({ baseUrl, allowedMethods: ['list', 'get', 'remove', 'delete'] }),
}
