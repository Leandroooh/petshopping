import { BadgePlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';

type ProductCardProps = {
  id: number;
  title: string;
  cover: string;
  price: number;
  action: () => void;
};

export function handleOrder() {
  toast.success('Item adicionado carrinho!');
}

export function ProductCard({
  id,
  title,
  price,
  cover,
  action,
}: ProductCardProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <Link to={`/product/${id}`}>
          <div
            aria-label={title}
            className="aspect-square w-full"
            role="img"
            style={{
              backgroundImage: `url(${cover})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </Link>
      </CardHeader>
      <CardContent>
        <h3 className="text-center">{title}</h3>

        <strong className="mt-2 flex items-center justify-center gap-4 text-sm">
          {price.toLocaleString('pt-BR', {
            currency: 'BRL',
            style: 'currency',
          })}

          <Button
            className="cursor-pointer"
            onClick={action}
            size={'icon'}
            variant={'outline'}
          >
            <BadgePlus size={32} />
          </Button>
        </strong>
      </CardContent>
    </Card>
  );
}
