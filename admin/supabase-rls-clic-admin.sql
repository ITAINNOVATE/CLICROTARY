-- ============================================================
-- CLIC Rotary Bénin — Politiques RLS pour l'Espace Admin
-- À exécuter UNE SEULE FOIS dans Supabase > SQL Editor
-- Autorise les administrateurs (profiles.role IN ('admin', 'super_admin'))
-- à modifier, ajouter et supprimer les données de CLIC Rotary.
-- ============================================================

-- 1. Table `news` (Actualités + Contenus CMS des pages)
DROP POLICY IF EXISTS "clic_admin_manage_news" ON public.news;
CREATE POLICY "clic_admin_manage_news"
ON public.news
FOR ALL
TO authenticated
USING (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role IN ('admin', 'super_admin')
    )
)
WITH CHECK (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role IN ('admin', 'super_admin')
    )
);

-- 2. Table `clubs` (Annuaire des Clubs)
DROP POLICY IF EXISTS "clic_admin_manage_clubs" ON public.clubs;
CREATE POLICY "clic_admin_manage_clubs"
ON public.clubs
FOR ALL
TO authenticated
USING (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role IN ('admin', 'super_admin')
    )
)
WITH CHECK (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role IN ('admin', 'super_admin')
    )
);

-- 3. Table `actions` (Actions & Projets)
DROP POLICY IF EXISTS "clic_admin_manage_actions" ON public.actions;
CREATE POLICY "clic_admin_manage_actions"
ON public.actions
FOR ALL
TO authenticated
USING (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role IN ('admin', 'super_admin')
    )
)
WITH CHECK (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role IN ('admin', 'super_admin')
    )
);
