import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductDetails } from '@/components/ProductDetails';
import { CartContext } from '@/contexts/cartContext';
import { api } from '@/services/apiConnection';
import type { ProductProps } from './types/products';

export function ProductPage() {
  const [product, setProduct] = useState<ProductProps>();
  const { addItemOnCart } = useContext(CartContext);

  const { id } = useParams();

  useEffect(() => {
    async function getDataById() {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    }

    getDataById();
  }, [id]);

  function handleAddItem(item: ProductProps) {
    addItemOnCart(item);
  }

  return (
    <main className="m-auto mt-12 grid max-w-6xl grid-cols-1">
      <section className="max-h-full">
        <div className="grid grid-cols-1 grid-rows-2 md:grid-rows-2 lg:grid-rows-2">
          {product && (
            <ProductDetails
              action={() => {
                handleAddItem(product);
              }}
              cover={product?.cover}
              description={product.description}
              key={product?.id}
              price={product?.price}
              title={product?.title}
            />
          )}
        </div>
      </section>
    </main>
  );
}
