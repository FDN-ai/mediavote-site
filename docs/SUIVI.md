# Mesure d'audience et publicité

Repris de l'ancien site le 16/12/2026, après constat que la refonte les avait
laissés de côté.

## Ce qui est posé

| Élément | Valeur | Où |
|---|---|---|
| Conteneur Google Tag Manager | `GTM-PKKQPMP5` | `src/data/site.js` → `gtmId` |
| Vérification Search Console | 2 codes | `src/data/site.js` → `googleSiteVerification` |
| Google Analytics 4 | `G-F5D3SJD70L` | **dans le conteneur GTM**, pas dans le code |
| Conversions Google Ads | — | **dans le conteneur GTM**, pas dans le code |

**Un seul point d'entrée dans le code : le conteneur.** GA4 et les conversions
se règlent depuis l'interface GTM, sans jamais retoucher le site. C'est voulu :
l'ancien site chargeait GA4 deux fois, en direct *et* via GTM, ce qui doublait
les visites comptées. Ne pas reproduire cela.

Pour retirer complètement le suivi du site : vider `gtmId`. Rien d'autre.

## Quand le suivi se charge

Uniquement dans la construction de production : `node build.js --prod` sans
`--noindex`. Le travail en local (`npm run cms`, `npm run preview`) et la
construction d'aperçu ne comptent aucune visite.

La page `/admin/` est servie telle quelle depuis `public/` : elle ne passe pas
par le gabarit et ne porte donc aucun suivi. C'est voulu.

## Consentement — Consent Mode V2

L'ancien site affichait un bandeau `cookieconsent` purement décoratif : GTM et
GA4 se chargeaient de toute façon, le choix ne conditionnait rien. Le nouveau
dispositif est réel.

Ordre d'exécution, impératif :

1. **Dans l'entête de chaque page**, avant tout : `gtag('consent', 'default')`
   avec **tout refusé** sauf `security_storage`.
2. Toujours dans l'entête, si un accord est déjà mémorisé, un `update` immédiat
   — pour qu'un visiteur qui a accepté ne reparte pas d'un refus à chaque page.
3. **Puis seulement** le conteneur GTM se charge.

Inverser ces étapes ferait partir la première mesure sans consentement.

Le choix est mémorisé dans `localStorage`, clef `mv-cookies`, valeurs `accept`
ou `refuse`. Il reste sur l'appareil de la personne.

### Retrait du consentement

Obligation RGPD : retirer son accord doit être aussi simple que le donner.
Un bouton `data-cookie-reset` sur `/politique-confidentialite/` efface le choix,
repasse le consentement à « refusé » et rouvre le bandeau.

### Égalité des choix

« J'accepte » et « Je refuse » portent la même classe et le même poids visuel.
La CNIL regarde ce point : ne pas remettre en avant l'un des deux boutons.

## Ce qui reste à faire, côté Google

Ces étapes se font dans les comptes Google, pas dans le code :

1. **Vérifier dans GTM** que le conteneur ne contient pas une seconde balise
   GA4 en doublon de celle qui existait en direct sur l'ancien site.
2. **Vérifier les conversions Google Ads** : elles n'ont rien enregistré entre
   la bascule du 16/12 et la pose du conteneur. Contrôler qu'elles repartent.
3. **Soumettre le sitemap** `https://www.media-vote.com/sitemap.xml` dans la
   Search Console, désormais que les balises de vérification sont en place.
4. **Mode Aperçu de GTM** pour confirmer, sur le site en production, qu'aucun
   cookie n'est écrit avant acceptation.

## Textes juridiques

`/politique-confidentialite/` décrit le dispositif. Elle affirmait auparavant
que le site ne déposait aucun cookie : c'était vrai avant le 16/12, ce ne l'est
plus. Toute modification du suivi doit s'y répercuter.
