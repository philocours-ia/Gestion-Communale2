# Intégration Smart Akademia School dans OMNIA

## Décision d'intégration

L'espace pédagogique précédent, qui ne faisait qu'afficher un catalogue de matières T12, est remplacé par la plateforme éducative Smart Akademia School. L'entrée se fait depuis la carte « SMART AKADEMIA SCHOOL » de l'accueil OMNIA et ouvre `/enseignement`.

La plateforme complète est conservée sous `public/smart-akademia/` et affichée dans un iframe same-origin. Un lien « Ouvrir en plein écran » permet aussi d'ouvrir le portail dans un onglet séparé et de faciliter l'installation PWA. Le contrôle de session OMNIA protège la page d'intégration ; Smart Akademia conserve sa propre authentification et ses propres profils.

## Source retenue

- Dépôt source : https://github.com/philocours-ia/smart-akademia-school
- Branche d'application retenue : `fix/role-stabilisation-2026-11-16`
- Commit source : `24aca1c8c96ca8a30f736c63bb2fd81e0384731e`
- Le commit de stabilisation était 23 commits devant `main` au moment de la comparaison et contient les migrations 12 et 14 ainsi que les derniers correctifs des rôles. La branche `main` était en retard et son inventaire ne contenait pas le fichier de migration 12 annoncé par sa documentation.
- Copie source complète versionnée : `integrations/smart-akademia-school/upstream-fix-2026-11-16/`.
- Portail servi par Next/Vercel : `public/smart-akademia/`.

La charte graphique MVola en PDF (18,4 Mo) est conservée comme ressource amont référencée dans `integrations/smart-akademia-school/UPSTREAM_ASSETS.md` ; le transfert GitHub de ce fichier binaire volumineux n'a pas fourni de contenu exploitable. Les autres fichiers de la branche de stabilisation ont été copiés dans le snapshot.

## Fonctionnalités conservées

### Élèves et accès
- Inscription, connexion commune, confirmation e-mail, réinitialisation et changement de mot de passe.
- Profil élève, classe/série, référence de parrainage, état de l'inscription et dossier justificatif.
- Dépôt photo d'identité, preuve du droit annuel d'inscription et identifiant de transaction.
- Portail des élèves en attente ou refusés, consultation du dossier et nouvelle soumission sur le même compte.
- Ouverture du portail élève complet après approbation administrative.
- Ticket d'accès à six chiffres, état de l'abonnement, rappels lorsque l'échéance approche (notamment à 7 jours), progression personnelle et suivi par cours/leçon.

### Parcours scolaires et cours
- Référentiel de contenus PE/RAPE, parcours par classe/série et calendrier de publication.
- Portée des nouvelles inscriptions après migration 12 : Troisième (T9), Terminale L, Terminale S et Terminale OSE.
- Les anciennes valeurs Seconde et Première sont conservées dans les contraintes de base pour les comptes historiques ; elles ne sont pas proposées aux nouvelles inscriptions dans la version stabilisée.
- Aperçu T11 et parcours T12 tels qu'ils sont fournis par le projet. Les cours absents ne sont pas inventés.
- Accueil personnalisé du cours, affichage du nom de l'élève et du/des enseignants affectés, seulement si une affectation approuvée existe.
- Déverrouillage des cours selon le statut d'abonnement et la date de publication.
- Calendrier de mise à disposition des leçons PE/RAPE.
- Suivi des leçons terminées, thèmes et progression.

### Ressources et activités pédagogiques
- Banque de citations philosophiques issue de Boky Citation et des ressources FRP, avec recherche et filtres par thème/auteur.
- Possibilité pour les profils autorisés d'ajouter une citation.
- Bibliothèque philosophique : lexique des concepts, fiches auteurs et textes de référence.
- Exercices, QCM interactifs autocorrigés, sujets de dissertation et commentaires de texte.
- Forum de discussion et débat, sujets proposés par l'administration et commentaires.
- Assistance pédagogique, messagerie élève/enseignant et échanges multi-profils.
- Rubrique « Qui sommes-nous ? ».

