/**
 * Salim AI Avatar Controller
 * Controls animations, speech, expressions
 */

class SalimAvatar {
  constructor() {
    this.isSpeaking = false;
    this.isBlinking = false;
    this.blinkInterval = null;
    this.mouthInterval = null;
    this.currentMood = 'happy'; // happy, thinking, greeting, azan

    this.svg = document.getElementById('salimAvatar');
    this.mouthSmile = document.getElementById('mouthSmile');
    this.mouthSpeak = document.getElementById('mouthSpeak');
    this.blinkLayer = document.getElementById('blinkLayer');
    this.speakWaves = document.getElementById('speakWaves');
    this.speechText = document.getElementById('speechText');
    this.speechBubble = document.getElementById('speechBubble');

    this.synth = window.speechSynthesis;
    this.voices = [];
    this.arabicVoice = null;

    this.init();
  }

  init() {
    // Load voices
    if (this.synth) {
      this.loadVoices();
      this.synth.onvoiceschanged = () => this.loadVoices();
    }

    // Start blink loop
    this.startBlinking();

    // Click on avatar = greeting
    document.getElementById('avatarContainer')?.addEventListener('click', () => {
      this.greet();
    });
  }

  loadVoices() {
    this.voices = this.synth.getVoices();
    // Find Arabic voice
    this.arabicVoice = this.voices.find(v => 
      v.lang.startsWith('ar') || 
      v.name.toLowerCase().includes('arab') ||
      v.name.toLowerCase().includes('salim') ||
      v.name.includes('ar-')
    ) || this.voices.find(v => v.lang.startsWith('ar')) || null;
  }

  // ===== BLINK ANIMATION =====
  startBlinking() {
    const doBlink = () => {
      if (!this.blinkLayer) return;
      this.blinkLayer.style.opacity = '1';
      setTimeout(() => {
        if (this.blinkLayer) this.blinkLayer.style.opacity = '0';
      }, 120);
    };

    // Random blink every 2-5 seconds
    const scheduleNextBlink = () => {
      const delay = 2000 + Math.random() * 3000;
      this.blinkInterval = setTimeout(() => {
        doBlink();
        // Double blink sometimes
        if (Math.random() < 0.3) {
          setTimeout(doBlink, 250);
        }
        scheduleNextBlink();
      }, delay);
    };
    scheduleNextBlink();
  }

  // ===== SPEAK ANIMATION =====
  startSpeakAnimation() {
    if (this.mouthInterval) clearInterval(this.mouthInterval);
    
    this.isSpeaking = true;
    this.speakWaves?.classList.add('active');
    
    this.mouthInterval = setInterval(() => {
      if (!this.isSpeaking) return;
      const open = Math.random() > 0.5;
      if (this.mouthSmile) this.mouthSmile.style.opacity = open ? '0' : '1';
      if (this.mouthSpeak) this.mouthSpeak.style.opacity = open ? '1' : '0';
    }, 120);
  }

  stopSpeakAnimation() {
    this.isSpeaking = false;
    if (this.mouthInterval) clearInterval(this.mouthInterval);
    this.speakWaves?.classList.remove('active');
    if (this.mouthSmile) this.mouthSmile.style.opacity = '1';
    if (this.mouthSpeak) this.mouthSpeak.style.opacity = '0';
  }

  // ===== TTS SPEECH =====
  speak(text, onDone = null) {
    if (!this.synth) {
      this.showBubble(text);
      if (onDone) setTimeout(onDone, 2000);
      return;
    }

    // Cancel any ongoing speech
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    if (this.arabicVoice) {
      utterance.voice = this.arabicVoice;
    }
    utterance.lang = 'ar-EG';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.volume = 1;

    utterance.onstart = () => {
      this.startSpeakAnimation();
      this.showBubble(text);
    };

    utterance.onend = () => {
      this.stopSpeakAnimation();
      if (onDone) onDone();
    };

    utterance.onerror = () => {
      this.stopSpeakAnimation();
      this.showBubble(text);
      if (onDone) setTimeout(onDone, 2000);
    };

    this.synth.speak(utterance);
  }

  // ===== SHOW SPEECH BUBBLE =====
  showBubble(text, duration = 4000) {
    if (this.speechText) this.speechText.textContent = text;
    if (this.speechBubble) {
      this.speechBubble.style.animation = 'none';
      setTimeout(() => {
        if (this.speechBubble) this.speechBubble.style.animation = 'bubblePop 0.4s ease';
      }, 10);
    }
  }

  // ===== EXPRESSIONS =====
  setMood(mood) {
    this.currentMood = mood;
    const avatar = document.getElementById('salimAvatar');
    if (!avatar) return;

    avatar.classList.remove('mood-happy', 'mood-thinking', 'mood-azan');
    
    switch(mood) {
      case 'azan':
        avatar.style.filter = 'drop-shadow(0 0 25px rgba(255,215,0,0.6))';
        document.body.classList.add('azan-playing');
        break;
      case 'thinking':
        avatar.style.filter = 'drop-shadow(0 0 15px rgba(79,195,247,0.4))';
        break;
      default:
        avatar.style.filter = 'drop-shadow(0 10px 30px rgba(79,195,247,0.2))';
        document.body.classList.remove('azan-playing');
    }
  }

  // ===== HEAD NOD =====
  nod() {
    const avatar = document.getElementById('salimAvatar');
    if (!avatar) return;
    avatar.style.transition = 'transform 0.2s ease';
    avatar.style.transform = 'translateY(-8px) scale(1.02)';
    setTimeout(() => {
      avatar.style.transform = 'translateY(0) scale(1)';
    }, 200);
    setTimeout(() => {
      avatar.style.transition = '';
    }, 400);
  }

  // ===== SHAKE HEAD =====
  shake() {
    const avatar = document.getElementById('salimAvatar');
    if (!avatar) return;
    let count = 0;
    const interval = setInterval(() => {
      avatar.style.transform = count % 2 === 0 ? 'translateX(8px)' : 'translateX(-8px)';
      count++;
      if (count > 5) {
        clearInterval(interval);
        avatar.style.transform = 'translateX(0)';
      }
    }, 80);
  }

  // ===== GREETING =====
  greet() {
    const greetings = [
      'السلام عليكم! أنا سليم، كيف حالك؟ 😊',
      'أهلاً وسهلاً! حاضر لمساعدتك 🌙',
      'وعليكم السلام! ماذا تريد أن تعرف؟',
      'بالخدمة! اسألني عن أي شيء 📿',
      'الله يبارك فيك! كيف أقدر أساعدك؟',
    ];
    const text = greetings[Math.floor(Math.random() * greetings.length)];
    this.nod();
    this.speak(text);
    this.spawnParticles();
  }

  // ===== AZAN SPEECH =====
  sayAzan() {
    this.setMood('azan');
    this.nod();
    const text = 'حان وقت الصلاة. اللهم بلغنا وإياكم أوقات الصلوات. الله أكبر، الله أكبر، أشهد أن لا إله إلا الله.';
    this.speak(text, () => this.setMood('happy'));
  }

  // ===== PARTICLES =====
  spawnParticles() {
    const emojis = ['⭐', '🌙', '✨', '🕌', '📿', '💫'];
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const p = document.createElement('div');
        p.className = 'particle';
        p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        p.style.left = (30 + Math.random() * 40) + '%';
        p.style.top = (40 + Math.random() * 20) + '%';
        p.style.animationDuration = (1 + Math.random()) + 's';
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 2000);
      }, i * 100);
    }
  }
}

window.SalimAvatar = SalimAvatar;
