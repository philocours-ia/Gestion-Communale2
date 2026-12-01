# SYGEC-IA • OMNIA

SYGEC-IA réunit trois espaces métier autour d'une intelligence centrale :

- **OMNIA** — accueil, orientation et coordination des demandes.
- **MIORA** — gestion des collectivités territoriales décentralisées (CTD) à Madagascar.
- **FELIX** — enseignement, cours et suivi pédagogique exclusivement pour Terminale T12 L, T12 S et T12 OSE.
- **MIA** — accompagnement des demandes relatives aux actes de naissance : copie conforme/renouvellement, préparation d'un nouvel acte et transcription préparatoire d'un jugement supplétif.

La philosophie et les autres disciplines scolaires relèvent de FELIX, pas de MIA. Les compétences mathématiques et de philosophie T12 sont intégrées dans le profil pédagogique FELIX. Les autres disciplines affichées dans l'Académie restent en préparation tant que leurs ressources et tests ne sont pas achevés.

## Organisation du code

- Instructions et modules de compétences : `lib/agents/expertise-modules.ts`.
- Configuration des moteurs et modèles : `lib/agents/conversation-engines.ts`.
- API conversationnelle : `app/api/chat/route.ts`.
- Contrôle de santé des intégrations : `app/api/health/route.ts`.
- Espace métier MIORA : `components/miora/miora-workspace.tsx`.
- Espace pédagogique FELIX : `components/felix/felix-workspace.tsx`.
- Accueil public : `components/home/omnia-home.tsx`.
- Orchestration des espaces connectés : `app/workspace/workspace-client.tsx`.

## Données et bibliothèque documentaire

L'application réutilise le projet Supabase de l'ancienne application MIA comme backend. La bibliothèque documentaire y conserve les sources, extraits, références et statuts de vérification. Le nombre de sources mentionné dans les anciens documents est un instantané daté de l'intégration, et non une garantie du nombre actuel.

Les références juridiques doivent être vérifiées dans leur version intégrale, avec leurs éventuels textes modificatifs et leur applicabilité à la catégorie de CTD concernée. Les extraits indexés ne remplacent pas les textes officiels complets.

Les sources recensées au moment de l'intégration comprenaient notamment :
1. Arrêté PCOP CTD n°20.765/2007/MFB/CSC/07.
2. Décret n°2015-959 relatif à la gestion budgétaire et financière des CTD.
3. Décret n°2018-162 relatif aux avantages et indemnités des responsables communaux.
4. Décret n°2018-427 modificatif.
5. Loi n°2018-027 relative à l'état civil.
6. Loi n°2026-001 sur l'enregistrement dérogatoire des naissances pendant l'enrôlement biométrique de masse.
7. Loi organique n°2014-018 relative aux CTD.
8. Manuel de procédures administratives à l'usage des Communes.
9. Manuel de procédures budgétaires CR1, Communes urbaines et Régions.
10. Manuel de procédures budgétaires CR2.
11. Manuel de procédures comptables CR2.
12. Annonce relative au Manuel national de l'état civil, dont la version et la diffusion doivent être confirmées.

Les statuts `historical_reference`, `amended`, `scope_limited` et `needs_review` doivent rester visibles : aucune référence ne doit être présentée comme actuellement applicable à toutes les communes sans vérification.

## Limites fonctionnelles à connaître

### MIORA
Les formulaires métier sont actuellement un espace de préparation. Les brouillons sont enregistrés dans le navigateur de l'utilisateur, sur cet appareil ; ils ne sont pas synchronisés avec Supabase ni chiffrés au niveau applicatif. Utiliser uniquement des données fictives dans cette version. Exporter régulièrement les brouillons. Le prototype historique `/gestion-communale.html` reste accessible séparément et ne partage pas ses données avec MIORA.

Les formulaires ne constituent pas encore un moteur comptable réglementaire complet. Les calculs normatifs, nomenclatures contrôlées, données de référence, maquettes ministérielles et impressions officielles doivent encore être développés et testés.

### FELIX
Les parcours autorisés sont exclusivement Terminale T12 L, T12 S et T12 OSE. Les inscriptions et paiements numériques ne remplacent pas une inscription scolaire officielle. Un justificatif MVola déposé doit être vérifié par un gestionnaire habilité avant validation du paiement et émission du ticket. Les activités et notes internes ne sont pas des résultats scolaires officiels.