### Candidats et professionnels
- Formulaires de candidature pour enseignants, partenaires et promoteurs. Le formulaire enseignant exige désormais l'acceptation explicite des conditions d'adhésion et de la cotisation mensuelle annoncée de 5 000 Ar ; un refus ou l'absence de choix bloque la soumission de la candidature.
- Pièces privées d'identité, diplômes et justificatifs requis selon le rôle.
- Stockage temporaire des preuves dans IndexedDB avant la première session, puis transfert vers les buckets privés Supabase ; IndexedDB n'est pas un coffre chiffré.
- Portail candidat avec suivi du dossier et statut de décision.
- Portail enseignant : affectations, agenda, progression des élèves des séries autorisées (dont les trois meilleurs résultats enregistrés), ressources à déposer, finances, demandes de congé/remplacement/démission et messagerie. Un remplacement doit être effectué par un enseignant approuvé partageant au moins une série de l'affectation.
- Portail partenaire : adhésion, engagements, cotisations, justificatifs, historique, statut du ticket à six chiffres et accès d'audit uniquement si la cotisation est active et le ticket valide.
- Portail promoteur : code/lien de parrainage, élèves référés, commissions, demandes financières et messagerie. Le correctif de résilience garde ces panneaux indépendants : une requête en erreur est signalée sans masquer les autres ; une demande de retrait est désactivée si le solde n'a pas pu être confirmé.
- Contrôle nominatif du compte MVola des candidats professionnels, déclaration de propriété et vérification administrative avant approbation (migrations 13 et 14 de la branche stabilisée). L'administrateur utilise une allowlist dédiée et le parcours source impose un changement de mot de passe initial.

### Administration
- Boîte unifiée de validation des inscriptions élèves, candidatures professionnelles et cotisations partenaires.
- Consultation des dossiers et des justificatifs privés via des URL signées temporaires.
- Décisions protégées par les RPC et les politiques RLS ; un bouton ou un masquage visuel n'est jamais la protection.
- Centre de supervision : effectifs par série, inscriptions, abonnements actifs/expirés, candidatures et paiements en attente, activités, leçons achevées et données financières saisies.
- Gestion des affectations enseignant/matière/séries.
- Validation des abonnements, cotisations, demandes financières et demandes de personnel.
- Enregistrement des journées de travail, rémunération enregistrée, demandes d'avance, ressources enseignants et messagerie administrative.
- Vérification manuelle des coordonnées MVola professionnelles.

### Paiements et règles financières présents dans la branche stabilisée
- Droit annuel d'inscription élève : 2 000 Ar, référence `AKADEMIA_DROIT`, preuve et transaction à contrôler.
- Abonnement cours : 15 000 Ar pour 30 jours ou 145 000 Ar pour l'année scolaire, référence `AKADEMIA` ; preuves et références sont contrôlées. La formule annuelle doit utiliser une vraie date de fin d'année scolaire.
- Partenaire : engagement et cotisation de 100 000 Ar par mois, référence `FINANCEMENT` et preuve privée.
- Promoteur : commission de 1 000 Ar par élève dont l'inscription est approuvée ; demande de retrait à partir de 30 000 Ar.
- Enseignant : 6 000 Ar par journée de travail validée ; avances soumises au seuil et aux décisions prévus dans la base.
- Les transferts MVola/Binance et la vérification des preuves restent des opérations humaines dans la branche stabilisée. La plateforme n'envoie pas automatiquement de fonds et n'interroge pas Merchant Pay dans cette version. Le correctif de portail résilient et le consentement d'adhésion enseignant sont actifs dans la copie runtime ; ils sont injectés par le service worker v20.

## Structure technique livrée

- `public/smart-akademia/index.html` : application principale élève, administration intégrée et sections pédagogiques.
- `public/smart-akademia/role-portal.js` : portails candidats, enseignants, partenaires, promoteurs et administration.
- `public/smart-akademia/service-worker.js` : cache PWA isolé au sous-chemin Smart Akademia ; les réponses Supabase privées et les requêtes d'écriture ne sont pas mises en cache.
- `public/smart-akademia/manifest.webmanifest`, `icons/`, `assets/) : identité et installation PWA.
- `app/enseignement/page.tsx` : enveloppe OMNIA protégée par session, iframe same-origin et accès plein écran.
- `next.config.ts` : en-têtes same-origin, no-cache du shell et exclusion de l'administration des robots.
- `integrations/smart-akademia-school/upstream-fix-2026-11-16/` : sources HTML, JS, SQL, documents, jeux de citations, scripts de diagnostic, manifeste, icônes, assets et documentation d'origine.
- `integrations/smart-akademia-school/extensions/mvola-merchant-payments/` : composants supplémentaires de la branche non fusionnée, conservés à part et non activés.

## Séparation des comptes et de la base de données

Smart Akademia utilise son propre projet Supabase, son Auth, ses tables, ses RPC, ses politiques RLS et ses buckets de fichiers. Ces données ne sont pas fusionnées avec les projets Supabase MIA ou Gestion-Communale de OMNIA. Le site conserve son URL et sa clé publishable publiques d'origine dans son code statique ; aucune clé service_role ni aucun secret privé n'est copié dans le navigateur.

Le projet Supabase Smart Akademia identifié dans le code source n'est pas présent dans la liste des projets Supabase accessibles via la connexion de cette session. Par conséquent :
- aucune migration SQL n'a été exécutée ;
- aucun compte, abonnement, cours, justificatif ou historique Supabase n'a été modifié ;
- aucune policy RLS, fonction RPC ou configuration Storage distante n'a été modifiée ;
- les tests réels d'Auth, RLS, Storage, RPC et paiements restent à faire sur le projet Supabase Smart Akademia du propriétaire.

Après déploiement Vercel, le propriétaire doit ajouter l'origine du déploiement aux URL autorisées de Supabase Auth (Site URL et Redirect URLs) dans le projet Smart Akademia.

Le portail a été adapté pour envoyer les inscriptions élève et professionnelles vers l'URL actuelle du portail (`emailRedirectTo: window.location.href`) et pour préserver la page de réinitialisation. Configurez donc les URL exactes sous le sous-chemin, et non seulement la racine du domaine. Pour la production, définir comme Site URL `https://<domaine-de-production>/smart-akademia/index.html`, puis ajouter aux Redirect URLs les URL exactes de confirmation/récupération et un motif limité au sous-chemin, par exemple `https://<domaine-de-production>/smart-akademia/**`. Pour les previews Vercel, ajouter un motif de preview correspondant au compte/équipe et au même sous-chemin. Conserver l'URL de production exacte et ajouter un motif de prévisualisation suffisamment restreint pour les tests. Les URLs de confirmation et de récupération doivent revenir vers l'application Smart Akademia sous `/smart-akademia/).

