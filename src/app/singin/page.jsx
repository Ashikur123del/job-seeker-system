"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check } from "@gravity-ui/icons";
import { toast } from "react-toastify"; // টোস্ট ইম্পোর্ট করা হয়েছে


import { authClient } from "@/lib/auth-client";
import { Button, Card, CardHeader, FieldError, Form, Input, Label, TextField } from "@heroui/react";

const SigninPage = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const { error } = await authClient.signIn.email({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setServerError(error.message || "Invalid email or password.");
      toast.error(error.message || "Invalid email or password."); // এরর টোস্ট (অপশনাল)
      setIsSubmitting(false);
      return;
    }

    // সফল হলে সাকসেস টোস্ট দেখাবে
    toast.success("Successfully signed in! Redirecting...");

    // টোস্ট দেখার জন্য সামান্য সময় দিয়ে রিডাইরেক্ট করা হলো
    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  return (
    <div className="container mx-auto min-h-[85vh] flex items-center justify-center p-4 bg-slate-50/50">
      <Card className="w-full max-w-md shadow-xl border border-slate-100 p-4">
        <CardHeader className="flex flex-col gap-1 items-center pb-0">
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm text-default-500">
            Sign in to manage your account
          </p>
        </CardHeader>

        {/* Card.Content পরিবর্তন করে CardBody ব্যবহার করা হয়েছে */}
        <Card.Content className="pt-6">
          <Form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            
            {serverError && (
              <div className="bg-danger-50 border border-danger-200 text-danger px-4 py-2.5 rounded-xl text-sm font-medium transition-all">
                {serverError}
              </div>
            )}

            {/* Email Field */}
            <TextField
              isRequired
              validate={(value) => 
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value) 
                  ? "Please enter a valid email address" 
                  : null
              }
              className="flex flex-col gap-1.5"
            >
              <Label className="text-sm font-semibold text-slate-700">Email Address</Label>
              <Input 
                name="email" 
                type="email" 
                placeholder="john@example.com" 
                variant="bordered"
                radius="lg"
              />
              <FieldError className="text-danger text-xs mt-0.5" />
            </TextField>

            {/* Password Field */}
            <TextField
              isRequired
              className="flex flex-col gap-1.5"
            >
              <Label className="text-sm font-semibold text-slate-700">Password</Label>
              <Input 
                name="password" 
                type="password" 
                placeholder="Enter your password" 
                variant="bordered"
                radius="lg"
              />
              <FieldError className="text-danger text-xs mt-0.5" />
            </TextField>

            <Button 
              type="submit" 
              color="primary" 
              size="lg"
              radius="lg"
              className="font-bold text-white mt-2 shadow-lg shadow-primary/20"
              isLoading={isSubmitting}
              isDisabled={isSubmitting}
            >
              {!isSubmitting && <Check className="w-4 h-4 mr-1" />}
              {isSubmitting ? "Signing In..." : "Sign In"}
            </Button>
          </Form>

          <p className="mt-6 text-center text-sm text-default-500">
            Don&apos;t have an account?{" "}
            <Link href="/singup" className="text-primary font-bold hover:underline">
              Register
            </Link>
          </p>
        </Card.Content>
      </Card>
    </div>
  );
};

export default SigninPage;