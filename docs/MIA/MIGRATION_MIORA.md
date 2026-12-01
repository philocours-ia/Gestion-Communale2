# Historique de migration MIORA vers le projet unifié OMNIA

> **Note d'archive — 1er décembre 2026 :** ce fichier retrace l'étape initiale de migration MIORA vers MIA. Il ne décrit plus la répartition actuelle des assistants. L'architecture active est désormais OMNIA (coordination), MIORA (gestion CTD), FELIX (enseignement Terminale T12, y compris mathématiques et philosophie) et MIA (demandes et préparation d'actes de naissance uniquement). Les mentions « MIORA Maths » et « MIA philosophie » ci-dessous sont historiques.

## Objectif historique
Centraliser progressivement les compétences, les connaissances, les outils et les fonctions de MIORA sans supprimer ni altérer le projet source. Les modules étaient activés par étapes et les migrations devaient être traçables.

## Sources identifiées
- `philocours-ia/Gestion-Communale2` : prototype HTML CTD/classification.
- `philocours-ia/gestion-communale` : application web privée, avec une version HTML Gestion Communale (Budget & État civil), un prototype Smart Computing Comptable pour le compte administratif et des fichiers d'application.
- Hiérarchie des dépenses confirmée pour le projet : Programme 001 — Administration et coordination et Programme 002 — Développement économique et social; chacun subdivisé en Fonctionnement et Investissement. Ces règles de structure ne remplacent pas la vérification des documents officiels.

## État de la migration initiale
- [x] Création d'un registre de compétences initial.
- [x] Injection contextuelle des premières compétences CTD, mathématiques, philosophie, recherche documentaire et rédaction administrative.
- [x] Repérage des modules CTD et pédagogiques à migrer.
- [ ] Extraction complète et vérification de toutes les fonctions du prototype MIORA.
- [ ] Migration et vérification intégrale des manuels, références juridiques et nomenclatures.
- [ ] Tests comparatifs des fonctions métier et de leurs documents générés.

## Principes de migration conservés
1. Ne pas supprimer ou remplacer le dépôt source MIORA.
2. Distinguer les connaissances migrées des fonctionnalités applicatives réellement migrées.
3. Sourcer et dater tout contenu juridique ou comptable.
4. Soumettre les documents officiels et actions sensibles à une validation humaine.
5. Ne considérer un module comme pleinement actif qu'après ses tests fonctionnels.
