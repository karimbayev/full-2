// ===========================
// Maktab TV — app.js
// ===========================

// Footer yil avtomatik
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------------------------
// Yangiliklar (news.html)
// ---------------------------
const newsForm = document.getElementById("newsForm");
const newsList = document.getElementById("newsList");
let newsData = JSON.parse(localStorage.getItem("newsData") || "[]");

function renderNews() {
  if (!newsList) return;
  newsList.innerHTML = "";
  if (newsData.length === 0) {
    newsList.innerHTML = `
      <div class="news-item">
        <h4>Hozircha yangilik yo‘q</h4>
        <p class="muted">Yangilik qo‘shish uchun formadan foydalaning.</p>
      </div>`;
    return;
  }
  newsData.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "news-item";
    div.innerHTML = `
      <h4>${item.title}</h4>
      <p>${item.text}</p>
      <button class="btn outline" onclick="deleteNews(${i})">O‘chirish</button>
    `;
    newsList.appendChild(div);
  });
}
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newsTitle").value.trim();
    const text = document.getElementById("newsText").value.trim();
    if (title && text) {
      newsData.push({ title, text });
      localStorage.setItem("newsData", JSON.stringify(newsData));
      renderNews();
      newsForm.reset();
    }
  });
}
function deleteNews(i) {
  newsData.splice(i, 1);
  localStorage.setItem("newsData", JSON.stringify(newsData));
  renderNews();
}
renderNews();

// ---------------------------
// Kutubxona (library.html)
// ---------------------------
const libForm = document.getElementById("libForm");
const libraryList = document.getElementById("libraryList");
let libData = JSON.parse(localStorage.getItem("libData") || "[]");

function renderLibrary() {
  if (!libraryList) return;
  libraryList.innerHTML = "";
  if (libData.length === 0) {
    libraryList.innerHTML = `
      <div class="lib-item">
        <h4>Hozircha kitob yo‘q</h4>
        <p class="muted">Kutubxonaga kitob qo‘shing.</p>
      </div>`;
    return;
  }
  libData.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "lib-item";
    div.innerHTML = `
      <h4>${item.title}</h4>
      <a href="${item.link}" target="_blank">📖 O‘qish</a><br>
      <button class="btn outline" onclick="deleteBook(${i})">O‘chirish</button>
    `;
    libraryList.appendChild(div);
  });
}
if (libForm) {
  libForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("libTitle").value.trim();
    const link = document.getElementById("libLink").value.trim();
    if (title && link) {
      libData.push({ title, link });
      localStorage.setItem("libData", JSON.stringify(libData));
      renderLibrary();
      libForm.reset();
    }
  });
}
function deleteBook(i) {
  libData.splice(i, 1);
  localStorage.setItem("libData", JSON.stringify(libData));
  renderLibrary();
}
renderLibrary();

// ---------------------------
// Videolar (videos.html)
// ---------------------------
const videoForm = document.getElementById("videoForm");
const videoList = document.getElementById("videoList");
let videoData = JSON.parse(localStorage.getItem("videoData") || "[]");

function getYoutubeEmbed(url) {
  try {
    const reg = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
    const match = url.match(reg);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  } catch {
    return null;
  }
}

function renderVideos() {
  if (!videoList) return;
  videoList.innerHTML = "";
  if (videoData.length === 0) {
    videoList.innerHTML = `
      <div class="media-item">
        <h4>Hozircha video yo‘q</h4>
        <p class="muted">Videolar sahifasiga video qo‘shing.</p>
      </div>`;
    return;
  }
  videoData.forEach((v, i) => {
    const embed = getYoutubeEmbed(v.link);
    const div = document.createElement("div");
    div.className = "media-item";
    div.innerHTML = `
      <h4>${v.title}</h4>
      <p class="muted">${v.desc}</p>
      <iframe src="${embed}" allowfullscreen></iframe>
      <button class="btn outline" onclick="deleteVideo(${i})">O‘chirish</button>
    `;
    videoList.appendChild(div);
  });
}

if (videoForm) {
  videoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("videoTitle").value.trim();
    const desc = document.getElementById("videoDesc").value.trim();
    const link = document.getElementById("videoLink").value.trim();
    const embed = getYoutubeEmbed(link);
    if (title && desc && embed) {
      videoData.push({ title, desc, link });
      localStorage.setItem("videoData", JSON.stringify(videoData));
      renderVideos();
      videoForm.reset();
    } else {
      alert(
        "❌ Iltimos, barcha maydonlarni to‘ldiring va to‘g‘ri YouTube havola kiriting!"
      );
    }
  });
}

