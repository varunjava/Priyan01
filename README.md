# PRIYAN — Princess Priya ki Personal Website

Yeh ek Netflix-style personal website hai. Isme profile selection, homepage,
7 photos (har photo ka apna gaana), 5 video slots, My List aur ek Special
section hai. Yeh HTML, CSS aur simple JavaScript se bana hai. Koi React ya
build tool nahi hai, aur koi paid service ya backend nahi chahiye.

---

## Project ka structure

```
priyan/
├── index.html        (page ka structure, normally edit nahi karna)
├── style.css         (design aur colours)
├── script.js         (website ka logic, normally edit nahi karna)
├── config.js         (ALL content yahan change hota hai)
├── README.md         (yeh guide)
└── assets/
    ├── photos/       photo-01.jpg se photo-07.jpg
    ├── music/        song-01.mp3 se song-07.mp3
    ├── videos/       video-01.mp4 se video-05.mp4
    └── icons/        favicon.svg
```

**Note:** Photos, gaane aur videos abhi nahi hain. Folders mein sirf ek
`.gitkeep` file hai. Aap apni files baad mein isi naam se daal sakte hain.
Jab tak files nahi hongi, site crash nahi hogi. Jahan file missing hogi
wahan "not added yet" message dikhega.

---

## 1. VS Code Web mein project kholna aur edit karna

1. Browser mein **vscode.dev** kholein (ya GitHub repo par `.` key dabayein).
2. **File → Open Folder** choose karein aur `priyan` folder select karein.
   Ya GitHub se repo open karne ke liye `github.dev` use karein.
3. Left side ki file list se file par click karein aur code edit karein.
4. Changes save karne ke liye `Ctrl + S` (Mac par `Cmd + S`) dabayein.

**Zaroori:** Files ke naam aur folder ke naam badalne se pehle sochein,
kyunki `config.js` mein unke paths likhe hain.

---

## 2. Website ka naam, headings aur messages badalna

Sab text **config.js** mein hai. Sirf quotes ke andar ka text badlein.

```javascript
site: {
  name: "PRIYAN",                       // Website ka naam
  tagline: "A small world made just for you",
  pageTitle: "PRIYAN | Princess Priya"  // Browser tab ka naam
},

hero: {
  title: "Princess Priya",              // Homepage ka bada heading
  description: "Yahan apna message likhein.",
  ...
}
```

**Rule:** Quotes `"` ke andar ka text badlein. Comma `,` aur brackets `{ }` mat hataiyein.

---

## 3. Photo captions badalna

`config.js` mein `photos` section dhoondhein. Har photo ka `caption` badlein:

```javascript
{
  id: "photo-01",
  image: "assets/photos/photo-01.jpg",
  title: "First Frame",                    // Card par dikhne wala naam
  caption: "Yahan apni caption likhein.",  // Viewer mein dikhne wala text
  songId: "song-01"
},
```

---

## 4. Saari 7 photos replace karna

1. Apni photos ko resize karein (lagbhag 1200 px width kaafi hai, taaki site fast rahe).
2. Unka naam **bilkul** yeh rakhein:
   `photo-01.jpg`, `photo-02.jpg`, ... `photo-07.jpg`
3. Unhe `assets/photos/` folder mein daal dein.
4. Homepage ki hero photo `hero.backgroundImage` mein hai. Yeh photo-01 hi hai.
   Alag photo chahiye to `"assets/photos/photo-01.jpg"` ko badal dein.
5. Profile screen ki photo `profile.image` mein hai. Usko bhi same tarah badal sakte hain.

**Tip:** `.jpeg` ya `.png` bhi chal sakti hai. Bas `config.js` mein path badalna hoga,
jaise `"assets/photos/photo-01.png"`.

---

## 5. Gaane add ya replace karna

1. Apne gaane **MP3** format mein convert karein.
2. Unka naam rakhein: `song-01.mp3` se `song-07.mp3`.
3. `assets/music/` folder mein daal dein.

**Important:** Gaane ke copyright ka dhyan rakhein. Personal use ke liye
apne gaane ya royalty-free gaane use karna sabse safe hai.

Gaane ka title aur artist name `config.js` mein badlein:

```javascript
{ id: "song-01", file: "assets/music/song-01.mp3", title: "Mera Pehla Gaana", artist: "Singer Name" },
```

---

## 6. Ek photo ko doosra gaana dena

`config.js` mein photo ka `songId` badlein.

Example: photo 03 ko song 05 chahiye:

```javascript
{
  id: "photo-03",
  image: "assets/photos/photo-03.jpg",
  title: "Quiet Evening",
  caption: "...",
  songId: "song-05"     // pehle "song-03" tha
},
```

---

## 7. 5 video slots mein videos add karna

1. Video ko **MP4** format mein rakhein (chhoti file size better hai).
2. Naam rakhein: `video-01.mp4` se `video-05.mp4`.
3. `assets/videos/` folder mein daal dein.
4. `config.js` mein us video ka `status` badlein:

```javascript
{
  id: "video-01",
  file: "assets/videos/video-01.mp4",
  title: "Hamari Pehli Yaad",
  description: "Ek chhota sa description.",
  status: "ready",              // "coming-soon" se "ready" kar diya
  comingSoonText: "Coming Soon"
},
```

Ready video par tap karne se woh full-screen mein play hogi.

---

## 8. "Coming Soon" text badalna

Har video ke `comingSoonText` ko badlein:

```javascript
comingSoonText: "Jaldi aa raha hai"
```

---

## 9. Website ko preview karna

**Sabse aasan tareeka:** `index.html` par right-click karein aur **Open with Live Server**
choose karein (VS Code mein Live Server extension install karna hoga).

**Doosra tareeka:** Folder mein `index.html` ko double-click karke browser mein kholein.
Kuch features (jaise audio) ko Live Server se test karna better hai.

**Phone par test:** Live Server ke baad jo network address dikhe, use phone par kholein
(phone aur computer same Wi-Fi par hon).

---

## 10. GitHub par changes upload karna

1. github.com par ek naya repository banayein, naam `priyan` rakhein.
2. Repository page par **Add file → Upload files** click karein.
3. Saari files aur folders (`assets` folder bhi) drag karke upload karein.
4. Neeche **Commit changes** button dabayein.

**Baad mein changes ke liye:** VS Code Web mein edit karke Source Control (left side ka branch icon)
mein **Commit** karein aur **Sync Changes** dabayein. Ya GitHub par file kholkar pencil icon se edit karein.

---

## 11. Netlify par deploy aur update karna

### Pehli baar deploy
1. **netlify.com** par free account banayein (GitHub se login kar sakte hain).
2. **Add new site → Import an existing project** choose karein.
3. GitHub repository `priyan` select karein.
4. Build settings mein kuch mat badlein. Build command khaali chhod dein
   aur publish directory mein `.` likhein.
5. **Deploy site** dabayein. Kuch second mein aapko ek link milega, jaise `https://random-name.netlify.app`.
6. Site ka naam badalne ke liye: **Site configuration → Change site name** mein jaayein.

### Update karna
Jab bhi GitHub par changes commit karenge, Netlify apne aap naya version deploy kar dega.
Kuch nahi karna padega.

---

## Zaroori checks

- Har photo, song aur video ka path `config.js` mein sahi hona chahiye.
- Autoplay: Browser gaana tabhi chalata hai jab user ek baar play button dabaye. Yeh normal hai.
- My List aapke browser mein save hoti hai (localStorage). Dusre device par woh list nahi dikhegi.

Happy building. Priya ke liye yeh website banane ke liye aapka shukriya!
