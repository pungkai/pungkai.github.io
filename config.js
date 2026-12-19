/* =====================================================================
   📝 ไฟล์ตั้งค่าเว็บ pungkai (config.js)
   ---------------------------------------------------------------------
   แก้ข้อมูลเว็บได้ที่ไฟล์นี้ไฟล์เดียว ไม่ต้องเปิดไฟล์ index.html เลย

   วิธีแก้แบบง่าย ๆ
   1) แก้เฉพาะข้อความที่อยู่ใน "เครื่องหมายคำพูด" เท่านั้น
        ถูก:  quote: "ชีวิตคือการเดินทาง",
        ผิด:  quote: ชีวิตคือการเดินทาง,        ← ลืมใส่ " "
   2) อย่าลบเครื่องหมาย ,  {  }  [  ]  ที่อยู่ท้าย/รอบ ๆ ข้อความ
   3) ถ้าในข้อความต้องมีเครื่องหมาย " ให้พิมพ์เป็น \" แทน
   4) แก้เสร็จ กด Save แล้วรีเฟรชหน้าเว็บ (F5)
   5) ถ้าแก้แล้วเว็บขึ้นกล่องแดงว่า "ไฟล์ config.js มีจุดผิด"
      ให้ย้อนดูบรรทัดที่เพิ่งแก้ ว่าลืม " หรือ , ไหม

   ⚠️ ไฟล์นี้ต้องอยู่ในโฟลเดอร์เดียวกับ index.html เสมอ
   ===================================================================== */

/* =====================================================================
   🖼️ วิธีใส่รูป (ทุกคนที่เข้าเว็บจะเห็นรูปเดียวกัน)
   ---------------------------------------------------------------------
   1) เอารูปไปใส่ในโฟลเดอร์ images (อยู่ข้าง ๆ index.html)
   2) พิมพ์ชื่อรูปลงในช่อง image ด้านล่าง โดยขึ้นต้นด้วย images/
        เช่น  profileImage: "images/me.jpg",
   • ชื่อไฟล์ต้องตรงเป๊ะ รวมถึง .jpg / .png และตัวพิมพ์เล็ก-ใหญ่
     (แนะนำตั้งชื่อรูปเป็นภาษาอังกฤษ ไม่มีเว้นวรรค เช่น friend1.jpg)
   • หรือจะใส่ลิงก์รูปจากเน็ตก็ได้ เช่น "https://..../photo.jpg"
   • ช่องไหนยังไม่มีรูป ให้ปล่อยว่าง "" ไว้ เว็บจะขึ้นกรอบว่างให้เอง
   ===================================================================== */
