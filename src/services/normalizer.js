// src/services/normalizer.js
// Turns different spellings of a technology into ONE canonical name
// ("postgres", "PostgreSQL", "psql" -> "postgresql") and knows which
// technologies compete with each other (same `group`).
//
// To teach DecisionDock a new technology, add one line to TERMS.
// Nothing else in the project needs to change.

const TERMS = [
  // ---- databases ----
  { canonical: 'postgresql', label: 'PostgreSQL', group: 'database', aliases: ['postgresql', 'postgres', 'psql'] },
  { canonical: 'mongodb', label: 'MongoDB', group: 'database', aliases: ['mongodb', 'mongo'] },
  { canonical: 'mysql', label: 'MySQL', group: 'database', aliases: ['mysql', 'mariadb'] },
  { canonical: 'sqlite', label: 'SQLite', group: 'database', aliases: ['sqlite'] },
  { canonical: 'dynamodb', label: 'DynamoDB', group: 'database', aliases: ['dynamodb', 'dynamo db'] },
  { canonical: 'firestore', label: 'Firestore', group: 'database', aliases: ['firestore'] },

  // ---- authentication ----
  { canonical: 'oauth2', label: 'OAuth 2.0', group: 'authentication', aliases: ['oauth 2.0', 'oauth2.0', 'oauth2', 'oauth'] },
  { canonical: 'saml', label: 'SAML', group: 'authentication', aliases: ['saml'] },
  { canonical: 'jwt', label: 'JWT', group: 'authentication', aliases: ['jwt', 'json web token'] },
  { canonical: 'basic-auth', label: 'Basic Auth', group: 'authentication', aliases: ['basic auth'] },

  // ---- API documentation ----
  { canonical: 'openapi', label: 'OpenAPI', group: 'api-docs', aliases: ['openapi', 'open api', 'swagger'] },
  { canonical: 'raml', label: 'RAML', group: 'api-docs', aliases: ['raml'] },

  // ---- frontend frameworks ----
  { canonical: 'react', label: 'React', group: 'frontend', aliases: ['reactjs', 'react.js', 'react'] },
  { canonical: 'vue', label: 'Vue', group: 'frontend', aliases: ['vuejs', 'vue.js', 'vue'] },
  { canonical: 'angular', label: 'Angular', group: 'frontend', aliases: ['angular'] },
  { canonical: 'svelte', label: 'Svelte', group: 'frontend', aliases: ['svelte'] },

  // ---- caching ----
  { canonical: 'redis', label: 'Redis', group: 'cache', aliases: ['redis'] },
  { canonical: 'memcached', label: 'Memcached', group: 'cache', aliases: ['memcached'] },

  // ---- cloud ----
  { canonical: 'aws', label: 'AWS', group: 'cloud', aliases: ['aws', 'amazon web services'] },
  { canonical: 'azure', label: 'Azure', group: 'cloud', aliases: ['azure'] },
  { canonical: 'gcp', label: 'Google Cloud', group: 'cloud', aliases: ['gcp', 'google cloud'] },
];

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// whole-word match: "mongo" matches "use mongo db" but not "mongoose"
const wordRegex = (alias) =>
  new RegExp(`(^|[^a-z0-9])${escapeRegex(alias)}(?![a-z0-9])`, 'i');

const COMPILED = TERMS.map((t) => ({
  ...t,
  regexes: t.aliases.map(wordRegex),
}));

/** lowercase, letters and digits separated by single hyphens */
export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** All known technologies mentioned in a text: [{canonical, label, group}] */
export function findTerms(text) {
  const t = String(text || '');
  return COMPILED.filter((term) => term.regexes.some((r) => r.test(t))).map(
    ({ canonical, label, group }) => ({ canonical, label, group })
  );
}

/** First known technology in a text, else a clean slug of the text. */
export function canonicalFromText(text) {
  const found = findTerms(text)[0];
  return found ? found.canonical : slugify(text);
}

/** Group name ("database") of a canonical value, or null if unknown. */
export function groupOf(canonical) {
  return COMPILED.find((t) => t.canonical === canonical)?.group || null;
}

/** Pretty name for a canonical value ("postgresql" -> "PostgreSQL"). */
export function labelOf(canonical) {
  return COMPILED.find((t) => t.canonical === canonical)?.label || canonical;
}

/** Does `text` mention the technology `canonical` (any spelling)? */
export function mentions(text, canonical) {
  if (!canonical) return false;
  const known = COMPILED.find((t) => t.canonical === canonical);
  if (known) return known.regexes.some((r) => r.test(String(text || '')));
  // unknown technology: match its words, e.g. "apache-kafka" -> "apache kafka"
  const pattern = canonical.split('-').map(escapeRegex).join('[^a-z0-9]+');
  return new RegExp(`(^|[^a-z0-9])${pattern}(?![a-z0-9])`, 'i').test(String(text || ''));
}
