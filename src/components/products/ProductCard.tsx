import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number | null;
  image: string;
  sport: string;
  brand: string;
}

export default function ProductCard({
  name,
  slug,
  price,
  compareAtPrice,
  image,
  sport,
  brand,
}: ProductCardProps) {
  const discount = compareAtPrice
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  return (
    <Link href={`/products/${slug}`} className="group">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </span>
        )}
        <span className="absolute top-2 right-2 bg-orange-600 text-white text-xs font-medium px-2 py-1 rounded">
          {sport}
        </span>
      </div>
      <div className="mt-3">
        <p className="text-xs text-gray-500 uppercase tracking-wide">{brand}</p>
        <h3 className="text-sm font-medium text-gray-900 mt-1 group-hover:text-orange-600 transition-colors">
          {name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(price)}
          </span>
          {compareAtPrice && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
