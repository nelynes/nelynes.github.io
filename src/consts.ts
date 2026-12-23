// One place to edit the site's taxonomy. Add a type or area here and
// it shows up in the filters automatically.

export const SITE = {
  title: 'Retro Nelynes',
  tagline: 'Retro games, emulation, translations, ports and the odd board game.',
  github: 'https://github.com/nelynes',
  kofi: 'https://ko-fi.com/nelynes',
};

export const TYPES = {
  guides: { label: 'Guides & Setups', blurb: 'Step-by-step setup guides for ports, emulators and devices.' },
  translations: { label: 'Translations & Hacks', blurb: 'Fan translations, ROM hacks and achievement sets.' },
  ports: { label: 'Ports & Mods', blurb: 'Ports to new hardware, themes and mods.' },
  tools: { label: 'Tools & Code', blurb: 'Software, firmware and frontends, usually on GitHub.' },
  resources: { label: 'Resources & Downloads', blurb: 'Maps, art packs, reference material.' },
} as const;

export type ProjectType = keyof typeof TYPES;

export const AREAS = ['Retro', 'Emulation', 'Modern', 'Board Games'] as const;

export const STATUSES = ['Released', 'In testing', 'In progress', 'Planning', 'Archived'] as const;

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function url(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
