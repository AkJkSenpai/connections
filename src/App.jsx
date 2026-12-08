import React from 'react';
import Connections from './Connections';
import PuzzlePage from './PuzzlePage';
import { connectionsPage, puzzlePages } from './puzzles';

// The URL path picks the page. Links between pages are ordinary page loads, so
// any page can be opened directly (vercel.json sends every path to index.html).
const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/';

const App = () => {
  const path = currentPath();

  const index = puzzlePages.findIndex((page) => page.path === path);
  if (index !== -1) {
    const nextPath = puzzlePages[index + 1]?.path ?? connectionsPage.path;
    return <PuzzlePage page={puzzlePages[index]} nextPath={nextPath} />;
  }

  if (path === connectionsPage.path) return <Connections />;

  return (
    <main className="puzzle">
      <p className="puzzle-text">Sivua ei löytynyt.</p>
      <a className="next-button" href="/">
        Alkuun
      </a>
    </main>
  );
};

export default App;
