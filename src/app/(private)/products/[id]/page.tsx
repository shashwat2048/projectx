"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import CreateSaleBtn from "@/components/createSaleBtn";
import ProductSalesChart from "@/components/productSalesChart";

type Product = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  imageUrl?: string | null;
  sales: {
    createdAt: string;
    quantity: number;
  }[];
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const productId = params?.id as string;

  const [product, setProduct] = React.useState<Product | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!productId) return;
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const query = `
          query Query($id: String!) {
            getProductById(id: $id) {
              id
              title
              description
              category
              price
              stock
              imageUrl
              sales {
                quantity
                createdAt
              }
            }
          }
        `;
        const res = await fetch("/api/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, variables: { id: productId } }),
        });
        const { data, errors } = await res.json();
        if (errors) {
          setError(errors[0]?.message || "Failed to load product");
          setProduct(null);
        } else {
          setProduct(data?.getProductById ?? null);
        }
      } catch (e) {
        setError("Failed to load product");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "INR" }).format(price);

  const renderStock = (stock: number) => {
    if (stock === 0) return <span className="text-red-500">Out of stock</span>;
    if (stock < 10) return <span className="text-orange-500">Low stock ({stock})</span>;
    return <span className="text-green-600">In stock ({stock})</span>;
  };
  console.log(product?.sales);
  return (
    <div className="container mx-auto p-4">
      <button
        onClick={() => router.back()}
        className="mb-4 text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back
      </button>

      {loading && (
        <div className="text-sm text-muted-foreground">Loading product...</div>
      )}
      {!loading && error && (
        <div className="text-sm text-red-500">{error}</div>
      )}
      {!loading && !error && !product && (
        <div className="text-sm text-muted-foreground">Product not found.</div>
      )}

      {!loading && !error && product && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative w-full overflow-hidden rounded-xl border bg-background">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center text-sm text-muted-foreground">
                No image
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-semibold">{product.title}</h1>
              <p className="mt-1 text-sm text-muted-foreground capitalize">
                {product.category}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xl font-bold">{formatPrice(product.price)}</span>
              {renderStock(product.stock)}
            </div>
            <CreateSaleBtn
              productId={product.id}
              onCreated={(quantity) =>
                setProduct((prev) => (prev ? { ...prev, stock: Math.max(0, prev.stock - quantity) } : prev))
              }
            />

            <div>
              <h2 className="text-sm font-medium">Description</h2>
              <p className="mt-1 text-sm text-muted-foreground whitespace-pre-line">
                {product.description}
              </p>
            </div>
            <div>
              {product.sales && <ProductSalesChart data={product.sales}/>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


