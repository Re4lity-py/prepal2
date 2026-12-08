# Mettre le site en ligne

## GitHub Pages
1. Le dépôt doit être **public** (Settings → General → Danger Zone → Change visibility).
2. **Settings → Pages** → Source : *Deploy from a branch* → `main`, `/ (root)` → Save.
3. Après 1 à 2 minutes : https://re4lity-py.github.io/prepal2/

## Comptes et synchronisation (facultatif, Supabase gratuit)
1. supabase.com → New project (région Europe).
2. SQL Editor → colle tout `supabase.sql` → Run.
3. Authentication → Sign In / Providers → Email → désactive *Confirm email*.
4. Project Settings → API : copie l'URL et la clé *anon / publishable* dans `config.js` (jamais la clé secrète).
5. Authentication → URL Configuration → Site URL = l'adresse GitHub Pages.

## Ajouter une date de contrôle
Dans `subjects.js`, remplace `date: null` par par exemple `'2026-12-17T09:00:00+01:00'`.
