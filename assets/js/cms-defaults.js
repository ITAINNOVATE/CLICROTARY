// ============================================================
// CLIC Rotary Bénin — CMS Defaults & Shared Helpers
// Centralise le contenu par défaut de TOUTES les pages du site
// afin qu'il soit entièrement éditable depuis l'espace Admin.
// ============================================================

(function (global) {
    const PLATFORM_ID = '219dab14-b1e2-4594-834e-e09dd0930b2a';
    const CMS_CATEGORY = '__cms_page__';

    const CLIC_CMS_PAGES_META = [
        { key: 'global',     label: 'Paramètres Globaux', icon: 'fa-sliders-h',        url: 'index.html',                desc: 'Logo, coordonnées officielles, WhatsApp, email, réseaux sociaux et pied de page.' },
        { key: 'accueil',    label: 'Page Accueil',       icon: 'fa-home',             url: 'index.html',                desc: 'Bannière principale, Qui sommes-nous, Mot de la Présidente (extrait), Chiffres clés, 8 Causes et appels à l\'action.' },
        { key: 'le_clic',    label: 'Page Le CLIC',       icon: 'fa-landmark',         url: 'le-clic.html',              desc: 'En-tête, Mot complet de la Présidente, Mission & Vision, Leadership National (Gouverneurs & AG), Organisation, Bureau Exécutif et District.' },
        { key: 'clubs',      label: 'Page Les Clubs',     icon: 'fa-users',            url: 'clubs.html',                desc: 'Bannière, introduction et appel à l\'action de l\'annuaire des clubs.' },
        { key: 'actions',    label: 'Page Actions',       icon: 'fa-hand-holding-heart', url: 'actions.html',            desc: 'Bannière et textes des pages Actions & Projets et Proposer une action.' },
        { key: 'actualites', label: 'Page Actualités',    icon: 'fa-newspaper',        url: 'actualites.html',           desc: 'Bannière et bloc réseaux sociaux de la page Actualités.' },
        { key: 'rotary',     label: 'Page Le Rotary',     icon: 'fa-globe',            url: 'rotary-international.html', desc: 'Bannière, Présentation, Mission, Rotaract, Interact, 5 Valeurs, Critère des 4 Questions, Axes prioritaires et Fondation Rotary.' },
        { key: 'rejoindre',  label: 'Page Rejoindre',     icon: 'fa-user-plus',        url: 'nous-rejoindre.html',       desc: 'En-tête, texte d\'invitation, message de confirmation et mentions du formulaire.' }
    ];

    const CLIC_CMS_DEFAULTS = {
        global: {
            site_name: 'CLIC Rotary Bénin',
            slogan: 'Unir pour servir.',
            logo: 'assets/images/logo.webp',
            email: 'contact@clicrotarybenin.org',
            whatsapp_display: '00229 0196154015',
            whatsapp_number: '2290196154015',
            phone_display: '00229 01 96 15 40 15',
            phone_href: '002290196154015',
            facebook_url: '#',
            instagram_url: '#',
            linkedin_url: '#',
            twitter_url: '#',
            copyright_year: '2026'
        },

        accueil: {
            hero_title: 'CLIC Rotary Bénin',
            hero_subtitle: 'Comité de Liaison Inter Clubs du Rotary au Bénin',
            hero_description: 'Unir les clubs Rotary, Rotaract et Interact du Bénin pour amplifier notre impact au service des communautés locales.',
            hero_image: 'assets/images/header_accueil.webp',
            hero_btn1_text: 'Découvrir le CLIC',
            hero_btn1_url: 'le-clic.html',
            hero_btn2_text: 'Voir les clubs',
            hero_btn2_url: 'clubs.html',

            about_title: 'Qui sommes-nous ?',
            about_text: 'Le Comité de Liaison Inter Clubs (CLIC) Rotary Bénin est un cadre de concertation et de collaboration entre les Rotary clubs du Bénin.\nIl œuvre pour le renforcement de la synergie interclubs, la coordination des actions communes et la promotion des valeurs du Rotary International.',

            president_title: 'Mot de la Présidente',
            president_quote: '"Chers Rotariens, chers partenaires, chers visiteurs,\n\nJe vous souhaite à toutes et à tous une excellente année rotarienne 2026-2027, pleine de succès et d\'impact !\n\nC’est avec un profond sentiment de responsabilité et d’engagement que je vous souhaite la bienvenue sur la plateforme officielle du Comité de Liaison Inter Clubs (CLIC) du Rotary Bénin.\nLe CLIC est né d’une conviction forte : l’union de nos clubs est une force..."',
            president_name: 'Bignon Princia HOUNKANRIN',
            president_role: 'Présidente du CLIC – Rotary Bénin',
            president_photo: 'assets/images/princia.webp',
            president_btn_text: 'Lire le mot de la Présidente',

            stats: [
                { target: 50, pad: false, label: 'Clubs' },
                { target: 7, pad: true, label: 'Villes couvertes' },
                { target: 50, pad: false, label: 'Actions par an' },
                { target: 800, pad: false, label: 'Rotariens engagés' }
            ],

            causes_title: 'Nos causes',
            causes: [
                {
                    title: 'Promotion de la Paix',
                    icon: 'fas fa-dove',
                    image: 'assets/images/causes/peace.webp',
                    description: 'Le Rotary agit pour prévenir les conflits, encourager le dialogue et bâtir une paix durable au sein des communautés et entre les nations.',
                    accent: false
                },
                {
                    title: 'Lutte contre les maladies',
                    icon: 'fas fa-heartbeat',
                    image: 'assets/images/causes/disease.webp',
                    description: 'Nous soutenons la prévention, le traitement et le renforcement des systèmes de santé pour réduire les maladies et sauver des vies.',
                    accent: false
                },
                {
                    title: "Accès à l'eau, à l'assainissement et à l'hygiène",
                    icon: 'fas fa-water',
                    image: 'assets/images/causes/water.webp',
                    description: "Le Rotary œuvre pour garantir à tous l'accès à une eau potable sûre, à l'assainissement et à de bonnes pratiques d'hygiène.",
                    accent: false
                },
                {
                    title: "Santé de la mère et de l'enfant",
                    icon: 'fas fa-baby',
                    image: 'assets/images/causes/maternal_health.webp',
                    description: "Nous protégeons les mères et les enfants en améliorant l'accès aux soins, à la nutrition et à des services de santé de qualité.",
                    accent: false
                },
                {
                    title: 'Éducation de base et alphabétisation',
                    icon: 'fas fa-book-reader',
                    image: 'assets/images/causes/education.webp',
                    description: 'Le Rotary soutient l’éducation pour tous, renforce l’alphabétisation et accompagne les apprenants vers un avenir meilleur.',
                    accent: false
                },
                {
                    title: 'Développement économique et local',
                    icon: 'fas fa-hand-holding-usd',
                    image: 'assets/images/causes/economy.webp',
                    description: "Nous favorisons l'autonomisation des communautés par l'entrepreneuriat, l'emploi et des initiatives économiques durables.",
                    accent: false
                },
                {
                    title: 'Protection de l’environnement',
                    icon: 'fas fa-tree',
                    image: 'assets/images/causes/environment.webp',
                    description: 'Le Rotary s’engage à préserver la planète à travers des actions concrètes contre le changement climatique et pour la protection des ressources naturelles.',
                    accent: false
                },
                {
                    title: 'En finir avec la Polio',
                    icon: 'fas fa-virus-slash',
                    image: 'assets/images/causes/polio.webp',
                    description: 'Le Rotary mène un combat historique pour éradiquer définitivement la poliomyélite et offrir à chaque enfant un avenir sans cette maladie.',
                    accent: true
                }
            ],

            ri_title: 'Le Rotary International',
            ri_text: 'Le Rotary International est un réseau mondial de leaders engagés dans le service à autrui, la promotion de la paix et le développement durable des communautés.',
            ri_btn_text: 'En savoir plus sur le Rotary',

            news_title: 'Notre Actualité',
            news_subtitle: "Découvrez l'actualité des Clubs du Bénin",
            news_btn_text: "Lire l'actualité",

            cta_title: 'Envie de rejoindre un club Rotary ?',
            cta_text: 'Découvrez les clubs Rotary près de chez vous et engagez-vous au service de votre communauté.',
            cta_btn_text: 'Trouver un club'
        },

        le_clic: {
            header_title: 'Le CLIC',
            header_subtitle: 'Comité de Liaison Inter Clubs du Rotary au Bénin',
            header_tagline: 'Coordination – Coopération – Impact des clubs Rotary au Bénin',
            header_bg_image: 'assets/images/header_le-clic.webp',
            header_map_image: 'assets/images/benin_rotary_map.webp',

            about_title: 'Qui sommes-nous ?',
            about_text: 'Le Comité de Liaison Inter Clubs (CLIC) Rotary Bénin est un cadre national de concertation qui réunit les clubs Rotary du Bénin. Il a pour vocation de renforcer la coopération interclubs, d’harmoniser les initiatives communes et de porter des actions à fort impact au service des communautés, conformément aux valeurs du Rotary International.',

            president_photo: 'assets/images/princia.webp',
            president_name: 'Bignon Princia HOUNKANRIN',
            president_role: 'Présidente du CLIC\nRotary Bénin',
            president_section_title: 'Le Mot de la Présidente',
            president_message_html: `<p style="margin-bottom: 1rem;"><strong>Chers Rotariens, chers partenaires, chers visiteurs,</strong></p>
<p style="margin-bottom: 1rem; color: var(--color-rotary-blue); font-weight: 500;">Je vous souhaite à toutes et à tous une excellente année rotarienne 2026-2027, pleine de succès et d'impact !</p>
<p style="margin-bottom: 1rem;">C’est avec un profond sentiment de responsabilité et d’engagement que je vous souhaite la bienvenue sur la plateforme officielle du Comité de Liaison Inter Clubs (CLIC) du Rotary Bénin.</p>
<p style="margin-bottom: 1rem;">Le CLIC est né d’une conviction forte : l’union de nos clubs est une force. Dans un monde où les défis sociaux, sanitaires et économiques sont de plus en plus complexes, il devient essentiel de dépasser les actions isolées pour construire une dynamique collective, coordonnée et solidaire.</p>
<p style="margin-bottom: 1rem;">À travers le CLIC, nous avons voulu créer un espace de dialogue permanent, de concertation et de collaboration, permettant aux clubs du Rotary Bénin de partager leurs expériences, de mutualiser leurs ressources et de concevoir des projets interclubs à fort impact au service de nos communautés.</p>
<p style="margin-bottom: 1rem;">Notre ambition est claire : renforcer la cohésion entre les clubs, améliorer la lisibilité de nos actions et accroître le rayonnement du Rotary Bénin, tout en restant fidèles à nos valeurs fondamentales de service, d’amitié, d’intégrité et de leadership.</p>
<p style="margin-bottom: 1rem;">Je tiens à saluer l’engagement de l’ensemble des clubs, des responsables rotariens et des partenaires qui œuvrent chaque jour pour faire du CLIC un véritable levier stratégique au service de l’efficacité rotarienne. Ensemble, continuons à bâtir des ponts entre nos clubs, à innover dans nos approches et à servir avec passion et impact.</p>
<p style="margin-bottom: 1rem;">Unis dans l’action, plus forts dans le service.</p>`,
            president_signature: 'Amitiés rotariennes.',

            mission_title: 'Mission',
            mission_text: 'Fédérer les clubs Rotary du Bénin autour d’actions concertées, renforcer la synergie interclubs et contribuer efficacement au développement social, sanitaire et économique des communautés.',
            vision_title: 'Vision',
            vision_text: 'Être un cadre de référence national pour la coordination des actions Rotary au Bénin, reconnu pour son leadership collaboratif, son impact durable et son alignement avec les orientations du Rotary International.',

            leadership_title: 'Le Leadership National du Bénin',
            governors_title: 'Les Gouverneurs',
            governors: [
                { name: 'Stanislas HACHEME', title: 'Gouverneur du District 9103', photo: 'assets/images/leadership/dge_stanislas_hacheme.webp' },
                { name: 'Hermann AMADOTO', title: 'District Gouverneur Élu (DGE)', photo: 'assets/images/leadership/Hermannamadoto.webp' },
                { name: 'Adam ILLO', title: 'District Gouverneur Nommé (DGN)', photo: 'assets/images/leadership/ADAM_ILLO.webp' },
                { name: 'Maryse Kalé ADOTEVI', title: 'Immediate Past District Governor (IPDG)', photo: 'assets/images/leadership/dg_maryse_kale_adotevi.webp' },
                { name: 'Spéro HOUNKPE', title: 'Past District Governor (PDG)', photo: 'assets/images/leadership/ipdg_spero_hounkpe.webp' },
                { name: 'Rufine LIMA QUENUM', title: 'Past District Governor (PDG)', photo: 'assets/images/leadership/pdg_rufine_lima_quenum.webp' },
                { name: 'Dorothée GOUNON', title: 'Past District Governor (PDG)', photo: 'assets/images/leadership/pdg_dorothee_gounon.webp' },
                { name: 'Salifou BOURAÏMA', title: 'Past District Governor (PDG)', photo: 'assets/images/leadership/pdg_salifou_bouraima.webp' }
            ],
            ag_title: 'Assistants Gouverneurs (AG)',
            assistant_governors: [
                { name: 'Polycarpe AGONGLO', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/POLYCARPE_AGONGLO.webp' },
                { name: 'Harry J. VIDEROT', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/HARRY_J_VIDEROT.webp' },
                { name: 'Issiaka KOUKOUI', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/ISSIAKA_KOUKOUI.webp' },
                { name: 'Michaela MEDENOU Y.', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/ag_michaela_medenou.webp' },
                { name: 'Aristide BONOU', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/ag_aristide_bonou.webp' },
                { name: 'Prisca GANMANVO', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/ag_prisca_ganmanvo.webp' },
                { name: 'Vincent MEGBLETO', title: 'Assistant Gouverneur', photo: 'assets/images/leadership/ag_vincent_megbleto.webp' }
            ],

            org_title: 'Organisation',
            org_intro: "L'Association CLIC Rotary Bénin est administrée par les organes suivants :",
            organs_title: "Organes d'Administration",
            organs: [
                { name: 'Assemblée Générale', icon: 'fas fa-users' },
                { name: 'La Présidence', icon: 'fas fa-user-tie' },
                { name: 'Secrétariat Permanent', icon: 'fas fa-briefcase' },
                { name: 'Comité Technique', icon: 'fas fa-cogs' },
                { name: 'Commissariat aux Comptes', icon: 'fas fa-calculator' }
            ],
            bureau_title: 'Bureau Exécutif',
            executive_bureau: [
                { title: 'Présidence Rotative', duration: 'Durée : 2 mois', icon: 'fas fa-sync-alt' },
                { title: 'Secrétariat Permanent', duration: 'Durée : 1 an', icon: 'fas fa-file-alt' },
                { title: 'Comité Technique', duration: 'Durée : 1 an', icon: 'fas fa-tools' }
            ],
            audit_title: 'Commissaire aux Comptes',
            audit_text: "Nommé ponctuellement par l'Assemblée Générale",

            functioning_title: 'Fonctionnement',
            functioning_items: [
                { icon: 'fas fa-calendar-alt', label: 'Réunions mensuelles :', text: 'Tous les premiers mercredis de chaque mois' },
                { icon: 'fas fa-user-tie', label: 'Direction :', text: 'Assurée par le Président du bimestre en cours' },
                { icon: 'fas fa-check', label: '', text: 'Concertation entre les clubs membres' },
                { icon: 'fas fa-check', label: '', text: 'Planification et suivi des actions interclubs' },
                { icon: 'fas fa-check', label: '', text: 'Communication et reporting' }
            ],
            ri_link_title: 'Lien avec le Rotary International',
            ri_link_text: 'Le CLIC Rotary Bénin agit dans le respect des principes, valeurs et orientations du Rotary International, dont il relaie les priorités au niveau national, en collaboration avec les clubs et le district.',
            district_label: 'District 9103',
            district_text: 'Bénin, Togo et Niger',
            district_btn_text: 'Visiter le site du District 9103',
            district_btn_url: 'https://rotary9103.org/'
        },

        clubs: {
            header_title: 'Unis pour servir le Bénin',
            header_subtitle: 'Rotary, Rotaract et Interact engagés pour l’impact social durable',
            header_bg_image: 'assets/images/header_clubs.webp',
            intro_text: 'Le Rotary au Bénin est animé par un réseau de clubs engagés au service des communautés. Répartis dans plusieurs villes du pays, les clubs Rotary, Rotaract et Interact rassemblent des femmes et des hommes unis par les valeurs de service, d’éthique et de leadership.',
            cta_title: 'Vous souhaitez rejoindre un club ?',
            cta_btn1_text: 'Contacter le CLIC',
            cta_btn2_text: 'Trouver un club près de moi'
        },

        actions: {
            header_title: 'Actions & Projets',
            header_description: 'Au Bénin, les clubs Rotary, Rotaract et Interact agissent chaque jour pour répondre aux besoins des communautés. Par des actions concrètes et durables, ils transforment l’engagement en impact au service du développement local.',
            header_bg_image: 'assets/images/header_actions.webp',
            cta_title: 'Votre club mène une action ?',
            cta_text: "Partagez vos projets pour valoriser l'impact du Rotary au Bénin.",
            cta_btn_text: 'Proposer une action',
            propose_title: 'Proposer une Action',
            propose_description: 'Remplissez ce formulaire pour soumettre une action de votre club. Après validation par le CLIC, elle sera publiée sur le site.'
        },

        actualites: {
            header_title: 'Actualités & Événements',
            header_description: 'Les clubs Rotary du Bénin partagent ici leurs actualités, événements et moments forts. Cette rubrique met en lumière la vie des clubs et l’impact de leurs actions au quotidien.',
            header_bg_image: 'assets/images/header_actualites.webp',
            cta_title: 'Restez connectés !',
            cta_text: "Suivez-nous sur les réseaux sociaux pour ne rien manquer de l'actualité du Rotary au Bénin."
        },

        rotary: {
            header_title: 'ROTARY',
            header_subtitle1: 'Une organisation mondiale de leaders bénévoles.',
            header_subtitle2: "Engagés pour promouvoir l'éthique, la paix et le développement durable à travers le service.",
            header_bg_image: 'assets/images/header_rotary.webp',

            intro_title: 'Qu’est-ce que le Rotary International ?',
            intro_text: 'Le Rotary International est une organisation mondiale de leaders bénévoles engagés au service des communautés. Présent dans plus de 200 pays, le Rotary rassemble des professionnels et décideurs qui mettent leurs compétences, leur temps et leurs ressources au service du bien commun.',
            mission_title: 'Notre mission',
            mission_text: 'Nous nous mettons au service des autres, et nous faisons la promotion de l’intégrité, de la compréhension mutuelle, de la bonne volonté et de la paix au travers de notre réseau de professionnels et de leaders.',

            rotaract_title: 'Le Rotaract',
            rotaract_lead: 'Un programme du Rotary International destiné aux jeunes adultes de 18 à 30 ans.',
            rotaract_p2: 'Il offre un cadre d’engagement favorisant le leadership, le service communautaire et le développement professionnel, tout en renforçant l’amitié et l’ouverture internationale.',
            rotaract_p3: 'Les clubs Rotaract mènent des actions sociales, humanitaires et professionnelles, souvent en collaboration avec les clubs Rotary parrains.',

            interact_title: 'L’Interact',
            interact_lead: 'Un programme du Rotary International destiné aux jeunes de 12 à 18 ans.',
            interact_p2: 'Il vise à encourager le sens du service, la citoyenneté, le leadership et le respect des valeurs éthiques dès le plus jeune âge.',
            interact_p3: 'Les clubs Interact permettent aux jeunes de s’impliquer dans des projets communautaires, culturels et éducatifs, tout en développant l’esprit d’équipe et la responsabilité.',

            values_title: 'Valeurs fondamentales',
            values: ['Service à autrui', 'Intégrité', 'Camaraderie', 'Diversité', 'Leadership'],
            values_text: 'Les 5 valeurs du Rotary guident les priorités et les actions de nos membres. Ces valeurs constituent un des éléments les plus important dans toute réflexion stratégique car elles déterminent la direction future de notre organisation.',

            four_way_title: 'LE CRITÈRE DES 4 QUESTIONS',
            four_way_intro: 'Profondément attachés au respect de valeurs humanistes le Rotarien ne se contente pas d’afficher des principes. Il soumet en permanence toute action à un questionnement pour s’assurer de leur pertinence.',
            four_way_questions: [
                'Est-ce vrai ?',
                'Est-ce juste ?',
                'Est-ce source de bonne volonté et d’amitié ?',
                'Est-ce équitable et bénéfique pour chacun ?'
            ],

            axes_title: 'Axes d’intervention prioritaires',
            axes: [
                'Construction de la Paix et Prévention des conflits',
                'Prévention et Traitement des maladies',
                'Eau, Assainissement et Hygiène',
                'Santé des mères et des enfants',
                'Alphabétisation et éducation de base',
                'Développement économique local',
                'Environnement'
            ],

            foundation_title: 'Notre Fondation',
            foundation_text: "La Fondation Rotary transforme vos dons en actions durables qui changent le quotidien de milliers de personnes aussi bien près de vous qu'à l'autre bout du monde. Depuis sa création il y a plus de 100 ans, la Fondation a investi plus de 4 milliards de dollars dans des actions transformatrices et pérennes.",
            foundation_impacts: [
                { amount: '3 $', text: 'un enfant protégé contre la polio' },
                { amount: '50 $', text: 'entretien d’un filtre à eau potable' },
                { amount: '200 $', text: 'remplacement de bétail après une catastrophe naturelle' }
            ],
            foundation_donate_text: 'Faire un Don',
            foundation_donate_url: 'https://my.rotary.org/fr/donate',
            foundation_site_text: 'Site Officiel',
            foundation_site_url: 'https://www.rotary.org/'
        },

        rejoindre: {
            header_title: 'Rejoindre le Rotary au Bénin',
            header_subtitle: 'Vous souhaitez rejoindre un club Rotary, Rotaract ou Interact, ou simplement en savoir plus ?\nRemplissez ce formulaire et nous vous recontacterons rapidement.',
            success_title: 'Merci pour votre intérêt pour le Rotary.',
            success_text: 'Votre demande a bien été reçue. Un club proche de vous vous contactera prochainement.',
            submit_btn_text: 'Envoyer ma demande',
            privacy_note: 'Vos informations sont traitées de manière confidentielle.',
            bottom_text: "Vous avez des questions ? Consultez notre page d'information sur le Rotary.",
            bottom_btn_text: 'En savoir plus sur le Rotary'
        }
    };

    // Deep clone helper
    function cloneDeep(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    // Merge saved overrides onto defaults (arrays are replaced wholesale so deletions persist!)
    function mergePageData(pageKey, savedObj) {
        const base = cloneDeep(CLIC_CMS_DEFAULTS[pageKey] || {});
        if (!savedObj || typeof savedObj !== 'object') return base;
        for (const k of Object.keys(savedObj)) {
            if (savedObj[k] !== undefined && savedObj[k] !== null) {
                base[k] = savedObj[k];
            }
        }
        return base;
    }

    // Read all CMS pages from Supabase (returns map: { pageKey: { rowId, data, updatedAt } })
    async function loadAllCmsPages(supabaseClient) {
        const result = {};
        for (const meta of CLIC_CMS_PAGES_META) {
            result[meta.key] = {
                rowId: null,
                data: cloneDeep(CLIC_CMS_DEFAULTS[meta.key]),
                updatedAt: null
            };
        }
        if (!supabaseClient) return result;
        try {
            const { data, error } = await supabaseClient
                .from('news')
                .select('id, club, content, updated_at')
                .eq('platform_id', PLATFORM_ID)
                .eq('category', CMS_CATEGORY);

            if (!error && Array.isArray(data)) {
                for (const row of data) {
                    const key = row.club;
                    if (key && CLIC_CMS_DEFAULTS[key]) {
                        try {
                            const parsed = JSON.parse(row.content || '{}');
                            result[key] = {
                                rowId: row.id,
                                data: mergePageData(key, parsed),
                                updatedAt: row.updated_at || null
                            };
                        } catch (e) {
                            console.warn('[CMS] Invalid JSON for page:', key, e);
                        }
                    }
                }
            }
        } catch (err) {
            console.warn('[CMS] Error loading pages:', err);
        }
        return result;
    }

    // Save a single CMS page to Supabase (insert or update)
    async function saveCmsPage(supabaseClient, pageKey, pageData) {
        if (!supabaseClient) throw new Error('Client Supabase non initialisé');
        const meta = CLIC_CMS_PAGES_META.find(m => m.key === pageKey);
        const payload = {
            platform_id: PLATFORM_ID,
            title: `[CMS] ${meta ? meta.label : pageKey}`,
            category: CMS_CATEGORY,
            date: new Date().toISOString().split('T')[0],
            club: pageKey,
            image: '',
            summary: meta ? meta.desc : '',
            content: JSON.stringify(pageData)
        };

        // Check if row exists
        const { data: existing, error: fetchErr } = await supabaseClient
            .from('news')
            .select('id')
            .eq('platform_id', PLATFORM_ID)
            .eq('category', CMS_CATEGORY)
            .eq('club', pageKey)
            .limit(1);

        if (fetchErr) throw fetchErr;

        if (existing && existing.length > 0) {
            const { error } = await supabaseClient
                .from('news')
                .update(payload)
                .eq('id', existing[0].id);
            if (error) throw error;
            try { localStorage.setItem('clic_cms_bust', String(Date.now())); } catch (_) {}
            return existing[0].id;
        } else {
            const { data: inserted, error } = await supabaseClient
                .from('news')
                .insert([payload])
                .select('id')
                .single();
            if (error) throw error;
            try { localStorage.setItem('clic_cms_bust', String(Date.now())); } catch (_) {}
            return inserted ? inserted.id : null;
        }
    }

    // Reset a CMS page back to default values
    async function resetCmsPage(supabaseClient, pageKey) {
        const def = cloneDeep(CLIC_CMS_DEFAULTS[pageKey]);
        await saveCmsPage(supabaseClient, pageKey, def);
        return def;
    }

    // Convert an uploaded File to an optimized WebP Blob + DataURL via Canvas
    function fileToWebP(file, maxWidth = 1400, quality = 0.82) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const img = new Image();
                img.onload = () => {
                    let w = img.width;
                    let h = img.height;
                    if (w > maxWidth) {
                        h = Math.round((h * maxWidth) / w);
                        w = maxWidth;
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    const dataUrl = canvas.toDataURL('image/webp', quality);
                    canvas.toBlob(
                        (blob) => resolve({ blob, dataUrl }),
                        'image/webp',
                        quality
                    );
                };
                img.onerror = () => reject(new Error('Image invalide'));
                img.src = ev.target.result;
            };
            reader.onerror = () => reject(new Error('Impossible de lire le fichier'));
            reader.readAsDataURL(file);
        });
    }

    // Upload image (converted to WebP) to Supabase Storage, with automatic Base64 WebP fallback
    async function uploadCmsImage(supabaseClient, file, folder = 'clic-cms') {
        const { blob, dataUrl } = await fileToWebP(file, 1400, 0.82);
        if (supabaseClient && blob) {
            try {
                const safeName = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.webp`;
                const { error } = await supabaseClient.storage
                    .from('event-images')
                    .upload(safeName, blob, { contentType: 'image/webp', upsert: true });
                if (!error) {
                    const { data: pub } = supabaseClient.storage
                        .from('event-images')
                        .getPublicUrl(safeName);
                    if (pub && pub.publicUrl) return pub.publicUrl;
                }
            } catch (e) {
                console.warn('[CMS] Storage upload fallback to WebP DataURL:', e);
            }
        }
        // Fallback: smaller compressed WebP dataURL so it always persists cleanly in DB
        const small = await fileToWebP(file, 800, 0.75);
        return small.dataUrl || dataUrl;
    }

    global.CLIC_CMS = {
        PLATFORM_ID,
        CMS_CATEGORY,
        PAGES_META: CLIC_CMS_PAGES_META,
        DEFAULTS: CLIC_CMS_DEFAULTS,
        cloneDeep,
        mergePageData,
        loadAllCmsPages,
        saveCmsPage,
        resetCmsPage,
        fileToWebP,
        uploadCmsImage
    };
})(window);
