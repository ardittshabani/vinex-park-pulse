import { createServerFn } from "@tanstack/react-start";
import { contractSchema } from "./contract-schema";

/**
 * Saves buyer details for a sale contract with Vinex sh.p.k.
 * Public, insert-only: validates first, then writes with server credentials.
 * Never logs or returns the submitted personal data.
 */
export const submitContractDetails = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contractSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: existing, error: lookupError } = await supabaseAdmin
      .from("contract_requests")
      .select("id")
      .eq("id", data.id)
      .maybeSingle();
    if (lookupError) return { success: false, reason: "unavailable" } as const;
    if (existing) return { success: true } as const;

    // Durable abuse protection across worker instances.
    const { count, error: countError } = await supabaseAdmin
      .from("contract_requests")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", new Date(Date.now() - 3600000).toISOString());
    if (countError) return { success: false, reason: "unavailable" } as const;
    if ((count ?? 0) >= 3) return { success: false, reason: "rate_limited" } as const;

    const { error } = await supabaseAdmin.from("contract_requests").upsert(
      {
        id: data.id,
        full_name: data.fullName,
        parent_name: data.parentName,
        date_of_birth: data.dateOfBirth,
        citizenship: data.citizenship,
        personal_number: data.personalNumber,
        document_type: data.documentType,
        document_number: data.documentNumber,
        address: data.address,
        city: data.city,
        country: data.country,
        phone: data.phone,
        email: data.email,
        unit: data.unit,
        notes: data.notes,
        language: data.language,
      },
      { onConflict: "id", ignoreDuplicates: true },
    );
    return error
      ? ({ success: false, reason: "unavailable" } as const)
      : ({ success: true } as const);
  });
