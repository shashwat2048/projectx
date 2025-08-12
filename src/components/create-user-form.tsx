"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { validateEmail, validatePassword, validateName, validateUsername, validateRole } from "@/lib/validation";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { BorderBeam } from "./magicui/border-beam";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { X } from "lucide-react";

export default function CreateUserForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "staff", // Default role
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate inputs
    const nameError = validateName(formData.name);
    const usernameError = validateUsername(formData.username);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    const roleError = validateRole(formData.role);
    const confirmPasswordError = formData.password !== formData.confirmPassword ? 'Passwords do not match' : null;

    const firstError = nameError || usernameError || emailError || passwordError || roleError || confirmPasswordError;
    if (firstError) {
      toast.error(firstError);
      setIsSubmitting(false);
      return;
    }

    try {
      const query = `
        mutation CreateUser($name: String!, $username: String!, $email: String!, $password: String!, $role: String!) {
          createUser(name: $name, username: $username, email: $email, password: $password, role: $role) {
            id
            name
            email
            username
            role
          }
        }
      `;

      const response = await fetch('/api/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          variables: {
            name: formData.name,
            username: formData.username,
            email: formData.email,
            password: formData.password,
            role: formData.role,
          },
        }),
      });

      const { data, errors: gqlErrors } = await response.json();

      if (gqlErrors) {
        const errorMessage = gqlErrors[0]?.message || 'An error occurred. Please try again.';
        toast.error(errorMessage);
        return;
      }

      if (data?.createUser) {
        // Success - show toast and redirect
        toast.success(`User ${data.createUser.name} created successfully!`);
        router.refresh();
        setFormData({
          name: "",
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "staff",
        });
      } else {
        toast.error('Failed to create user. You may not have admin permissions.');
      }
    } catch (error) {
      console.error('Signup error:', error);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Create user</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-[640px] bg-transparent border-none p-0">
        {/* Accessibility title for screen readers */}
        <DialogHeader>
          <DialogTitle className="sr-only">Create User</DialogTitle>
        </DialogHeader>
        <div className="relative mx-auto w-full max-w-md md:rounded-2xl">
          {/* Custom close button */}
          <DialogClose
            className="absolute top-3 right-3 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted transition"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </DialogClose>

          {/* Animated borders */}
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
              Create New User
            </h2>
            <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
              Create a new user account. Only administrators can access this form.
            </p>

            <form className="my-8" onSubmit={handleSubmit}>
              <LabelInputContainer className="mb-4">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  name="name"
                  placeholder="Tyler Durden" 
                  type="text" 
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>
              
              <LabelInputContainer className="mb-4">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  name="username"
                  placeholder="tylerdurden" 
                  type="text" 
                  value={formData.username}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>
              
              <LabelInputContainer className="mb-4">
                <Label htmlFor="role">Role</Label>
                <Select 
                  id="role" 
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                >
                  <option value="staff">Staff</option>
                  <option value="manager">Manager</option>
                </Select>
              </LabelInputContainer>
              
              <LabelInputContainer className="mb-4">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  name="email"
                  placeholder="projectmayhem@fc.com" 
                  type="email" 
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>
              
              <LabelInputContainer className="mb-4">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  name="password"
                  placeholder="••••••••" 
                  type="password" 
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>
              
              <LabelInputContainer className="mb-8">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="••••••••"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />
              </LabelInputContainer>

              <button
                className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset] disabled:opacity-50"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating User...' : 'Create User →'}
                <BottomGradient />
              </button>

              <div className=" h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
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
