"use client";

import Link from "next/link";

export default function OmniaHome() {
  return (
    <main className="omnia-shell">
      <nav className="omnia-public-nav" aria-label="Navigation principale">
        <Link href="/" className="omnia-public-brand" aria-label="SYGEC-IA OMNIA">
          <strong>OMNIA</strong>
          <small>SYGEC-IA</small>
        </Link>
        <div className="omnia-nav-actions">
          <Link href="#services" className="quiet-link">Services</Link>
          <Link href="/login" className="login-link">Accéder à l&apos;espace</Link>
        </div>
      </nav>

      <div className="omnia-public-main">
        <section className="omnia-public-hero" aria-labelledby="omnia-title">
          <div className="omnia-public-copy">
            <div className="omnia-section-heading">
              <span>SYGEC-IA • Intelligence publique</span>
            </div>
            <h1 id="omnia-title">
              Chaque mission,
              <span>la bonne expertise.</span>
            </h1>
            <p>
              MIORA, FELIX et MIA réunissent les outils nécessaires pour gérer une CTD,
              accompagner une classe de Terminale T12 ou préparer une démarche d&apos;acte de naissance.
            </p>
            <div className="omnia-hero-actions">
              <Link href="/login" className="primary">Entrer dans OMNIA <b>→</b></Link>
              <Link href="#services" className="secondary">Voir les services</Link>
            </div>
          </div>
          <div className="omnia-public-art" aria-label="Symbole OMNIA">
            <div className="omnia-public-symbol" aria-hidden="true">✦</div>
            <span className="omnia-public-art-label">ORIENTATION • TRAVAIL • ACCOMPAGNEMENT</span>
          </div>
        </section>

        <section className="omnia-service-section" id="services" aria-labelledby="services-title">
          <div className="omnia-section-heading">
            <div>
              <span>Espaces spécialisés</span>
              <h2 id="services-title">Choisissez votre parcours</h2>
            </div>
            <span>3 services disponibles</span>
          </div>
          <div className="omnia-service-grid">
            <Link
              className="omnia-service-card miora"
              href="/login?next=%2Fworkspace%3Fagent%3Dmiora"
            >
              <span className="omnia-service-code">MIORA / 01</span>
              <h3>Gestion des CTD</h3>
              <p>Budgets, administration, patrimoine, personnel et pilotage des collectivités territoriales.</p>
              <strong>Accéder à MIORA →</strong>
            </Link>
            <Link
              className="omnia-service-card felix"
              href="/login?next=%2Fworkspace%3Fagent%3Dfelix"
            >
              <span className="omnia-service-code">FELIX / 02</span>
              <h3>Terminale T12</h3>
              <p>Parcours L, S et OSE, cours, suivi pédagogique et organisation de l&apos;apprentissage.</p>
              <strong>Accéder à FELIX →</strong>
            </Link>
            <Link
              className="omnia-service-card mia"
              href="/login?next=%2Fworkspace%3Fagent%3Dmia%26intent%3Dcivil"
            >
              <span className="omnia-service-code">MIA / 03</span>
              <h3>Actes de naissance</h3>
              <p>Préparation des demandes de copie conforme, nouvel acte ou transcription préparatoire.</p>
              <strong>Accéder à MIA →</strong>
            </Link>
          </div>
        </section>
      </div>

      <footer className="omnia-public-footer">
        <span>SYGEC-IA • OMNIA</span>
        <span>La validation officielle reste assurée par les autorités habilitées.</span>
      </footer>
    </main>
  );
}
