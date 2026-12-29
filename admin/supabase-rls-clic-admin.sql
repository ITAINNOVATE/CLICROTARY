-- ============================================================
-- CLIC Rotary Bénin — Politiques RLS pour l'Espace Admin
-- À exécuter UNE SEULE FOIS dans Supabase > SQL Editor
-- Autorise les administrateurs (profiles.role IN ('admin', 'super_admin'))
-- à modifier, ajouter et supprimer les données de CLIC Rotary.
-- ============================================================

-- 0. S'assurer que RLS est bien activé sur les tables concernées
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.actions ENABLE ROW LEVEL SECURITY;

-- Autoriser chaque utilisateur authentifié à lire uniquement son propre profil (pour vérifier son rôle)
DROP POLICY IF EXISTS "clic_read_own_profile" ON public.profiles;
CREATE POLICY "clic_read_own_profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (id = auth.uid());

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

-- 4. Soumission publique d'actions (formulaire proposer-action.html)
-- Force is_approved = false à l'insertion par un visiteur non connecté
DROP POLICY IF EXISTS "clic_public_propose_action" ON public.actions;
CREATE POLICY "clic_public_propose_action"
ON public.actions
FOR INSERT
TO anon
WITH CHECK (
    platform_id = '219dab14-b1e2-4594-834e-e09dd0930b2a'
    AND is_approved = false
);
