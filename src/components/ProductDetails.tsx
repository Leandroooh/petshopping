import { BadgePlus } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';

type ProductDetailsProps = {
  title: string;
  description?: string;
  cover: string;
  price: number;
  action: () => void;
};
export function ProductDetails({
  title,
  cover,
  description,
  price,
  action,
}: ProductDetailsProps) {
  return (
    <Card className="mx-auto flex w-full max-w-4xl flex-col md:flex-row">
      <CardHeader className="w-full p-0 md:w-1/2">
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
      </CardHeader>
      <CardContent className="flex w-full flex-col justify-center p-4 md:w-1/2">
        <h1 className="font-semibold text-xl">{title}</h1>
        <p className="mt-3 text-sm">{description}</p>
        <strong className="mt-4 flex items-center gap-6 font-bold text-lg">
          {price.toLocaleString('pt-BR', {
            currency: 'BRL',
            style: 'currency',
          })}
          <Button
            className="cursor-pointer"
            onClick={action}
            size="icon"
            variant="outline"
          >
            <BadgePlus size={36} />
          </Button>
        </strong>
      </CardContent>
    </Card>
  );
}