function deleteVideo(i) {
  videoData.splice(i, 1);
  localStorage.setItem("videoData", JSON.stringify(videoData));
  renderVideos();
}
renderVideos();

// ---------------------------
// Aloqa formasi (contact.html)
// ---------------------------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Xabaringiz muvaffaqiyatli yuborildi! (Demo rejim)");
    contactForm.reset();
  });
}

// ---------------------------
// Preview (index.html)
// ---------------------------
function renderPreview() {
  // News preview
  const newsPrev = document.getElementById("newsPreview");
  if (newsPrev) {
    newsPrev.innerHTML = "";
    if (newsData.length === 0) {
      newsPrev.innerHTML = `<div class="news-item"><h4>Yangilik yo‘q</h4></div>`;
    } else {
      newsData.slice(-2).forEach((n) => {
        const div = document.createElement("div");
        div.className = "news-item";
        div.innerHTML = `<h4>${n.title}</h4><p>${n.text}</p>`;
        newsPrev.appendChild(div);
      });
    }
  }

  // Video preview
  const vidPrev = document.getElementById("videoPreview");
  if (vidPrev) {
    vidPrev.innerHTML = "";
    if (videoData.length === 0) {
      vidPrev.innerHTML = `<div class="media-item"><h4>Video yo‘q</h4></div>`;
    } else {
      videoData.slice(-2).forEach((v) => {
        const embed = getYoutubeEmbed(v);
        const div = document.createElement("div");
        div.className = "media-item";
        div.innerHTML = `<iframe src="${embed}" allowfullscreen></iframe>`;
        vidPrev.appendChild(div);
      });
    }
  }

  // Library preview
  const libPrev = document.getElementById("libPreview");
  if (libPrev) {
    libPrev.innerHTML = "";
    if (libData.length === 0) {
      libPrev.innerHTML = `<div class="lib-item"><h4>Kitob yo‘q</h4></div>`;
    } else {
      libData.slice(-2).forEach((b) => {
        const div = document.createElement("div");
        div.className = "lib-item";
        div.innerHTML = `<h4>${b.title}</h4><a href="${b.link}" target="_blank">📖 O‘qish</a>`;
        libPrev.appendChild(div);
      });
    }
  }
}
renderPreview();

// ---------------------------
// Typing effect (siteDesc - bosh sahifa)
// ---------------------------
const descElement = document.getElementById("siteDesc");
if (descElement) {
  const longTexts = [
    "Maktab TV - Bu maktab hayotini bir joyda jamlaydigan platforma.Bu yerda qisqa videolar, olimpiada va tanlovlardan yangiliklar, hamda online kutubxona mavjud.IT va Media sardorlari bilan hamkorlikda kontentni birgalikda yaratamiz.",
  ];

  let textIndex = 0;
  let charIndex = 0;
  const speed = 70; // yozish tezligi
  const delay = 1500; // matn tugagandan keyin kutish

  function typeEffect() {
    const currentText = texts[textIndex];

    if (charIndex < currentText.length) {
      descElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(typeEffect, speed);
    } else {
      // Matn tugaganda navbatdagi matnga o‘tadi
      textIndex = (textIndex + 1) % texts.length;
      charIndex = 0;
      setTimeout(typeEffect, delay);
    }
  }

  typeEffect();
}

