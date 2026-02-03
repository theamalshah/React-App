import { useState, useEffect } from 'react';
import type { Product, ProductRequest } from '../types/Product';

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: ProductRequest) => Promise<void>;
  onCancel: () => void;
}

const emptyForm: ProductRequest = { name: '', description: '', price: 0, inStock: true };

export function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [form, setForm] = useState<ProductRequest>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        description: product.description ?? '',
        price: product.price,
        inStock: product.inStock,
      });
    } else {
      setForm(emptyForm);
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await onSubmit(form);
      setForm(emptyForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3>{product ? 'Edit product' : 'Add product'}</h3>
      {error && <p className="form-error">{error}</p>}
      <label>
        Name *
        <input
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          required
        />
      </label>
      <label>
        Description
        <textarea
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          rows={2}
        />
      </label>
      <label>
        Price *
        <input
          type="number"
          min={0}
          step={0.01}
          value={form.price}
          onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
          required
        />
      </label>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={form.inStock}
          onChange={(e) => setForm((f) => ({ ...f, inStock: e.target.checked }))}
        />
        In stock
      </label>
      <div className="form-actions">
        <button type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : product ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}
