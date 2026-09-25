import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Four horizontal advertising films for Safari Voyage, produced by Please.tn
 * and shot in studio. Omar was on camera and lighting.
 *
 * All four were confirmed 3840x2160 on YouTube. They are the only Please.tn
 * work in this batch that is landscape, which is why the dimensions are
 * recorded per video rather than assumed from the platform.
 *
 * Source: supplied by Omar; dimensions and durations read off YouTube.
 */
const STUDIO = {
  camera: ['2 × Sony FX3'],
  lighting: ['Amaran', 'Godox'],
}

export const safariVoyage: Project = {
  id: 'please-safari-voyage',
  slug: 'safari-voyage',
  status: 'published',
  title: { en: 'Safari Voyage', fr: 'Safari Voyage' },
  description: {
    en: 'Shot in studio.',
    fr: 'Tourné en studio.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    client: 'Safari Voyage',
    production: 'Please.tn',
    roles: [ROLE.camera, ROLE.lighting],
    ...STUDIO,
  },
  year: 2026,
  featured: true,
  order: -70,
  videos: [
    youtube({
      id: '01',
      videoId: 'rcMu1jR39Zs',
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 43,
      posterKey: 'please/safari-01',
      posterAlt: {
        en: 'A presenter in a white shirt speaking to camera in front of window blinds, with the Safari Voyage logo and phone number on screen.',
        fr: 'Une présentatrice en chemise blanche s’adressant à la caméra devant des stores, avec le logo et le numéro de Safari Voyage à l’écran.',
      },
      // Published with two spaces between the words; preserved as it stands.
      originalTitle: 'SAFARI VOYAGE  PUB',
      credits: { ...STUDIO, roles: [ROLE.camera, ROLE.lighting] },
    }),
    youtube({
      id: '02',
      videoId: '5OZPlXn-yvU',
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 51,
      posterKey: 'please/safari-02',
      posterAlt: {
        en: 'A presenter seated at a glass desk beside a monitor showing the Safari Voyage logo, a small Tunisian flag on the desk.',
        fr: 'Une présentatrice assise à un bureau en verre, à côté d’un écran affichant le logo Safari Voyage, un petit drapeau tunisien sur le bureau.',
      },
      originalTitle: 'SAFARI VOYAGE PUB 2',
      credits: { ...STUDIO, roles: [ROLE.camera, ROLE.lighting] },
    }),
    youtube({
      id: '03',
      videoId: 'Nw4twh3il64',
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 51,
      posterKey: 'please/safari-03',
      posterAlt: {
        en: 'A presenter speaking to camera, with the on-screen line “Du 13 au 20 Août”.',
        fr: 'Une présentatrice s’adressant à la caméra, avec la mention à l’écran « Du 13 au 20 Août ».',
      },
      originalTitle: 'SAFARI VOYAGE PUB 3',
      credits: { ...STUDIO, roles: [ROLE.camera, ROLE.lighting] },
    }),
    youtube({
      id: '04',
      videoId: 'qndYym-S0Rw',
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 54,
      posterKey: 'please/safari-04',
      posterAlt: {
        en: 'A presenter in a white shirt seated against a pink wall with shelving and a plant, gesturing to camera.',
        fr: 'Une présentatrice en chemise blanche assise devant un mur rose garni d’étagères et d’une plante, en train de s’adresser à la caméra.',
      },
      originalTitle: 'SAFARI VOYAGE PUB 4',
      credits: { ...STUDIO, roles: [ROLE.camera, ROLE.lighting] },
    }),
  ],
}
