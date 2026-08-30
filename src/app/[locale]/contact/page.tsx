"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Send } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  projectType: z.enum([
    "website",
    "mobile-app",
    "ecommerce",
    "custom-software",
    "ui-ux",
    "other",
  ]),
  budget: z.enum([
    "under-500",
    "500-1000",
    "1000-5000",
    "5000-plus",
    "not-sure",
  ]),
  timeline: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      // TODO: Replace with actual API call
      // await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(data),
      // });
      
      console.log("Form submitted:", data);
      
      toast.success("Message sent successfully! We'll get back to you soon.");
      reset();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Start Your Project</h1>
            <p className="text-muted-foreground text-lg">
              Tell us about your project and we'll get back to you within 24 hours
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Project Inquiry</CardTitle>
              <CardDescription>
                Fill out the form below and we'll contact you shortly
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="name">
                      Name *
                    </label>
                    <input
                      id="name"
                      className={`w-full px-3 py-2 border rounded-md bg-background ${
                        errors.name ? "border-destructive" : "border-input"
                      }`}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="email">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`w-full px-3 py-2 border rounded-md bg-background ${
                        errors.email ? "border-destructive" : "border-input"
                      }`}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="phone">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      {...register("phone")}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="company">
                      Company
                    </label>
                    <input
                      id="company"
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      {...register("company")}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="projectType">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      {...register("projectType")}
                    >
                      <option value="website">Website</option>
                      <option value="mobile-app">Mobile App</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="custom-software">Custom Software</option>
                      <option value="ui-ux">UI/UX Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="budget">
                      Budget *
                    </label>
                    <select
                      id="budget"
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      {...register("budget")}
                    >
                      <option value="under-500">Under $500</option>
                      <option value="500-1000">$500 – $1,000</option>
                      <option value="1000-5000">$1,000 – $5,000</option>
                      <option value="5000-plus">$5,000+</option>
                      <option value="not-sure">Not sure</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="timeline">
                    Timeline
                  </label>
                  <input
                    id="timeline"
                    placeholder="When do you need this completed?"
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    {...register("timeline")}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="message">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className={`w-full px-3 py-2 border rounded-md bg-background ${
                      errors.message ? "border-destructive" : "border-input"
                    }`}
                    placeholder="Tell us more about your project..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive">{errors.message.message}</p>
                  )}
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
