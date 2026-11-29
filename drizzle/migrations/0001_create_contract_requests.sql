-- Buyer details for preparing a sale contract with Vinex sh.p.k.
-- Personal data: written only by the server (service_role); never readable by the public API.
-- ID scans are deliberately not stored here; identity documents are checked in person at signing.
CREATE TABLE public.contract_requests (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'done')),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 80),
  parent_name text NOT NULL DEFAULT '' CHECK (char_length(parent_name) <= 80),
  date_of_birth date NOT NULL,
  citizenship text NOT NULL CHECK (char_length(citizenship) BETWEEN 2 AND 60),
  personal_number text NOT NULL DEFAULT '' CHECK (char_length(personal_number) <= 20),
  document_type text NOT NULL CHECK (document_type IN ('id_card', 'passport')),
  document_number text NOT NULL CHECK (char_length(document_number) BETWEEN 4 AND 20),
  address text NOT NULL CHECK (char_length(address) BETWEEN 3 AND 160),
  city text NOT NULL CHECK (char_length(city) BETWEEN 2 AND 60),
  country text NOT NULL CHECK (char_length(country) BETWEEN 2 AND 60),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 6 AND 40),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 120),
  unit text NOT NULL DEFAULT '' CHECK (char_length(unit) <= 60),
  notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 1000),
  language text NOT NULL DEFAULT 'sq' CHECK (language IN ('en', 'sq')),
  consented_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contract_requests TO service_role;
REVOKE ALL ON public.contract_requests FROM anon, authenticated;
ALTER TABLE public.contract_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX contract_requests_created_at_idx ON public.contract_requests (created_at DESC);
CREATE INDEX contract_requests_email_created_at_idx ON public.contract_requests (email, created_at DESC);