Les contenus des programmes doivent être datés et comparés aux PE/RAPE applicables à l'année scolaire concernée. Une édition ancienne ne doit pas être présentée comme celle de l'année courante sans vérification.

### MIA
MIA accompagne uniquement les démarches liées aux actes de naissance dans la version actuelle. Les actes de mariage, décès et adoption ne sont pas couverts par le parcours MIA intégré. Les actes produits sont des projets : l'IA ne délivre, ne numérote, ne signe, n'authentifie et ne valide aucun acte officiel. Ces opérations restent réservées à l'officier d'état civil habilité.

### Historique des conversations
Les messages sont conservés en mémoire dans l'interface pendant la session ouverte et lors des changements d'assistant dans cette session. L'enregistrement persistant dans les tables `conversations` et `messages` n'est pas encore raccordé à l'API de chat. Après déconnexion ou rechargement, l'historique peut donc être perdu.

## Supabase et sécurité

Les tables publiques actuelles ont RLS activé. Les politiques des profils, documents, brouillons, cours, inscriptions, paiements, tickets et ressources pédagogiques encadrent les accès selon l'utilisateur ou le rôle autorisé. Les buckets `mia-documents` et `felix-payment-proofs` sont privés.

Les clés secrètes ne doivent jamais être placées dans GitHub, dans une variable `NEXT_PUBLIC_*`, dans le navigateur ou dans les messages. Ne pas utiliser de données personnelles réelles dans les brouillons MIORA tant que leur synchronisation et leur protection applicative ne sont pas finalisées.

Le contrôle Supabase a signalé que la protection des mots de passe compromis est désactivée. Elle doit être activée dans les paramètres Auth du projet Supabase par son responsable.

## Moteur conversationnel

Le code utilise l'API Interactions de Gemini Developer API via le SDK `@google/genai`; le client utilise le point d’accès standard de Google AI Studio (et non Vertex/Agent Platform). Le modèle Gemini par défaut est `gemini-4-hydrogen`; `gemini-4-carbon` est également autorisé dans le code. La variable serveur secrète `GOOGLE_API_KEY` doit contenir une clé API valide issue du compte Google AI Studio pour que les assistants puissent répondre. Les capacités natives sont activées à la demande : Google Search pour la recherche et les informations actuelles, URL Context pour lire une adresse web fournie, Code Execution pour les calculs non triviaux. La recherche documentaire Supabase applique un périmètre de sources adapté à MIA, MIORA et FELIX. Tant que la clé n’est pas valide ou que le quota du fournisseur est indisponible, `/api/health` ou l’API de chat signalent l’intégration en attente ou en erreur.

OpenAI est disponible comme fournisseur alternatif dans le code, mais n'est pas activé par défaut. L'identifiant `OPENAI_PROJECT_ID` n'est pas une clé API. L'utilisation d'une API externe peut entraîner une facturation distincte ; la création du compte API, les clés et les plafonds de dépenses doivent être gérés par un parent/tuteur ou un responsable autorisé.

Variables principales :
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_JWKS_URL`
- `MIA_PROVIDER`
- `MIA_MODEL`
- `GOOGLE_API_KEY` (secret serveur Gemini)
- `OPENAI_API_KEY` (secret serveur facultatif)
- `OPENAI_PROJECT_ID` (identifiant de projet, non secret)

## Déploiement

Le projet est déployé sur Vercel depuis la branche principale du dépôt `philocours-ia/Gestion-Communale2`. Après chaque modification, vérifier la compilation, le résultat du déploiement et les réponses de `/api/health`, puis tester les trois parcours métier dans le navigateur.

Le domaine de production doit être autorisé dans Supabase Auth comme Site URL et dans les URL de redirection pour `/auth/callback`.

## Documents d'historique

Les fichiers de `docs/MIA/` retracent l'intégration initiale de MIA et MIORA. Ils peuvent contenir des noms ou périmètres historiques : l'architecture actuelle décrite dans ce README et les profils actifs dans `lib/agents/expertise-modules.ts` prévalent.

Le dépôt source MIA d'origine est conservé séparément : `https://github.com/philocours-ia/MIA`.
