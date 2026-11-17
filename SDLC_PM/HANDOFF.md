# HANDOFF — WinDown

## Identity
- **Project**: WinDown — Version Windows JYH 2026
- **Current version**: v0.1.0
- **Last updated**: 2026-11-17 by Claude Code (Fable 5.2)
- **Tier**: minimal

## Where things stand
Recréation de MacDown 0.7.3 pour Windows (Electron 45, CodeMirror 6, markdown-it), publiée en dépôt public :
https://github.com/JYHemlin4812/WinDown (branche `main`). Éditeur + aperçu isolé, cinq volets de préférences,
thèmes, MathJax, Mermaid, Graphviz, exports HTML/PDF, interface fr/en, bouton plein écran, À propos avec
attribution à MacDown (MIT, © 2014 Tzu-ping Chung). Preuves : 72 tests Node ; essai sur l'application réelle
43/43 ; clone propre du dépôt 72/72 et 43/43. Revue de Mathilde : VALIDÉE (veto levé) avant les ajouts P020-P021,
qui n'ont pas été relus par elle. Les fichiers issus de Mou sont exclus du dépôt public, présents en local.

## Next 3 actions
1. **JYH : essayer WinDown sur ses vrais documents**
   - **Why** : seuls des essais automatisés ont eu lieu.
   - **Where** : `pnpm start` ou `out\WinDown-win32-x64\WinDown.exe`.
   - **Done when** : liste des écarts avec MacDown notée (nouvelle version v0.2.0 si besoin).
2. **Faire relire P020-P021 par Mathilde (nestor-qualite)**
   - **Why** : bouton plein écran, À propos, licences et changements de publication ajoutés après sa validation.
   - **Where** : `SDLC_PM/v0.1.0/3_conception.md` (P020, P021).
   - **Done when** : verdict consigné dans `STATE.md`.
3. **Décider de la licence affichée par GitHub et d'une release**
   - **Why** : GitHub lit `LICENSE` comme « Other » (deux avis dans un fichier) ; aucune release ni exécutable publié.
   - **Where** : `LICENSE`, onglet Releases du dépôt.
   - **Done when** : choix de JYH appliqué.

## Known pitfalls
- pnpm 12 ignore le champ `pnpm` de `package.json` : l'autorisation des scripts d'Electron et d'esbuild est dans `pnpm-workspace.yaml` (`allowBuilds`). Le binaire d'Electron peut quand même manquer : `scripts/ensure-electron.mjs` (appelé par `pnpm start`) le télécharge.
- Un clone sous Windows convertit les fins de ligne : un test ne doit jamais dépendre de `\n` littéral dans un fichier versionné.
- `out\WinDown-win32-x64\` est construit depuis la copie locale et **contient les fichiers Mou** : ne pas le diffuser.
- Le shell de Claude Code (Git Bash + filtre rtk) mange les antislashs dans `sed` et les heredocs : modifier le code avec l'outil d'édition.
- Dans un chemin d'image Markdown, `\_` et `\.` sont des échappements : utiliser des `/`.
- Pas de Ctrl+Alt comme raccourci (AltGr sur claviers canadiens-français).
- `pnpm smoke` ouvre de vraies fenêtres (et un passage en plein écran) pendant 1 à 2 minutes.

## Pending decisions
- Installeur et association des `.md` : non faits.
- Signature de l'exécutable : non faite (SmartScreen).
- Bouton Terminal > Installer : jamais essayé sur le vrai PATH de JYH.

## Technical metadata
- **Current SDLC phase**: v0.1.0 publiée (dépôt public), gate AQ PASS
- **Last P### done**: P021
- **Next P### to run**: aucune ; essais de JYH puis éventuelle v0.2.0
- **Last AQ Gate exit code**: AQ PASS (release v0.1.0, 2026-11-17)
- **Last clean commit**: 9aa40d7 « Test des licences indépendant des fins de ligne » (2026-11-17), poussé sur origin/main
