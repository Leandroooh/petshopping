import { MinusCircle, PlusCircle } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '@/contexts/cartContext';
import type { ProductProps } from '@/pages/types/products';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';

export function CartCard({ title, cover, price, item, amount }: ProductProps) {
  const { addItemOnCart, removeItemOnCart } = useContext(CartContext);
  return (
    <Card className="flex h-44 w-full flex-row overflow-hidden p-4">
      <CardHeader className="h-full w-40 p-2">
        <div
          aria-label={title}
          className="aspect-square w-full object-cover"
          role="img"
          style={{
            backgroundImage: `url(${cover})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </CardHeader>
      <CardContent className="flex h-full w-full items-center justify-center gap-8">
        <div className="float-right">
          <strong className="text-nowrap font-medium">{title}</strong>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Button
            className="cursor-pointer"
            onClick={() => {
              removeItemOnCart(item);
            }}
            variant={'outline'}
          >
            <MinusCircle />
          </Button>

          <span className="text-lg">{amount}</span>

          <Button
            className="cursor-pointer"
            onClick={() => addItemOnCart(item)}
            variant={'outline'}
          >
            <PlusCircle />
          </Button>
        </div>
      </CardContent>
      <CardFooter className="flex text-nowrap text-sm">
        Total: {price}
      </CardFooter>
    </Card>
  );
}
