-- Shared request counters for login, forms, and admin uploads.
-- Access is service-role only; anon/authenticated have no table or RPC grants.

CREATE TABLE IF NOT EXISTS public.rate_limits (
  key text PRIMARY KEY,
  count integer NOT NULL,
  reset_at timestamptz NOT NULL
);

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.hit_rate_limit(p_key text, p_window_ms integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_count integer;
  v_now timestamptz := now();
BEGIN
  IF p_key IS NULL OR length(p_key) = 0 OR length(p_key) > 200 THEN
    RAISE EXCEPTION 'invalid rate limit key';
  END IF;
  IF p_window_ms IS NULL OR p_window_ms < 1000 OR p_window_ms > 86400000 THEN
    RAISE EXCEPTION 'invalid rate limit window';
  END IF;

  INSERT INTO public.rate_limits AS rl (key, count, reset_at)
  VALUES (
    p_key,
    1,
    v_now + make_interval(secs => p_window_ms / 1000.0)
  )
  ON CONFLICT (key) DO UPDATE SET
    count = CASE
      WHEN rl.reset_at <= v_now THEN 1
      ELSE rl.count + 1
    END,
    reset_at = CASE
      WHEN rl.reset_at <= v_now THEN v_now + make_interval(secs => p_window_ms / 1000.0)
      ELSE rl.reset_at
    END
  RETURNING count INTO v_count;

  RETURN v_count;
END;
$$;

REVOKE ALL ON TABLE public.rate_limits FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.hit_rate_limit(text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.hit_rate_limit(text, integer) TO service_role;
