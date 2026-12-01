# Statut de l'extension Smart Akademia

Source : branche `feature/mvola-merchant-payments`, commit `40a485e45e5eea5c3855abff6e7532f6a10d752c`.

## Activé dans la copie runtime
- `site/portal-resilience.js` est copié sous `public/smart-akademia/portal-resilience.js` et injecté après `role-portal.js` par le service worker v20.
- `site/teacher-adhesion-terms.js` est copié sous `public/smart-akademia/teacher-adhesion-terms.js` et injecté par le même mécanisme. Il impose le consentement explicite aux conditions d'adhésion enseignant (cotisation annoncée de 5 000 Ar/mois) avant de laisser soumettre une candidature. Il ne collecte ni ne confirme un paiement.

## Conservé mais non activé
Le module Merchant Pay côté serveur et sa migration sont archivés ici. La documentation source dit que le formulaire d'abonnement reste encore au parcours de preuve manuelle et qu'aucun bouton front-end ne déclenche la fonction Merchant Pay. Le contrat API et les secrets de compte marchand doivent être confirmés, puis la Sandbox testée.

La migration proposée s'appelle `14_MVOLA_MERCHANT_PAYMENTS.sql`, mais la branche de stabilisation utilise déjà `14_STABILISATION_MVOLA_ET_CANDIDATURES.sql`. Elle reste donc dans ce dossier d'extension, hors du répertoire actif `supabase/migrations/`.

Aucun secret MVola n'est inclus dans le dépôt. Aucune fonction n'a été déployée sur le projet Supabase Smart Akademia depuis cette session.
