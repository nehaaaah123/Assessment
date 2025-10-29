import React, { createContext, useState } from 'react';

export const ItemsContext = createContext();

export function ItemsProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    setItems(prevItems => [...prevItems, item]);
    console.log('Current items after add:', items);
  };

  const removeItem = (itemId) => {
    console.log('Removing item with id:', itemId);
    setItems(prevItems => {
      const newItems = prevItems.filter(item => item.id !== itemId);
      console.log('Items after removal:', newItems);
      return newItems;
    });
  };

  const updateItem = (itemId, updates) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, ...updates } : item
      )
    );
  };

  return (
    <ItemsContext.Provider value={{ items, addItem, removeItem, updateItem }}>
      {children}
    </ItemsContext.Provider>
  );
}