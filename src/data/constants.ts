// Source de vérité unique pour les valeurs citées dans plusieurs pages.
// Une valeur change ? On la modifie ici, jamais en dur dans une page.
// Usage en MDX : import {POOL} from '@site/src/data/constants';  puis {POOL.stratumUrl}

export const POOL = {
  host: 'chauffagistes-pool.fr',
  stratumPort: 3333,
  stratumUrl: 'stratum+tcp://chauffagistes-pool.fr:3333',
  password: 'x',
  /** Adresse multisig de la pool communautaire (mode pool). */
  communityAddress: 'bc1qqp9zq4an6nyzhcspz2xfmkcf8rj0p6w94a5gyeu2a7rghxjhnqqsvymz5m',
  /** Difficulté minimale des shares (vardiff ensuite). */
  minDifficulty: 512,
  /** Difficulté minimale pour les Bitaxe (≈ 1 TH/s). */
  minDifficultyBitaxe: 1000,
  fees: '0 %',
} as const;

export const LINKS = {
  site: 'https://chauffagistes-btc.fr',
  poolSite: 'https://chauffagistes-pool.fr',
  heatboard: 'https://heatboard.chauffagistes-btc.fr',
  api: 'https://api.chauffagistes-btc.fr',
  github: 'https://github.com/Les-Chauffagistes',
  x: 'https://x.com/Chauff_pool',
  youtube: 'https://www.youtube.com/@chauffagistes',
} as const;

// Chaque emplacement du wiki a sa propre invitation Discord, pour savoir
// d'où viennent les nouveaux membres. Une invitation par emplacement :
// ne pas réutiliser celles des sites.
// TODO(discord) : créer les invitations et remplacer les null.
export const DISCORD_INVITES: Record<string, string | null> = {
  footer: null,
  demarrer: null,
  faq: null,
  communaute: null,
};
