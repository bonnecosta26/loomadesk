import { defineEventHandler, readBody, createError } from "h3";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  service: z.string().min(2),
  message: z.string().min(10),
});

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid form submission",
      data: parsed.error.flatten().fieldErrors,
    });
  }

  const payload = parsed.data;

  // TODO: Forward payload to CRM, email provider, or queue.
  console.info("Contact submission", {
    receivedAt: new Date().toISOString(),
    ...payload,
  });

  return {
    success: true,
    message: "Thanks! We will respond within one business day.",
  };
});

