import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';
import type { Product, ProductRequest } from '../types/Product';
import { ProductForm } from '../components/ProductForm';
import { ProductList } from '../components/ProductList';

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getProducts();
      setProducts(data);
      setMessage(null);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleCreate = async (data: ProductRequest) => {
    await api.createProduct(data);
    setShowForm(false);
    loadProducts();
  };

  const handleUpdate = async (data: ProductRequest) => {
    if (!editing) return;
    await api.updateProduct(editing.id, data);
    setEditing(null);
    setShowForm(false);
    loadProducts();
  };

  const handleDelete = async (p: Product) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    try {
      await api.deleteProduct(p.id);
      loadProducts();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Failed to delete');
    }
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  return (
    <div className="products-page">
      <header className="page-header">
        <h1>Products</h1>
        <button
          type="button"
          className="btn-primary"
          onClick={() => setShowForm(true)}
          disabled={showForm}
        >
          Add product
        </button>
      </header>

      {message && <p className="page-message">{message}</p>}
      {loading && <p className="loading">Loading…</p>}

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <ProductForm
              product={editing}
              onSubmit={editing ? handleUpdate : handleCreate}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}

      {!loading && <ProductList products={products} onEdit={openEdit} onDelete={handleDelete} />}
    </div>
  );
}
