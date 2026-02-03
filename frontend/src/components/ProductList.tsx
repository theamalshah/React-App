import type { Product } from '../types/Product';

interface ProductListProps {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}

export function ProductList({ products, onEdit, onDelete }: ProductListProps) {
  if (products.length === 0) {
    return <p className="empty-list">No products yet. Add one above.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Stock</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.description || '—'}</td>
              <td>${Number(p.price).toFixed(2)}</td>
              <td>{p.inStock ? 'Yes' : 'No'}</td>
              <td>
                <button type="button" className="btn-sm" onClick={() => onEdit(p)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-sm btn-danger"
                  onClick={() => onDelete(p)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
