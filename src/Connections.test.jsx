import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Connections from './Connections';
import { connectionsPage } from './puzzles';

const groups = [
  ['TZOUKKI TZOUKKI', 'CHILLISTI', 'GLUG GLUG VITTU', 'TIMEII'],
  ['KONDOMI', 'TINDER', 'KAHOOT', 'TYKKIMIES- SHOTTI'],
  ['RISKITARRAT', 'VESINOKKA- ELÄIN', 'DILDOBINGO', 'NETTISIVUT'],
  ['BABBY', 'VIINIPULLO', '👁️👁️', 'BETONIKUUTIO'],
];

const guess = (words) => {
  words.forEach((word) => fireEvent.click(screen.getByText(word)));
  fireEvent.click(screen.getByRole('button', { name: 'Arvaa' }));
};

test('renders the board with all 16 words', () => {
  render(<Connections />);
  expect(screen.getByRole('heading', { name: 'Hallitusvuosi -23' })).toBeInTheDocument();
  expect(screen.getByText('TZOUKKI TZOUKKI')).toBeInTheDocument();
  expect(screen.getByText('BETONIKUUTIO')).toBeInTheDocument();
  expect(document.querySelectorAll('.item')).toHaveLength(16);
  expect(screen.getByRole('button', { name: 'Arvaa' })).toBeInTheDocument();
});

test('shows the hot tub clue after solving every group', () => {
  render(<Connections />);
  expect(screen.queryByText(connectionsPage.winClue)).not.toBeInTheDocument();
  groups.forEach(guess);
  expect(screen.getByText('Onnea! Selvisit hallitusvuodesta 🎉')).toBeInTheDocument();
  expect(screen.getByText(connectionsPage.winClue)).toBeInTheDocument();
});

test('offers a fresh board after running out of guesses', () => {
  render(<Connections />);
  const wrong = groups.map((group) => group[0]);
  guess(wrong);
  for (let i = 0; i < 3; i += 1) {
    fireEvent.click(screen.getByRole('button', { name: 'Arvaa' }));
  }
  expect(screen.getByText('Otit ison L:än! 😢')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Yritä uudelleen' }));
  expect(screen.queryByText('Otit ison L:än! 😢')).not.toBeInTheDocument();
  expect(document.querySelectorAll('.mistake-dot')).toHaveLength(4);
  expect(document.querySelectorAll('.item.selected')).toHaveLength(0);
  guess(groups[0]);
  expect(document.querySelectorAll('.completed-group')).toHaveLength(1);
});
