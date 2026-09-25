import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * One vertical advertising film for Frigotechnique, produced by Please.tn.
 *
 * Omar shot it and cut it. The role recorded is `videoEditing` rather than
 * `editing`, which in this repository also covers grading — only the cut is
 * confirmed, so only the cut is claimed.
 *
 * Source: supplied by Omar; dimensions and duration read off YouTube.
 */
export const frigotechnique: Project = {
  id: 'please-frigotechnique',
  slug: 'frigotechnique',
  status: 'published',
  title: { en: 'Frigotechnique', fr: 'Frigotechnique' },
  description: {
    en: 'Shot on location in Béja.',
    fr: 'Tourné en décor réel à Béja.',
  },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    client: 'Frigotechnique',
    production: 'Please.tn',
    roles: [ROLE.camera, ROLE.videoEditing],
    camera: ['Sony FX3'],
    editing: ['Adobe Premiere Pro'],
  },
  year: 2026,
  featured: true,
  order: -90,
  videos: [
    youtube({
      id: '01',
      videoId: 'YU-aX1N3Aoo',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 175,
      posterKey: 'please/frigotechnique-01',
      posterAlt: {
        en: 'A worker in a hairnet and a green Borj Lella Béja polo shirt, seen from behind among stainless steel tanks and pipework.',
        fr: 'Un ouvrier en charlotte et polo vert Borj Lella Béja, vu de dos parmi des cuves et des tuyauteries en inox.',
      },
      originalTitle: 'Frigotechnique Beja',
    }),
  ],
}
