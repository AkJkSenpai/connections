import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the board with all 16 words', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hallitusvuosi -23' })).toBeInTheDocument();
  expect(screen.getByText('TZOUKKI TZOUKKI')).toBeInTheDocument();
  expect(screen.getByText('BETONIKUUTIO')).toBeInTheDocument();
  expect(document.querySelectorAll('.item')).toHaveLength(16);
  expect(screen.getByRole('button', { name: 'Arvaa' })).toBeInTheDocument();
});
