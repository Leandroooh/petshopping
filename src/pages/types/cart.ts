import type { ReactNode } from 'react';
import type { ProductProps } from './products';

type CartProps = {
  id: number;
  title: string;
  description?: string;
  price: number;
  cover: string;
  amount: number;
  total: number | string;
  item: ProductProps;
};

type CartProviderProps = {
  children: ReactNode;
};

type CartContextData = {
  cart: CartProps[];
  total: string;
  cartAmount: number;

  addItemOnCart: (newItem: CartProps) => void;
  removeItemOnCart: (product: CartProps) => void;
};

export type { CartProps, CartProviderProps, CartContextData };