// app.js — Chatbot uchun to'liq JS
document.addEventListener("DOMContentLoaded", () => {
  // Elementlarni olish (null tekshiruvi bilan)
  const chatbotBtn = document.getElementById("chatbot-btn");
  const chatbotContainer = document.getElementById("chatbot-container");
  const chatbotMessages = document.getElementById("chatbot-messages");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotSend = document.getElementById("chatbot-send");

  if (
    !chatbotBtn ||
    !chatbotContainer ||
    !chatbotMessages ||
    !chatbotInput ||
    !chatbotSend
  ) {
    console.warn(
      "Chatbot elementlari topilmadi — id'larni tekshiring (chatbot-btn, chatbot-container, chatbot-messages, chatbot-input, chatbot-send)."
    );
    return;
  }

  // ANIMATSION MUDDAT (CSS bilan mos bo'lishi kerak)
  const ANIM_DURATION = 300; // ms — CSS animatsiya muddatiga moslashtiring

  // Helper: chat oynasini ochish
  function openChat() {
    // ko'rsatish va klassni qo'yish
    chatbotContainer.style.display = "flex";
    chatbotContainer.classList.remove("hide");
    // trigger repaint to ensure animation restart (ba'zan kerak bo'ladi)
    void chatbotContainer.offsetWidth;
    chatbotContainer.classList.add("show");
    // inputga fokus berish (foydalanuvchi yozishi uchun)
    setTimeout(() => chatbotInput.focus(), ANIM_DURATION);
    chatbotContainer.style.display = "flex";
    chatbotContainer.classList.remove("hide");
    void chatbotContainer.offsetWidth;
    chatbotContainer.classList.add("show");

    setTimeout(() => chatbotInput.focus(), ANIM_DURATION);

    // Chat ochilganda birinchi salomlashish xabari
    if (!chatbotContainer.dataset.greeted) {
      appendMessage("Salom! 👋 Qanday yordam bera olaman?", "bot-message");
      chatbotContainer.dataset.greeted = "true"; // faqat 1 marta chiqishi uchun
    }
  }

  // Helper: chat oynasini yopish
  function closeChat() {
    chatbotContainer.classList.remove("show");
    chatbotContainer.classList.add("hide");
    // Animatsiya tugagach butunlay yashirish
    setTimeout(() => {
      chatbotContainer.style.display = "none";
    }, ANIM_DURATION);
  }

  // Toggle funksiyasi
  function toggleChat() {
    const isVisible =
      chatbotContainer.classList.contains("show") ||
      chatbotContainer.style.display === "flex";
    if (isVisible) closeChat();
    else openChat();
  }

  // Oddiy bot javob generatori (istalgancha kengaytir)
  function chatbotReply(message) {
    message = message.toLowerCase();

    const responses = [
      // --- SALOMLASHISH / ALOQA ---
      {
        patterns: ["salom", "assalomu alaykum", "hi", "hello"],
        replies: [
          "Salom! 👋 Qanday yordam bera olaman?",
          "Assalomu alaykum! 🤗 Qalaysiz?",
          "Salom! Maktab TV qo‘llab-quvvatlash chati sizning xizmatda 📡",
        ],
      },
      {
        patterns: ["alik", "va alaykum", "valaykum"],
        replies: ["Va alaykum assalom 🙌", "Va alaykum salom 🤲"],
      },
      {
        patterns: [
          "qalaysan",
          "qalesiz",
          "hol ahvol",
          "yaxshi",
          "ishlar",
          "nima gap",
        ],
        replies: [
          "Rahmat, yaxshiman 🤖 Sizni eshitib turibman.",
          "Doim xizmatga tayyorman 🙏 Sizning hol ahvolingiz qalay?",
          "Hammasi joyida! Sizni eshitib xursand bo‘ldim 😃",
        ],
      },
      {
        patterns: ["isming", "sen kimsan", "o'zingni tanishtir"],
        replies: [
          "Men Maktab TV qo‘llab-quvvatlash chatboti 🤖",
          "Meni chatbot deb atashing mumkin 😉",
          "Men sizga yordam berish uchun yaratilganman 🚀",
        ],
      },

      // --- MAKTAB / TA’LIM ---
      {
        patterns: ["jadval", "darslar", "schedule"],
        replies: [
          "Bugun dars jadvali: 1-Matematika, 2-Ingliz tili, 3-Informatika 📚",
          "Dars jadvalini saytning 'Jadval' bo‘limidan ham topishingiz mumkin 📖",
        ],
      },
      {
        patterns: ["dars", "school", "maktab"],
        replies: [
          "Maktab — kelajagingiz poydevori 🏫",
          "Darslarga muntazam qatnashish muhim 📖",
          "Maktab hayotning eng chiroyli davri 😊",
        ],
      },
      {
        patterns: ["ustoz", "teacher", "o'qituvchi"],
        replies: [
          "Ustozingiz — bilim manbai 🌟",
          "O‘qituvchilarimizga hurmat bilan qarash kerak 🙏",
          "Yaxshi ustoz — hayot uchun nur ✨",
        ],
      },
      {
        patterns: ["vazifa", "uyga vazifa", "homework"],
        replies: [
          "Uyga vazifani vaqtida qilish foydali 📘",
          "Vazifalarni bajarsangiz bilim mustahkamlanadi 👍",
          "Vazifa — bilimni mustahkamlash uchun kerak 🧠",
        ],
      },
      {
        patterns: ["imtihon", "test", "sinov"],
        replies: [
          "Imtihonlarga tayyorlanishni ertaroq boshlang 💡",
          "Testlarni muntazam ishlash samarali ✅",
          "Imtihonlar — bilimni sinovdan o‘tkazadi 📑",
        ],
      },
      {
        patterns: ["kitob", "kutubxona", "library"],
        replies: [
          "Ko‘proq kitob o‘qish bilimni oshiradi 📚",
          "Kutubxonada yangi kitoblarni topishingiz mumkin 📖",
          "Kitob — eng yaxshi do‘st 🤝",
        ],
      },
      {
        patterns: [
          "fan",
          "subject",
          "matematika",
          "ingliz",
          "informatika",
          "fizika",
          "kimyo",
          "biologiya",
        ],
        replies: [
          "Matematika mantiqni o‘stiradi ➕➖",
          "Ingliz tili — dunyo eshigini ochadi 🌍",
          "Informatika — kelajak fani 💻",
          "Fizika tabiat qonunlarini o‘rgatadi 🔬",
          "Kimyo hayotning kimyoviy asoslarini tushuntiradi ⚗️",
          "Biologiya — tirik mavjudotlarni o‘rganadi 🌱",
        ],
      },

      // --- SAYLOV VA LOYIHA ---
      {
        patterns: ["sardor", "saylov", "ovoz"],
        replies: [
          "Ovoz berishni unutmang! 🗳️ Sizning fikringiz muhim 💯",
          "Saylovda ishtirok eting — kelajagingiz uchun muhim! ✨",
        ],
      },

      // --- UMUMIY QO‘LLAB-QUVVATLASH ---
      {
        patterns: ["motivatsiya", "ilhom", "ruhiyat"],
        replies: [
          "Hech qachon taslim bo‘lmang 💪",
          "Katta orzular — katta mehnat talab qiladi 🌟",
          "Siz uddalaysiz! 🚀",
        ],
      },
      {
        patterns: ["hazil", "joke", "qiziqarli"],
        replies: [
          "😂 Kompyuter nega sovqotadi? Chunki unda ko‘p oynalar bor!",
          "😄 Matematikani yaxshi ko‘rasizmi? Chunki sizdan hamma narsani hisoblab bo‘lmaydi 😉",
        ],
      },
      {
        patterns: ["vaqt", "soat", "time"],
        replies: [`Hozirgi vaqt: ${new Date().toLocaleTimeString()} ⏰`],
      },
      {
        patterns: ["sana", "date", "bugun"],
        replies: [`Bugungi sana: ${new Date().toLocaleDateString()} 📅`],
      },
      {
        patterns: ["ob-havo", "weather", "havo"],
        replies: [
          "Hozirgi ob-havoni telefoningizdan tekshirishingiz mumkin ☀️🌧️",
          "Bugun havo yaxshi bo‘lishi kutilmoqda 🌤️",
        ],
      },
      {
        patterns: ["raqam", "random", "son"],
        replies: [`Tasodifiy son: ${Math.floor(Math.random() * 100)} 🎲`],
      },
    ];

    // Mos javobni topish
    for (let r of responses) {
      if (r.patterns.some((p) => message.includes(p))) {
        return r.replies[Math.floor(Math.random() * r.replies.length)];
      }
    }

    return "Kechirasiz, tushunmadim 🤔 Yana boshqacha yozib ko‘ring.";
  }

  // Helper: xavfsiz textContent qo'shish (HTML injectionga qarshi)
  function appendMessage(text, className) {
    const wrap = document.createElement("div");
    wrap.className = `message ${className}`;
    // xavfsiz joylash: innerText/textContent ishlatamiz
    wrap.textContent = text;
    chatbotMessages.appendChild(wrap);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  // Typing indikator qo'shish va bot javobini oynaga qo'yish
  function botRespondWithTyping(userText) {
    // Typing bubble
    const typingBubble = document.createElement("div");
    typingBubble.className = "message bot-message typing";
    typingBubble.textContent = "Typing...";
    chatbotMessages.appendChild(typingBubble);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Haqiqiy javobni biroz kechikish bilan qo'yish (500-700ms tabiiy)
    const botText = chatbotReply(userText);
    setTimeout(() => {
      // Typing indikatorni o'chirib, haqiqiy javobni qo'shamiz
      typingBubble.remove();
      appendMessage(botText, "bot-message");
    }, 600);
  }

  // Xabar yuborish funksiyasi (foydalanuvchi)
  function sendMessage() {
    const raw = chatbotInput.value || "";
    const text = raw.trim();
    if (!text) return;

    // Agar chat yopiq bo'lsa, ochib yuboramiz (foydalanuvchi xabari ko'rinishi uchun)
    const currentlyOpen =
      chatbotContainer.classList.contains("show") ||
      chatbotContainer.style.display === "flex";
    if (!currentlyOpen) openChat();

    // Foydalanuvchi xabarini qo'shish va maydonni tozalash
    appendMessage(text, "user-message");
    chatbotInput.value = "";

    // Bot javobini qo'yish (typing bilan)
    botRespondWithTyping(text);
  }

  // Eventlarni ulash
  chatbotBtn.addEventListener("click", toggleChat);

  // Enter bilan yuborish
  chatbotInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  });

  // Send tugmasi bilan yuborish
  chatbotSend.addEventListener("click", (e) => {
    e.preventDefault();
    sendMessage();
  });

  // Agar sahifa yuklanganda chatni default yopiq qilish kerak bo'lsa:
  chatbotContainer.style.display = "none";
  chatbotContainer.classList.remove("show", "hide");
});

