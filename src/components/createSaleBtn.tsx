"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CreateSaleBtnProps {
  productId: string;
  className?: string;
  onCreated?: (quantity: number) => void;
}

export default function CreateSaleBtn({ productId, className, onCreated }: CreateSaleBtnProps) {
  const [qty, setQty] = useState<string>("1");
  const [loading, setLoading] = useState(false);

  const handleCreateSale = async () => {
    const quantity = parseInt(qty, 10);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      toast.error("Please enter a valid positive quantity");
      return;
    }
    try {
      setLoading(true);
      const mutation = `
        mutation CreateSale($id: String!, $quantity: Int) {
          createSale(id: $id, quantity: $quantity) {
            id
            productId
            quantity
            createdAt
          }
        }
      `;
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation, variables: { id: productId, quantity } }),
      });
      const { data, errors } = await res.json();
      if (errors) {
        toast.error(errors[0]?.message || "Failed to create sale");
        return;
      }
      if (data?.createSale?.id) {
        toast.success("Sale created successfully");
        onCreated?.(quantity);
      } else {
        toast.error("Failed to create sale");
      }
    } catch (e) {
      console.error(e);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <Input
          type="number"
          min={1}
          step={1}
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          className="w-24"
          placeholder="Qty"
        />
        <Button onClick={handleCreateSale} disabled={loading}>
          {loading ? "Creating..." : "Create Sale"}
        </Button>
      </div>
    </div>
  );
}
