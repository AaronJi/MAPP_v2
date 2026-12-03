import React from 'react';
import { createRoot } from 'react-dom/client';

function AnalysisFigure({ title, description, pdf, preview }) {
  return (
    <figure className="figure-card" aria-labelledby="gaps-title">
      <h2 id="gaps-title">{title}</h2>
      <a className="figure-preview-link" {...pdf}>
        <img className="figure-preview" {...preview} />
      </a>
      <figcaption>
        <p className="figure-description">{description}</p>
      </figcaption>
    </figure>
  );
}

// The source page also opens without a server, so use its figure as the content source.
const analysis = document.getElementById('view-analysis');
const pdf = analysis.querySelector('.figure-preview-link');
const preview = pdf.querySelector('img');

createRoot(analysis).render(
  <AnalysisFigure
    title={analysis.querySelector('#gaps-title').textContent}
    description={analysis.querySelector('.figure-description').textContent}
    pdf={{
      href: pdf.getAttribute('href'),
      target: pdf.target,
      rel: pdf.rel,
      title: pdf.title,
      'aria-label': pdf.getAttribute('aria-label'),
    }}
    preview={{
      src: preview.getAttribute('src'),
      alt: preview.alt,
      width: preview.getAttribute('width'),
      height: preview.getAttribute('height'),
      loading: preview.loading,
    }}
  />,
);
