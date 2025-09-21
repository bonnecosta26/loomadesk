<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <div class="grid gap-6 md:grid-cols-2">
      <div class="space-y-2">
        <label class="text-sm font-medium text-slate-600 dark:text-slate-300" for="name">Name</label>
        <input
          id="name"
          v-model="form.name"
          required
          class="h-11 w-full rounded-xl border border-slate-200 bg-white/90 px-4 text-sm text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
        />
        <p v-if="fieldErrors.name" class="text-xs text-red-500">{{ fieldErrors.name[0] }}</p>
      </div>
      <div class="space-y-2">
        <label class="text-sm font-medium text-slate-600 dark:text-slate-300" for="email">Email</label>
        <input
          id="email"
          type="email"
          v-model="form.email"
          required
          class="h-11 w-full rounded-xl border border-slate-200 bg-white/90 px-4 text-sm text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
        />
        <p v-if="fieldErrors.email" class="text-xs text-red-500">{{ fieldErrors.email[0] }}</p>
      </div>
    </div>
    <div class="space-y-2">
      <label class="text-sm font-medium text-slate-600 dark:text-slate-300" for="service">Service Needed</label>
      <select
        id="service"
        v-model="form.service"
        required
        class="h-11 w-full rounded-xl border border-slate-200 bg-white/90 px-4 text-sm text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
      >
        <option value="" disabled>Select an option</option>
        <option value="virtual-assistance">Virtual Assistance</option>
        <option value="real-estate-support">Real Estate Support</option>
        <option value="automation-marketing">Automation & Marketing</option>
      </select>
      <p v-if="fieldErrors.service" class="text-xs text-red-500">{{ fieldErrors.service[0] }}</p>
    </div>
    <div class="space-y-2">
      <label class="text-sm font-medium text-slate-600 dark:text-slate-300" for="message">Message</label>
      <textarea
        id="message"
        rows="6"
        v-model="form.message"
        required
        class="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
      />
      <p v-if="fieldErrors.message" class="text-xs text-red-500">{{ fieldErrors.message[0] }}</p>
    </div>
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p v-if="status" :class="status === 'success' ? 'text-sm font-semibold text-emerald-600' : 'text-sm font-semibold text-red-500'">
        {{ statusMessage }}
      </p>
      <button
        type="submit"
        class="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
        :disabled="submitting"
      >
        {{ submitting ? 'Sending…' : 'Submit Message' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";

const form = reactive({
  name: "",
  email: "",
  service: "",
  message: "",
});

const status = ref<'success' | 'error' | null>(null);
const statusMessage = ref("");
const submitting = ref(false);
const fieldErrors = ref<Record<string, string[]>>({});

const resetForm = () => {
  Object.assign(form, { name: "", email: "", service: "", message: "" });
};

const handleSubmit = async () => {
  submitting.value = true;
  status.value = null;
  statusMessage.value = "";
  fieldErrors.value = {};

  try {
    const response = await $fetch<{ success: boolean; message?: string }>("/api/contact", {
      method: "POST",
      body: { ...form },
    });

    status.value = response.success ? "success" : "error";
    statusMessage.value = response.message ?? "Thanks! We will respond within one business day.";
    resetForm();
  } catch (err: any) {
    status.value = "error";
    statusMessage.value = err?.data?.statusMessage ?? "Something went wrong. Please try again or email us directly.";
    if (err?.data?.data) {
      fieldErrors.value = err.data.data as Record<string, string[]>;
    }
  } finally {
    submitting.value = false;
  }
};
</script>
