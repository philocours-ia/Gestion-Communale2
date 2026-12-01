# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Agents publics, responsables communaux, personnel administratif, enseignants et élèves de Terminale T12, ainsi que citoyens préparant certaines démarches d'état civil. Le premier parcours public doit aider chaque visiteur à trouver rapidement le bon assistant.

## Product Purpose

SYGEC-IA • OMNIA centralise plusieurs services spécialisés dans une plateforme unique: gestion des collectivités territoriales décentralisées avec MIORA, accompagnement pédagogique Terminale T12 avec FELIX, accompagnement des actes de naissance avec MIA, recherche documentaire et authentification sécurisée.

## Positioning

OMNIA est un portail opérationnel au sein duquel l'orientation vers une expertise spécialisée est aussi importante que la réponse elle-même. Les assistants doivent distinguer clairement aide, sources, hypothèses et décisions humaines.

## Operating Context

Application responsive utilisée en environnement professionnel ou personnel, depuis bureau et mobile. Elle repose sur Next.js, Supabase et des API conversationnelles côté serveur. Les données réelles doivent rester soumises aux contrôles d'accès, aux avertissements documentaires et aux validations humaines existants.

## Capabilities and Constraints

- MIORA, FELIX, MIA, la bibliothèque documentaire et l'authentification Supabase doivent rester disponibles.
- Les menus secondaires non liés à ces parcours sont supprimés ou masqués tant qu'ils ne sont pas fonctionnels.
- Les projets de départ, la comptabilité improductive, les historiques non synchronisés et les informations non vérifiées ne peuvent pas être présentés comme disponibles.
- Les actes produits restent des projets soumis à validation; les décisions scolaires officielles restent externes.
- La configuration doit privilégier les fichiers web standards: HTML/JSX, CSS et JavaScript/TypeScript côté interface, avec Python uniquement si un besoin backend clairement justifié apparaît.

## Brand Commitments

- Nom: SYGEC-IA • OMNIA.
- Langue principale: français.
- Trois experts visibles: MIORA, FELIX et MIA.
- Ton sérieux, institutionnel, clair et rassurant.
- Les contenus officiels exigent traçabilité et validation humaine.

## Evidence on Hand

- Interface Next.js existante avec routes publiques, espace connecté et intégration Supabase.
- Composants métier pour OMNIA, MIORA, FELIX, MIA et la bibliothèque.
- Documentation du dépôt décrivant les limites fonctionnelles, les références juridiques et les profils pédagogiques.
- Aucun contenu visuel final ni mesure commerciale vérifiée n'est fourni; aucune fausse démonstration commerciale ne doit être ajoutée.

## Product Principles

- Trouver le bon parcours en moins d'une action utile.
- Privilégier les fonctions opérationnelles aux décorations.
- Ne jamais masquer les limites des assistants ou des documents.
- Conserver une langue claire, des contrôles familiers et des états accessibles.
- Réduire les navigations redondantes.

## Accessibility & Inclusion

Interface responsive, navigation au clavier, focus visible, contraste texte suffisant, libellés explicites et alternatives textuelles. Les interactions tactiles doivent conserver des zones suffisantes sur mobile.
