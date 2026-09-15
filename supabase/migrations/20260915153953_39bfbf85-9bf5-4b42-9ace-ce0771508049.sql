CREATE TABLE public.hall_counters (
  hall smallint PRIMARY KEY,
  base integer NOT NULL DEFAULT 300,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, UPDATE ON public.hall_counters TO anon;
GRANT SELECT, UPDATE ON public.hall_counters TO authenticated;
GRANT ALL ON public.hall_counters TO service_role;

ALTER TABLE public.hall_counters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read hall counters"
  ON public.hall_counters FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update hall counters"
  ON public.hall_counters FOR UPDATE
  USING (true) WITH CHECK (base >= 0 AND base <= 1000000);

INSERT INTO public.hall_counters (hall, base) VALUES (1, 300), (2, 300), (3, 300);