/**
 * Salim Avatar - Enhanced 4D Animated Version
 * المؤذن الذكي ٢٠٣٦ - صورة سليم المحسّنة
 */

class SalimAvatar {
  constructor() {
    this.container = document.getElementById('salimAvatar');
    this.speechBubble = document.getElementById('speechBubble');
    this.speechText = document.getElementById('speechText');
    this.speakWaves = document.getElementById('speakWaves');
    this.blinkInterval = null;
    this.eyeX = 78;
    this.eyeY = 96;
    this.isBlinking = false;
    this.isSpeaking = false;
    this.emotionState = 'neutral'; // neutral, happy, sad, thinking, praying
    
    this.init();
  }

  init() {
    // Start animations
    this.startBlinking();
    this.startEyeTracking();
    this.startHeartbeat();
    this.addGlowEffect();
  }

  // ===== BLINKING ANIMATION =====
  startBlinking() {
    setInterval(() => {
      if (!this.isSpeaking) {
        this.blink();
      }
    }, 3000 + Math.random() * 4000);
  }

  blink() {
    const blinkLayer = document.getElementById('blinkLayer');
    if (!blinkLayer) return;
    
    this.isBlinking = true;
    blinkLayer.style.transition = 'opacity 0.1s ease-in';
    blinkLayer.style.opacity = '1';
    
    setTimeout(() => {
      blinkLayer.style.transition = 'opacity 0.1s ease-out';
      blinkLayer.style.opacity = '0';
      this.isBlinking = false;
    }, 100);
  }

  // ===== EYE TRACKING =====
  startEyeTracking() {
    document.addEventListener('mousemove', (e) => {
      const avatar = document.querySelector('.avatar-container');
      if (!avatar) return;
      
      const rect = avatar.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const distance = 3;
      
      const eyeLeft = document.querySelector('circle[cx="78"]');
      const eyeRight = document.querySelector('circle[cx="122"]');
      
      if (eyeLeft) {
        eyeLeft.setAttribute('cx', 78 + Math.cos(angle) * distance);
        eyeLeft.setAttribute('cy', 96 + Math.sin(angle) * distance);
      }
      if (eyeRight) {
        eyeRight.setAttribute('cx', 122 + Math.cos(angle) * distance);
        eyeRight.setAttribute('cy', 96 + Math.sin(angle) * distance);
      }
    });
  }

  // ===== HEARTBEAT PULSE =====
  startHeartbeat() {
    const avatar = document.querySelector('.avatar-glow');
    if (!avatar) return;
    
    setInterval(() => {
      avatar.style.animation = 'heartbeat 1.2s ease-in-out infinite';
    }, 0);
  }

  // ===== NOD ACTION =====
  nod() {
    const hair = document.getElementById('hair');
    if (!hair) return;
    
    hair.style.animation = 'nod 0.5s ease-in-out';
    setTimeout(() => {
      hair.style.animation = '';
    }, 500);
  }

  // ===== EMOTION CHANGE =====
  changeEmotion(emotion) {
    this.emotionState = emotion;
    const mouth = document.getElementById('mouth');
    const eyes = document.getElementById('eyes');
    
    if (!mouth || !eyes) return;

    const mouthSmile = document.getElementById('mouthSmile');
    const mouthSpeak = document.getElementById('mouthSpeak');
    
    switch(emotion) {
      case 'happy':
        if (mouthSmile) mouthSmile.style.opacity = '1';
        if (mouthSpeak) mouthSpeak.style.opacity = '0';
        break;
      
      case 'sad':
        if (mouthSmile) mouthSmile.style.opacity = '0.3';
        break;
      
      case 'praying':
        eyes.style.opacity = '0.7';
        break;
      
      case 'thinking':
        this.tilt();
        break;
      
      case 'speaking':
        if (mouthSpeak) mouthSpeak.style.opacity = '1';
        if (mouthSmile) mouthSmile.style.opacity = '0.3';
        break;
    }
  }

  // ===== TILT HEAD =====
  tilt() {
    const hair = document.getElementById('hair');
    if (!hair) return;
    
    hair.style.animation = 'tilt 0.3s ease-in-out';
    setTimeout(() => {
      hair.style.animation = '';
    }, 300);
  }

