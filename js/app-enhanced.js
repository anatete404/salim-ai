/**
 * Salim AI - Enhanced Edition with Advanced Features
 * المؤذن الذكي ٢٠٣٦ - النسخة المحسّنة
 */

// ===== OFFLINE DATA (البيانات المحفوظة) =====
const OFFLINE_DATA = {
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
          "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ"
        ]
      },
      {
        number: 114,
        name: "الناس",
        ayahs: [
          "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
          "مَلِكِ النَّاسِ",
          "إِلَهِ النَّاسِ",
          "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ"
        ]
      }
    ]
  },
  prayerTimes: {
    cairo: [
      { date: "2024-06-17", fajr: "04:32", dhuhr: "12:02", asr: "15:42", maghrib: "18:30", isha: "20:06" },
      { date: "2024-06-18", fajr: "04:32", dhuhr: "12:02", asr: "15:42", maghrib: "18:30", isha: "20:07" },
    ],
    mecca: [
      { date: "2024-06-17", fajr: "04:28", dhuhr: "12:16", asr: "16:03", maghrib: "18:52", isha: "20:23" },
    ],
    riyadh: [
      { date: "2024-06-17", fajr: "04:15", dhuhr: "11:54", asr: "15:37", maghrib: "18:42", isha: "20:13" },
    ]
  }
};

// ===== ADVANCED DATA =====
const ADVANCED_DATA = {
  // أذكار محسّنة مع أوقات
  azkarAdvanced: {
    sabah: [
      {
        text: "اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ",
        name: "آية الكرسي",
        time: "صباح",
        count: "1",
        duration: 5,
        reward: "حصن من الجن حتى يمسى",
        category: "الحفظ"
      },
      {
        text: "أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلاَمِ",
        name: "دعاء الصباح",
        time: "صباح",
        count: "1",
        duration: 2,
        reward: "يوم كامل محفوظ",
        category: "الحفظ"
      },
      {
        text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيم - الحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        name: "الفاتحة",
        time: "أي وقت",
        count: "3",
        duration: 3,
        reward: "تعدل ثلث القرآن",
        category: "القرآن"
      },
      {
        text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
        name: "التسبيح",
        time: "أي وقت",
        count: "100",
        duration: 5,
        reward: "تكفر الخطايا ولو كانت مثل زبد البحر",
        category: "التسبيح"
      }
    ],
    masaa: [
      {
        text: "أَمْسَيْنَا عَلَى فِطْرَةِ الإِسْلاَمِ",
        name: "دعاء المساء",
        time: "مساء",
        count: "1",
        duration: 2,
        reward: "ليلة محفوظة",
        category: "الحفظ"
      }
    ]
  },

  // نوايا للصلاة
  prayers_niyyah: {
    fajr: {
      ar: "نويت أن أصلي فرض الفجر لله تعالى",
      en: "I intend to pray Fajr for Allah",
      time: "04:30",
      reward: "أعظم الصلوات"
    },
    dhuhr: {
      ar: "نويت أن أصلي فرض الظهر لله تعالى",
      en: "I intend to pray Dhuhr for Allah",
      time: "12:00",
      reward: "راحة العبد في الظهيرة"
    },
    asr: {
      ar: "نويت أن أصلي فرض العصر لله تعالى",
      en: "I intend to pray Asr for Allah",
      time: "15:40",
      reward: "الصلاة الوسطى"
    },
    maghrib: {
      ar: "نويت أن أصلي فرض المغرب لله تعالى",
      en: "I intend to pray Maghrib for Allah",
      time: "18:30",
      reward: "بركة المغرب"
    },
    isha: {
      ar: "نويت أن أصلي فرض العشاء لله تعالى",
      en: "I intend to pray Isha for Allah",
      time: "20:00",
      reward: "سكون الليل"
    }
  },

  // معلومات إسلامية
  islamic_facts: [
    {
      title: "فضل الصلاة",
      content: "الصلاة عماد الدين، وهي أول ما يُسأل عنه العبد يوم القيامة",
      category: "عام"
    },
    {
      title: "فضل الأذان",
      content: "الأذان دعوة الله، والملائكة تستمع له، ومن سمعه يدعو بدعائه كان له مثل أجره",
      category: "الأذان"
    },
    {
      title: "سنن الصلاة",
      content: "من السنن: التبكير إلى الصلاة، والمشي بسكينة ووقار، وتحسين الصفوف",
      category: "السنن"
    },
    {
      title: "آداب دخول المسجد",
      content: "ادخل بالرجل اليمنى، وادعُ ربك بخشوع، واقعد مستقيماً في تعظيم الله",
      category: "الآداب"
    }
  ],

  // تقويم إسلامي
  islamic_calendar: {
    months: [
      "محرم", "صفر", "ربيع الأول", "ربيع الثاني", 
      "جمادى الأولى", "جمادى الثانية", "رجب", "شعبان",
      "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
    ],
    holidays: [
      { date: "1/1", name: "رأس السنة الهجرية" },
      { date: "12/3", name: "المولد النبوي الشريف" },
      { date: "27/7", name: "ليلة القدر" },
      { date: "1/10", name: "عيد الفطر" },
      { date: "10/12", name: "عيد الأضحى" }
    ]
  },

  // إحصائيات
  statistics: {
    daily_prayers: {
      fajr: 0,
      dhuhr: 0,
      asr: 0,
      maghrib: 0,
      isha: 0
    },
    weekly_azkar: 0,
    monthly_quran: 0,
    streak: 0
  }
};

