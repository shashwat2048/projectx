"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Link from "next/link";

export type DashboardProduct = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  imageUrl?: string | null;
};

interface ProductCardSmProps extends React.HTMLAttributes<HTMLDivElement> {
  product: DashboardProduct;
}

export default function ProductCardSm({ product, className, ...props }: ProductCardSmProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'Out of Stock', color: 'text-red-500' };
    if (stock < 10) return { text: `Low Stock (${stock})`, color: 'text-orange-500' };
    return { text: `In Stock (${stock})`, color: 'text-green-500' };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <div
      className={cn(
        "rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow",
        "px-4 py-3",
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: Product Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate font-medium leading-none">
              {product.title}
            </p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground capitalize truncate">
            {product.category}
          </p>
          <p className="mt-1 text-xs text-muted-foreground truncate max-w-[200px]">
            {product.description}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-sm font-semibold text-primary">
              {formatPrice(product.price)}
            </span>
            <span className={cn("text-xs", stockStatus.color)}>
              {stockStatus.text}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <Link href={`/products/${product.id}`}>
            <Button className=" px-4 py-2 rounded-md">
                View
            </Button>
            </Link>
          </div>
        </div>

        {/* Right: Product Image */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-muted">
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.title}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-muted-foreground text-center p-2">
              No Image
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
