import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import './App.css';

// Assuming your base character is 'nothing.png'
// And combined assets are named like 'sword-shield.png', 'helmet-sword.png', etc.
// The order might matter for filenames, or we might need to sort them.
// For now, I'll assume assets exist for all valid combinations.


function CharacterBuilder() {
  const [equippedItems, setEquippedItems] = useState([]); // Store item names as strings

  const toggleItem = (item) => {
    setEquippedItems((prevEquipped) => {
      if (prevEquipped.includes(item)) {
        // Item is already equipped, so unequip it
        return prevEquipped.filter((i) => i !== item);
      } else {
        // Item is not equipped
        if (prevEquipped.length < 2) {
          // Less than 2 items are equipped, so equip this one
          return [...prevEquipped, item];
        } else {
          // 2 items are already equipped, cannot equip more
          //alert("You can only equip up to two items!"); // Optional: give feedback
          return prevEquipped; // Don't change state
        }
      }
    });
  };

  const determineCharacterAsset = (items) => {
    if (items.length === 0) {
      return "/nothing.png";
    } else if (items.length === 1) {
      return `/${items[0]}.png`; // e.g., /sword.png
    } else if (items.length === 2) {
      // Sort items alphabetically to ensure consistent filename (e.g., helmet-sword vs sword-helmet)
      const sortedItems = [...items].sort();
      return `/${sortedItems[0]}-${sortedItems[1]}.png`; // e.g., /helmet-sword.png
    }
    return "/nothing.png"; // Fallback
  };

  const currentAsset = determineCharacterAsset(equippedItems);

  const getItemButtonProps = (itemName) => {
    const isEquipped = equippedItems.includes(itemName);
    const canEquipMore = equippedItems.length < 2;

    if (isEquipped) {
      return {
        text: `Remove ${itemName.charAt(0).toUpperCase() + itemName.slice(1)}`,
        className: 'remove-button',
        disabled: false,
      };
    } else {
      return {
        text: `Add ${itemName.charAt(0).toUpperCase() + itemName.slice(1)}`,
        className: canEquipMore ? 'add-button' : 'disabled-button',
        disabled: !canEquipMore,
      };
    }
  };

  return (
    <div className="character-builder">
      <h1>Character Builder</h1>
      <h2>Equip your character with 2 items</h2>
      <div className="character-state">
        <p>Equipped: {equippedItems.length > 0 ? equippedItems.join(', ') : 'None'}</p>
      </div>
      <div className="character-display">
        <img src={currentAsset} alt="Character" className="character-base-image" />
      </div>
      <div className="controls">
        {['sword', 'shield', 'helmet'].map((item) => {
          const { text, className, disabled } = getItemButtonProps(item);
          return (
            <button
              key={item}
              onClick={() => toggleItem(item)}
              className={className}
              disabled={disabled}
            >
              {text}
            </button>
          );
        })}
      </div>
      <br />
      <Link to="/game" state={{ equippedItems }}>
        <button className="start-game-button">Start the Game</button>
      </Link>
    </div>
  );
}

function Page2() {
  const location = useLocation();
  const navigate = useNavigate();
  const { equippedItems } = location.state || { equippedItems: [] };
  const [showProceedMessage, setShowProceedMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProceedMessage(true);
    }, 3000);

    const handleKeyPress = (event) => {
      if (event.code === 'Space' && showProceedMessage) {
        navigate('/page3', { state: { equippedItems } });
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showProceedMessage, navigate, equippedItems]); // Depend on showProceedMessage to re-attach handler

  const determineCharacterAsset = (items) => {
    if (items.length === 0) {
      return "/nothing.png";
    } else if (items.length === 1) {
      return `/${items[0]}.png`;
    } else if (items.length === 2) {
      const sortedItems = [...items].sort();
      return `/${sortedItems[0]}-${sortedItems[1]}.png`;
    }
    return "/nothing.png"; // Fallback
  };

  const currentAsset = determineCharacterAsset(equippedItems);

  return (
    <div className="game-page-background">
      <div className="story-box">
        <p>You entered a magical forrest. Your path will lead you to a great adventure. But enter humbly, for the forest does not take kindly to those who are not prepared.</p>
      </div>
      <div className="character-display">
        <img src={currentAsset} alt="Equipped Character" className="character-base-image" />
      </div>
      {showProceedMessage && (
        <div className="proceed-box">
          <p>Press SPACEBAR to proceed</p>
        </div>
      )}
    </div>
  );
}

function Page3() {
  const location = useLocation();
  const { equippedItems } = location.state || { equippedItems: [] };
  // You can use equippedItems here to display the character or affect game logic
  return (
    <div className="page3-container">
      <h1>Page 3: The Adventure Continues!</h1>
      <p>Your equipped items: {equippedItems.join(', ')}</p>
      <Link to="/">
        <button>Back to Character Builder</button>
      </Link>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<CharacterBuilder />} />
        <Route path="/game" element={<Page2 />} />
        <Route path="/page3" element={<Page3 />} />
      </Routes>
    </div>
  );
}

export default App;
