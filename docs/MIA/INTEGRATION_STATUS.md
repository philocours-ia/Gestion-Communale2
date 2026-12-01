# État actuel de l'intégration OMNIA

Dernière mise à jour : 1er décembre 2026.

> Ce document remplace les anciennes descriptions de rôles. Les mentions « MIA philosophie », « MIORA Maths » et autres répartitions antérieures correspondent à l'architecture historique de la migration et ne décrivent plus les assistants actifs.

## Architecture active

- **OMNIA** : accueil, orientation et coordination.
- **MIORA** : gestion communale et des collectivités territoriales décentralisées (CTD).
- **FELIX** : enseignement et suivi pédagogique, exclusivement Terminale T12 L, T12 S et T12 OSE. Les compétences scolaires de mathématiques et de philosophie sont rattachées à FELIX.
- **MIA** : accompagnement des demandes et préparation des projets d'actes de naissance. Les actes de mariage, décès et adoption ne sont pas couverts par le parcours actuellement intégré.

Les fonctions de recherche, bibliothèque, rédaction documentaire, finances de plateforme et historique constituent des espaces secondaires. Elles ne doivent pas être présentées comme des services opérationnels lorsqu'elles ne sont pas encore raccordées à leurs données ou interfaces réelles.

## Socle technique

- Application Next.js App Router.
- Authentification Supabase et sessions protégées.
- Vérification du JWT côté serveur pour l'API de conversation.
- Politiques RLS activées sur les 16 tables du schéma public contrôlées lors de l'audit.
- Buckets privés `mia-documents` et `felix-payment-proofs`.
- Bibliothèque documentaire partagée dans Supabase.
- API de chat avec profils et instructions spécifiques aux assistants.
- Contrôle `/api/health` distinguant désormais état opérationnel et intégrations en attente.

## Limites connues

- Les brouillons métier MIORA sont conservés dans le navigateur sur l'appareil courant ; ils ne sont pas synchronisés avec Supabase.
- L'interface HTML historique `/gestion-communale.html` reste séparée et ne synchronise pas ses données avec MIORA.
- L'historique de conversation n'est pas encore persisté dans les tables `conversations` et `messages`. Les messages ne sont disponibles que pendant la session en cours.
- Les formulaires MIORA sont des outils de préparation et ne constituent pas encore un moteur comptable réglementaire complet.
- Les projets d'actes de naissance nécessitent toujours la vérification et la validation d'un officier d'état civil habilité.
- Les contenus FELIX doivent être confrontés aux PE/RAPE et calendriers officiels correspondant à l'année scolaire concernée. Les ressources anciennes ne doivent pas être présentées comme la version en vigueur sans vérification.
- Les disciplines T12 marquées « À préparer » dans l'Académie ne sont pas des modules finalisés.

## Configuration hors Git

- L'API Gemini nécessite la variable secrète serveur `GOOGLE_API_KEY` dans Vercel.
- Le modèle Gemini par défaut du code est `gemini-4-hydrogen`; `gemini-4-carbon` est également autorisé.
- OpenAI reste une alternative facultative. `OPENAI_PROJECT_ID` seul ne permet pas d'appeler l'API : une clé API secrète serait nécessaire pour activer ce fournisseur.
- La protection des mots de passe compromis est désactivée dans Supabase Auth et doit être activée par le responsable du projet.

## Notes historiques

La conservation du dépôt source MIA, la migration initiale des formulaires MIORA, la bibliothèque documentaire et les premiers écrans restent retracés dans les documents d'archive de `docs/MIA/`. Ces documents historiques ne prévalent pas sur les profils actifs et le présent état.
