import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import './App.css';

// Reusable character asset determination function
const determineCharacterAsset = (items) => {
  if (!items || items.length === 0) {
    return "/nothing.png";
  } else if (items.length === 1) {
    return `/${items[0]}.png`;
  } else if (items.length === 2) {
    const sortedItems = [...items].sort();
    return `/${sortedItems[0]}-${sortedItems[1]}.png`;
  }
  return "/nothing.png"; // Fallback
};

function CharacterBuilder({ navigate }) {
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

  const handleStartGame = () => {
    navigate('/game', { state: { equippedItems } });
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
      <button onClick={handleStartGame} className="start-game-button">
        Start the Game
      </button>
    </div>
  );
}

function Page2({ navigate }) {
  const location = useLocation();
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
  }, [showProceedMessage, navigate, equippedItems]);

  const currentAsset = determineCharacterAsset(equippedItems);

  return (
    <div className="game-page-background">
      <div className="story-box">
        <p>You entered a magical forrest. Your path will lead you to a great adventure. But enter humbly, for the forest does not take kindly to those who are not prepared.</p>
      </div>
      <div className="scene-character-display">
        <img src={currentAsset} alt="Equipped Character" className="scene-character-image" />
      </div>
      {showProceedMessage && (
        <div className="proceed-box">
          <p>Press SPACEBAR to proceed</p>
        </div>
      )}
    </div>
  );
}

function Page3({ navigate }) {
  const location = useLocation();
  const { equippedItems } = location.state || { equippedItems: [] };

  const [showChoices, setShowChoices] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(0); // 0 for first, 1 for second

  const choices = [
    "Pet the dog",
    "Battle with the dog"
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowChoices(true);
    }, 3000);

    const handleKeyPress = (event) => {
      if (!showChoices) return; // Don't react to key presses until choices are visible

      if (event.code === 'ArrowUp') {
        setSelectedChoice((prev) => (prev === 0 ? choices.length - 1 : prev - 1));
      } else if (event.code === 'ArrowDown') {
        setSelectedChoice((prev) => (prev === choices.length - 1 ? 0 : prev + 1));
      } else if (event.code === 'Space') {
        event.preventDefault(); // Prevent default spacebar action (like scrolling)
        if (selectedChoice === 0) {
          navigate('/page5', { state: { equippedItems } });
        } else {
          // Battle with the dog
          if (equippedItems.includes('sword')) {
            navigate('/page4', { state: { equippedItems } });
          } else {
            navigate('/page101', { state: { equippedItems } });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showChoices, selectedChoice, navigate, equippedItems]);

  const currentAsset = determineCharacterAsset(equippedItems);

  return (
    <div className="page3-background">
      <div className="story-box">
        <p>You come across a not so friendly looking dog. It looks hungry, angry and ready to attack you. What do you do?</p>
      </div>
      <div className="scene-character-display">
        <img src={currentAsset} alt="Equipped Character" className="scene-character-image" />
      </div>
      {showChoices && (
        <div className="proceed-box choice-box">
          {choices.map((choice, index) => (
            <p key={index} className={selectedChoice === index ? 'selected-choice' : ''}>
              {selectedChoice === index ? ">> " : "\u00A0\u00A0\u00A0"}{choice}
            </p>
          ))}
          <p className="instruction">Use Arrows to choose, Spacebar to confirm.</p>
        </div>
      )}
    </div>
  );
}

function Page4({ navigate }) {
  const location = useLocation();
  const { equippedItems } = location.state || { equippedItems: [] };
  const currentAsset = determineCharacterAsset(equippedItems);
  const [showProceedMessage, setShowProceedMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProceedMessage(true);
    }, 3000);

    const handleKeyPress = (event) => {
      if (event.code === 'Space' && showProceedMessage) {
        navigate('/page6', { state: { equippedItems, origin: 'page4' } });
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showProceedMessage, navigate, equippedItems]);

  return (
    <div className="page4-background">
      <div className="story-box">
        <p>The dog, angry and hungry, attacks you. After a fierce battle, you manage to scare the dog off and continue your journey.</p>
      </div>
      <div className="scene-character-display">
        <img src={currentAsset} alt="Equipped Character" className="scene-character-image" />
      </div>
      <div className="proceed-box">
        <p>Press SPACEBAR to proceed</p>
      </div>
    </div>
  );
}

function Page5({ navigate }) {
  const location = useLocation();
  const { equippedItems } = location.state || { equippedItems: [] };
  const currentAsset = determineCharacterAsset(equippedItems);
  const [showProceedMessage, setShowProceedMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProceedMessage(true);
    }, 3000);

    const handleKeyPress = (event) => {
      if (event.code === 'Space' && showProceedMessage) {
        navigate('/page6', { state: { equippedItems, origin: 'page5' } });
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showProceedMessage, navigate, equippedItems]);

  return (
    <div className="page5-background">
      <div className="story-box">
        <p>The dog, surprised by you affection, calms down and starts to wag its tail. It seems to like you.</p>
      </div>
      <div className="scene-character-display">
        <img src={currentAsset} alt="Equipped Character" className="scene-character-image" />
      </div>
      {showProceedMessage && (
        <div className="proceed-box">
          <p>Press SPACEBAR to proceed</p>
        </div>
      )}
    </div>
  );
}


