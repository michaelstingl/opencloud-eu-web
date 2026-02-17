import { SSEEventOptions } from './types'

export const onSSEBackchannelLogoutEvent = ({ router, authStore, sseData }: SSEEventOptions) => {
  if (!sseData.sessionid) {
    // No session ID in event: log out all clients per OIDC spec
    return router.push({ name: 'logout' })
  }

  if (authStore.sessionId === sseData.sessionid) {
    return router.push({ name: 'logout' })
  }
}
