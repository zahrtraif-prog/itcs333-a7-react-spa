import { useState } from 'react';

export default function AddItemForm({ onAdd, isSubmitting }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    setError('');
    const submitted = await onAdd(trimmedName);
    if (submitted) {
      setName('');
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Item name"
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'name-error' : undefined}
      />
      {error && <p id="name-error" className="form-error" role="alert">{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Adding...' : 'Add item'}
      </button>
    </form>
  );
}
