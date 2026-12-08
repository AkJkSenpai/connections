import { expect, test } from 'vitest';
import { isSolved, normalize } from './answers';

test('normalize ignores case, extra spaces and trailing dots', () => {
  expect(normalize('  Korva   PUUSTI. ')).toBe('korva puusti');
  expect(normalize('24.12.')).toBe('24.12');
  expect(normalize('ÄÖÅ')).toBe('äöå');
});

test('a single field accepts any listed spelling', () => {
  const answers = [['2412', '24.12', '24.12.2026']];
  expect(isSolved(['24.12.'], answers)).toBe(true);
  expect(isSolved(['2412'], answers)).toBe(true);
  expect(isSolved(['24.12.2026'], answers)).toBe(true);
  expect(isSolved(['1224'], answers)).toBe(false);
  expect(isSolved([''], answers)).toBe(false);
});

test('several fields accept the answers in any order, each only once', () => {
  const answers = [['pulla'], ['munkki', 'munkkirinkilä'], ['pipari']];
  expect(isSolved(['pipari', 'Pulla', 'munkki'], answers)).toBe(true);
  expect(isSolved(['munkkirinkilä', 'pipari', 'pulla'], answers)).toBe(true);
  expect(isSolved(['pulla', 'pulla', 'pipari'], answers)).toBe(false);
  expect(isSolved(['pulla', 'munkki', 'munkkirinkilä'], answers)).toBe(false);
  expect(isSolved(['pulla', 'munkki', ''], answers)).toBe(false);
  expect(isSolved(['pulla', 'munkki'], answers)).toBe(false);
});
