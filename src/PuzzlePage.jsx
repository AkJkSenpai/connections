import React, { useState } from 'react';
import { isSolved } from './answers';
import './PuzzlePage.css';

const PuzzlePage = ({ page, nextPath }) => {
  const [values, setValues] = useState(() => page.answers.map(() => ''));
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState('');

  const fieldLabel = (index) => (values.length > 1 ? `Vastaus ${index + 1}` : 'Vastaus');

  const handleChange = (index, value) => {
    setValues((prev) => prev.map((old, i) => (i === index ? value : old)));
    setMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSolved(values, page.answers)) {
      setSolved(true);
      setMessage('');
    } else {
      setMessage('Väärin! Yritä uudestaan.');
    }
  };

  return (
    <main className="puzzle">
      {page.heading && <h1>{page.heading}</h1>}
      <p className="puzzle-text">{page.text}</p>
      <form className="puzzle-form" onSubmit={handleSubmit}>
        {values.map((value, index) => (
          <input
            key={index}
            className="puzzle-input"
            type="text"
            value={value}
            onChange={(event) => handleChange(index, event.target.value)}
            placeholder={fieldLabel(index)}
            aria-label={fieldLabel(index)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            disabled={solved}
          />
        ))}
        {!solved && (
          <button type="submit" className="check-button">
            Tarkista
          </button>
        )}
      </form>
      {message && (
        <p className="puzzle-message" role="alert">
          {message}
        </p>
      )}
      {solved && (
        <div className="puzzle-solved">
          <p className="puzzle-success">{page.successText || 'Oikein!'}</p>
          <a className="next-button" href={nextPath}>
            Seuraava
          </a>
        </div>
      )}
    </main>
  );
};

export default PuzzlePage;
