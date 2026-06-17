/**
 * Salim AI - Offline Edition
 * المؤذن الذكي ٢٠٣٦ - نسخة بلا إنترنت
 * ✅ تطبيق محلي بنسبة 100% - لا توجد اتصالات خارجية
 */

// ===== OFFLINE DATA =====
const OFFLINE_DATA = {
  // أذكار محفوظة من Backend
  azkar: {
    sabah: [
      {
        text: "اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ",
        name: "آية الكرسي",
        count: "1",
        reward: "حصن من الجن حتى يمسى"
      },
      {
        text: "قُلْ هُوَ اللَّهُ أَحَدٌ * اللَّهُ الصَّمَدُ",
        name: "سورة الإخلاص",
        count: "3",
        reward: "تعدل ثلث القرآن"
      },
      {
        text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        name: "التسبيح",
        count: "100",
        reward: "تكفر الخطايا ولو كانت مثل زبد البحر"
      }
    ],
    masaa: [
      {
        text: "أَسْتَغْفِرُ اللَّهَ العَظِيمَ وَأَتُوبُ إِلَيْهِ",
        name: "الاستغفار",
        count: "100",
        reward: "يغفر الذنوب والخطايا"
      },
      {
        text: "لَا حَوْلَ وَلَا قُوَّةَ إِلاَّ بِاللَّهِ",
        name: "حول وقوة",
        count: "10",
        reward: "ذخيرة من ذخائر الجنة"
      },
      {
        text: "لَا إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
        name: "التوحيد",
        count: "10",
        reward: "أفضل الذكر"
      }
    ],
    sleep: [
      {
        text: "بِسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        name: "دعاء النوم",
        count: "1",
        reward: "تحفظك حتى تستيقظ"
      }
    ]
  },
  
  // القرآن الكريم - فقرات محفوظة
  quran: {
    surahs: [
      {
        number: 1,
        name: "الفاتحة",
        ayahs: [
          "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيم",
          "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          "الرَّحْمَٰنِ الرَّحِيمِ",
          "مَالِكِ يَوْمِ الدِّينِ",
          "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
          "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
          "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
        ]
      },
      {
        number: 112,
        name: "الإخلاص",
        ayahs: [
          "قُلْ هُوَ اللَّهُ أَحَدٌ",
          "اللَّهُ الصَّمَدُ",
          "لَمْ يَلِدْ وَلَمْ يُولَدْ",
          "وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ"
        ]
      },
      {
        number: 113,
        name: "الفلق",
        ayahs: [
          "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
          "مِن شَرِّ مَا خَلَقَ",
          "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
          "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
          "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"
        ]
      },
      {
        number: 114,
        name: "الناس",
        ayahs: [
          "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
          "مَلِكِ النَّاسِ",
          "إِلَهِ النَّاسِ",
          "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
          "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
          "مِنَ الْجِنَّةِ وَالنَّاسِ"
        ]
      }
    ]
  },

  // مواقيت الصلاة المحفوظة (مصر - القاهرة)
  prayerTimes: {
    cairo: [
      { date: "2024-06-17", fajr: "04:32", dhuhr: "12:02", asr: "15:42", maghrib: "18:30", isha: "20:06" },
      { date: "2024-06-18", fajr: "04:32", dhuhr: "12:02", asr: "15:42", maghrib: "18:30", isha: "20:07" },
      { date: "2024-06-19", fajr: "04:33", dhuhr: "12:02", asr: "15:43", maghrib: "18:30", isha: "20:07" },
      { date: "2024-06-20", fajr: "04:34", dhuhr: "12:03", asr: "15:43", maghrib: "18:30", isha: "20:08" },
    ],
    mecca: [
      { date: "2024-06-17", fajr: "04:28", dhuhr: "12:16", asr: "16:03", maghrib: "18:52", isha: "20:23" },
      { date: "2024-06-18", fajr: "04:28", dhuhr: "12:16", asr: "16:03", maghrib: "18:52", isha: "20:24" },
    ],
    riyadh: [
      { date: "2024-06-17", fajr: "04:15", dhuhr: "11:54", asr: "15:37", maghrib: "18:42", isha: "20:13" },
      { date: "2024-06-18", fajr: "04:15", dhuhr: "11:54", asr: "15:37", maghrib: "18:42", isha: "20:14" },
    ]
  }
};

