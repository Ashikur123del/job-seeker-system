"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check } from "@gravity-ui/icons";
import { toast } from "react-toastify"; 

import { authClient } from "@/lib/auth-client";
import { 
  Button, 
  Card, 
  CardBody, 
  CardHeader, 
  Description, 
  FieldError, 
  Form, 
  Input, 
  Label, 
  TextField 
} from "@heroui/react";

const SignUpPage = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [selectedRole, setSelectedRole] = useState("seeker"); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Better-Auth সাইন-আপ কল
    const { error } = await authClient.signUp.email({
      email: data.email,
      password: data.password,
      name: data.name,
      image: data.photoUrl || undefined,
      role: selectedRole, 
    });

    if (error) {
      setServerError(error.message || "Registration failed. Please try again.");
      toast.error(error.message || "Registration failed."); 
      setIsSubmitting(false);
      return;
    }

    toast.success("Account created successfully! Redirecting...");

    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  return (
    <div className="container mx-auto min-h-[85vh] flex items-center justify-center p-4 bg-slate-50/50">
      <Card className="w-full max-w-md shadow-xl border border-slate-100 p-4">
        <CardHeader className="flex flex-col gap-1 items-center pb-0">
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Create an Account
          </h1>
          <p className="text-sm text-default-500">
            Get started with your account today
          </p>
        </CardHeader>

        <Card.Content className="pt-6">
          <Form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            
            {serverError && (
              <div className="bg-danger-50 border border-danger-200 text-danger px-4 py-2.5 rounded-xl text-sm font-medium transition-all">
                {serverError}
              </div>
            )}

            {/* Name Field */}
            <TextField
              isRequired
              validate={(value) => (value.length < 2 ? "Name must be at least 2 characters" : null)}
              className="flex flex-col gap-1.5"
            >
              <Label className="text-sm font-semibold text-slate-700">Name</Label>
              <Input 
                name="name" 
                type="text" 
                placeholder="John Doe" 
                variant="bordered"
                radius="lg"
              />
              <FieldError className="text-danger text-xs mt-0.5" />
            </TextField>

            {/* Photo URL Field */}
            <TextField className="flex flex-col gap-1.5">
              <Label className="text-sm font-semibold text-slate-700">Photo URL</Label>
              <Input 
                name="photoUrl" 
                type="url" 
                placeholder="https://example.com/photo.jpg" 
                variant="bordered"
                radius="lg"
              />
              <FieldError className="text-danger text-xs mt-0.5" />
            </TextField>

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
              validate={(value) => {
                if (value.length < 8) return "Password must be at least 8 characters";
                if (!/[A-Z]/.test(value)) return "Password must contain an uppercase letter";
                if (!/[0-9]/.test(value)) return "Password must contain at least one number";
                return null;
              }}
            >
              <Label className="text-sm font-semibold text-slate-700">Password</Label>
              <Input 
                name="password" 
                type="password" 
                placeholder="Enter your password" 
                variant="bordered"
                radius="lg"
              />
              <Description className="text-[11px] text-default-400 mt-0.5">
                Must include 1 uppercase and 1 number
              </Description>
              <FieldError className="text-danger text-xs mt-0.5" />
            </TextField>

            {/* নরমাল স্ট্যান্ডার্ড HTML রেডিও ফিল্ড — ব্যাকগ্রাউন্ড ছাড়া */}
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-sm font-semibold text-slate-700">Account Type</label>
              
              <div className="flex flex-row gap-6 w-full pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input 
                    type="radio" 
                    name="role" 
                    value="seeker"
                    checked={selectedRole === "seeker"}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-4 h-4 text-primary focus:ring-primary accent-blue-600" 
                  />
                  <span className="text-sm font-medium text-slate-700">Seeker</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input 
                    type="radio" 
                    name="role" 
                    value="recruiter"
                    checked={selectedRole === "recruiter"}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-4 h-4 text-primary focus:ring-primary accent-blue-600"
                  />
                  <span className="text-sm font-medium text-slate-700">Recruiter</span>
                </label>
              </div>
            </div>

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
              {isSubmitting ? "Registering..." : "Sign Up"}
            </Button>
          </Form>

          <p className="mt-6 text-center text-sm text-default-500">
            Already have an account?{" "}
            <Link href="/signin" className="text-primary font-bold hover:underline">
              Login
            </Link>
          </p>
        </Card.Content>
      </Card>
    </div>
  );
};

export default SignUpPage;