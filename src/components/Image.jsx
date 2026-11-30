import React, { useState } from 'react';

function Image() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentWidth, setCurrentWidth] = useState(600);

  const handleAdd = () => {
    setIsVisible(true);
  };

  const handleRemove = () => {
    setIsVisible(false);
  };

  const handleIncrease = () => {
    if (isVisible) {
      setCurrentWidth((prevWidth) => prevWidth + 50);
    }
  };

  const handleDecrease = () => {
    if (isVisible) {
      setCurrentWidth((prevWidth) => Math.max(50, prevWidth - 50));
    }
  };

  return (
    <section>
      <a
        href="https://www.berlin.de/uk/"
        target="_blank"
        rel="noopener noreferrer"
        id="image-link"
      >
        {isVisible && (
          <img
            src="https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800"
            alt="Берлін"
            id="berlin-image"
            width={currentWidth}
          />
        )}
      </a>

      <br />
      <br />

      <div id="controls">
        <button id="btn-add" onClick={handleAdd}>
          Додати
        </button>
        <button id="btn-increase" onClick={handleIncrease}>
          Збільшити
        </button>
        <button id="btn-decrease" onClick={handleDecrease}>
          Зменшити
        </button>
        <button id="btn-remove" onClick={handleRemove}>
          Видалити
        </button>
      </div>
    </section>
  );
}

export default Image;