## Extensions issues de la branche Merchant Pay

La branche divergente `feature/mvola-merchant-payments` a été conservée sous `integrations/smart-akademia-school/extensions/mvola-merchant-payments/`. Deux modules front-end sont intégrés à la copie runtime :
- `portal-resilience.js` : les panneaux indépendants du portail promoteur continuent de s'afficher lorsqu'une requête échoue ; les erreurs sont visibles et les demandes financières sont bloquées si le solde ne peut pas être vérifié.
- `teacher-adhesion-terms.js` : ajoute les conditions d'adhésion enseignant (cotisation annoncée de 5 000 Ar par mois) et requiert le choix « J'accepte » pour poursuivre. Le refus ou l'absence de réponse bloque la candidature. Ce module ne débite ni ne confirme un paiement.

Le moteur MVola Merchant Pay et sa migration SQL restent archivés, non activés :
- Edge Function `supabase/functions/mvola-payments/index.ts` ;
- proposition de migration `14_MVOLA_MERCHANT_PAYMENTS.sql` ;
- documentation et recette Sandbox.

Le guide source précise que l'écran d'abonnement utilise encore la preuve manuelle et qu'aucun bouton Merchant Pay n'est raccordé au front-end. L'intégration doit être testée en Sandbox et les paramètres API confirmés avant de connecter le paiement. La migration proposée porte le numéro 14, déjà occupé par `14_STABILISATION_MVOLA_ET_CANDIDATURES.sql` dans la branche stabilisée : elle est donc stockée hors du répertoire actif `supabase/migrations/`. Avant activation, il faudra la renuméroter après la migration 14, contrôler les prérequis et faire une recette complète.


## Limites et points à vérifier avant la production

- La préparation source ne revendique pas de recette réelle complète ; les guides listent les tests par rôle à exécuter.
- La bibliothèque de cours dépend du contenu réellement présent dans Supabase. Le calendrier de publication est à renseigner à partir des dates validées par la direction pédagogique.
- Les divergences PE/RAPE documentées pour les volumes horaires T11 S et OSE sont conservées, sans arbitrage.
- Le KYC facial n'est pas implémenté.
- Le service worker met en cache le shell et les ressources, pas l'ensemble du service : Smart Akademia n'est pas un mode hors-ligne complet.
- Les validations de paiement, les virements, la paie et les affectations restent sous contrôle humain et/ou RPC selon les règles source.
- L'intégration OMNIA conserve la séparation entre compte OMNIA et compte Smart Akademia ; il n'y a pas de SSO entre les deux projets Supabase.

## Ordre de migration source (documentation uniquement — aucune exécution ici)

Sur un nouveau projet Smart Akademia, les documents source indiquent :
`01 → 02 → provisionnement du compte administrateur → 03 → 05 → 06 → 07 → 08 → 09 → 10 → 12 → 13 → 14`.
Les diagnostics 04 et 11 sont en lecture seule. Sur une base déjà active, l'historique réel doit être vérifié avant toute migration ; ne pas rejouer le script initial 01 ou une migration déjà appliquée.

La présence des fichiers SQL copiés dans ce dépôt ne constitue pas la preuve qu'ils ont été exécutés sur un projet distant.