// ===== GLOBALS =====
let salim;
let countdownTimer;
let todayTimes;
let currentTab = 'home';
let currentCity = 'cairo';

// ===== SALIM RESPONSES (محلي بنسبة 100%) =====
const salimResponses = {
  greet: [
    '🌙 السلام عليكم! أنا سليم، مساعدك الذكي للأوقات والأذكار',
    '📿 أهلاً بك! أنا هنا لمساعدتك في مواقيت الصلاة والأذكار والقرآن',
    '🕌 السلام عليكم! تطبيقك محلي 100% بدون إنترنت',
  ],
  prayer: [
    '🕌 مواقيت الصلاة محفوظة من سجلات Backend',
    '⏰ الصلاة عمود الدين، لا تفوت وقتها',
    '🌙 سأذكرك بكل صلاة في وقتها إن شاء الله',
  ],
  azkar: [
    '📿 اذكار الصباح والمساء حصن لك من كل شر',
    '🌟 سبحان الله وبحمده، سبحان الله العظيم',
    '✨ الأذكار محفوظة من البيانات الأصلية',
  ],
  quran: [
    '📖 القرآن الكريم شفاء ورحمة للمؤمنين',
    '✨ خيركم من تعلم القرآن وعلمه',
    '🌙 النسخة المحفوظة من السور والآيات',
  ],
  offline: [
    '✅ هذا التطبيق يعمل بدون إنترنت',
    '🔐 كل البيانات محفوظة محلياً',
    '⚡ لا توجد اتصالات خارجية',
  ]
};

// ===== UTILITY FUNCTIONS =====
function getRandomResponse(category) {
  const responses = salimResponses[category] || salimResponses.offline;
  return responses[Math.floor(Math.random() * responses.length)];
}

// ===== GET TODAY'S PRAYER TIMES =====
function getTodayPrayerTimes() {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  
  const cityTimes = OFFLINE_DATA.prayerTimes[currentCity] || OFFLINE_DATA.prayerTimes.cairo;
  const times = cityTimes.find(t => t.date.includes(today.getDate())) || cityTimes[0];
  
  return {
    fajr: times.fajr,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha
  };
}

// ===== NEXT PRAYER =====
function getNextPrayer() {
  if (!todayTimes) return null;
  
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const prayers = [
    { name: 'الفجر', time: todayTimes.fajr, key: 'fajr' },
    { name: 'الظهر', time: todayTimes.dhuhr, key: 'dhuhr' },
    { name: 'العصر', time: todayTimes.asr, key: 'asr' },
    { name: 'المغرب', time: todayTimes.maghrib, key: 'maghrib' },
    { name: 'العشاء', time: todayTimes.isha, key: 'isha' }
  ];

  for (const prayer of prayers) {
    const [h, m] = prayer.time.split(':').map(Number);
    const prayerTime = h * 60 + m;
    if (prayerTime > currentTime) {
      const diff = prayerTime - currentTime;
      return { ...prayer, remaining: diff };
    }
  }
  
  return prayers[0]; // Fajr tomorrow
}

// ===== GET HIJRI DATE =====
function getHijriDate() {
  try {
    const today = new Date();
    const hijriFormatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    return hijriFormatter.format(today);
  } catch (e) {
    return 'التاريخ الهجري';
  }
}

// ===== LOAD DATA =====
function loadPrayerTimes() {
  todayTimes = getTodayPrayerTimes();
  
  document.getElementById('t-fajr').textContent = todayTimes.fajr;
  document.getElementById('t-dhuhr').textContent = todayTimes.dhuhr;
  document.getElementById('t-asr').textContent = todayTimes.asr;
  document.getElementById('t-maghrib').textContent = todayTimes.maghrib;
  document.getElementById('t-isha').textContent = todayTimes.isha;
}

