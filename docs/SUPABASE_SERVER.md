# Intégration de @supabase/server dans OMNIA

## Architecture conservée

OMNIA utilise Next.js 16 et une authentification Supabase basée sur les cookies.
Cette intégration conserve donc les responsabilités existantes :

- `@supabase/ssr` gère les cookies, les sessions et le renouvellement des jetons.
- `proxy.ts` actualise la session avant le traitement des pages et routes.
- `@supabase/server` vérifie cryptographiquement le JWT avec les clés JWKS.
- `createContextClient` construit un client `supabase-js` limité aux droits RLS de l'utilisateur.

Ces bibliothèques sont complémentaires : `@supabase/server` ne remplace pas
`@supabase/ssr` dans une application Next.js à sessions cookie.

## Dépendance

La dépendance est épinglée dans `package.json` à la version `1.9.2`.
Le projet utilise Node.js 22.x.

## Variables d'environnement

Configurer dans l'environnement local et dans Vercel :

| Variable | Utilisation | Exposition |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL utilisée par le client navigateur | Publique |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clé publishable du navigateur | Publique |
| `SUPABASE_URL` | URL côté serveur | Serveur |
| `SUPABASE_PUBLISHABLE_KEY` | Clé publishable côté serveur | Serveur |
| `SUPABASE_SECRET_KEY` | Opérations privilégiées futures, si nécessaires | Serveur uniquement |
| `SUPABASE_JWKS_URL` | Endpoint des clés publiques JWT | Serveur |

Les variables publiques et serveur doivent désigner le même projet Supabase.
Ne jamais ajouter le préfixe `NEXT_PUBLIC_` à la clé secrète. Ne jamais placer
une clé secrète dans le dépôt Git, dans un fichier versionné ou dans le navigateur.

## Utilisation dans une route API protégée

```ts
import { NextResponse } from "next/server";
import { createVerifiedSupabaseContext } from "@/lib/supabase/context";

export async function GET() {
  const { data: context, error } = await createVerifiedSupabaseContext();

  if (error || !context) {
    return NextResponse.json(
      { error: "Authentification requise." },
      { status: 401 },
    );
  }

  const { data, error: queryError } = await context.supabase
    .from("profiles")
    .select("*")
    .limit(1);

  if (queryError) {
    return NextResponse.json({ error: "Échec de la requête." }, { status: 500 });
  }

  return NextResponse.json({ data });
}
```

Remplacer `profiles` par une table réellement présente et autorisée par les
politiques RLS du projet. Ne pas considérer le seul statut authentifié comme
une autorisation d'accès à toutes les données.

## Sécurité

- Le helper `createVerifiedSupabaseContext` refuse les sessions absentes,
  expirées ou dont le JWT ne peut pas être vérifié.
- Les requêtes utilisent un client lié au JWT vérifié : les politiques RLS
  continuent de s'appliquer.
- Aucun client administrateur privilégié n'est retourné aux routes métier.
- Les rôles et permissions applicatifs ne doivent jamais être lus depuis
  `user_metadata`, car ces données sont modifiables par l'utilisateur.
- Les opérations privilégiées devront être isolées dans des fonctions serveur
  dédiées, avec contrôles d'autorisation explicites.

## Vérifications à effectuer après configuration

1. Installer les dépendances avec `npm install`.
2. Lancer `npm run build`.
3. Vérifier qu'une session valide donne accès à une route protégée.
4. Vérifier qu'une session absente ou invalide reçoit HTTP 401.
5. Vérifier que les politiques RLS limitent toujours les données à l'utilisateur.
6. Vérifier `/api/health` et les journaux du déploiement Vercel.

Aucune migration SQL ni modification des tables Supabase n'est requise pour
cette intégration de vérification JWT.
