import type { Project } from '../types.ts'
import { official } from '../title.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Single-film report for the Freesh channel.
 * Source: legacy/original-site/Gallery.html; YouTube oEmbed, checked 2026-09-24.
 */
export const ramFighting: Project = {
  id: 'freesh-ram-fighting',
  slug: 'ram-fighting',
  status: 'published',
  officialTitle: official('نطيح الأكباش - غرام و لا حرام ؟'),
  title: {
    en: 'Ram Fighting — Passion or Sin?',
    fr: 'Combats de béliers — passion ou péché ?',
  },
  description: {
    en: 'A field report on ram fighting in Tunisia, shot on location with a single camera.',
    fr: 'Un reportage de terrain sur les combats de béliers en Tunisie, tourné en décor réel à une caméra.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    production: 'Freesh',
    productionPublished: true,
    roles: [ROLE.camera, ROLE.lighting],
    camera: ['Sony A7III'],
    lens: ['Sigma 24-70mm'],
    lighting: ['Godox'],
    audio: ['DJI Mic 2'],
  },
  featured: true,
  order: 3,
  videos: [
    youtube({
      id: '01',
      videoId: '-Ok3x5VtmPo',
      posterKey: 'poster/yt-01',
      posterAlt: {
        en: 'Title card showing two rams locking horns.',
        fr: 'Carton-titre montrant deux béliers qui s’affrontent.',
      },
      originalTitle: 'نطيح الأكباش - غرام و لا حرام ؟',
    }),
  ],
}