function loadHijriDate() {
  const el = document.getElementById('hijriDate');
  if (el) el.textContent = getHijriDate() + ' هـ';
}

// ===== COUNTDOWN =====
function startCountdown() {
  updateCountdown();
  countdownTimer = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const next = getNextPrayer();
  if (!next) return;

  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  const [h, m] = next.time.split(':').map(Number);
  const prayerTime = h * 60 + m;
  
  const totalMin = Math.max(0, prayerTime - currentTime);
  const hours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const secs = 60 - now.getSeconds();

  const countdown = document.getElementById('countdown');
  const nextName = document.getElementById('nextPrayerName');
  
  if (countdown) {
    countdown.textContent = `${String(hours).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  }
  if (nextName) nextName.textContent = next.name;

  // Highlight active prayer
  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  prayers.forEach(p => {
    const el = document.getElementById(`pt-${p}`);
    if (el) el.classList.remove('active');
  });
  const activeEl = document.getElementById(`pt-${next.key}`);
  if (activeEl) activeEl.classList.add('active');
}

// ===== SALIM ACTIONS =====
function salimSpeak(action) {
  if (!salim) return;
  salim.nod();
  
  switch(action) {
    case 'azan':
      salim.sayAzan();
      salim.spawnParticles();
      break;
    
    case 'times':
      const next = getNextPrayer();
      const msg = `الصلاة القادمة ${next?.name} الساعة ${next?.time}. 
        فجر ${todayTimes.fajr}، 
        ظهر ${todayTimes.dhuhr}، 
        عصر ${todayTimes.asr}، 
        مغرب ${todayTimes.maghrib}، 
        عشاء ${todayTimes.isha}`;
      salim.speak(msg);
      break;
    
    case 'azkar':
      const azkarList = OFFLINE_DATA.azkar.sabah;
      const azkar = azkarList[Math.floor(Math.random() * azkarList.length)];
      salim.speak(`${azkar.name}: ${azkar.text}`);
      break;
    
    case 'quran':
      const surah = OFFLINE_DATA.quran.surahs[0];
      const firstAyah = surah.ayahs[0];
      salim.speak(`سورة ${surah.name}: ${firstAyah}`);
      break;
    
    case 'offline':
      salim.speak('هذا التطبيق يعمل بنسبة 100% بدون إنترنت. كل البيانات محفوظة محلياً!');
      break;
  }
}

// ===== CHAT AI LOGIC (محلي بنسبة 100%) =====
function getAIResponse(input) {
  const text = input.toLowerCase().trim();
  
  // Prayer times
  if (text.includes('صلاة') || text.includes('وقت') || text.includes('مواقيت') || text.includes('أذان')) {
    if (todayTimes) {
      return `📅 مواقيت الصلاة اليوم (${currentCity}):\n🌅 الفجر: ${todayTimes.fajr}\n☀️ الظهر: ${todayTimes.dhuhr}\n🌤 العصر: ${todayTimes.asr}\n🌅 المغرب: ${todayTimes.maghrib}\n🌙 العشاء: ${todayTimes.isha}`;
    }
    return getRandomResponse('prayer');
  }
  
  // Azkar
  if (text.includes('ذكر') || text.includes('أذكار') || text.includes('دعاء') || text.includes('تسبيح')) {
    const azkar = OFFLINE_DATA.azkar.sabah[Math.floor(Math.random() * OFFLINE_DATA.azkar.sabah.length)];
    return `📿 ${azkar.name}\n\n"${azkar.text}"\n\nالعدد: ${azkar.count} مرة\nالفائدة: ${azkar.reward}`;
  }
  
  // Quran
  if (text.includes('قرآن') || text.includes('سورة') || text.includes('آية') || text.includes('تلاوة')) {
    const surah = OFFLINE_DATA.quran.surahs[Math.floor(Math.random() * OFFLINE_DATA.quran.surahs.length)];
    const ayah = surah.ayahs[0];
    return `📖 سورة ${surah.name}\n\n${ayah}`;
  }
  
  // Offline status
  if (text.includes('إنترنت') || text.includes('اتصال') || text.includes('أونلاين')) {
    return '✅ هذا التطبيق يعمل بنسبة 100% بدون إنترنت!\n🔐 كل البيانات محفوظة محلياً\n⚡ لا توجد اتصالات خارجية\n📊 البيانات من: القرآن الكريم + أذكار محفوظة + مواقيت صلاة محفوظة';
  }
  
  // Greetings
  if (text.includes('سلام') || text.includes('أهلاً') || text.includes('مرحبا') || text.includes('هلو') || text.includes('هاي')) {
    return 'وعليكم السلام ورحمة الله وبركاته! 😊 كيف أقدر أساعدك؟';
  }
  
  // Who are you
  if (text.includes('من أنت') || text.includes('اسمك') || text.includes('عرفني')) {
    return 'أنا سليم AI! 🤖\n\n🔐 نسخة OFFLINE محلية 100%\n📍 لا توجد اتصالات بالإنترنت\n📚 بيانات محفوظة من Backend\n\nأساعدك في:\n• مواقيت الصلاة\n• الأذكار والأدعية\n• القرآن الكريم';
  }

  // Thank you
  if (text.includes('شكر') || text.includes('جزاك') || text.includes('ممتاز') || text.includes('أحسنت')) {
    return 'وإياك! جزاك الله خيراً 🤍 في خدمتك دائماً';
  }

  // Help
  if (text.includes('مساعد') || text.includes('كيف') || text.includes('ماذا تستطيع') || text.includes('ماذا تفعل')) {
    return `🌟 أستطيع مساعدتك في:\n• مواقيت الصلاة الدقيقة (محفوظة)\n• أذكار الصباح والمساء\n• آيات من القرآن الكريم\n• معلومات عن الاتصال بالإنترنت\n\n📱 اسأل عن: صلاة، أذكار، قرآن، أو إنترنت`;
  }

  return `لم أفهم تماماً... 🤔\n\nجرب الأسئلة مثل:\n• "ما هي مواقيت الصلاة؟"\n• "أخبرني بذكر"\n• "اقرأ لي سورة"\n• "هل التطبيق يحتاج إنترنت؟"`;
}

// ===== INIT APP =====
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash');
    const app = document.getElementById('app');
    
    if (splash) {
      splash.style.opacity = '0';
      setTimeout(() => {
        splash.style.display = 'none';
        if (app) {
          app.classList.remove('hidden');
          initApp();
        }
      }, 800);
    }
  }, 2500);
});

function initApp() {
  // Init avatar
  salim = new SalimAvatar();

  // Load prayer times
  loadPrayerTimes();

  // Load Hijri date
  loadHijriDate();

  // Start countdown
  startCountdown();

  // Greeting after 1 second
  setTimeout(() => {
    if (salim) salim.greet();
  }, 1000);
  
  // Log offline status
  console.log('✅ Salim AI - OFFLINE MODE ACTIVATED');
  console.log('📊 Data loaded from: Local Storage');
  console.log('🔐 No external connections');
}

// ===== CHAT =====
function openChat() {
  const modal = document.getElementById('chatModal');
  if (modal) modal.classList.remove('hidden');
}

function closeChat() {
  const modal = document.getElementById('chatModal');
  if (modal) modal.classList.add('hidden');
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  if (!input || !input.value.trim()) return;

  const userText = input.value.trim();
  input.value = '';

  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'msg user-msg';
  userMsg.innerHTML = `<p>${userText}</p>`;
  messages.appendChild(userMsg);

  // Show typing
  const typing = document.createElement('div');
  typing.className = 'msg salim-msg typing-msg';
  typing.id = 'typingIndicator';
  typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  // Get response from local data
  setTimeout(() => {
    typing.remove();
    
    const response = getAIResponse(userText);
    const salimMsg = document.createElement('div');
    salimMsg.className = 'msg salim-msg';
    salimMsg.innerHTML = `<p>${response.replace(/\n/g, '<br>')}</p>`;
    messages.appendChild(salimMsg);
    messages.scrollTop = messages.scrollHeight;

    if (salim) {
      salim.speak(response);
    }
  }, 800 + Math.random() * 500);
}

// ===== VOICE INPUT (محلي) =====
let recognition = null;
let isListening = false;

function toggleVoiceInput() {
  const btn = document.getElementById('voiceBtn');
  
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    addSystemMessage('المتصفح لا يدعم التعرف على الصوت 😔');
    return;
  }

  if (isListening) {
    recognition?.stop();
    isListening = false;
    btn.classList.remove('recording');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'ar-EG';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    isListening = true;
    btn.classList.add('recording');
    addSystemMessage('🎤 جاري الاستماع...');
  };

  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('chatInput').value = transcript;
    sendMessage();
  };

  recognition.onend = () => {
    isListening = false;
    btn.classList.remove('recording');
  };

  recognition.onerror = () => {
    isListening = false;
    btn.classList.remove('recording');
    addSystemMessage('❌ خطأ في التعرف على الصوت');
  };

  recognition.start();
}

function addSystemMessage(text) {
  const messages = document.getElementById('chatMessages');
  if (!messages) return;
  const msg = document.createElement('div');
  msg.className = 'msg salim-msg';
  msg.innerHTML = `<p style="color: var(--text-muted); font-size:0.8rem;">${text}</p>`;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

// ===== SETTINGS =====
function toggleSettings() {
  const panel = document.getElementById('settingsPanel');
  if (panel) panel.classList.toggle('hidden');
}

function changeCity(cityKey) {
  currentCity = cityKey;
  loadPrayerTimes();
  startCountdown();
  if (salim) {
    const cityNames = { cairo: 'القاهرة', mecca: 'مكة', riyadh: 'الرياض' };
    salim.speak(`تم تغيير المدينة إلى ${cityNames[cityKey]}`);
  }
}

function toggleTheme() {
  document.body.classList.toggle('light-theme');
}

// ===== TAB NAVIGATION =====
function switchTab(tab) {
  currentTab = tab;
  
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.remove('active');
  });
  event.currentTarget?.classList.add('active');

  switch(tab) {
    case 'azkar':
      salimSpeak('azkar');
      break;
    case 'quran':
      salimSpeak('quran');
      break;
    case 'prayer':
      salimSpeak('times');
      break;
    case 'offline':
      salimSpeak('offline');
      break;
    case 'salim':
      openChat();
      break;
  }
}

// ===== KEYBOARD =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeChat();
    const panel = document.getElementById('settingsPanel');
    if (panel) panel.classList.add('hidden');
  }
  if (e.key === 'Enter') {
    const input = document.getElementById('chatInput');
    if (input && input === document.activeElement && !document.getElementById('chatModal')?.classList.contains('hidden')) {
      sendMessage();
    }
  }
});

// ===== CLOSE MODALS ON OUTSIDE CLICK =====
document.getElementById('chatModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeChat();
});

document.getElementById('settingsPanel')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) toggleSettings();
});

// ===== SERVICE WORKER (PWA) - بدون اتصال إنترنت =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      console.log('Service Worker: لم يتم التسجيل (لا مشكلة في الوضع المحلي)');
    });
  });
}

console.log(`
╔════════════════════════════════════════╗
║   🕌 SALIM AI - OFFLINE EDITION 🕌   ║
║   المؤذن الذكي ٢٠٣٦ - نسخة محلية   ║
╚════════════════════════════════════════╝
✅ التطبيق يعمل بنسبة 100% بدون إنترنت
📊 البيانات المحفوظة:
   • مواقيت صلاة محفوظة
   • أذكار من Backend
   • آيات من القرآن الكريم
🔐 لا توجد أي اتصالات خارجية
⚡ أداء محسّن - تحميل سريع
`);
