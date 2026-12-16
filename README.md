# Assistant MDR · mise en ligne sur Vercel

Contenu :
- `index.html` : l'outil (fonctionne aussi seul, ouvert dans un navigateur, sans l'assistant IA ou avec une clé personnelle).
- `api/claude.js` : fonction serveur qui appelle l'API Anthropic ; la clé reste côté serveur.
- `vercel.json`, `package.json` : configuration.

## Déploiement (une seule fois)
1. Créer un compte sur vercel.com (connexion avec GitHub conseillée).
2. Mettre ces fichiers dans un dépôt GitHub (ou utiliser `npx vercel` dans ce dossier).
3. Sur Vercel : Add New > Project > importer le dépôt > Deploy (aucun réglage de build).
4. Project > Settings > Environment Variables :
   - `ANTHROPIC_API_KEY` = une clé API neuve (console.anthropic.com > API Keys), avec une limite de dépense.
   - `ACCESS_CODE` = un code choisi par l'équipe (facultatif mais conseillé : sans lui, n'importe quel visiteur peut consommer la clé).
5. Deployments > Redeploy pour que les variables soient prises en compte.
6. Dans l'outil : Paramètres IA > saisir le code d'accès.

Ne jamais écrire la clé dans `index.html` ni dans le dépôt.
