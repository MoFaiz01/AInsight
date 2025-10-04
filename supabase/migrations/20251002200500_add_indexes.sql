-- Add helpful indexes for performance and common filters
-- competitors
CREATE INDEX IF NOT EXISTS idx_competitors_user_id ON public.competitors(user_id);
CREATE INDEX IF NOT EXISTS idx_competitors_created_at ON public.competitors(created_at);

-- insights
CREATE INDEX IF NOT EXISTS idx_insights_user_id ON public.insights(user_id);
CREATE INDEX IF NOT EXISTS idx_insights_competitor_id ON public.insights(competitor_id);
CREATE INDEX IF NOT EXISTS idx_insights_created_at ON public.insights(created_at);

-- alerts
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON public.alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_created_at ON public.alerts(created_at);
