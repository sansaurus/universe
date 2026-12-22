/**
 * ALL PERSONAL CONTENT LIVES HERE.
 * Replace anything in [square brackets]. You do not need to touch the components.
 *
 * Photo and music paths are relative to the public/ folder:
 *   public/photos/welcome.jpg  ->  'photos/welcome.jpg'
 */

export const content = {
  siteTitle: 'Our Little Universe',

  // Used on the Welcome page and the screen after it.
  herName: '[Her Name]',

  welcome: {
    eyebrow: 'Our Little Universe',
    greeting: 'Happy Birthday,',
    message: '[Write a short, sweet welcome message for her here.]',
    buttonLabel: 'Enter My Universe',
    footnote: 'Made with love, just for you',

    // Set photo to null to hide the Polaroid completely.
    photo: 'photos/welcome.jpg',
    photoCaption: '[A little caption]',
    photoAlt: 'A favourite photo of us',
  },

  universe: {
    heading: 'Welcome to our universe,',
    message: '[A line or two about what she will find here.]',
  },

  // ------------------------------------------------------------------
  // Not shown yet. You can start collecting these for later phases.
  // Copy an entry inside [ ] to add more.
  // ------------------------------------------------------------------

  // Phase 2: photo gallery
  memories: [
    { photo: 'photos/memory-1.jpg', date: '[Date]', caption: '[Caption]', story: '[The story]' },
  ],

  // Phase 3: relationship timeline (photo is optional)
  story: [
    { date: '[Date]', title: '[Milestone]', description: '[What happened]', photo: null },
  ],

  // Phase 4: reason cards
  reasons: ['[A reason you love her]'],

  // Phase 4: envelopes
  letters: [
    { id: 'miss-me', label: 'Open when you miss me', body: '[Your letter]' },
    { id: 'sad', label: "Open when you're sad", body: '[Your letter]' },
    { id: 'hug', label: 'Open when you need a hug', body: '[Your letter]' },
    { id: 'birthday', label: 'Open on your birthday', body: '[Your letter]' },
  ],

  // Phase 5: gift box
  surprise: {
    message: '[Your birthday message]',
    finalLetter: '[Your final birthday letter]',
  },

  // Phase 5: music player
  music: { src: 'music/our-song.mp3', title: '[Song title]' },
}
