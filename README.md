# notre-cocon
Le cocon d'Agathe et Bastien.

Application à deux : accueil, cadeaux, envies à deux, dates, question du jour, petits mots, souvenirs.

- `index.html` : toute l'application (interface, personnages, logique).
- `supabase.js` : bibliothèque Supabase (version 2.119.0), servie avec la page.
- `manifest.webmanifest`, `icon-*.png` : installation sur l'écran d'accueil du téléphone.

Les données et les comptes sont dans Supabase (projet `notre-cocon`). La clé présente dans `index.html` est la clé publique : l'accès aux données est protégé par la connexion et les règles de la base.
