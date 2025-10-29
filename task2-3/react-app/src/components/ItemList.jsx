import React, { useContext, useState } from 'react';
import { ItemsContext } from '../context/ItemsContext';

function ItemList() {
  const { items, addItem, removeItem } = useContext(ItemsContext);
  const [input, setInput] = useState('');

  function handleAdd(e) {
    e.preventDefault();
    if (input.trim()) {
      const newItem = { name: input, id: Date.now() };
      addItem(newItem);
      setInput('');
    }
  }

  return (
    <div className="item-list">
      <ul className="cards-container">
        {items.map(item => (
          <li key={item.id} className="card">
            <div className="card-content">
              <span>{item.name}</span>
              <button
                onClick={() => removeItem(item.id)}
                className="remove-btn">
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ItemList;
