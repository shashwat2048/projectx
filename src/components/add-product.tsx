"use client";

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { BorderBeam } from "./magicui/border-beam";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";

const CATEGORY_OPTIONS = [
  "electronics",
  "beauty",
  "food",
  "clothing",
  "accessories",
  "furniture",
  "decor",
  "others",
] as const;

export function AddProduct() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "others",
    price: "",
    stock: "",
    imageUrl: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.title.trim()) {
      toast.error("Title is required");
      setIsSubmitting(false);
      return;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      setIsSubmitting(false);
      return;
    }
    if (!formData.imageUrl.trim()) {
      toast.error("Image URL is required");
      setIsSubmitting(false);
      return;
    }

    const price = parseFloat(formData.price);
    const stock = parseInt(formData.stock, 10);

    if (Number.isNaN(price) || price < 0) {
      toast.error("Price must be a non-negative number");
      setIsSubmitting(false);
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      toast.error("Stock must be a non-negative integer");
      setIsSubmitting(false);
      return;
    }

    try {
      const query = `
        mutation AddProduct($title: String!, $description: String!, $category: String!, $price: Float!, $stock: Int!, $imageUrl: String!) {
          addProduct(title: $title, description: $description, category: $category, price: $price, stock: $stock, imageUrl: $imageUrl) {
            id
            title
          }
        }
      `;

      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          variables: {
            title: formData.title.trim(),
            description: formData.description.trim(),
            category: formData.category, // must match prisma enum value
            price,
            stock,
            imageUrl: formData.imageUrl.trim(),
          },
        }),
      });

      const { data, errors: gqlErrors } = await response.json();

      if (gqlErrors) {
        const message = gqlErrors[0]?.message || "Failed to create product";
        toast.error(message);
        return;
      }

      if (data?.addProduct?.id) {
        toast.success(`Product \"${data.addProduct.title}\" created!`);
        // Reset form
        setFormData({
          title: "",
          description: "",
          category: "others",
          price: "",
          stock: "",
          imageUrl: "",
        });
      } else {
        toast.error("Failed to create product");
      }
    } catch (error) {
      console.error("Add product error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add product</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-[640px] bg-transparent border-none p-0">
        {/* Accessibility title for screen readers */}
        <DialogHeader>
          <DialogTitle className="sr-only">Add Product</DialogTitle>
        </DialogHeader>
        <div className="relative mx-auto w-full max-w-md md:rounded-2xl">
          {/* Close button on top-right of the card */}
          <DialogClose
            className="absolute top-3 right-3 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted transition"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </DialogClose>
          {/* Animated borders (silver/grey theme, light/dark) */}
          <BorderBeam
            duration={6}
            size={400}
            className="from-transparent via-slate-400 to-transparent dark:from-transparent dark:via-slate-300 dark:to-transparent"
          />
          <BorderBeam
            duration={6}
            delay={2}
            size={450}
            className="from-transparent via-gray-500 to-transparent dark:from-transparent dark:via-gray-400 dark:to-transparent"
            borderWidth={1}
          />
          <BorderBeam
            duration={6}
            delay={4}
            size={500}
            className="from-transparent via-neutral-600 to-transparent dark:from-transparent dark:via-neutral-300 dark:to-transparent"
            borderWidth={2}
          />

          {/* Form card */}
          <div className="shadow-input rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-zinc-900">
            <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
              Add Product
            </h2>
            <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
              Create a new product listing with details below.
            </p>

            <form className="my-8" onSubmit={handleSubmit}>
              <LabelInputContainer className="mb-4">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Product title"
                  type="text"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>

              <LabelInputContainer className="mb-4">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  name="description"
                  placeholder="Short description"
                  type="text"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>

              <LabelInputContainer className="mb-4">
                <Label htmlFor="category">Category</Label>
                <Select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  {CATEGORY_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>
                      {opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </option>
                  ))}
                </Select>
              </LabelInputContainer>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <LabelInputContainer>
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    name="price"
                    placeholder="0.00"
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={handleInputChange}
                  />
                </LabelInputContainer>
                <LabelInputContainer>
                  <Label htmlFor="stock">Stock</Label>
                  <Input
                    id="stock"
                    name="stock"
                    placeholder="0"
                    type="number"
                    inputMode="numeric"
                    step="1"
                    min="0"
                    value={formData.stock}
                    onChange={handleInputChange}
                  />
                </LabelInputContainer>
              </div>

              <LabelInputContainer className="mt-4 mb-8">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  name="imageUrl"
                  placeholder="https://..."
                  type="url"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>

              <button
                className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset] disabled:opacity-50"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create Product →"}
                <BottomGradient />
              </button>

              <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
