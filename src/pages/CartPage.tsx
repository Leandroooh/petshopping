import { useContext } from 'react';
import { CartCard } from '@/components/CartCard';
import { CartContext } from '@/contexts/cartContext';

export function CartPage() {
  const { cart, total } = useContext(CartContext);

  return (
    <div className="m-auto flex w-full max-w-6xl flex-col gap-2">
      {cart.map((product) => (
        <CartCard
          amount={product.amount}
          cover={product.cover}
          id={product.id}
          item={product}
          key={product.id}
          price={product.price}
          title={product.title}
          total={(
            Number(product.amount) * Number(product.price)
          ).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        />
      ))}

      <strong>Valor Total: {total}</strong>
    </div>
  );
}
