/**
 * Salim AI - Main Application
 * المؤذن الذكي ٢٠٣٦
 */

// ===== GLOBALS =====
let prayerCalc;
let salim;
let countdownTimer;
let todayTimes;
let currentTab = 'home';

// ===== SALIM AI RESPONSES =====
const salimResponses = {
  greet: [
    'السلام عليكم! أنا سليم، مساعدك الذكي للأوقات والأذكار 🌙',
    'أهلاً بك! أنا هنا لمساعدتك في مواقيت الصلاة والأذكار والقرآن 📿',
  ],
  prayer: [
    'مواقيت الصلاة محسوبة بدقة بالموقع الجغرافي 🕌',
    'الصلاة عمود الدين، لا تفوت وقتها 🤍',
    'سأذكرك بكل صلاة في وقتها إن شاء الله ⏰',
  ],
  azkar: [
    'اذكار الصباح والمساء حصن لك من كل شر 📿',
    'قال النبي ﷺ: من قرأ آية الكرسي دبر كل صلاة لم يمنعه من دخول الجنة إلا الموت 🌟',
    'سبحان الله وبحمده، سبحان الله العظيم 💫',
  ],
  quran: [
    'القرآن الكريم شفاء ورحمة للمؤمنين 📖',
    'خيركم من تعلم القرآن وعلمه ✨',
    'اقرأ وارتقِ، فمنزلتك عند آخر آية تقرأها 🌙',
  ],
  qibla: [
    'القبلة في اتجاه مكة المكرمة 🧭',
    'استقبل القبلة وأقبل على الله بقلب خاشع 🕋',
  ],
  azan: [
    'حي على الصلاة، حي على الفلاح 🕌',
    'الله أكبر! حان وقت الصلاة 🌙',
  ],
  unknown: [
    'لم أفهم سؤالك تماماً، هل يمكنك إعادة الصياغة؟ 🤔',
    'أنا في طور التعلم! حاول سؤالاً آخر 😊',
    'يمكنني مساعدتك في: مواقيت الصلاة، الأذكار، القرآن، واتجاه القبلة 📿',
  ]
};

// ===== CHAT AI LOGIC =====
function getAIResponse(input) {
  const text = input.toLowerCase().trim();
  
  // Prayer times
  if (text.includes('صلاة') || text.includes('وقت') || text.includes('مواقيت') || text.includes('أذان')) {
    if (todayTimes) {
      return `📅 مواقيت الصلاة اليوم:\n🌅 الفجر: ${todayTimes.fajr}\n☀️ الظهر: ${todayTimes.dhuhr}\n🌤 العصر: ${todayTimes.asr}\n🌅 المغرب: ${todayTimes.maghrib}\n🌙 العشاء: ${todayTimes.isha}`;
    }
    return salimResponses.prayer[Math.floor(Math.random() * salimResponses.prayer.length)];
  }
  
  // Azkar
  if (text.includes('ذكر') || text.includes('أذكار') || text.includes('دعاء') || text.includes('تسبيح')) {
    return salimResponses.azkar[Math.floor(Math.random() * salimResponses.azkar.length)];
  }
  
  // Quran
  if (text.includes('قرآن') || text.includes('سورة') || text.includes('آية') || text.includes('تلاوة')) {
    return salimResponses.quran[Math.floor(Math.random() * salimResponses.quran.length)];
  }
  
  // Qibla
  if (text.includes('قبلة') || text.includes('مكة') || text.includes('اتجاه')) {
    return salimResponses.qibla[Math.floor(Math.random() * salimResponses.qibla.length)];
  }
  
  // Greetings
  if (text.includes('سلام') || text.includes('أهلاً') || text.includes('مرحبا') || text.includes('هلو') || text.includes('هاي')) {
    return 'وعليكم السلام ورحمة الله وبركاته! 😊 كيف أقدر أساعدك؟';
  }
  
  // Who are you
  if (text.includes('من أنت') || text.includes('اسمك') || text.includes('عرفني')) {
    return 'أنا سليم AI! 🤖 مساعدك الإسلامي الذكي. أساعدك في مواقيت الصلاة، الأذكار، القرآن الكريم، واتجاه القبلة 🌙';
  }

  // Thank you
  if (text.includes('شكر') || text.includes('جزاك') || text.includes('ممتاز') || text.includes('أحسنت')) {
    return 'وإياك! جزاك الله خيراً 🤍 في خدمتك دائماً';
  }

  // Help
  if (text.includes('مساعد') || text.includes('كيف') || text.includes('ماذا تستطيع')) {
    return '🌟 أستطيع مساعدتك في:\n• مواقيت الصلاة الدقيقة\n• أذكار الصباح والمساء\n• أوقات الأذان والتنبيه\n• اتجاه القبلة\n• الاستماع للقرآن الكريم\n\nجرب وسؤالني! 😊';
  }

  return salimResponses.unknown[Math.floor(Math.random() * salimResponses.unknown.length)];
}

