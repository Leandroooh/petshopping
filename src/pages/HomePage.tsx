import { useContext, useEffect, useState } from 'react';
import { ProductCard } from '@/components/ProductsCard';
import { CartContext } from '@/contexts/cartContext';
import { api } from '@/services/apiConnection';
import type { ProductProps } from './types/products';

export function HomePage() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const { addItemOnCart } = useContext(CartContext);

  useEffect(() => {
    async function getData() {
      const response = await api.get('/products');
      setProducts(response.data);
    }

    getData();
  }, []);

  function handleAddItemOnCart(product: ProductProps) {
    addItemOnCart(product);
  }

  return (
    <main className="m-auto mt-4 grid max-w-6xl grid-cols-1">
      <section className="max-h-full">
        <h1 className="text-center font-bold text-2xl">Produtos</h1>

        <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              action={() => handleAddItemOnCart(product)}
              cover={product.cover}
              id={product.id}
              key={product.id}
              price={product.price}
              title={product.title}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
