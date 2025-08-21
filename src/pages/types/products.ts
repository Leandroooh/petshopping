export type ProductProps = {
  id: number;
  title: string;
  description?: string;
  price: number;
  cover: string;
  amount: number;
  total: number | string;
  item: ProductProps;
};
