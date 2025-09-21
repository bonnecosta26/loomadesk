"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

interface BookingEmbedProps {
  url: string;
}

export function BookingEmbed({ url }: BookingEmbedProps) {
  const [open, setOpen] = useState(false);

  if (!url) {
    return null;
  }

  return (
    <div className="space-y-4">
      <Button type="button" variant="secondary" onClick={() => setOpen((prev) => !prev)}>
        {open ? "Hide Calendar" : "Show Embedded Calendar"}
      </Button>
      {open && (
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <iframe
            src={url}
            title="Book a consultation"
            className="h-[700px] w-full"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
