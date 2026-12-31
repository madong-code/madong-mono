import type { OperateRecordRow } from './types'

import BaseService from '#/api/core/base'

const baseUrl = '/monitor/operation-log'

export const OperateLogService = {
  ...BaseService<OperateRecordRow>({ baseUrl, allowedMethods: ['list', 'get', 'remove', 'delete'] }),
}
