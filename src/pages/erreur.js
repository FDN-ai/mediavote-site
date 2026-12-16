/* ==========================================================================
   Page 404 — adresse introuvable.
   Écrite à la racine du site sous le nom `404.html` : c'est le fichier que
   GitHub Pages sert automatiquement pour toute adresse inconnue.
   Non indexée. Elle réoriente plutôt que de laisser le visiteur sans issue.
   ========================================================================== */

const C = require('../components');
const { site } = require('../data/site');

const page = {
  url: '/404.html',
  title: 'Page introuvable | Mediavote',
  description: 'Cette adresse n’existe pas ou plus sur le site Mediavote. Retrouvez nos solutions de vote électronique, nos modes de vote et nos coordonnées depuis cette page.',
  priority: 'P2',
  noindex: true,
  loader: false
};

const body = `
<section class="hero hero--page">
  ${C.heroPlate('hero-accueil', { eager: true })}
  <div class="hero__title-wrap">
    <div class="container container--narrow" style="padding-inline:0">
      <span class="eyebrow">Erreur 404</span>
      <h1 style="margin-top:var(--mv-space-4)">Cette page n’existe pas ou plus</h1>
      <p class="lead" style="margin-top:var(--mv-space-5)">
        L’adresse demandée est introuvable. Le site a été refondu&nbsp;: certaines pages ont
        changé d’adresse, d’autres ont été regroupées. Voici par où reprendre.
      </p>
      <div class="btn-group" style="margin-top:var(--mv-space-8)">
        <a class="btn btn--xl btn--primary" href="/">Retour à l’accueil${C.icons.arrow}</a>
        <a class="btn btn--secondary" href="/plan-du-site/">Voir le plan du site</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container container--narrow">
    ${C.sectionHead({ eyebrow: 'Où aller', title: 'Les pages les plus consultées' })}
    <ul>
      <li><a href="/solutions/">Nos solutions par type de scrutin</a> — assemblées générales, conseils d’administration, élections CSE, consultations</li>
      <li><a href="/modes-de-vote/">Les modes de vote</a> — en ligne, par boîtier ou hybride</li>
      <li><a href="/provote/">ProVote®</a>, notre plateforme, et la <a href="/offres/licence-annuelle-provote/">licence annuelle</a></li>
      <li><a href="/references/">Nos références</a> et <a href="/actualites/">nos actualités</a></li>
      <li><a href="/contact/">Nous écrire</a> ou appeler le <a href="${site.phoneHref}">${site.phone}</a>, du lundi au vendredi</li>
    </ul>
  </div>
</section>
`;

module.exports = { page, body };
