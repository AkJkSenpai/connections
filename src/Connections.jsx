import React, { useState, useEffect } from 'react';
import './Connections.css';
import { connectionsPage } from './puzzles';

const Connections = () => {
  // Example data
  const initialData = [
    { text: 'TZOUKKI TZOUKKI', category: 'SANONTOJA' },
    { text: 'CHILLISTI', category: 'SANONTOJA' },
    { text: 'GLUG GLUG VITTU', category: 'SANONTOJA' },
    { text: 'TIMEII', category: 'SANONTOJA' },
    { text: 'KONDOMI', category: 'EKAT KÄMPPÄAPPROT' },
    { text: 'TINDER', category: 'EKAT KÄMPPÄAPPROT' },
    { text: 'KAHOOT', category: 'EKAT KÄMPPÄAPPROT' },
    { text: 'TYKKIMIES- SHOTTI', category: 'EKAT KÄMPPÄAPPROT' },
    { text: 'RISKITARRAT', category: 'DRAAMAA' },
    { text: 'VESINOKKA- ELÄIN', category: 'DRAAMAA' },
    { text: 'DILDOBINGO', category: 'DRAAMAA' },
    { text: 'NETTISIVUT', category: 'DRAAMAA' },
    { text: 'BABBY', category: 'MIELEENPAINUVIMMAT' },
    { text: 'VIINIPULLO', category: 'MIELEENPAINUVIMMAT' },
    { text: '👁️👁️', category: 'MIELEENPAINUVIMMAT' },
    { text: 'BETONIKUUTIO', category: 'MIELEENPAINUVIMMAT' }
  ];

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const freshItems = () =>
    shuffleArray(initialData.map((item) => ({ ...item, selected: false, hidden: false })));

  const [items, setItems] = useState(freshItems);
  const [selectedItems, setSelectedItems] = useState([]);
  const [message, setMessage] = useState('');
  const [completedGroups, setCompletedGroups] = useState([]);
  const [mistakes, setMistakes] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const maxMistakes = 4;

  const categoryColors = {
    "SANONTOJA": '#f0d96f', // Yellow
    "DRAAMAA": '#a1c05a', // Green
    "EKAT KÄMPPÄAPPROT": '#b4c2e8', // Light Blue
    "MIELEENPAINUVIMMAT": '#ba83c3', // Purple
  };

  useEffect(() => {
    if (completedGroups.length === 4) {
      setGameWon(true);
      setMessage('Onnittelut!');
    }
  }, [completedGroups]);

  useEffect(() => {
    if (mistakes >= maxMistakes) {
      setGameOver(true);
      setMessage('Käytit kaikki yritykset.');
    }
  }, [mistakes]);

  const handleItemClick = (index) => {
    if (gameOver || gameWon) return;

    if (selectedItems.length < 4 || items[index].selected) {
      const newItems = [...items];
      const item = newItems[index];

      // Toggle selection
      if (item.selected) {
        setSelectedItems(selectedItems.filter((i) => i !== index));
      } else {
        setSelectedItems([...selectedItems, index]);
      }

      newItems[index].selected = !item.selected;
      setItems(newItems);
    } else {
      setMessage('Voit valita enintään neljä!');
    }
  };

  const checkCategories = () => {
    if (gameOver || gameWon) return;

    const selected = selectedItems.map((i) => items[i]);
    const categories = selected.map((item) => item.category);
    const uniqueCategories = [...new Set(categories)];

    if (uniqueCategories.length === 1 && selected.length === 4) {
      // Correct group
      setCompletedGroups([
        ...completedGroups,
        { category: uniqueCategories[0], words: selected.map((item) => item.text) },
      ]);
      setItems((prev) =>
        prev.map((item, index) =>
          selectedItems.includes(index) ? { ...item, hidden: true, selected: false } : item
        )
      );
      setSelectedItems([]);
    } else if (selected.length === 4) {
      // "One away" feedback
      const countByCategory = categories.reduce((acc, cat) => {
        acc[cat] = (acc[cat] || 0) + 1;
        return acc;
      }, {});

      if (Object.values(countByCategory).includes(3)) {
        setMistakes((prev) => {
          const newMistakes = prev + 1;
          if (newMistakes >= maxMistakes) {
            setMessage('Käytit kaikki yritykset.');
            setSelectedItems([]);
          } else {
            setMessage('Arvaus oli yhden päässä!');
          }
          return newMistakes;
        });
      } else {
        setMistakes((prev) => {
          const newMistakes = prev + 1;
          if (newMistakes >= maxMistakes) {
            setMessage('Käytit kaikki yritykset.');
            setSelectedItems([]);
          } else {
            setMessage('Väärin! Yritä uudestaan.');
          }
          return newMistakes;
        });
      }
    } else {
      setMessage("Valitse neljä!")
    }
  };

  const restartGame = () => {
    setItems(freshItems());
    setSelectedItems([]);
    setCompletedGroups([]);
    setMistakes(0);
    setGameOver(false);
    setMessage('');
  };

  const shuffleItems = () => {
    if (gameOver || gameWon) return;

    const shuffled = shuffleArray(items).map((item) => ({ ...item, selected: false }));
    setItems(shuffled);
    setSelectedItems([]);
    setMessage('');
  };

  return (
    <div className="app">
      <h1>Hallitusvuosi -23</h1>
      {gameWon && (
        <>
          <div className="win-box">Onnea! Selvisit hallitusvuodesta 🎉</div>
          <p className="win-clue">{connectionsPage.winClue}</p>
        </>
      )}
      {gameOver && (
        <>
          <div className="lose-box">Otit ison L:än! 😢</div>
          <button className="retry-button" onClick={restartGame}>Yritä uudelleen</button>
        </>
      )}
      <div className="completed-groups">
        {completedGroups.map((group, index) => (
          <div
            key={index}
            className="completed-group"
            style={{ backgroundColor: categoryColors[group.category] }}
          >
            <span className="category-name">{group.category}</span> <br></br> {group.words.join(', ')}
          </div>
        ))}
      </div>
      <div className="mistakes">
        Yrityksiä jäljellä:
        {[...Array(Math.max(0, maxMistakes - mistakes))].map((_, index) => (
          <span key={index} className="mistake-dot"></span>
        ))}
      </div>
      <div className="grid">
        {items.map((item, index) => (
          !item.hidden && (
            <div
              key={index}
              className={`item ${item.selected ? 'selected' : ''}`}
              onClick={() => handleItemClick(index)}
            >
              <span className="item-text">{item.text}</span>
            </div>
          )
        ))}
      </div>
      <div className="button-container">
        <button className="submit-button" onClick={checkCategories}>Arvaa</button>
        <button className="shuffle-button" onClick={shuffleItems}>Sekoita</button>
      </div>
      <p className="message">{message}</p>
    </div>
  );
};

export default Connections;
