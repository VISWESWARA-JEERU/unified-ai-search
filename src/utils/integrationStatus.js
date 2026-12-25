export function getIntegrationStatus(integration) {
  if (integration?.status === 'connected') return 'connected'
  if (integration?.status === 'demo_connected') return 'demo_connected'
  if (integration?.status === 'not_configured') return 'not_configured'
  if (integration?.status === 'disconnected') return 'disconnected'
  return integration?.connected ? 'demo_connected' : 'disconnected'
}

export function isIntegrationAvailable(integration) {
  const status = getIntegrationStatus(integration)
  return status === 'connected' || status === 'demo_connected'
}

export function integrationStatusLabel(integration) {
  const status = getIntegrationStatus(integration)
  if (status === 'connected') return 'Connected'
  if (status === 'demo_connected') return 'Demo connected'
  if (status === 'not_configured') return 'Not configured'
  return 'Disconnected'
}