// ===== NOTIFICATION SYSTEM =====
class NotificationManager {
  constructor() {
    this.notifications = [];
    this.container = document.getElementById('notificationContainer') || this.createContainer();
  }

  createContainer() {
    const container = document.createElement('div');
    container.id = 'notificationContainer';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      max-width: 400px;
    `;
    document.body.appendChild(container);
    return container;
  }

  notify(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
      color: white;
      padding: 15px 20px;
      margin-bottom: 10px;
      border-radius: 8px;
      animation: slideIn 0.3s ease-out;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      direction: rtl;
    `;
    notification.textContent = message;
    this.container.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, duration);
  }

  addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// ===== PRAYER REMINDER SYSTEM =====
class PrayerReminder {
  constructor() {
    this.reminders = {};
    this.notificationManager = new NotificationManager();
    this.notificationManager.addStyles();
  }

  setPrayerReminder(prayerName, time, minutesBefore = 5) {
    const [hours, minutes] = time.split(':').map(Number);
    const reminderTime = new Date();
    reminderTime.setHours(hours, minutes - minutesBefore, 0);

    this.reminders[prayerName] = setInterval(() => {
      const now = new Date();
      if (
        now.getHours() === reminderTime.getHours() &&
        now.getMinutes() === reminderTime.getMinutes()
      ) {
        this.notificationManager.notify(
          `⏰ تنبيه: تذكر بـ ${prayerName} بعد ${minutesBefore} دقائق!`,
          'info',
          5000
        );
        
        // Play sound
        this.playReminderSound();
      }
    }, 60000);
  }

  playReminderSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }
}

// ===== DAILY TRACKER =====
class DailyTracker {
  constructor() {
    this.data = this.loadFromStorage();
  }

  loadFromStorage() {
    const stored = localStorage.getItem('salimTracker');
    return stored ? JSON.parse(stored) : ADVANCED_DATA.statistics;
  }

  saveToStorage() {
    localStorage.setItem('salimTracker', JSON.stringify(this.data));
  }

  logPrayer(prayer) {
    this.data.daily_prayers[prayer]++;
    this.saveToStorage();
  }

  logAzkar() {
    this.data.weekly_azkar++;
    this.saveToStorage();
  }

  getStats() {
    return {
      totalPrayers: Object.values(this.data.daily_prayers).reduce((a, b) => a + b, 0),
      azkar: this.data.weekly_azkar,
      streak: this.data.streak
    };
  }
}

// ===== QURAN ADVANCE PLAYER =====
class QuranPlayer {
  constructor() {
    this.currentSurah = 0;
    this.currentAyah = 0;
    this.isPlaying = false;
  }

  playSurah(surahNumber) {
    const surah = OFFLINE_DATA.quran.surahs[surahNumber];
    if (!surah) return;

    this.isPlaying = true;
    let ayahIndex = 0;

    const playNextAyah = () => {
      if (ayahIndex >= surah.ayahs.length) {
        this.isPlaying = false;
        return;
      }

      const ayah = surah.ayahs[ayahIndex];
      this.speakAyah(ayah);
      ayahIndex++;

      // Wait before playing next ayah
      setTimeout(playNextAyah, 3000);
    };

    playNextAyah();
  }

  speakAyah(ayah) {
    if ('speechSynthesis' in window && salim) {
      salim.speak(ayah);
    }
  }
}

// ===== GLOBALS =====
let salim;
let countdownTimer;
let todayTimes;
let currentTab = 'home';
let currentCity = 'cairo';
let tracker = new DailyTracker();
let prayerReminder = new PrayerReminder();
let quranPlayer = new QuranPlayer();

