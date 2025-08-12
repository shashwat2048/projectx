"use client";
import { AddProduct } from "@/components/add-product";
import CreateUserForm from "@/components/create-user-form";
import UserCardSm from "@/components/user-card-sm";
import ProductCardSm from "@/components/product-card-sm";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useUser } from "@/contexts/user-context";
import Link from "next/link";
import React from "react";
import { ModeToggle } from "@/components/theme-toggle-btn";

export default function DashboardPage() {
  const { user } = useUser();
  const [users, setUsers] = React.useState<Array<{ id: string; name: string; username?: string; role: string; avatar?: string | null }>>([]);
  const [products, setProducts] = React.useState<Array<{ id: string; title: string; description: string; category: string; price: number; stock: number; imageUrl?: string | null }>>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [productsLoading, setProductsLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const query = `
          query GetAllUsers($role: String) {
            getAllUsers(role: $role) {
              id
              name
              username
              role
              avatar
            }
          }
        `;
        const res = await fetch('/api/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { role: null } }),
        });
        const { data } = await res.json();
        if (data?.getAllUsers) setUsers(data.getAllUsers);
      } catch (e) {
        console.error('Failed to load users', e);
      } finally {
        setLoading(false);
      }
    };

    const fetchProducts = async () => {
      try {
        setProductsLoading(true);
        const query = `
          query GetProducts($category: String, $search: String) {
            getProducts(category: $category, search: $search) {
              id
              title
              description
              category
              price
              stock
              imageUrl
            }
          }
        `;
        const res = await fetch('/api/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { category: null, search: null } }),
        });
        const { data } = await res.json();
        if (data?.getProducts) setProducts(data.getProducts);
      } catch (e) {
        console.error('Failed to load products', e);
      } finally {
        setProductsLoading(false);
      }
    };

    fetchUsers();
    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
      <p className="text-muted-foreground mb-6">Welcome, {user?.name}</p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        {/* Left: Users and Products lists */}
        <aside className="space-y-6">
          {/* Users Section */}
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Users</h2>
            <div className="space-y-2">
              {loading && <div className="text-sm text-muted-foreground">Loading users...</div>}
              {!loading && users.length === 0 && (
                <div className="text-sm text-muted-foreground">No users found.</div>
              )}
              {!loading && users.map(u => (
                <UserCardSm key={u.id} user={u} />
              ))}
            </div>
          </div>

          {/* Products Section */}
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Products</h2>
            <div className="space-y-2">
              {productsLoading && <div className="text-sm text-muted-foreground">Loading products...</div>}
              {!productsLoading && products.length === 0 && (
                <div className="text-sm text-muted-foreground">No products found.</div>
              )}
              {!productsLoading && products.map(product => (
                <ProductCardSm key={product.id} product={product} />
              ))}
            </div>
          </div>
        </aside>

        {/* Right: Actions / widgets */}
        <main className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <CreateUserForm />
            <AddProduct />
            <ModeToggle />
          </div>
          {/* Add more dashboard widgets here */}
        </main>
      </div>
    </div>
  );
}