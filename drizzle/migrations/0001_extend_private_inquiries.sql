ALTER TABLE public.contact_submissions ADD COLUMN interest text CHECK (interest IN ('apartment','commercial','other')), ADD COLUMN unit_id text, ADD COLUMN preferred_contact text CHECK (preferred_contact IN ('phone','whatsapp','email')), ADD COLUMN consent boolean, ADD COLUMN business_type text, ADD COLUMN space_size text;
ALTER TABLE public.contact_submissions ALTER COLUMN email SET DEFAULT '';
ALTER TABLE public.contact_submissions DROP CONSTRAINT contact_submissions_email_check;
ALTER TABLE public.contact_submissions ADD CONSTRAINT contact_submissions_email_check CHECK (char_length(email) = 0 OR char_length(email) BETWEEN 3 AND 120);
GRANT ALL ON public.contact_submissions TO service_role;
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
CREATE INDEX contact_submissions_phone_created_idx ON public.contact_submissions(phone, created_at DESC);