const CONFIG = {
  // แสดงฉากเปิดเรื่องตอนเข้าเว็บไหม (true = แสดง, false = ข้าม)
  showIntro: true,

  // โหมดใส่รูป
  //   true  = คลิกช่องรูปเพื่อใส่รูปจากเครื่องได้ (ใช้ตอนกำลังใส่รูป)
  //           ใส่ครบแล้วกดปุ่ม "เสร็จแล้ว" มุมล่างซ้าย → ได้ไฟล์ photos.js
  //           ส่งไฟล์ photos.js ให้ Claude เพื่อล็อกรูป
  //   false = ล็อกแล้ว คนเข้าเว็บดูได้อย่างเดียว เปลี่ยนรูปไม่ได้
  editMode: false,

  /* ---------- หน้า Home ---------- */
  fullName: "Poravit Samakkeekoasakun",
  nickname: "pungkai",

  // ✏️ ข้อความแนะนำตัวสั้น ๆ ใต้ชื่อ
  // (ปล่อยว่าง "" = ไม่แสดงข้อความ)
  tagline: "",

  // ✏️ รูปตัวเอง เช่น "images/me.jpg" (ปล่อย "" ถ้ายังไม่มีรูป)
  profileImage: "images/profile.jpg",

  // ✏️ คำคม
  quote: "ถ้าตื่นแล้วง่วง ก็นอนต่อ",
  quoteAuthor: "— pungkai",

  // ✏️ ประวัติชีวิต (1 ข้อความ = 1 ย่อหน้า เพิ่มได้เรื่อย ๆ)
  history: [
    "1. เกิด",
    "2. แก่",
    "3. เจ็บ",
    "4. ตาย (อาจจะยัง)"
  ],

  /* ---------- หน้า Hobby ---------- */
  // ✏️ เกมที่ชอบ (image = รูปปกเกม เช่น "images/lol.jpg")
  games: [
    { name: "League of Legends", image: "images/game-lol.jpg" },
    { name: "Dark and Darker",   image: "images/game-darkanddarker.jpg" },
    { name: "Apex Legends",      image: "images/game-apex.jpg" },
    { name: "Deadlock",          image: "images/game-deadlock.jpg" }
  ],
  // ✏️ รูปแบดมินตัน เช่น "images/badminton.jpg"
  badmintonImage: "images/badminton.jpg",
  // ข้อความใต้ส่วนกีฬา
  sportQuote: "ข้าพเจ้าเล่นกีฬาอื่นได้อย่างกากเกินไปเพราะงั้นอย่าหานับรวมมาเลยเถิดโยม",

  /* ---------- หน้า Memory ---------- */
  // ✏️ title = หัวข้อ, detail = รายละเอียด, image = รูป เช่น "images/m1.jpg"
  //    (ใส่ year: "..." เพิ่มได้ ถ้าอยากให้มีป้ายปี/ชั้นบนการ์ด)
  //    (pos: "center 80%" = เลื่อนจุดที่โชว์ของรูปลงล่าง ถ้ารูปโดนตัดหน้าคน)
  memory: {
    junior: [ // ม.ต้น
      { title: "", detail: "", image: "images/memory/junior1.jpg" },
      { title: "", detail: "", image: "images/memory/junior2.jpg" },
      { title: "", detail: "", image: "images/memory/junior3.jpg" }
    ],
    senior: [ // ม.ปลาย
      { title: "", detail: "", image: "images/memory/senior1.jpg" },
      { title: "", detail: "", image: "images/memory/senior2.jpg", pos: "center 80%" },
      { title: "", detail: "", image: "images/memory/senior3.jpg" }
    ]
  },

  /* ---------- หน้า FriendShip (8 ช่อง — เพิ่ม/ลบบรรทัดได้) ---------- */
  // ✏️ image = รูป เช่น "images/m1.jpg", caption = ชื่อ/แคปชัน
  friends: [
    { image: "images/friends/friend1.jpg", caption: "" },
    { image: "images/friends/friend2.jpg", caption: "" },
    { image: "images/friends/friend3.jpg", caption: "" },
    { image: "images/friends/friend4.jpg", caption: "" },
    { image: "images/friends/friend5.jpg", caption: "" },
    { image: "images/friends/friend6.jpg", caption: "" },
    { image: "images/friends/friend7.jpg", caption: "" },
    { image: "images/friends/friend8.jpg", caption: "" }
  ],

  /* ---------- หน้า Maid (5 คน) ---------- */
  // ✏️ คนแรก = รูปกลาง (ใหญ่สุด), คนที่ 2-3 = ฝั่งซ้าย, คนที่ 4-5 = ฝั่งขวา
  //    name = ชื่อใต้รูป (ปล่อย "" = ไม่แสดงชื่อ)
  maids: [
    { image: "images/maid/maid1.jpg", name: "" },
    { image: "images/maid/maid2.jpg", name: "" },
    { image: "images/maid/maid3.jpg", name: "" },
    { image: "images/maid/maid4.jpg", name: "" },
    { image: "images/maid/maid5.jpg", name: "" }
  ]
};

/* =====================================================================
   🎵  MUSIC — รายการเพลง (เพิ่ม/ลบได้ไม่จำกัด)
   title = ชื่อเพลง, artist = ศิลปิน, url = ลิงก์ YouTube
   thumb = ภาพปกเพลง เช่น "images/music/song01.jpg" (ไม่ใส่ก็ได้)
   ถ้า url ว่าง "" การ์ดจะขึ้นว่า "ยังไม่ใส่ลิงก์"
   ===================================================================== */
