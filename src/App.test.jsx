import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';
import { connectionsPage, puzzlePages } from './puzzles';

const visit = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

afterEach(() => {
  window.history.pushState({}, '', '/');
});

test('the start page is the first puzzle', () => {
  visit('/');
  expect(screen.getByRole('textbox', { name: 'Vastaus' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Seuraava' })).not.toBeInTheDocument();
});

test('a wrong answer shows an error and no next button', () => {
  visit('/');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'ihan väärin' } });
  fireEvent.click(screen.getByRole('button', { name: 'Tarkista' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Väärin');
  expect(screen.queryByRole('link', { name: 'Seuraava' })).not.toBeInTheDocument();
});

test('each puzzle links to the next page once solved', () => {
  puzzlePages.forEach((page, index) => {
    const { unmount } = visit(page.path);
    const fields = screen.getAllByRole('textbox');
    expect(fields).toHaveLength(page.answers.length);

    // Fill the fields in reverse order to check that order does not matter.
    [...page.answers].reverse().forEach((spellings, i) => {
      fireEvent.change(fields[i], { target: { value: spellings[0] } });
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tarkista' }));

    const nextPath = puzzlePages[index + 1]?.path ?? connectionsPage.path;
    expect(screen.getByRole('link', { name: 'Seuraava' })).toHaveAttribute('href', nextPath);
    unmount();
  });
});

test('the Connections page has its own path', () => {
  visit(`${connectionsPage.path}/`);
  expect(screen.getByRole('heading', { name: 'Hallitusvuosi -23' })).toBeInTheDocument();
});

test('an unknown path shows a link back to the start', () => {
  visit('/5');
  expect(screen.getByText('Sivua ei löytynyt.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Alkuun' })).toHaveAttribute('href', '/');
});
