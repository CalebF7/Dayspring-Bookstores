DROP POLICY IF EXISTS "Allow public select" ON public.books;
CREATE POLICY "Allow public select" ON public.books FOR SELECT TO anon, authenticated, public USING (true);
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.books FORCE ROW LEVEL SECURITY;