const MUSIC = {
  international: [ // เพลงสากล
    { title: "Killshot (Slowed + Reverb)", artist: "Magdalena Bay", url: "https://www.youtube.com/watch?v=El0AfTkxfyM", thumb: "https://i.ytimg.com/vi/El0AfTkxfyM/maxresdefault.jpg" },
    { title: "BABYDOLL", artist: "Ari Abdul", url: "https://www.youtube.com/watch?v=evny_w98PjI", thumb: "images/music/song02.jpg" },
    { title: "Be My Baby", artist: "Ariana Grande", url: "https://www.youtube.com/watch?v=mbxaGzjCXP8", thumb: "images/music/song03.jpg" },
    { title: "Collide", artist: "Justine Skye ft. Tyga", url: "https://www.youtube.com/watch?v=29MQWQzvz7U", thumb: "images/music/song04.jpg" },
    { title: "Heartbeat", artist: "Childish Gambino", url: "https://www.youtube.com/watch?v=dFVxGRekRSg", thumb: "https://i.ytimg.com/vi/dFVxGRekRSg/maxresdefault.jpg" },
    { title: "No Scrubs", artist: "TLC", url: "https://www.youtube.com/watch?v=FrLequ6dUdM", thumb: "https://i.ytimg.com/vi/FrLequ6dUdM/maxresdefault.jpg" }
  ],
  thai: [ // เพลงไทย
    { title: "ฉลามชอบงับคุณ", artist: "Bonnadol feat. IIVY B", url: "https://www.youtube.com/watch?v=IkxhsTwNybU", thumb: "images/music/song05.jpg" },
    { title: "ห้ามใจไม่อยู่ (is it you?)", artist: "Earth Patravee", url: "https://www.youtube.com/watch?v=MFnKm6aB938", thumb: "images/music/song06.jpg" },
    { title: "The Trouble is.. ปัญหาของฉัน", artist: "Violette Wautier", url: "https://www.youtube.com/watch?v=SoPWNNwJz4A", thumb: "images/music/song07.jpg" },
    { title: "โต๊ะริม (melt)", artist: "NONT TANONT", url: "https://www.youtube.com/watch?v=XqQMisU5En8", thumb: "images/music/song08.jpg" },
    { title: "ไม่ได้ลืมแค่ไม่ได้เจอ (Flashback)", artist: "guncharlie", url: "https://www.youtube.com/watch?v=YKYkRyB0CCA", thumb: "https://i.ytimg.com/vi/YKYkRyB0CCA/maxresdefault.jpg" },
    { title: "ฤดูฝัน (Drizzle)", artist: "LANDOKMAI", url: "https://www.youtube.com/watch?v=Gj0KUP7HAWo", thumb: "https://i.ytimg.com/vi/Gj0KUP7HAWo/maxresdefault.jpg" }
  ],
  chinese: [ // เพลงจีน
    { title: "烂奇迹 (不小心惹了上帝)", artist: "杨羊烊", url: "https://www.youtube.com/watch?v=mBuoYV4OJpI", thumb: "images/music/song09.jpg" },
    { title: "出山", artist: "花粥 & 王勝男", url: "https://www.youtube.com/watch?v=lxR_QR7oHFc&t=1s", thumb: "images/music/song10.jpg" },
    { title: "莫问归期", artist: "蒋雪儿 Snow.J", url: "https://www.youtube.com/watch?v=XaTFvLSP1oI", thumb: "images/music/song11.jpg" },
    { title: "不死鸟", artist: "霍尊", url: "https://www.youtube.com/watch?v=X2jpOiwu7V0", thumb: "images/music/song12.jpg" }
  ],
  japanese: [ // เพลงญี่ปุ่น
    { title: "Drunk", artist: "Pamiredo (パミレド)", url: "https://www.youtube.com/watch?v=pPkIysZZByA", thumb: "images/music/song13.jpg" },
    { title: "Overdose", artist: "natori", url: "https://www.youtube.com/watch?v=--zACCrlmFQ", thumb: "images/music/song14.jpg" },
    { title: "宵祭り (Yoimatsuri)", artist: "TOMONARI SORA", url: "https://www.youtube.com/watch?v=vxJN8WmVtfE", thumb: "images/music/song15.jpg" },
    { title: "寄り酔い (acoustic arrange ver.)", artist: "ダズビー (DAZBEE) cover", url: "https://www.youtube.com/watch?v=CIupJBDM7iA", thumb: "images/music/song16.jpg" },
    { title: "結び", artist: "Ayumu Imazu", url: "https://www.youtube.com/watch?v=Gu1R9xNW7jM", thumb: "https://i.ytimg.com/vi/Gu1R9xNW7jM/maxresdefault.jpg" },
    { title: "愛じゃない", artist: "DAZBEE", url: "https://www.youtube.com/watch?v=gqUStT2oax0", thumb: "https://i.ytimg.com/vi/gqUStT2oax0/maxresdefault.jpg" }
  ]
};
