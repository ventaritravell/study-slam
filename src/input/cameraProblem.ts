export type CameraProblem = 'refused' | 'missing' | 'busy' | 'unknown';

const PROBLEMS: Record<string, CameraProblem> = {
  NotAllowedError: 'refused',
  SecurityError: 'refused',
  NotFoundError: 'missing',
  OverconstrainedError: 'missing',
  NotReadableError: 'busy',
  AbortError: 'busy',
};

export function cameraProblem(error: unknown): CameraProblem {
  return PROBLEMS[(error as Error | undefined)?.name ?? ''] ?? 'unknown';
}
