# Extensions Smart Akademia — non activées

Source additionnelle : `philocours-ia/smart-akademia-school`, branche `feature/mvola-merchant-payments`, commit `40a485e45e5eea5c3855abff6e7532f6a10d752c`.

Cette branche diverge de la branche stabilisée retenue pour le portail. Les composants suivants sont archivés ici pour conserver la totalité du travail additionnel :
- `site/portal-resilience.js`
- `site/teacher-adhesion-terms.js`
- `site/service-worker.js` (version de cette branche)
- `supabase/functions/mvola-payments/index.ts`
- `supabase/migrations/14_MVOLA_MERCHANT_PAYMENTS.sql`
- les quatre documents décrivant l'intégration, la recette, la vérification des portails et les conditions d'adhésion des enseignants.

## Pourquoi ce n'est pas activé

Le guide source précise que le parcours de paiement de `site/index.html` utilise encore les justificatifs manuels : aucun bouton d'appel Merchant Pay n'est relié au front-end. Il demande de confirmer le contrat API, les identifiants Sandbox et les réponses MVola, puis de tester les statuts avant de publier le nouveau parcours.

La migration Merchant Pay porte le numéro 14, alors que la branche stabilisée utilise déjà `14_STABILISATION_MVOLA_ET_CANDIDATURES.sql`. Le fichier Merchant Pay est donc conservé hors du répertoire actif `supabase/migrations/`. Avant son activation, il faudra l'examiner, le renuméroter après la migration 14, vérifier les prérequis sur le projet Supabase Smart Akademia et effectuer une recette complète.

Les secrets MVola et Supabase service-role restent exclusivement côté serveur. Aucun secret n'est inclus dans ce snapshot.