// Logo animatsiyali loading screen
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 2500); // 2.5 soniyada yo‘qoladi
});

// Fade-in sahifa kirishda
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

// Fade-out sahifa ketishda
document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (
      link.hostname === window.location.hostname &&
      link.getAttribute("target") !== "_blank"
    ) {
      e.preventDefault();
      const target = link.href;
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = target;
      }, 600);
    }
  });
});

// Sahifa yuklanganda fade-in bo'lishi uchun
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

// Hamma linklarga fade-out animatsiya qo‘shish
document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (
      link.hostname === window.location.hostname &&
      link.getAttribute("target") !== "_blank"
    ) {
      e.preventDefault();
      const target = link.href;
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = target;
      }, 600); // CSS transition bilan bir xil vaqt
    }
  });
});

// === O‘quvchilar yutuqlari ===
const achForm = document.getElementById("achForm");
const achList = document.getElementById("achList");

let achievements = JSON.parse(localStorage.getItem("achievements")) || [];

// Yutuqlarni chizish
function renderAchievements() {
  if (!achList) return;

  achList.innerHTML = "";

  if (achievements.length === 0) {
    achList.innerHTML = `
      <div class="ach-card">
        <span class="icon">🏅</span>
        <h4>Hozircha yutuqlar yo‘q</h4>
        <p>Formadan foydalanib qo‘shishingiz mumkin.</p>
      </div>
    `;
    return;
  }

  achievements.forEach((ach, index) => {
    const card = document.createElement("div");
    card.className = "ach-card";
    card.innerHTML = `
      <span class="icon">🏆</span>
      <h4>${ach.name}</h4>
      <p>${ach.desc}</p>
      <button class="btn danger" onclick="deleteAchievement(${index})">O‘chirish</button>
    `;
    achList.appendChild(card);
  });
}

// Qo‘shish
if (achForm) {
  achForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("achName").value.trim();
    const desc = document.getElementById("achDesc").value.trim();

    achievements.push({ name, desc });
    localStorage.setItem("achievements", JSON.stringify(achievements));

    achForm.reset();
    renderAchievements();
  });
}

// O‘chirish
function deleteAchievement(index) {
  achievements.splice(index, 1);
  localStorage.setItem("achievements", JSON.stringify(achievements));
  renderAchievements();
}

// Sahifa yuklanganda render
renderAchievements();

// === Yutuqlar preview (index.html) ===
const achPreview = document.getElementById("achPreview");

function renderAchPreview() {
  if (!achPreview) return;

  achPreview.innerHTML = "";

  if (achievements.length === 0) {
    achPreview.innerHTML = `<p class="muted">Hozircha yutuqlar yo‘q</p>`;
    return;
  }

  achievements.slice(-2).forEach((ach) => {
    const card = document.createElement("div");
    card.className = "ach-card";
    card.innerHTML = `
      <span class="icon">🏅</span>
      <h4>${ach.name}</h4>
      <p>${ach.desc}</p>
    `;
    achPreview.appendChild(card);
  });
}

renderAchPreview();
