import type { StatusKind } from '@/icons/statusRole.js';

export const statusSurfaceClass = {
  error: 'writer-status-error',
  warning: 'writer-status-warning',
  success: 'writer-status-success',
  info: 'writer-status-info',
} satisfies Record<StatusKind, string>;