// ===== SALIM RESPONSES (محسّنة) =====
const salimResponses = {
  greet: [
    '🌙 السلام عليكم! أنا سليم، مساعدك الذكي للعبادة',
    '📿 أهلاً بك! تطبيقك محلي ذكي 100%',
    '🕌 السلام عليكم! بنعمة الله نعمل معاً',
  ],
  prayer: [
    '🕌 مواقيت الصلاة محفوظة من سجلات Backend',
    '⏰ الصلاة عمود الدين، لا تفوت وقتها',
    '🌙 سأذكرك بكل صلاة إن شاء الله',
  ],
  azkar: [
    '📿 الأذكار حصن من كل شر',
    '🌟 الذكر ينقي الروح والقلب',
    '✨ التسبيح نور للعبد',
  ],
  quran: [
    '📖 القرآن شفاء ورحمة',
    '✨ خيركم من تعلم القرآن',
    '🌙 كتاب الله فيه الحكمة',
  ],
  stats: [
    '📊 إحصائياتك محفوظة محلياً',
    '📈 تابع تقدمك اليومي',
    '🏆 استمر في الطاعة',
  ],
  offline: [
    '✅ هذا التطبيق يعمل 100% بدون إنترنت',
    '🔐 كل البيانات محفوظة محلياً',
    '⚡ لا اتصالات خارجية',
  ]
};

function getRandomResponse(category) {
  const responses = salimResponses[category] || salimResponses.offline;
  return responses[Math.floor(Math.random() * responses.length)];
}

// ===== GETTODAYPRAYER TIMES =====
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
  
  return prayers[0];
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

// ===== SALIM ACTIONS (محسّنة) =====
function salimSpeak(action) {
  if (!salim) return;
  salim.nod();
  
  switch(action) {
    case 'azan':
      salim.sayAzan();
      salim.spawnParticles();
      prayerReminder.playReminderSound();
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
      tracker.logPrayer('dhuhr');
      break;
    
    case 'azkar':
      const azkarList = ADVANCED_DATA.azkarAdvanced.sabah;
      const azkar = azkarList[Math.floor(Math.random() * azkarList.length)];
      salim.speak(`${azkar.name}: ${azkar.text}. الفائدة: ${azkar.reward}`);
      tracker.logAzkar();
      prayerReminder.notificationManager.notify(`✅ تم تسجيل الذكر: ${azkar.name}`, 'success');
      break;
    
    case 'quran':
      const surah = OFFLINE_DATA.quran.surahs[0];
      salim.speak(`سورة ${surah.name}: ${surah.ayahs[0]}`);
      quranPlayer.playSurah(0);
      break;
    
    case 'niyyah':
      const niyyah = ADVANCED_DATA.prayers_niyyah.dhuhr;
      salim.speak(niyyah.ar);
      break;
    
    case 'offline':
      salim.speak('هذا التطبيق يعمل 100% بدون إنترنت!');
      break;
  }
}

// ===== CHAT AI LOGIC (محسّن) =====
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
    const azkar = ADVANCED_DATA.azkarAdvanced.sabah[Math.floor(Math.random() * ADVANCED_DATA.azkarAdvanced.sabah.length)];
    return `📿 ${azkar.name}\n\n"${azkar.text}"\n\nالعدد: ${azkar.count} مرة\nالفائدة: ${azkar.reward}\nالوقت: ${azkar.time}`;
  }
  
  // Quran
  if (text.includes('قرآن') || text.includes('سورة') || text.includes('آية') || text.includes('تلاوة')) {
    const surah = OFFLINE_DATA.quran.surahs[Math.floor(Math.random() * OFFLINE_DATA.quran.surahs.length)];
    const ayah = surah.ayahs[0];
    return `📖 سورة ${surah.name}\n\n${ayah}`;
  }
  
  // Statistics
  if (text.includes('إحصائي') || text.includes('احصائيات') || text.includes('تقدم')) {
    const stats = tracker.getStats();
    return `📊 إحصائياتك:\n• عدد الصلوات اليوم: ${stats.totalPrayers}\n• الأذكار: ${stats.azkar}\n• السلسلة: ${stats.streak} يوم`;
  }
  
  // Islamic facts
  if (text.includes('معلومة') || text.includes('فضل') || text.includes('فائدة')) {
    const fact = ADVANCED_DATA.islamic_facts[Math.floor(Math.random() * ADVANCED_DATA.islamic_facts.length)];
    return `✨ ${fact.title}:\n${fact.content}`;
  }
  
  // Offline status
  if (text.includes('إنترنت') || text.includes('اتصال') || text.includes('أونلاين')) {
    return '✅ يعمل 100% بدون إنترنت!\n🔐 كل البيانات محفوظة محلياً\n⚡ لا توجد اتصالات خارجية';
  }
  
  // Greetings
  if (text.includes('سلام') || text.includes('أهلاً') || text.includes('مرحبا')) {
    return 'وعليكم السلام ورحمة الله وبركاته! 😊 كيف أقدر أساعدك؟';
  }
  
  // Who are you
  if (text.includes('من أنت') || text.includes('اسمك') || text.includes('عرفني')) {
    return 'أنا سليم AI! 🤖\n🔐 نسخة OFFLINE محلية 100%\n📍 لا توجد اتصالات بالإنترنت\n📚 بيانات محفوظة من Backend';
  }

  // Thank you
  if (text.includes('شكر') || text.includes('جزاك') || text.includes('ممتاز')) {
    return 'وإياك! جزاك الله خيراً 🤍 في خدمتك دائماً';
  }

  // Help
  if (text.includes('مساعد') || text.includes('كيف') || text.includes('ماذا تستطيع')) {
    return `🌟 أستطيع مساعدتك في:\n• مواقيت الصلاة\n• أذكار وأدعية\n• آيات قرآنية\n• معلومات إسلامية\n• إحصائيات استخدامك`;
  }

  return `لم أفهم... جرب الأسئلة مثل:\n• "ما هي مواقيت الصلاة؟"\n• "اخبرني بذكر"\n• "اقرأ لي سورة"`;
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
  // Init avatar - استخدم النسخة المحسّنة
  if (typeof SalimAvatar !== 'undefined') {
    salim = new SalimAvatar();
  }

  // Load prayer times
  loadPrayerTimes();

  // Load Hijri date
  loadHijriDate();

  // Start countdown
  startCountdown();

  // Set prayer reminders
  if (todayTimes) {
    prayerReminder.setPrayerReminder('الفجر', todayTimes.fajr, 5);
    prayerReminder.setPrayerReminder('الظهر', todayTimes.dhuhr, 5);
  }

  // Greeting
  setTimeout(() => {
    if (salim) salim.greet();
  }, 1000);
  
  console.log('✅ Salim AI - ENHANCED OFFLINE MODE');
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

  const userMsg = document.createElement('div');
  userMsg.className = 'msg user-msg';
  userMsg.innerHTML = `<p>${userText}</p>`;
  messages.appendChild(userMsg);

  const typing = document.createElement('div');
  typing.className = 'msg salim-msg typing-msg';
  typing.id = 'typingIndicator';
  typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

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

