import { ShoppingBag } from 'lucide-react';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '@/contexts/cartContext';

export function Header() {
  const { cartAmount } = useContext(CartContext);
  return (
    <header className="m-auto mt-4 mb-4 flex h-16 max-w-6xl items-center justify-between rounded bg-sky-400 px-12">
      <Link to={'/'}>
        <h1 className="font-black text-2xl text-white">PetShopping</h1>
      </Link>

      <Link className="relative inline-block" to="/cart">
        <ShoppingBag color="#FFFFFF" size={32} />
        <span className="-top-1 -right-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-white text-sky-500 text-xs">
          {cartAmount}
        </span>
      </Link>
    </header>
  );
}
