/*
  =====================================================================
  PRIYAN — CONFIG FILE
  ---------------------------------------------------------------------
  This is the ONLY file you need to edit to change website content.
  - Change text inside the quotes "like this".
  - Do not delete commas or brackets { } [ ].
  - Photo and song file paths are set here too.
  =====================================================================
*/

window.PRIYAN_CONFIG = {

  /* ---------------------------------------------------------------
     1. WEBSITE NAME AND BRANDING
     --------------------------------------------------------------- */
  site: {
    name: "PRIYAN",
    tagline: "A small world made just for you",
    pageTitle: "PRIYAN | Princess Priya",
    favicon: "assets/icons/favicon.svg",
    footerText: "Made with care for Princess Priya.",
    year: 2026
  },

  /* ---------------------------------------------------------------
     2. PROFILE SELECTION SCREEN
     --------------------------------------------------------------- */
  profile: {
    screenTitle: "Who's watching?",
    name: "Princess",
    subtitle: "Priya",
    image: "assets/photos/photo-01.jpg",
    enterLabel: "Enter"
  },

  /* ---------------------------------------------------------------
     3. NAVIGATION LABELS
     (used on both the top desktop menu and the bottom mobile bar)
     --------------------------------------------------------------- */
  navigation: [
    { id: "home",    label: "Home",     icon: "home" },
    { id: "photos",  label: "Photos",   icon: "photo" },
    { id: "videos",  label: "Videos",   icon: "play" },
    { id: "mylist",  label: "My List",  icon: "plus" },
    { id: "special", label: "Special",  icon: "heart" }
  ],

  /* ---------------------------------------------------------------
     4. HOMEPAGE HERO (the big cinematic top section)
     --------------------------------------------------------------- */
  hero: {
    badge: "Featured",
    title: "Princess Priya",
    description: "Some photos, some songs, and a few words that matter. Take your time and enjoy every moment here.",
    backgroundImage: "assets/photos/photo-01.jpg",
    primaryButtonLabel: "View Photos",
    primaryButtonTarget: "photos",
    secondaryButtonLabel: "Read Special Message",
    secondaryButtonTarget: "special"
  },

  /* ---------------------------------------------------------------
     5. HOMEPAGE CONTENT ROWS
     (row titles shown above each horizontal row of cards)
     --------------------------------------------------------------- */
  rows: {
    photosTitle: "Photo Gallery",
    photosSubtitle: "Seven moments, each with its own song",
    videosTitle: "Videos",
    videosSubtitle: "Coming soon",
    myListTitle: "My List",
    myListEmptyText: "Tap the + button on any photo or video to save it here.",
    specialTitle: "Special Message",
    specialSubtitle: "Read it whenever you want"
  },

  /* ---------------------------------------------------------------
     6. PHOTOS (exactly 7 slots)
     Each photo has:
       - id:       keep as is
       - image:    the photo file path inside assets/photos/
       - title:    short title shown on the card
       - caption:  longer text shown in the full-screen viewer
       - songId:   which song plays for this photo (song-01 to song-07)
     --------------------------------------------------------------- */
  photos: [
    {
      id: "photo-01",
      image: "assets/photos/photo-01.jpg",
      title: "First Frame",
      caption: "Confidence is your real superpower.",
      songId: "song-01"
    },
    {
      id: "photo-02",
      image: "assets/photos/photo-02.jpg",
      title: "Golden Hour",
      caption: "Don't seek perfection, embrace yourself.",
      songId: "song-02"
    },
    {
      id: "photo-03",
      image: "assets/photos/photo-03.jpg",
      title: "Quiet Evening",
      caption: "You're unique, and that's your beauty.",
      songId: "song-03"
    },
    {
      id: "photo-04",
      image: "assets/photos/photo-04.jpg",
      title: "Bright Day",
      caption: "Your worth is beyond your appearance.",
      songId: "song-04"
    },
    {
      id: "photo-05",
      image: "assets/photos/photo-05.jpg",
      title: "Soft Light",
      caption: "Stop comparing, start appreciating yourself.",
      songId: "song-05"
    },
    {
      id: "photo-06",
      image: "assets/photos/photo-06.jpg",
      title: "Open Road",
      caption: "Confidence is your real superpower .",
      songId: "song-06"
    },
    {
      id: "photo-07",
      image: "assets/photos/photo-07.jpg",
      title: "Last Scene",
      caption: "Don't seek perfection, embrace yourself.",
      songId: "song-07"
    }
  ],

  /* ---------------------------------------------------------------
     7. SONGS (exactly 7, one for each photo)
     Each song has:
       - id:      keep as is (song-01 to song-07)
       - file:    the audio file path inside assets/music/
       - title:   song name shown in the photo viewer
       - artist:  artist label shown under the title
     --------------------------------------------------------------- */
  songs: [
    { id: "song-01", file: "assets/music/song-01.mp3", title: "Song Title One",   artist: "Artist Name" },
    { id: "song-02", file: "assets/music/song-02.mp3", title: "Song Title Two",   artist: "Artist Name" },
    { id: "song-03", file: "assets/music/song-03.mp3", title: "Song Title Three", artist: "Artist Name" },
    { id: "song-04", file: "assets/music/song-04.mp3", title: "Song Title Four",  artist: "Artist Name" },
    { id: "song-05", file: "assets/music/song-05.mp3", title: "Song Title Five",  artist: "Artist Name" },
    { id: "song-06", file: "assets/music/song-06.mp3", title: "Song Title Six",   artist: "Artist Name" },
    { id: "song-07", file: "assets/music/song-07.mp3", title: "Song Title Seven", artist: "Artist Name" }
  ],

  /* ---------------------------------------------------------------
     8. PHOTO VIEWER LABELS (full-screen photo screen buttons)
     --------------------------------------------------------------- */
  viewer: {
    closeLabel: "Close",
    previousLabel: "Previous photo",
    nextLabel: "Next photo",
    playLabel: "Play song",
    pauseLabel: "Pause song",
    muteLabel: "Mute",
    unmuteLabel: "Unmute",
    addToListLabel: "Add to My List",
    removeFromListLabel: "Remove from My List",
    tapToPlayHint: "Tap play to start the song for this photo.",
    counterSeparator: " of ",
    nowPlayingLabel: "Now playing"
  },

  /* ---------------------------------------------------------------
     9. VIDEOS (exactly 5 slots)
     Each video has:
       - id:           keep as is (video-01 to video-05)
       - file:         video file path inside assets/videos/
       - title:        title shown on the card
       - description:  short description shown on the card
       - status:       "coming-soon" or "ready"
                       Change to "ready" once you add the video file
       - comingSoonText: message shown while status is "coming-soon"
     --------------------------------------------------------------- */
  videos: [
    {
      id: "video-01",
      file: "assets/videos/video-01.mp4",
      title: "Video One",
      description: "video nhi bheja tumne *( angry)*.",
      status: "coming-soon",
      comingSoonText: "Coming Soon"
    },
    {
      id: "video-02",
      file: "assets/videos/video-02.mp4",
      title: "Video Two",
      description: "gussa hu tum se video nhi bheja",
      status: "coming-soon",
      comingSoonText: "Coming Soon"
    },
    {
      id: "video-03",
      file: "assets/videos/video-03.mp4",
      title: "Video Three",
      description: "video bhej dena please",
      status: "coming-soon",
      comingSoonText: "Coming Soon"
    },
    {
      id: "video-04",
      file: "assets/videos/video-04.mp4",
      title: "Video Four",
      description: "gadhi .",
      status: "coming-soon",
      comingSoonText: "Coming Soon"
    },
    {
      id: "video-05",
      file: "assets/videos/video-05.mp4",
      title: "Video Five",
      description: "pagli",
      status: "coming-soon",
      comingSoonText: "Coming Soon"
    }
  ],

  /* ---------------------------------------------------------------
     10. MY LIST PAGE LABELS
     --------------------------------------------------------------- */
  myList: {
    pageTitle: "My List",
    pageSubtitle: "Your saved photos and videos",
    emptyTitle: "Nothing saved yet",
    emptyText: "Save your favourite photos and videos and they will appear here.",
    clearButtonLabel: "Clear List",
    clearConfirmText: "Remove everything from My List?"
  },

  /* ---------------------------------------------------------------
     11. SPECIAL SECTION (personal appreciation messages)
     Each message has:
       - title: small heading
       - text:  the message itself
     Add or remove messages by copying a block and keeping the commas right.
     --------------------------------------------------------------- */
  special: {
    pageTitle: "For Princess Priya",
    pageSubtitle: "A few words, written with care",
    messages: [
      {
        title: "A Note to You",
        text: "Some people don't even realise how special they are. They just show up, be themselves, and somehow make ordinary moments feel a little more beautiful. You're one of those people, Priya. Never change that. ."
      },
      {
        title: "Little Things I Appreciate About You ",
        text: "One thing I truly appreciate about you is simply the person you are. I love how even the little things about you can make a difference in my day. The way you talk, your personality, your little habits, and the way you see things make you special to me. I might not always say it, but I notice and appreciate more about you than you probably realise. I'm genuinely grateful to have someone like you in my life. "
      },
      {
        title: "Here's to More Beautiful Moments",
        text: "I don't know what the future holds, but I hope it brings you countless reasons to smile, new experiences to enjoy, and dreams that slowly turn into reality. I hope you never lose the little things that make you who you are. And wherever life takes you, I hope you always find happiness, genuine people, and moments worth remembering. Keep shining and being yourself. You deserve all the beautiful things coming your way."
      }
    ]
  },

  /* ---------------------------------------------------------------
     12. GENERAL BUTTON LABELS AND MESSAGES
     --------------------------------------------------------------- */
  buttons: {
    back: "Back",
    home: "Home",
    switchProfile: "Switch Profile",
    play: "Play",
    more: "More Info",
    save: "Save",
    saved: "Saved",
    close: "Close"
  },

  messages: {
    audioBlocked: "Tap play to start the music.",
    audioMissing: "This song file is not added yet.",
    photoMissing: "This photo is not added yet.",
    videoMissing: "This video is not added yet.",
    storageUnavailable: "Your browser does not allow saving right now. Your list will reset when you close the page."
  },

  /* ---------------------------------------------------------------
     13. FOOTER LINKS (optional labels)
     --------------------------------------------------------------- */
  footer: {
    navigationTitle: "Explore and thanks me later , heheheheh ",
    copyrightLine: "PRIYAN. All rights reserved to anand"
  }
};
