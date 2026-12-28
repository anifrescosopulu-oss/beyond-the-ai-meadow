import { describe, expect, it } from 'vitest';
import { advanceWorkflow } from '../content/study';
describe('Conceptual evidence-first workflow', () => {
  it('keeps the review step open until sample evidence has been checked', () => {
    expect(advanceWorkflow(1, false)).toBe(1);
  });
  it('opens the approval step after evidence is checked', () => {
    expect(advanceWorkflow(1, true)).toBe(2);
  });
  it('ends at the completed step, without running a real action', () => {
    expect(advanceWorkflow(2, true)).toBe(3);
    expect(advanceWorkflow(3, true)).toBe(3);
  });
});
