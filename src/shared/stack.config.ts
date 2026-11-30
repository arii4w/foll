/**
 * Interruptor único del stack FOLL (local vs deploy).
 * USE_LOCAL_STACK = false → Kong en Cloud Run + SignalR en Azure.
 */
export const USE_LOCAL_STACK = false;

const LOCAL = {
  API_BASE_URL: 'http://localhost:5237', // Directo al backend .NET
  HUB_BASE_URL: 'http://localhost:5237', // SignalR
} as const;

const DEPLOY = {
  API_BASE_URL: 'https://foll-kong-nznacxnfgq-uc.a.run.app',
  HUB_BASE_URL: 'https://foll-notifications-534575919819.us-central1.run.app',
} as const;

export const STACK_ENDPOINTS = USE_LOCAL_STACK ? LOCAL : DEPLOY;

/** Archivo nginx del load-balancer (local Docker vs prod Cloud/GCP) */
export const NGINX_LOAD_BALANCER_FILE = USE_LOCAL_STACK
  ? 'nginx/nginx.local.conf'
  : 'nginx/nginx.prod.conf';
