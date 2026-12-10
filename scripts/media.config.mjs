// Which original in /media feeds which slot on the site.
// Originals stay in /media (git-ignored, full resolution). `npm run media` writes web versions to public/media/.
// Slot names must match `src` values in src/data/media.ts and src/data/coaches.ts ('media/<slot>').
//
//   file:  photo in /media
//   video + t: grab a still from a video at t seconds
//   crop:  optional [left, top, width, height] as fractions of the original (zoom in on a subject).
//          Changing a crop doesn't change the source file's date, so re-run with --force or touch the source.
export const tourVideo = 'STOIK GYM TOUR.mp4'
export const promoDrone = 'drone vertical reel for holiday promo page.mp4'

export const images = {
  // Amenities
  equipment: { file: 'chrome plates.jpg' },
  recovery: { video: tourVideo, t: 13.5 },
  'cold-plunge': { video: tourVideo, t: 10.5 },
  posing: { file: '20260528SSM-39.jpg' },
  fuel: { video: tourVideo, t: 30.5 },
  apparel: { file: '20260805_STOIK ATHLETIX WEBSITE BANNER.png' },

  // Memberships promo video poster (first frame of the loop)
  'promo-drone': { video: promoDrone, t: 0 },

  // Coaching
  'coaching-in-person': { file: '20260325SSM-29.jpg' },
  'coaching-online': { file: '20250728SSM-38.jpg' },

  // Coaching page
  // Header montage: three training photos composed into one 16:10 image (like the apparel banner)
  'coaching-hero': { file: 'coaching hero montage.jpg' },
  'coaching-pt': { file: '20261114SSM-16.jpg' },
  'coaching-founder': { file: '20260814SSM-14.jpg' },
  'coaching-lifestyle': { file: '20260325SSM-25.jpg' },
  'fit-club': { file: 'fit club group pic.jpg' },
  'bodybuilding-club': { file: '20260528SSM-25.jpg' },

  // The Gym: highlights
  'equipment-lateral-raise': { file: 'skelcore lateral raise.jpg' },
  'posing-room': { file: 'posing room.jpg' },
  'pro-shop': { file: 'evogen protein.jpg' },
  // 3x3 grid of nine Full & Fit meals, cropped and color-graded from their Instagram grid (mealpreps.png)
  'meal-prep': { file: 'meal prep grid.jpg' },

  // The Gym: facility carousel
  'gallery-floor': { file: '20260801SSM-01.jpg' },
  'gallery-dumbbells': { file: 'dumbbell area.jpg' },
  'gallery-chest-press': { file: 'chest presses.jpg' },
  'gallery-cable': { file: 'cable machine.jpg' },
  'gallery-coaching-1': { file: '20260220SSM-29.jpg' },
  'gallery-straightbars': { file: 'chrome straightbars.jpg' },
  'gallery-leg-extension': { file: 'leg extension.jpg' },
  'gallery-low-row': { file: 'low row.jpg' },
  'gallery-coaching-2': { file: '20260220SSM-49.jpg' },
  'gallery-legs': { file: 'leg equipment.jpg' },
  'gallery-mural': { file: 'mural and cardio.jpg' },
  'gallery-floor-2': { file: '20261103SSM-01.jpg' },

  // About
  'about-founder': { file: 'jeremy coaching.jpg' },
  'about-community': { file: 'community.jpg' },

  // Coach portraits
  'coach-cinthia-beltran': { file: 'CINTHIA new.jpg' },
  'coach-logan-frushour': { file: 'LOGAN.jpg' },
  'coach-stephanie-pleasas': { file: 'coach steph.jpg' },
  'coach-michael-lopez': { file: 'coach michael.jpg' },
  'coach-mel-renee': { file: 'coach mel pfp.jpg' },
  'coach-tyler-brey': { file: 'coach tyler.jpg' },
  'coach-kevin-zaragoza': { file: 'coach kev pfp.jpg', crop: [0.02, 0.38, 0.62, 0.517] },
  'coach-alan-smith': { file: '20261125SSM-15.jpg', crop: [0.27, 0.3, 0.62, 0.517] },
  // Coach pages: in-action photos and intro video posters
  'coach-kevin-zaragoza-skelcore': { file: 'coach kevin.jpg' },
  'coach-kevin-zaragoza-row': { file: '20260325SSM-29.jpg' },
  'coach-kevin-zaragoza-intro': { video: '20260401_kevin intro .mp4', t: 1 },

  // Transformation Challenge page (/challenge): group photo, coaching photos, video poster (logo title card)
  'challenge-group': { file: '20261114SSM-45.jpg' },
  'challenge-hands-on': { file: '20261114SSM-14.jpg' },
  'challenge-talk': { file: '20261114SSM-16.jpg' },
  'challenge-stretch': { file: '20261114SSM-34.jpg' },
  'challenge-cue': { file: '20261114SSM-35.jpg' },
  'challenge-pulldown': { file: 'mike mendoza.jpg' },
  'challenge-pushups': { file: 'group.jpg' },
  'challenge-video': { video: 'STOIK TRANSFORMATION CHALLENGE WEBSITE VIDEO.mp4', t: 34 },

  // Full-bleed
  'final-cta': { file: 'WIDE GYM FLOOR.jpg' },
  // Coaching page closing banner: members and coaches gathered on the floor for a coaching session
  'coaching-group': { file: 'group.jpg' },
  'hero-poster': { video: tourVideo, t: 0.5 },
  // The Gym 3D tour: still from the drone video at the tour's start view (frame f_0001)
  'tour-poster': { video: 'Stoik Drone Footage.mp4', t: 0.1 },
}

/** Responsive widths generated for every image (never upscaled). */
export const widths = [480, 800, 1200, 1800]

/** Background loop for the home hero. Audio is stripped. */
export const heroVideo = {
  file: tourVideo,
  desktop: { out: 'hero-1080.mp4', vf: 'scale=1920:-2', crf: 32, maxrate: '1100k' },
  // Phones are portrait: center 9:16 crop so we don't ship pixels that get cropped away.
  mobile: { out: 'hero-720x1280.mp4', vf: 'crop=ih*9/16:ih,scale=720:-2', crf: 32, maxrate: '600k' },
}

/** Other videos: source file in /media → compressed MP4 in public/media (muted unless `audio: true`). Give each a poster in `images`. */
export const loops = [
  // Memberships page promo header (vertical drone flight over the floor)
  { file: promoDrone, out: 'promo-drone-720x1280.mp4', vf: 'scale=720:-2', fps: '24000/1001', crf: 27, maxrate: '1500k' },
  // Coach intro videos (with sound, played on tap on the coach's page)
  { file: '20260401_kevin intro .mp4', out: 'coach-kevin-zaragoza-intro.mp4', vf: 'scale=720:-2', fps: '24000/1001', crf: 27, maxrate: '1600k', audio: true },
  // Transformation Challenge film (2:45, captions burned in, with sound, played on tap)
  { file: 'STOIK TRANSFORMATION CHALLENGE WEBSITE VIDEO.mp4', out: 'challenge-film-720.mp4', vf: 'scale=1280:-2', fps: '24000/1001', crf: 28, maxrate: '1500k', audio: true },
]
