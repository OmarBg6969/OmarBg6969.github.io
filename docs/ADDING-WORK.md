# Adding new work

You do not need to write code to add a project to this site. You need to know
the facts about the work, and you need to leave blank anything you are not sure
of.

---

## FASTEST WAY TO ADD NEW WORK WITH CLAUDE CODE

**1. Upload the finished video to Vimeo or YouTube.**
Full-length videos are never stored in this repository. They live on the
platform, and the site embeds them only after a visitor presses play.

**2. Put only the small files in the repository.**

| Goes in the repo                            | Where                        |
| ------------------------------------------- | ---------------------------- |
| Poster / thumbnail, one per video            | `media/video/posters/`       |
| Photographs                                  | `media/photo/`               |
| Short muted preview loop (optional, < 3 MB)  | `media/video/reels/`         |

**3. Give Claude the information.** Open Claude Code in this folder and paste
the form below, filled in as far as you can.

**4. Let Claude create or update the project file.** It writes
`content/projects/<slug>.ts`, registers it in `content/projects/index.ts`,
registers your images in `scripts/build-media.mjs`, and runs `npm run media` to
generate the responsive sizes.

**5. Preview it locally.**

```bash
npm run dev
```

Then open <http://localhost:5173>. Click through the project in both languages
and in both themes.

**6. Publish only after you have looked at it.**

```bash
npm run release
```

Then commit. Nothing is live until you do.

---

## The form

Copy everything between the lines, fill in what you know, and **leave anything
you are not sure about completely empty**. An empty field is never guessed at
and never printed — it simply does not appear on the page. A wrong field is
much worse than a missing one.

```
NEW PROJECT

Official project title (exactly as published, in its own script):
Original language of that title (Arabic / French / English / other):
English translation of the title (if any):
French translation of the title (if any):

Is this title the published name of one work, or a label I made up
to group several pieces?   (published name / my own grouping label)

Client (who commissioned it, if anyone):
Production (the company or channel that produced and published it):
Is this my own project, or someone else's production I worked on?
   (my own / I contributed to it)
My role on it (camera / lighting / editing / photography / …):
Year:

Format (16:9 horizontal / 9:16 vertical / photography):
These videos are:   (episodes / videos / reels / films)

Videos — one block per video:
   Vimeo or YouTube URL:
   Exact published title (copy and paste it, do not retype):
   Is it horizontal or vertical? (Claude reads the real size off the platform
   and will correct this, so a guess here is harmless):
   What it is about, in English (optional):
   What it is about, in French (optional):
   Poster filename:
   Preview loop filename (optional):
   Camera:
   Lens:
   Lighting:
   Audio:
   Editing software:

Photographs — filenames, and what is actually in each frame:

Featured on the homepage?   (yes / no)
Publish now, or keep it as a draft?   (published / draft)
```

---

## The fields that matter most

**The official title.** Copy and paste it from YouTube or Vimeo — do not retype
it and do not translate it. If the work was published in Arabic, the Arabic
title is what the site shows as the title, in both languages, with the English
or French translation underneath it in a smaller line. That is deliberate: the
name of a work is the name its makers gave it.

**Who produced it.** If a company produced and published the work, say so. The
site then writes, from the facts and not from a sentence anyone had to
remember:

> Two episodes produced and published by Freesh. Omar Bougamha contributed
> camera and lighting.

and records you in the page's machine-readable data as a *contributor* to their
production — not as its creator. Only work that is genuinely yours is credited
to you as creator. This is the single most important field on the form.

**Horizontal or vertical.** You do not have to work this out. Claude reads the
finished video's real pixel size off YouTube or Vimeo and records it, and the
player, the poster, the playlist thumbnail and the listing all follow from that
one measurement. A `/shorts/` link does not prove a video is vertical and a
`youtu.be` link does not prove it is horizontal, so neither is ever used as
evidence.

**Videos that are still uploading.** A video the platform has not finished
processing has no size to read and no frame to take a poster from. Claude keeps
it in `content/intake.ts` with its link and the reason, publishes the rest of
the project around it, and tells you which ones to come back for. Nothing you
send is ever dropped.

**What the videos are.** `episodes` for a series, `reels` for vertical social
films, `videos` or `films` otherwise. The interface uses your answer for the
playlist heading (`EPISODES · 2`), the numbering (`EP 01`) and the count under
the title (`4 reels`). Several videos published together are not automatically
a series, so this is always stated and never guessed.

**Anything you are unsure of.** Leave it blank. A project with three known facts
looks considered. A project with a guessed client looks careless the first time
someone who was there reads it.

---

## What Claude will do with the form

1. Create `content/projects/<slug>.ts` from your answers, with
   `officialTitle`, `mediaGrouping` and `authorship` filled in from the
   relevant lines above.
2. Register the posters and photographs in `scripts/build-media.mjs` and run
   `npm run media` to build every size and format.
3. Add the project to `content/projects/index.ts`, and to `featuredOrder` if
   you said it should be on the homepage.
4. Run `npm run content:check`, which refuses malformed or half-finished
   records before they can reach a page.
5. Show you the local preview URL.

If a fact is missing, Claude will ask rather than invent it.

---

## Changing something that is already there

Everything is in `content/` — see [EDITING.md](EDITING.md). The files you are
most likely to want:

| To change                       | Edit                             |
| ------------------------------- | -------------------------------- |
| Your name, title, contact, portrait | `content/site.config.ts`     |
| A project's titles or credits   | `content/projects/<slug>.ts`     |
| Which projects are on the homepage, and in what order | `content/projects/index.ts` (`featuredOrder`) |
| Interface wording               | `content/i18n/en.ts`, `content/i18n/fr.ts` |

You never need to open anything in `app/`.