// ===== INIT APP =====
window.addEventListener('DOMContentLoaded', () => {
  // Show splash for 2.5 seconds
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
  // Init prayer calculator
  prayerCalc = new PrayerTimesCalculator();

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
    salim.greet();
  }, 1000);
}

// ===== PRAYER TIMES =====
function loadPrayerTimes() {
  todayTimes = prayerCalc.getTodayTimes();
  
  document.getElementById('t-fajr').textContent    = todayTimes.fajr;
  document.getElementById('t-dhuhr').textContent   = todayTimes.dhuhr;
  document.getElementById('t-asr').textContent     = todayTimes.asr;
  document.getElementById('t-maghrib').textContent = todayTimes.maghrib;
  document.getElementById('t-isha').textContent    = todayTimes.isha;
}

// ===== HIJRI DATE =====
function loadHijriDate() {
  try {
    const hijri = prayerCalc.getHijriDate();
    const el = document.getElementById('hijriDate');
    if (el) el.textContent = hijri + ' هـ';
  } catch(e) {
    const el = document.getElementById('hijriDate');
    if (el) el.textContent = new Date().toLocaleDateString('ar-SA-u-ca-islamic');
  }
}

// ===== COUNTDOWN =====
function startCountdown() {
  updateCountdown();
  countdownTimer = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  if (!todayTimes) return;
  
  const next = prayerCalc.getNextPrayer(todayTimes);
  if (!next) return;

  const totalSec = Math.floor(next.remaining * 60);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  const countdown = document.getElementById('countdown');
  const nextName = document.getElementById('nextPrayerName');
  
  if (countdown) countdown.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  if (nextName) nextName.textContent = next.name;

  // Highlight active prayer in row
  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  prayers.forEach(p => {
    const el = document.getElementById(`pt-${p}`);
    if (el) el.classList.remove('active');
  });
  const activeEl = document.getElementById(`pt-${next.key}`);
  if (activeEl) activeEl.classList.add('active');
}

// ===== SALIM SPEAK ACTIONS =====
function salimSpeak(action) {
  if (!salim) return;
  salim.nod();
  
  switch(action) {
    case 'azan':
      salim.sayAzan();
      salim.spawnParticles();
      break;
    
    case 'times':
      if (todayTimes) {
        const next = prayerCalc.getNextPrayer(todayTimes);
        const msg = `الصلاة القادمة ${next?.name} الساعة ${next?.time}. فجر ${todayTimes.fajr}، ظهر ${todayTimes.dhuhr}، عصر ${todayTimes.asr}، مغرب ${todayTimes.maghrib}، عشاء ${todayTimes.isha}`;
        salim.speak(msg);
      }
      break;
    
    case 'azkar':
      const azkarList = [
        'اللهم إنك عفو كريم تحب العفو فاعف عني',
        'سبحان الله وبحمده، سبحان الله العظيم',
        'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',
      ];
      const azkar = azkarList[Math.floor(Math.random() * azkarList.length)];
      salim.speak(azkar);
      break;
    
    case 'quran':
      salim.speak('بسم الله الرحمن الرحيم. الحمد لله رب العالمين، الرحمن الرحيم، مالك يوم الدين، إياك نعبد وإياك نستعين، اهدنا الصراط المستقيم');
      break;
    
    case 'qibla':
      salim.speak('اتجاه القبلة نحو مكة المكرمة. استخدم البوصلة وتوجه نحو الشمال الشرقي إذا كنت في مصر');
      break;
  }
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

  // Get response after delay
  setTimeout(() => {
    typing.remove();
    
    const response = getAIResponse(userText);
    const salimMsg = document.createElement('div');
    salimMsg.className = 'msg salim-msg';
    salimMsg.innerHTML = `<p>${response.replace(/\n/g, '<br>')}</p>`;
    messages.appendChild(salimMsg);
    messages.scrollTop = messages.scrollHeight;

    // Speak the response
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

function changeCity() {
  const select = document.getElementById('citySelect');
  if (!select || !prayerCalc) return;
  prayerCalc.setCity(select.value);
  loadPrayerTimes();
  if (salim) {
    const cityName = prayerCalc.city.name;
    salim.speak(`تم تغيير المدينة إلى ${cityName}`);
  }
}

function toggleTheme() {
  document.body.classList.toggle('light-theme');
}

// ===== TAB NAVIGATION =====
function switchTab(tab) {
  currentTab = tab;
  
  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach((btn, i) => {
    btn.classList.remove('active');
  });
  event.currentTarget.classList.add('active');

  // Actions per tab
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
});

// ===== CLOSE MODALS ON OUTSIDE CLICK =====
document.getElementById('chatModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeChat();
});

document.getElementById('settingsPanel')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) toggleSettings();
});

// ===== SERVICE WORKER (PWA) =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
