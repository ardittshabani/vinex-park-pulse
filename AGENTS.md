# Architecture
- Contact forms share a client-safe Zod schema and call a dedicated server function; only server credentials write private submissions, preventing public access to leads.
- Email notifications are added only after sender-domain verification; saved inquiries remain the reliable source of submissions.