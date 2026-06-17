/**
 * Prayer Times Calculator - Salim AI 2036
 * Uses astronomical formulas for accurate prayer times
 */

class PrayerTimesCalculator {
  constructor() {
    // Default: Cairo, Egypt
    this.cities = {
      cairo:   { lat: 30.0444, lng: 31.2357, tz: 2, name: 'القاهرة' },
      mecca:   { lat: 21.3891, lng: 39.8579, tz: 3, name: 'مكة المكرمة' },
      riyadh:  { lat: 24.6877, lng: 46.7219, tz: 3, name: 'الرياض' },
      dubai:   { lat: 25.2048, lng: 55.2708, tz: 4, name: 'دبي' },
      baghdad: { lat: 33.3406, lng: 44.4009, tz: 3, name: 'بغداد' },
    };
    this.city = this.cities.cairo;
    this.todayTimes = null;
  }

  setCity(cityKey) {
    if (this.cities[cityKey]) {
      this.city = this.cities[cityKey];
      this.todayTimes = null;
    }
  }

  // Degree to radian
  toRad(d) { return d * Math.PI / 180; }
  toDeg(r) { return r * 180 / Math.PI; }

  // Fix angle to 0-360
  fixAngle(a) { return a - 360 * Math.floor(a / 360); }
  fixHour(a) { return a - 24 * Math.floor(a / 24); }

  // Calculate Julian date
  julianDate(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  // Sun position
  sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = this.fixAngle(357.529 + 0.98560028 * D);
    const q = this.fixAngle(280.459 + 0.98564736 * D);
    const L = this.fixAngle(q + 1.915 * Math.sin(this.toRad(g)) + 0.020 * Math.sin(this.toRad(2 * g)));
    const e = 23.439 - 0.00000036 * D;
    const RA = this.toDeg(Math.atan2(Math.cos(this.toRad(e)) * Math.sin(this.toRad(L)), Math.cos(this.toRad(L)))) / 15;
    const eqt = q / 15 - this.fixHour(RA);
    const decl = this.toDeg(Math.asin(Math.sin(this.toRad(e)) * Math.sin(this.toRad(L))));
    return { eqt, decl };
  }

  // Time of prayer
  computePrayerTime(angle, t, lat, decl, isRise = false) {
    const cosH = (Math.cos(this.toRad(angle)) - Math.sin(this.toRad(lat)) * Math.sin(this.toRad(decl))) /
                 (Math.cos(this.toRad(lat)) * Math.cos(this.toRad(decl)));
    if (Math.abs(cosH) > 1) return null;
    const H = isRise ? -this.toDeg(Math.acos(cosH)) / 15 : this.toDeg(Math.acos(cosH)) / 15;
    return this.fixHour(12 - t + H);
  }

  // Asr time (Shafi'i method)
  asrTime(t, lat, decl) {
    const G = -this.toDeg(Math.atan(1 + Math.tan(this.toRad(Math.abs(lat - decl)))));
    return this.computePrayerTime(G, t, lat, decl);
  }

