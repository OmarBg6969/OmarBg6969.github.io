import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Five episodes of the same podcast, published on the Freesh channel.
 *
 * Grouped as one project because the five YouTube titles carry the same series
 * name and consecutive episode numbers — a signal from the source, not a guess.
 * Roles and equipment differ per episode and are recorded per episode.
 *
 * Source: legacy/original-site/Gallery.html (roles, equipment, video ids);
 * YouTube oEmbed (titles, channel), checked 2026-09-24.
 */
const THREE_CAMERA = {
  camera: ['3 × Sony A7III'],
  lens: ['3 × Sigma 24-70mm'],
  lighting: ['Godox'],
}

export const hadraPodcast: Project = {
  id: 'freesh-hadra-podcast',
  slug: 'hadra-podcast',
  status: 'published',
  title: {
    en: 'HADRA Podcast',
    fr: 'HADRA Podcast',
  },
  description: {
    en: 'A Tunisian interview podcast on economics, law and public life. Five episodes across two seasons, shot on a three-camera set-up.',
    fr: 'Un podcast d’entretiens tunisien consacré à l’économie, au droit et à la vie publique. Cinq épisodes sur deux saisons, tournés à trois caméras.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  credits: {
    production: 'Freesh',
    roles: [ROLE.camera, ROLE.lighting, ROLE.editing],
  },
  featured: true,
  order: 1,
  videos: [
    youtube({
      id: '01',
      videoId: '7NuuposBWxQ',
      posterKey: 'poster/yt-03',
      posterAlt: {
        en: 'HADRA Podcast episode 1 title card.',
        fr: 'Carton-titre du premier épisode de HADRA Podcast.',
      },
      originalTitle:
        'HADRA PODCAST #1 | تاثير قانون الشيكات الجديد على الاقتصاد في تونس | مع خلود التومي',
      label: {
        en: 'Episode 1 — The new cheque law and the Tunisian economy',
        fr: 'Épisode 1 — La nouvelle loi sur les chèques et l’économie tunisienne',
      },
      credits: { ...THREE_CAMERA, roles: [ROLE.camera, ROLE.lighting, ROLE.editing] },
    }),
    youtube({
      id: '02',
      videoId: '24ufRpi1gnM',
      posterKey: 'poster/yt-02',
      posterAlt: {
        en: 'HADRA Podcast episode 2 title card.',
        fr: 'Carton-titre du deuxième épisode de HADRA Podcast.',
      },
      originalTitle:
        'HADRA PODCAST #2 | شنوا بش يأثر تنقيح مجلّة الشغل على الاقتصاد في تونس ؟| مع كريم الطرابلسي',
      label: {
        en: 'Episode 2 — Reforming the labour code',
        fr: 'Épisode 2 — La révision du code du travail',
      },
      credits: { ...THREE_CAMERA, roles: [ROLE.camera, ROLE.lighting, ROLE.editing] },
    }),
    youtube({
      id: '03',
      videoId: 'naxcXQjeeKE',
      posterKey: 'poster/yt-06',
      posterAlt: {
        en: 'HADRA Podcast episode 3 title card.',
        fr: 'Carton-titre du troisième épisode de HADRA Podcast.',
      },
      originalTitle: 'HADRA PODCAST #3 | المحكمة الدستورية في تونس | مع منى كريم',
      label: {
        en: 'Episode 3 — The Constitutional Court in Tunisia',
        fr: 'Épisode 3 — La Cour constitutionnelle en Tunisie',
      },
      credits: { ...THREE_CAMERA, roles: [ROLE.camera, ROLE.lighting] },
    }),
    youtube({
      id: '04',
      videoId: '5wVE03yeOuU',
      posterKey: 'poster/yt-05',
      posterAlt: {
        en: 'HADRA Podcast episode 4 title card.',
        fr: 'Carton-titre du quatrième épisode de HADRA Podcast.',
      },
      originalTitle: 'HADRA PODCAST #4 | الشركات الأهلية في تونس | مع لطفي بن عيسى',
      label: {
        en: 'Episode 4 — Community companies in Tunisia',
        fr: 'Épisode 4 — Les sociétés communautaires en Tunisie',
      },
      credits: { ...THREE_CAMERA, roles: [ROLE.camera, ROLE.lighting] },
    }),
    youtube({
      id: '05',
      videoId: 'oYYh7VXvCcg',
      posterKey: 'poster/yt-08',
      posterAlt: {
        en: 'HADRA Podcast season two, episode 1 title card.',
        fr: 'Carton-titre du premier épisode de la saison 2 de HADRA Podcast.',
      },
      originalTitle:
        'HADRA PODCAST S02 #1| الجامعة في تونس موش كيما تتوقعها | مع ريان بوعجاجة',
      label: {
        en: 'Season 2, episode 1 — University in Tunisia',
        fr: 'Saison 2, épisode 1 — L’université en Tunisie',
      },
      credits: { camera: ['3 × Sony A7III'], roles: [ROLE.camera, ROLE.lighting, ROLE.editing] },
    }),
  ],
}
