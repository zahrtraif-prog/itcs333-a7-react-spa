import { useCallback, useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import ItemDetail from './components/ItemDetail';
import ItemList from './components/ItemList';
import './styles.css';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error('Failed to load items.');
      }

      const data = await response.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  async function addItem(name) {
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error('Failed to add item.');
      }

      const createdItem = await response.json();
      setItems((currentItems) => {
        const exists = currentItems.some((item) =>
          item.id === createdItem.id ||
          (item.name && createdItem.name && item.name.toLowerCase() === createdItem.name.toLowerCase())
        );
        return exists ? currentItems : [...currentItems, createdItem];
      });

      try {
        const refreshResponse = await fetch('/api/items');
        if (refreshResponse.ok) {
          const refreshedItems = await refreshResponse.json();
          if (Array.isArray(refreshedItems)) {
            setItems((currentItems) => {
              const merged = [...refreshedItems];
              const createdExists = merged.some((item) =>
                item.id === createdItem.id ||
                (item.name && createdItem.name && item.name.toLowerCase() === createdItem.name.toLowerCase())
              );
              if (!createdExists) {
                merged.push(createdItem);
              }
              return merged;
            });
          }
        }
      } catch {
        // The successfully created item remains in the list even if refresh fails.
      }

      return true;
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="app">
      <h1>Items</h1>

      {loading ? (
        <p role="status">Loading...</p>
      ) : error ? (
        <section>
          <p role="alert">{error}</p>
          <button type="button" onClick={fetchItems}>Retry</button>
        </section>
      ) : selectedItem ? (
        <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
      ) : (
        <>
          <ItemList items={items} onSelect={setSelectedItem} />
          <section className="add-section">
            <h2>Add an item</h2>
            <AddItemForm onAdd={addItem} isSubmitting={isSubmitting} />
          </section>
        </>
      )}
    </main>
  );
}
