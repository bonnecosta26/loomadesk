"use server";

import { revalidatePath } from "next/cache";

import type { ContactFormValues } from "@/components/ContactForm";

const API_BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function submitContact(values: ContactFormValues) {
  try {
    const response = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
      cache: "no-store",
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      return {
        success: false,
        error: data?.error ?? "Unable to submit right now.",
      } as const;
    }

    revalidatePath("/contact");

    return { success: true } as const;
  } catch (error) {
    return {
      success: false,
      error: "Network error. Please try again shortly.",
    } as const;
  }
}
