import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    // Public, insert-only action: validate before accessing privileged credentials.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: existing, error: lookupError } = await supabaseAdmin
      .from("contact_submissions").select("id").eq("id", data.id).maybeSingle();
    if (lookupError) return { success: false, reason: "unavailable" } as const;
    if (existing) return { success: true } as const;

    // Durable abuse protection across worker instances; never log inquiry content.
    const { count, error: countError } = await supabaseAdmin
      .from("contact_submissions").select("id", { count: "exact", head: true })
      .eq("phone", data.phone).gte("created_at", new Date(Date.now() - 3600000).toISOString());
    if (countError) return { success: false, reason: "unavailable" } as const;
    if ((count ?? 0) >= 5) return { success: false, reason: "rate_limited" } as const;

    const { website: _website, ...submission } = data;
    const { error } = await supabaseAdmin.from("contact_submissions")
      .upsert(submission, { onConflict: "id", ignoreDuplicates: true });
    return error
      ? { success: false, reason: "unavailable" } as const
      : { success: true } as const;
  });

export const submitContactInquiry = submitInquiry;