// ===== VOICE INPUT =====
let recognition = null;
let isListening = false;

function toggleVoiceInput() {
  const btn = document.getElementById('voiceBtn');
  
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    prayerReminder.notificationManager.notify('المتصفح لا يدعم التعرف على الصوت', 'error');
    return;
  }

  if (isListening) {
    recognition?.stop();
    isListening = false;
    btn?.classList.remove('recording');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'ar-EG';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    isListening = true;
    btn?.classList.add('recording');
    prayerReminder.notificationManager.notify('🎤 جاري الاستماع...', 'info');
  };

  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('chatInput').value = transcript;
    sendMessage();
  };

  recognition.onend = () => {
    isListening = false;
    btn?.classList.remove('recording');
  };

  recognition.onerror = () => {
    isListening = false;
    btn?.classList.remove('recording');
    prayerReminder.notificationManager.notify('❌ خطأ في التعرف على الصوت', 'error');
  };

  recognition.start();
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
  prayerReminder.notificationManager.notify(`✅ تم تغيير المدينة إلى ${cityNames[cityKey]}`, 'success');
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
    case 'stats':
      showStats();
      break;
    case 'offline':
      salimSpeak('offline');
      break;
    case 'salim':
      openChat();
      break;
  }
}

// ===== SHOW STATISTICS =====
function showStats() {
  const stats = tracker.getStats();
  const statMsg = `📊 إحصائياتك اليوم:\n
  • الصلوات: ${stats.totalPrayers}/5\n
  • الأذكار: ${stats.azkar}\n
  • السلسلة: ${stats.streak} يوم\n\nاستمر في الطاعة!`;
  
  if (salim) {
    salim.speak(statMsg);
  }
  prayerReminder.notificationManager.notify(statMsg, 'success', 5000);
}

// ===== KEYBOARD =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeChat();
    toggleSettings();
  }
  if (e.key === 'Enter') {
    const input = document.getElementById('chatInput');
    if (input && input === document.activeElement) {
      sendMessage();
    }
  }
});

// Close modals on outside click
document.getElementById('chatModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeChat();
});

// Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

console.log(`
╔════════════════════════════════════════════════════════╗
║   🕌 SALIM AI - ENHANCED OFFLINE EDITION 🕌          ║
║   المؤذن الذكي ٢٠٣٦ - نسخة محسّنة بميزات جديدة    ║
╚════════════════════════════════════════════════════════╝
✅ رسوم متحركة 4D محسّنة
✅ نظام الإشعارات والتنبيهات
✅ متتبع الإحصائيات اليومي
✅ نوايا الصلاة المحفوظة
✅ معلومات إسلامية
✅ تطبيق محلي 100% بدون إنترنت
`);
