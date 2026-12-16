import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Exécuté dans Node.js : pas de code navigateur ici.

const GITHUB_REPO = 'https://github.com/Les-Chauffagistes/wiki';

const config: Config = {
  title: 'Wiki des Chauffagistes',
  tagline: 'Minage Bitcoin, chaleur utile et pool communautaire française',
  favicon: 'img/favicon-32.png',

  // Mêmes icônes que pool-site (charte graphique).
  headTags: [
    ...[16, 64].map((size) => ({
      tagName: 'link',
      attributes: {rel: 'icon', type: 'image/png', sizes: `${size}x${size}`, href: `/img/favicon-${size}.png`},
    })),
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'}},
    ...[128, 256, 512].map((size) => ({
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', sizes: `${size}x${size}`, href: `/img/apple-touch-icon-${size}.png`},
    })),
  ],

  future: {
    v4: true,
  },

  // TODO(validation équipe) : domaine définitif. learn.chauffagistes-btc.fr
  // héberge encore le Wiki.js tant que ce wiki n'est pas validé.
  url: 'https://learn.chauffagistes-btc.fr',
  baseUrl: '/',

  organizationName: 'Les-Chauffagistes',
  projectName: 'wiki',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  clientModules: ['./src/clientModules/d3-transition.ts'],

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `${GITHUB_REPO}/edit/main/`,
        },
        blog: {
          path: 'blog',
          routeBasePath: 'nouveautes',
          blogTitle: 'Nouveautés',
          blogDescription: 'Annonces et évolutions techniques des Chauffagistes',
          blogSidebarTitle: 'Derniers articles',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/brand-icon-dark.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Les Chauffagistes',
      logo: {
        alt: 'Logo des Chauffagistes',
        src: 'img/brand-icon-round.png',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'wiki', position: 'left', label: 'Wiki'},
        {to: '/nouveautes', label: 'Nouveautés', position: 'left'},
        {href: 'https://heatboard.chauffagistes-btc.fr', label: 'Heatboard', position: 'right'},
        {href: GITHUB_REPO, label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Wiki',
          items: [
            {label: 'Démarrer', to: '/demarrer'},
            {label: 'La pool', to: '/pool'},
            {label: 'Dictionnaire', to: '/comprendre/dictionnaire'},
          ],
        },
        {
          title: 'Les Chauffagistes',
          items: [
            {label: 'Site principal', href: 'https://chauffagistes-btc.fr'},
            {label: 'Site de la pool', href: 'https://chauffagistes-pool.fr'},
            {label: 'Heatboard', href: 'https://heatboard.chauffagistes-btc.fr'},
          ],
        },
        {
          title: 'Communauté',
          items: [
            // TODO(discord) : invitation dédiée au pied de page du wiki.
            {label: 'X', href: 'https://x.com/Chauff_pool'},
            {label: 'YouTube', href: 'https://www.youtube.com/@chauffagistes'},
            {label: 'GitHub', href: 'https://github.com/Les-Chauffagistes'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Les Chauffagistes. Construit avec Docusaurus.`,
    },
    mermaid: {
      // Taille naturelle des schémas (le CSS les réduit sur petit écran).
      options: {flowchart: {useMaxWidth: false}},
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
