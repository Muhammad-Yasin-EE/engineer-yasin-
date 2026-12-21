-- Applied to staging and production; separate storage prevents older public APIs exposing drafts.
CREATE TABLE IF NOT EXISTS public.site_cms_documents (
  id text PRIMARY KEY CHECK (id = 'cms:v3'),
  version integer NOT NULL CHECK (version > 0),
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.site_cms_documents ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.site_cms_documents FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.site_cms_documents TO service_role;
