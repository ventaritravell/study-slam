import { expect, it } from 'vitest';
import { cameraProblem } from '../src/input/cameraProblem';

it.each([
  ['NotAllowedError', 'refused'],
  ['SecurityError', 'refused'],
  ['NotFoundError', 'missing'],
  ['OverconstrainedError', 'missing'],
  ['NotReadableError', 'busy'],
  ['AbortError', 'busy'],
  ['WeirdError', 'unknown'],
])('%s is %s', (name, problem) => {
  expect(cameraProblem(Object.assign(new Error('x'), { name }))).toBe(problem);
});
it('copes with things that are not errors', () => {
  expect(cameraProblem(undefined)).toBe('unknown');
});
