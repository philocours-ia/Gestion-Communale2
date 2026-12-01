# Moteur conversationnel OpenAI pour OMNIA

## Ce que cette intégration fait

OMNIA peut maintenant utiliser l'API OpenAI comme moteur conversationnel, tout
en conservant Gemini comme moteur actuellement configuré. Le choix du moteur
se fait uniquement côté serveur avec `MIA_PROVIDER`.

Le code utilise le SDK officiel `openai` et la Responses API en streaming.
Les instructions propres à OMNIA, MIORA, MIA, FELIX et aux autres espaces sont
toujours assemblées dans le backend avant l'appel du modèle. La recherche
documentaire Supabase, les données opérationnelles autorisées et l'authentification
ne sont pas remplacées par OpenAI.

## Modèle par défaut

Le modèle proposé est `gpt-6.2-sol`, adapté aux usages conversationnels et aux
tâches quotidiennes en plusieurs étapes. La configuration peut être modifiée
dans Vercel ou par des variables distinctes pour chaque assistant.

Modèles actuellement autorisés par cette intégration :
- `gpt-6.2-sol`
- `gpt-6.2-astra`
- `gpt-6.1-terra`
- `gpt-6-luna`

## Activation dans Vercel

Ne pas activer OpenAI en production avant que le responsable du compte API ait
configuré la clé. Le mode Gemini reste volontairement actif jusque-là.

Dans les variables d'environnement du projet Vercel `sygec-ia`, ajouter :

| Nom | Valeur |
| --- | --- |
| `OPENAI_API_KEY` | Clé API créée et conservée par le responsable du compte |
| `OPENAI_PROJECT_ID` | Identifiant de projet `proj_…` fourni par le responsable du compte |
| `OPENAI_MODEL` | `gpt-6.2-sol` |
| `MIA_PROVIDER` | `openai` |

Appliquer les variables à Production, Preview et Development selon les besoins,
puis lancer un nouveau déploiement. `OPENAI_API_KEY` doit être de type secret /
sensitive. Ne jamais la mettre dans GitHub, dans `.env.example`, dans le
navigateur, dans un message ou dans un dépôt public.

Des modèles propres à chaque assistant peuvent être définis avec
`OPENAI_MODEL_OMNIA`, `OPENAI_MODEL_MIORA`, `OPENAI_MODEL_MATHS`,
`OPENAI_MODEL_FELIX`, `OPENAI_MODEL_MIA`, `OPENAI_MODEL_RESEARCH`,
`OPENAI_MODEL_DOCUMENTS`, `OPENAI_MODEL_ACCOUNTING` et
`OPENAI_MODEL_HISTORY`. À défaut, `OPENAI_MODEL` s'applique à tous.

## Coût et compte API

L'application de bureau ChatGPT et l'API OpenAI sont deux produits distincts.
L'abonnement ChatGPT ne constitue pas une clé API et ne paie pas automatiquement
les appels effectués par OMNIA. L'usage de l'API est facturé séparément selon le
modèle et le volume de tokens.

La création du compte API, les paramètres de paiement et les plafonds de dépense
doivent être gérés par le parent ou le tuteur légal / responsable autorisé.
Prévoir un plafond de dépenses adapté et contrôler régulièrement l'usage.

## Confidentialité et sécurité

- La clé API reste côté serveur dans Vercel.
- Les appels utilisent `store: false` pour ne pas conserver les réponses comme
  des objets Response récupérables.
- Les données Supabase restent lues par le client authentifié et soumises aux
  politiques RLS existantes.
- Ne pas ajouter de données sensibles inutiles au contexte envoyé au modèle.
- Garder des contrôles humains pour les documents administratifs et financiers.
- Le mode Gemini reste disponible en remettant `MIA_PROVIDER=google` et en
  conservant `GOOGLE_API_KEY`.

## Contrôles après activation

1. Vérifier `/api/health` : le fournisseur doit être `openai` et l'intégration
   IA doit être `configured`.
2. Tester chaque espace avec un prompt simple.
3. Vérifier le streaming, les messages d'erreur et la journalisation.
4. Vérifier que les recherches Supabase ne retournent que les données autorisées
   par les politiques RLS.
5. Contrôler la consommation API et le plafond de dépenses.

L'intégration du code ne signifie pas que l'API est déjà activée : la clé
OPENAI_API_KEY et le basculement de `MIA_PROVIDER` restent à configurer dans
l'espace Vercel par le responsable autorisé.


L'identifiant de projet seul ne permet pas d'authentifier l'API. Le SDK
OpenAI reçoit cet identifiant via l'option `project`; il faut aussi une clé
API secrète `OPENAI_API_KEY` issue de ce projet. Ne pas confondre les deux.
