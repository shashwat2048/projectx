"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { validateEmail, validatePassword } from "@/lib/validation";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useUser } from "@/contexts/user-context";
import { BorderBeam } from "./magicui/border-beam";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useUser();
  const signupSuccess = searchParams.get('signup') === 'success';
  
  // Show success toast if coming from signup
  React.useEffect(() => {
    if (signupSuccess) {
      toast.success('Account created successfully! Please log in with your credentials.');
    }
  }, [signupSuccess]);
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate inputs
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    if (emailError || passwordError) {
      toast.error(emailError || passwordError);
      setIsSubmitting(false);
      return;
    }

    try {
      const success = await login(formData.email, formData.password);
      
      if (success) {
        toast.success('Login successful!');
        router.push('/');
        router.refresh();
      } else {
        toast.error('Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="relative mx-auto w-full max-w-md md:rounded-2xl">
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
      <div className="shadow-input rounded-none bg-white/10 p-4 md:rounded-2xl md:p-8 dark:bg-white/10">
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          Welcome to Aceternity
        </h2>
        <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
          Login to aceternity if you can because we don&apos;t have a login flow
          yet
        </p>

        <form className="my-8" onSubmit={handleSubmit}>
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

          <button
            className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset] disabled:opacity-50"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login →'}
            <BottomGradient />
          </button>
          <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
        </form>
      </div>
    </div>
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
