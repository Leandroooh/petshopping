import { createContext, useState } from 'react';
import toast from 'react-hot-toast';
import type {
  CartContextData,
  CartProps,
  CartProviderProps,
} from '@/pages/types/cart';

export const CartContext = createContext({} as CartContextData);

function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartProps[]>([]);
  const [total, setTotal] = useState('');

  function cartTotalResult(items: CartProps[]) {
    const myCart = items;
    const result = myCart.reduce(
      (accum, item) => accum + Number(item.total),
      0
    );

    const formatted = result.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

    setTotal(formatted);
  }

  function addItemOnCart(newProduct: CartProps) {
    const ItemIndex = cart.findIndex((item) => item.id === newProduct.id);

    if (ItemIndex !== -1) {
      const CartList = cart;

      CartList[ItemIndex].amount += 1;
      CartList[ItemIndex].total =
        CartList[ItemIndex].amount * CartList[ItemIndex].price;

      toast.success('Item adicionado...');

      setCart(CartList);
      cartTotalResult(CartList);

      return;
    }

    const itemData = {
      ...newProduct,
      amount: 1,
      total: newProduct.price,
    };

    toast.success('Item adicionado...');

    setCart((products) => [...products, itemData]);
    cartTotalResult([...cart, itemData]);
  }

  function removeItemOnCart(product: CartProps) {
    const ItemIndex = cart.findIndex((item) => item.id === product.id);

    const CartList = cart;

    if (cart[ItemIndex]?.amount > 1) {
      CartList[ItemIndex].amount -= 1;
      CartList[ItemIndex].total =
        Number(CartList[ItemIndex].total) - CartList[ItemIndex].price;

      toast.error('Item removido...');

      setCart(CartList);
      cartTotalResult(CartList);
      return;
    }

    const removeItem = cart.filter((item) => item.id !== product.id);
    toast.error('Item removido...');

    setCart(removeItem);
    cartTotalResult(removeItem);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        cartAmount: cart.length,
        addItemOnCart,
        removeItemOnCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export { CartProvider };
