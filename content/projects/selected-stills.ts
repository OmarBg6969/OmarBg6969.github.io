import type { Project } from '../types.ts'
import { ROLE, photo } from './_helpers.ts'

/**
 * Seven photographs from the previous site that do not belong to a commission
 * and do not belong to each other beyond the eye behind them: architecture,
 * night, and one still life.
 *
 * They are presented honestly as a personal selection rather than invented into
 * a client shoot. If any of them later turn out to belong to a named job, move
 * that photograph into its own project file.
 *
 * Source: legacy/original-site/Gallery.html (photo grid items 7-12 and 14).
 * The original site's item 13 has no source file anywhere in the repository or
 * its history.
 */
/*
 * ARCHIVED on 2026-09-26 at Omar's request.
 *
 * `archived` is not `deleted`: the record, its media and its credits are all
 * still here and still valid. It is simply no longer public — `isPublic()`
 * admits only `published`, so the project leaves every listing, the homepage,
 * the category counts, the sitemap and the prerendered routes at once, and its
 * URL answers a real 404 rather than a thin page. Setting `status` back to
 * `published` restores it exactly as it was.
 */
export const selectedStills: Project = {
  id: 'photo-selected-stills',
  slug: 'selected-stills',
  status: 'archived',
  title: { en: 'Selected Stills', fr: 'Photographies choisies' },
  titleRole: 'collection',
  description: {
    en: 'A personal selection: façades, corridors, a late sun, and the tools of the job.',
    fr: 'Une sélection personnelle : des façades, des couloirs, un soleil tardif et les outils du métier.',
  },
  categories: ['photography'],
  primaryCategory: 'photography',
  contentKind: 'photography',
  authorship: 'creator',
  credits: {
    roles: [ROLE.photography],
  },
  featured: false,
  order: 2,
  gallery: [
    photo('01', 'photo/stills-courtyard-facade', {
      en: 'Looking up a narrow light well between two ornate façades to a strip of blue sky.',
      fr: 'Vue en contre-plongée d’une courette étroite entre deux façades ouvragées, vers une bande de ciel bleu.',
    }),
    photo('02', 'photo/stills-alley-graffiti', {
      en: 'A graffiti-covered wall running down a sunlit alley, a parked car at the far end.',
      fr: 'Un mur couvert de graffitis le long d’une ruelle ensoleillée, une voiture garée au fond.',
    }),
    photo('03', 'photo/stills-stairwell-lamps', {
      en: 'A dark stairwell lit by a single wall lamp, carved faces mounted on the plaster beside it.',
      fr: 'Une cage d’escalier sombre éclairée par une seule applique, des visages sculptés fixés au plâtre à côté.',
    }),
    photo('04', 'photo/stills-wall-downlight', {
      en: 'A downlight throwing a hard cone of light onto a tagged wall in an otherwise black room.',
      fr: 'Un spot projetant un cône de lumière franc sur un mur tagué, dans une pièce par ailleurs plongée dans le noir.',
    }),
    photo('05', 'photo/stills-camera-collection', {
      en: 'A row of vintage film cameras and lenses laid out on a table in low light.',
      fr: 'Une rangée d’appareils photo argentiques anciens et d’optiques disposés sur une table, en faible lumière.',
    }),
    photo('06', 'photo/stills-sunset-birds', {
      en: 'A flock of birds crossing a low orange sun above an empty roadside.',
      fr: 'Une nuée d’oiseaux traversant un soleil bas et orangé au-dessus d’un bord de route désert.',
    }),
    photo('07', 'photo/stills-vintage-car-night', {
      en: 'A pale vintage Peugeot parked under palms at night, its chrome catching the street light.',
      fr: 'Une vieille Peugeot claire garée sous des palmiers la nuit, ses chromes accrochant la lumière de la rue.',
    }),
  ],
}
