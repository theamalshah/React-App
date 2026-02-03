export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  inStock: boolean;
}

export interface ProductRequest {
  name: string;
  description: string;
  price: number;
  inStock: boolean;
}