function Page6({ navigate }) {
  const location = useLocation();
  const { equippedItems, origin } = location.state || { equippedItems: [], origin: null };
  const currentAsset = determineCharacterAsset(equippedItems);
  const [showProceedMessage, setShowProceedMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProceedMessage(true);
    }, 3000);

    const handleKeyPress = (event) => {
      if (event.code === 'Space' && showProceedMessage) {
        if (battledDog) {
          navigate('/page102', { state: { equippedItems } });
        } else {
          navigate('/page103', { state: { equippedItems } });
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showProceedMessage, navigate, equippedItems]);

  const battledDog = origin === 'page4';
  const storyMessage = battledDog
    ? "You meet Santa. He says: \"Dude, WTF you tried to kill my dog?\" No presents for you this year!" 
    : "You meet Santa. My dog is a good boy, and he likes you. He says: \"You're a good boy, and you get a present!\"";

  return (
    <div className="page6-background">
      <div className="story-box">
        <p>{storyMessage}</p>
      </div>
      <div className="scene-character-display">
        <img src={currentAsset} alt="Equipped Character" className="scene-character-image" />
      </div>
    </div>
  );
}

function App() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTo, setTransitionTo] = useState(null);
  const internalNavigate = useNavigate();

  const navigateWithTransition = useCallback((path, options) => {
    setIsTransitioning(true);
    setTransitionTo({ path, options });
  }, []);

  useEffect(() => {
    if (isTransitioning && transitionTo) {
      const timer = setTimeout(() => {
        internalNavigate(transitionTo.path, transitionTo.options);
        setIsTransitioning(false);
        setTransitionTo(null);
      }, 500); // Duration of the fade-out animation
      return () => clearTimeout(timer);
    }
  }, [isTransitioning, transitionTo, internalNavigate]);

  return (
    <div className="App">
      {isTransitioning && <div className="fade-overlay is-transitioning"></div>}
      <Routes>
        <Route path="/" element={<CharacterBuilder navigate={navigateWithTransition} />} />
        <Route path="/game" element={<Page2 navigate={navigateWithTransition} />} />
        <Route path="/page3" element={<Page3 navigate={navigateWithTransition} />} />
        <Route path="/page4" element={<Page4 navigate={navigateWithTransition} />} />
        <Route path="/page5" element={<Page5 navigate={navigateWithTransition} />} />
        <Route path="/page6" element={<Page6 navigate={navigateWithTransition} />} />
        <Route path="/page101" element={<Page101 navigate={navigateWithTransition} />} />
        <Route path="/page102" element={<Page102 navigate={navigateWithTransition} />} />
        <Route path="/page103" element={<Page103 navigate={navigateWithTransition} />} />
      </Routes>
    </div>
  );
}

export default App;

function Page101({ navigate }) {
  const navigateBack = () => {
    navigate('/'); // Navigate back to the character builder
  };

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        navigateBack();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [navigate]);

  return (
    <div className="game-over-background" style={{ backgroundColor: 'black', color: 'white', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div className="story-box end" style={{ textAlign: 'center', marginBottom: '20px' }}>
        <p style={{ fontSize: '1.2em' }}>You tried to battle an angry dog without a sword. What do you think happened?</p>
      </div>
      <h1 className="game-over-heading">GAME OVER</h1>
      <div className="proceed-box" style={{ marginTop: '20px' }}>
        <p>Press SPACEBAR to go back</p>
      </div>
    </div>
  );
}

function Page102({ navigate }) {
  const navigateBack = () => {
    navigate('/'); // Navigate back to the character builder
  };

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        navigateBack();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [navigate]);

  return (
    <div className="game-over-background" style={{ backgroundColor: 'black', color: 'white', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div className="story-box end" style={{ textAlign: 'center', marginBottom: '20px' }}>
        <p style={{ fontSize: '1.2em' }}>You do NOT deserve a present. Come on, you don’t attack Santa’s dog!</p>
      </div>
      <h1 className="game-over-heading">GAME OVER</h1>
      <div className="proceed-box" style={{ marginTop: '20px' }}>
        <p>Press SPACEBAR to go back</p>
      </div>
    </div>
  );
}

function Page103({ navigate }) {
  const navigateBack = () => {
    navigate('/'); // Navigate back to the character builder
  };

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        navigateBack();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [navigate]);

  return (
    <div className="game-over-background" style={{ backgroundColor: 'black', color: 'white', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <h1 className="game-over-heading">MERRY CHRISTMAS!</h1>
      <div className="proceed-box" style={{ marginTop: '20px' }}>
        <p>Press SPACEBAR to go back</p>
      </div>
    </div>
  );
}