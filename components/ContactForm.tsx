"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email address."),
  service: z.string().min(2, "Select a service."),
  message: z.string().min(10, "Tell us a little more about your needs."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    setSuccess(null);
    setError(null);
    startTransition(async () => {
      try {
        const result = await submitContact(values);
        if (result?.success) {
          setSuccess("Thanks! We will respond within one business day.");
          form.reset();
        } else {
          setError(result?.error ?? "Something went wrong. Please try again.");
        }
      } catch (err) {
        setError("Unable to submit right now. Please try again or email us directly.");
      }
    });
  };

  return (
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" {...form.register("name")}
            aria-invalid={form.formState.errors.name ? "true" : "false"}
          />
          {form.formState.errors.name && (
            <p className="text-sm text-red-500" role="alert">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            {...form.register("email")}
            aria-invalid={form.formState.errors.email ? "true" : "false"}
          />
          {form.formState.errors.email && (
            <p className="text-sm text-red-500" role="alert">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="service">Service Needed</Label>
        <Select
          id="service"
          defaultValue={form.getValues("service")}
          {...form.register("service")}
          aria-invalid={form.formState.errors.service ? "true" : "false"}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="virtual-assistance">Virtual Assistance</option>
          <option value="real-estate-support">Real Estate Support</option>
          <option value="automation-marketing">Automation & Marketing</option>
        </Select>
        {form.formState.errors.service && (
          <p className="text-sm text-red-500" role="alert">
            {form.formState.errors.service.message}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={6}
          {...form.register("message")}
          aria-invalid={form.formState.errors.message ? "true" : "false"}
        />
        {form.formState.errors.message && (
          <p className="text-sm text-red-500" role="alert">
            {form.formState.errors.message.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {success && <p className="text-sm font-semibold text-emerald-600">{success}</p>}
          {error && <p className="text-sm font-semibold text-red-500">{error}</p>}
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Sending..." : "Submit Message"}
        </Button>
      </div>
    </form>
  );
}