  // ===== SPEAK ACTION =====
  speak(text) {
    this.isSpeaking = true;
    this.changeEmotion('speaking');
    
    if (this.speechText) {
      this.speechText.textContent = text;
    }
    
    if (this.speakWaves) {
      this.speakWaves.style.opacity = '1';
    }

    // Simulate speech duration
    const duration = Math.max(1000, text.length * 50);
    
    // Move mouth while speaking
    if (this.container) {
      this.container.style.animation = `speak ${duration}ms ease-in-out`;
    }

    setTimeout(() => {
      this.isSpeaking = false;
      if (this.speakWaves) {
        this.speakWaves.style.opacity = '0';
      }
      this.changeEmotion('happy');
    }, duration);

    // Text-to-speech if supported
    this.synthesizeText(text);
  }

  // ===== TEXT-TO-SPEECH =====
  synthesizeText(text) {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      speechSynthesis.speak(utterance);
    }
  }

  // ===== SPAWN PARTICLES =====
  spawnParticles() {
    const container = document.querySelector('.avatar-container');
    if (!container) return;

    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = '50%';
      particle.style.top = '50%';
      particle.style.position = 'absolute';
      particle.innerHTML = '✨';
      particle.style.fontSize = '20px';
      particle.style.pointerEvents = 'none';
      particle.style.animation = `float ${1 + Math.random() * 1}s ease-out forwards`;
      particle.style.transform = `rotate(${Math.random() * 360}deg)`;
      
      container.appendChild(particle);
      
      setTimeout(() => particle.remove(), 2000);
    }
  }

  // ===== SAY AZAN =====
  sayAzan() {
    this.changeEmotion('praying');
    this.nod();
    this.spawnParticles();
    
    const azanText = 'الله أكبر الله أكبر، الله أكبر الله أكبر، أشهد أن لا إله إلا الله، أشهد أن لا إله إلا الله...';
    this.speak(azanText);
  }

  // ===== GREET =====
  greet() {
    this.changeEmotion('happy');
    this.nod();
    const greetings = [
      'السلام عليكم! أنا سليم 🌙',
      'أهلاً وسهلاً بك! 😊',
      'صباح الخير! كيف حالك؟ 🕌',
    ];
    const greeting = greetings[Math.floor(Math.random() * greetings.length)];
    this.speak(greeting);
  }

  // ===== ADD GLOW EFFECT =====
  addGlowEffect() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes heartbeat {
        0%, 100% {
          box-shadow: 0 0 20px rgba(79, 195, 247, 0.3);
        }
        50% {
          box-shadow: 0 0 40px rgba(79, 195, 247, 0.6), 0 0 60px rgba(79, 195, 247, 0.4);
        }
      }
      
      @keyframes nod {
        0% { transform: rotateX(0deg); }
        25% { transform: rotateX(-15deg); }
        75% { transform: rotateX(15deg); }
        100% { transform: rotateX(0deg); }
      }
      
      @keyframes tilt {
        0% { transform: rotateZ(0deg); }
        50% { transform: rotateZ(5deg); }
        100% { transform: rotateZ(0deg); }
      }
      
      @keyframes speak {
        0%, 100% { transform: scaleY(1); }
        50% { transform: scaleY(1.05); }
      }
      
      @keyframes float {
        0% {
          opacity: 1;
          transform: translate(0, 0) scale(1);
        }
        100% {
          opacity: 0;
          transform: translate(${(Math.random()-0.5)*200}px, ${-Math.random()*200}px) scale(0);
        }
      }
      
      @keyframes shimmer {
        0% { left: -100%; }
        100% { left: 100%; }
      }
      
      .avatar-container {
        perspective: 1000px;
        transform-style: preserve-3d;
      }
      
      svg {
        filter: drop-shadow(0 0 15px rgba(79, 195, 247, 0.4));
        transform: rotateY(0deg) rotateX(0deg);
        transition: all 0.3s ease;
      }
      
      .particle {
        animation: float 2s ease-out forwards;
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.salim = new SalimAvatar();
  });
} else {
  window.salim = new SalimAvatar();
}
