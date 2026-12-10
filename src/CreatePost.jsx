
import { useState } from 'react';
import { CATS } from './data.js';

const API = 'http://localhost:5000/api/posts';

export default function CreatePost({ onClose, onCreated }) {
  const [form, setForm] = useState({
    productName: '',
    category: '0',
    description: '',
    price: '',
    quantity: '',
    unit: '',
    county: ''
  });

  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (!image) {
      setError('Please select a product photo.');
      return;
    }

    const token = localStorage.getItem('mk_session');

    if (!token) {
      setError('Please log in again to continue.');
      return;
    }

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append('image', image);

    try {
      setLoading(true);

      const response = await fetch(API, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: data
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to publish product.');
      }

      onCreated(result.post);
      onClose();

    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-overlay">
      <div className="post-card">
        <button
          type="button"
          className="post-close"
          onClick={onClose}
          aria-label="Close form"
        >
          ×
        </button>

        <h2>List a Product 🌱</h2>
        <p className="post-sub">
          Showcase your produce to potential buyers.
        </p>

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="productName">Product name</label>
            <input
              id="productName"
              name="productName"
              value={form.productName}
              onChange={change}
              placeholder="e.g. Fresh Tomatoes"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={change}
              required
            >
              {CATS.map((cat, index) => (
                <option key={index} value={index}>
                  {cat.n}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={change}
              placeholder="Describe your product..."
              rows="4"
              required
            />
          </div>

          <div className="frow">
            <div className="field">
              <label htmlFor="price">Price (KSh)</label>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={change}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="quantity">Quantity</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="0.01"
                step="any"
                value={form.quantity}
                onChange={change}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="unit">Unit</label>
            <input
              id="unit"
              name="unit"
              value={form.unit}
              onChange={change}
              placeholder="e.g. kg, bags, crates"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="county">County</label>
            <input
              id="county"
              name="county"
              value={form.county}
              onChange={change}
              placeholder="e.g. Nakuru"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="image">Product photo</label>
            <input
              id="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setImage(e.target.files[0] || null)}
              required
            />
            <small>JPG, PNG or WEBP. Maximum size: 5 MB.</small>
          </div>

          {error && <p className="err">{error}</p>}

          <button
            className="btn"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Publishing...' : 'Publish Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