  // Format hours to HH:MM
  formatTime(t) {
    if (t === null) return '--:--';
    t = this.fixHour(t + this.city.tz);
    const h = Math.floor(t);
    const m = Math.floor((t - h) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  // Get today's prayer times
  getTodayTimes(dateObj = new Date()) {
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth() + 1;
    const day = dateObj.getDate();
    const jd = this.julianDate(year, month, day);
    const { lat, lng } = this.city;
    const { eqt, decl } = this.sunPosition(jd);

    const transit = 12 - lng / 15 - eqt;

    const fajr    = this.computePrayerTime(-18, transit, lat, decl, true);
    const sunrise = this.computePrayerTime(-0.833, transit, lat, decl, true);
    const dhuhr   = this.fixHour(transit + this.city.tz);
    const asr     = this.asrTime(transit, lat, decl);
    const maghrib = this.computePrayerTime(-0.833, transit, lat, decl);
    const isha    = this.computePrayerTime(-17, transit, lat, decl);

    this.todayTimes = {
      fajr:    this.formatTime(fajr),
      sunrise: this.formatTime(sunrise),
      dhuhr:   `${String(Math.floor(dhuhr)).padStart(2, '0')}:${String(Math.floor((dhuhr - Math.floor(dhuhr)) * 60)).padStart(2, '0')}`,
      asr:     this.formatTime(asr),
      maghrib: this.formatTime(maghrib),
      isha:    this.formatTime(isha),
      raw: { fajr, sunrise, dhuhr: dhuhr - this.city.tz, asr, maghrib, isha }
    };
    return this.todayTimes;
  }

  // Get next prayer info
  getNextPrayer(times = this.todayTimes) {
    if (!times) return null;
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;

    const prayers = [
      { name: 'الفجر',   key: 'fajr',    time: times.fajr },
      { name: 'الظهر',   key: 'dhuhr',   time: times.dhuhr },
      { name: 'العصر',   key: 'asr',     time: times.asr },
      { name: 'المغرب',  key: 'maghrib', time: times.maghrib },
      { name: 'العشاء',  key: 'isha',    time: times.isha },
    ];

    for (const prayer of prayers) {
      const [h, m] = prayer.time.split(':').map(Number);
      const pMins = h * 60 + m;
      if (currentMinutes < pMins) {
        const diff = pMins - currentMinutes;
        return {
          name: prayer.name,
          key: prayer.key,
          remaining: diff,
          time: prayer.time
        };
      }
    }
    // After isha, next is fajr tomorrow
    const [h, m] = times.fajr.split(':').map(Number);
    const fajrMins = h * 60 + m + 24 * 60;
    return {
      name: 'الفجر',
      key: 'fajr',
      remaining: fajrMins - currentMinutes,
      time: times.fajr
    };
  }

  // Hijri date calculation
  getHijriDate(date = new Date()) {
    const jd = this.julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) + 0.5;
    let z = Math.floor(jd);
    const f = jd - z;
    if (z < 2299161) {
      const A = z;
      var B = A + 1524;
    } else {
      const alpha = Math.floor((z - 1867216.25) / 36524.25);
      const A2 = z + 1 + alpha - Math.floor(alpha / 4);
      B = A2 + 1524;
    }
    const C = Math.floor((B - 122.1) / 365.25);
    const D = Math.floor(365.25 * C);
    const E = Math.floor((B - D) / 30.6001);

    const day = B - D - Math.floor(30.6001 * E);
    const month = E < 14 ? E - 1 : E - 13;
    const year = month > 2 ? C - 4716 : C - 4715;

    // Convert Gregorian to Hijri (approximate)
    const jdHijri = jd - 1948440 + 10632;
    const n = Math.ceil(jdHijri / 10631);
    const q = jdHijri - (n - 1) * 10631;
    const w = Math.ceil((q - 29) / 29.5);
    const q1 = q - 29 * w + Math.ceil(w / 2);
    const hijriDay = q1;
    const hijriMonth = w > 12 ? 12 : w;
    const hijriYear = n * 30 + Math.ceil((q - 29) / 354) - 30;

    const months = ['محرم','صفر','ربيع الأول','ربيع الثاني','جمادى الأولى','جمادى الآخرة',
                    'رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
    
    // Use a more accurate calculation
    const gyear = date.getFullYear();
    const gmonth = date.getMonth() + 1;
    const gday = date.getDate();
    
    // Simple Gregorian to Hijri
    let y = gyear - 622;
    const hy = Math.floor(y * 1.030684) + 1;
    // approximate hijri month
    const dayOfYear = Math.floor((date - new Date(gyear, 0, 1)) / 86400000) + 1;
    const hm = Math.floor(((dayOfYear / 365) * 12)) + 1;
    const hd = Math.floor(((dayOfYear % 30.5)));

    return `${Math.max(1, hd || gday)} ${months[Math.min(11, (hm - 1))]} ${hy}`;
  }
}

// Export
window.PrayerTimesCalculator = PrayerTimesCalculator;
