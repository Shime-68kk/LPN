// Trang chủ mới: bầu trời theo thời tiết thật, lời chào, nhạc gợi ý và các mục.
'use strict';
(() => {
  // ================= Cấu hình =================
  // Máy của anh Quang (chọn ở màn khoá) thì chào Quang và đảo hai chỗ thời tiết; còn lại là máy của Thủy.
  const IS_QUANG = (() => { try { return localStorage.getItem('lpn:who') === 'quang'; } catch (e) { return false; } })();
  const NAME = IS_QUANG ? 'Quang' : 'Thủy';
  const ANNIVERSARY = '2026-08-06T23:38:58';
  // Em ở Thái Nguyên, anh ở Hà Nội. Chỗ mình dùng khi máy chưa cho phép lấy vị trí; chỗ người kia hiện thêm trong bảng thời tiết.
  const THAI_NGUYEN = { lat: 21.5942, lon: 105.8482, name: 'Thái Nguyên' };
  const HA_NOI = { lat: 21.0285, lon: 105.8542, name: 'Hà Nội' };
  const DEFAULT_LOC = IS_QUANG ? HA_NOI : THAI_NGUYEN;
  const PARTNER_LOC = IS_QUANG ? THAI_NGUYEN : HA_NOI;
  const WEATHER_TTL = 20 * 60 * 1000;
  const SONG_FOR = { binhminh: 'lo-say-bye', nang: 'noi-nay-co-anh', may: 'ai-ngoai-anh', mua: 'missing-you', hoanghon: 'in-love', dem: 'anh-la-ai' };
  const SKY_COLOR = { binhminh: '#FFE3D3', nang: '#BFE4FF', may: '#D5DBE9', mua: '#8D9AB5', hoanghon: '#FFB996', dem: '#29224E' };
  const ICON = {
    binhminh: 'M3 19h18M7 19a5 5 0 0 1 10 0M12 5v4M4.9 11.9l1.4 1.4M19.1 11.9l-1.4 1.4M9.5 7.5L12 5l2.5 2.5',
    nang: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    may: 'M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 11.1A3.5 3.5 0 0 0 7 18z',
    mua: 'M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 8.1A3.5 3.5 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3',
    hoanghon: 'M3 19h18M7 19a5 5 0 0 1 10 0M12 4v5M4.9 11.9l1.4 1.4M19.1 11.9l-1.4 1.4M9.5 6.5L12 9l2.5-2.5',
    dem: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  };
  const SKY_NAME = { binhminh: 'Bình minh', nang: 'Nắng', may: 'Mây', mua: 'Mưa', hoanghon: 'Hoàng hôn', dem: 'Đêm' };
  const LEDE = {
    binhminh: ['Dậy sớm thế, trời đang hửng nắng kìa.', 'Chào ngày mới, hôm nay cũng cố lên nha.'],
    nang: ['Trời trong veo, hợp đi uống trà sữa đó.', 'Nắng đẹp như em vậy á.'],
    may: ['Mây nhiều thì để anh làm mặt trời cho.', 'Trời hơi âm u, nhớ ăn uống đủ nha.'],
    mua: ['Mưa rồi, nhớ mang ô nha.', 'Ở nhà nghe nhạc với anh không?'],
    hoanghon: ['Ra ban công ngắm trời cùng anh nè.', 'Chiều nay trời đẹp ghê.'],
    dem: ['Hôm nay em đã giỏi lắm rồi.', 'Ngủ sớm nha, mai gặp anh.'],
  };
  const SONG_NOTE = { binhminh: 'Nhạc cho buổi sớm', nang: 'Nhạc cho ngày nắng', may: 'Nhạc cho trời mây', mua: 'Nhạc nghe khi mưa', hoanghon: 'Nhạc lúc hoàng hôn', dem: 'Nhạc trước khi ngủ' };

  const $ = (id) => document.getElementById(id);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } },
  };
  const pad = (n) => String(n).padStart(2, '0');
  const hm = (ms) => { const d = new Date(ms); return d.getHours() + ':' + pad(d.getMinutes()); };

  // ================= Thời tiết =================
  const RAIN = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
  function codeLabel(code, night) {
    if (code === 0) return night ? 'Trời sao' : 'Trời quang';
    if (code === 1) return night ? 'Trời sao' : 'Nắng nhẹ';
    if (code === 2) return 'Có mây';
    if (code === 3) return 'Nhiều mây';
    if (code === 45 || code === 48) return 'Sương mù';
    if (code >= 51 && code <= 57) return 'Mưa phùn';
    if (code >= 61 && code <= 67) return 'Có mưa';
    if (code >= 80 && code <= 82) return 'Mưa rào';
    if (code >= 95) return 'Dông';
    return 'Có mây';
  }
  // Giờ địa phương của Open-Meteo ("2026-10-16T05:58") → mốc thời gian thật.
  function localToEpoch(s, offsetSec) {
    const [d, t] = s.split('T');
    const [y, mo, da] = d.split('-').map(Number);
    const [h, mi] = t.split(':').map(Number);
    return Date.UTC(y, mo - 1, da, h, mi) - offsetSec * 1000;
  }

  function classify(data) {
    const now = Date.now();
    const c = data.current;
    const off = data.utc_offset_seconds || 0;
    const rise = localToEpoch(data.daily.sunrise[0], off);
    const set = localToEpoch(data.daily.sunset[0], off);
    const night = now < rise - 30 * 60e3 || now > set + 30 * 60e3;
    let sky;
    if (RAIN.has(c.weather_code)) sky = 'mua';
    else if (night) sky = 'dem';
    else if (Math.abs(now - rise) <= 45 * 60e3) sky = 'binhminh';
    else if (Math.abs(now - set) <= 40 * 60e3) sky = 'hoanghon';
    else if (c.cloud_cover >= 70 || c.weather_code === 3 || c.weather_code === 45 || c.weather_code === 48) sky = 'may';
    else sky = 'nang';
    let label = codeLabel(c.weather_code, night);
    if (sky === 'binhminh' || sky === 'hoanghon') label = SKY_NAME[sky];
    return { sky, night, label, temp: Math.round(c.temperature_2m), rise, set };
  }

  // Không có mạng: đoán theo giờ.
  function guessByClock() {
    const h = new Date().getHours() + new Date().getMinutes() / 60;
    const night = h >= 18.5 || h < 5.5;
    const sky = night ? 'dem' : h < 6.5 ? 'binhminh' : h >= 17 ? 'hoanghon' : 'nang';
    return { sky, night, label: night ? 'Buổi tối' : 'Hôm nay', temp: null, rise: null, set: null };
  }

  async function fetchWeather(loc) {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + loc.lat.toFixed(3) + '&longitude=' + loc.lon.toFixed(3) +
      '&current=temperature_2m,weather_code,cloud_cover,is_day&daily=sunrise,sunset&timezone=auto&forecast_days=1';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Open-Meteo ' + res.status);
    return res.json();
  }

  // Lưu tạm theo từng vị trí 20 phút; lỗi mạng thì dùng bản cũ.
  async function weatherFor(loc, force) {
    const key = 'lpn:wx:' + loc.lat.toFixed(2) + ',' + loc.lon.toFixed(2);
    const cached = store.get(key);
    if (cached && !force && Date.now() - cached.at < WEATHER_TTL) return classify(cached.data);
    try {
      const data = await fetchWeather(loc);
      store.set(key, { at: Date.now(), data });
      return classify(data);
    } catch (err) {
      console.warn(err);
      return cached ? classify(cached.data) : null;
    }
  }

  const Weather = {
    current: null,
    preview: null,
    loc() { return store.get('lpn:loc') || DEFAULT_LOC; },

    partner: null,

    async refresh(force) {
      this.current = (await weatherFor(this.loc(), force)) || guessByClock();
      this.apply();
      this.partner = await weatherFor(PARTNER_LOC, force);
      this.renderPanel();
    },

    apply() {
      const w = this.current || guessByClock();
      const sky = this.preview || w.sky;
      document.body.dataset.weather = sky;
      document.body.classList.toggle('night', this.preview ? sky === 'dem' : w.night);
      document.querySelector('meta[name="theme-color"]').setAttribute('content', SKY_COLOR[sky]);
      $('weather-icon').setAttribute('d', ICON[sky]);
      $('weather-text').textContent = this.preview
        ? 'Xem thử: ' + SKY_NAME[sky]
        : w.label + (w.temp !== null ? ' · ' + w.temp + '°' : '');
      // Game Sâu Tím đọc giá trị này để nền game giống trời thật; giờ mọc / lặn để lần sau
      // mở trang đoán đúng ngày hay đêm ngay từ đầu (đoạn script trong <head> của index.html).
      if (!this.preview) {
        const prev = store.get('lpn:sky') || {};
        store.set('lpn:sky', { sky, night: !!w.night, rise: w.rise || prev.rise || null, set: w.set || prev.set || null, at: Date.now() });
      }
      Home.render(sky);
      this.renderPanel();
    },

    renderPanel() {
      const w = this.current || guessByClock();
      $('wx-temp').textContent = w.temp !== null ? w.temp + '°' : '--°';
      $('wx-label').textContent = w.label;
      $('wx-sun').textContent = w.rise ? 'Mặt trời mọc ' + hm(w.rise) + ' · lặn ' + hm(w.set) : 'Chưa lấy được thời tiết';
      $('wx-place').textContent = store.get('lpn:loc') ? 'Theo vị trí hiện tại' : (IS_QUANG ? 'Chỗ anh · ' : 'Chỗ em · ') + DEFAULT_LOC.name;
      const p = this.partner;
      $('wx-partner').hidden = !p;
      if (p) {
        $('wx-partner-icon').setAttribute('d', ICON[p.sky]);
        $('wx-partner-text').textContent = PARTNER_LOC.name + ' · ' + p.label + ' · ' + p.temp + '°';
      }
      const box = $('wx-try');
      box.replaceChildren();
      for (const id of Object.keys(ICON)) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(this.preview === id));
        b.appendChild(icon(ICON[id]));
        b.appendChild(document.createTextNode(SKY_NAME[id]));
        b.addEventListener('click', () => { this.preview = this.preview === id ? null : id; this.apply(); });
        box.appendChild(b);
      }
    },

    locate() {
      if (!navigator.geolocation) return;
      const btn = $('btn-locate');
      btn.disabled = true;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          store.set('lpn:loc', { lat: pos.coords.latitude, lon: pos.coords.longitude, name: 'here' });
          btn.disabled = false;
          this.preview = null;
          this.refresh(true);
        },
        () => { btn.disabled = false; $('wx-place').textContent = 'Chưa được phép lấy vị trí, đang dùng ' + DEFAULT_LOC.name; },
        { timeout: 10000, maximumAge: 30 * 60e3 },
      );
    },
  };

  function icon(d) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    s.appendChild(p);
    return s;
  }

  // ================= Nội dung trang chủ =================
  let SONGS = [];
  const Home = {
    render(sky) {
      const now = new Date();
      const h = now.getHours();
      const part = h < 5 ? 'Khuya rồi' : h < 11 ? 'Chào buổi sáng' : h < 13 ? 'Trưa rồi' : h < 18 ? 'Chiều rồi' : h < 22 ? 'Tối rồi' : 'Khuya rồi';
      $('greet').textContent = part + ', ' + NAME;
      const lines = LEDE[sky];
      // Đêm 23/12/2026: 23:28 đã hẹn em chờ thì đừng chào "ngủ sớm nha".
      const thuc = now >= Date.parse('2026-12-23T23:28:00+07:00') && now < Date.parse('2026-12-24T04:00:00+07:00');
      $('lede').textContent = thuc ? 'Khoan ngủ đã nha.' : lines[now.getDate() % lines.length];
      $('today').textContent = now.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' });
      const days = Math.floor((now - new Date(ANNIVERSARY)) / 864e5) + 1;
      $('days').hidden = !(days > 0);
      $('days-text').textContent = 'Ngày thứ ' + days + ' bên nhau';
      // Đang mở sẵn trang mà vừa tròn thêm một ngày thì con số tự nhảy.
      this.sky = sky; clearTimeout(this.sangNgay);
      this.sangNgay = setTimeout(() => this.render(this.sky), 864e5 - ((now - new Date(ANNIVERSARY)) % 864e5) + 40);
      this.suggest(sky);
    },

    suggest(sky) {
      const song = SONGS.find((s) => s.id === SONG_FOR[sky]) || SONGS[0];
      if (!song) return;
      $('sugg-note').textContent = SONG_NOTE[sky];
      $('sugg-title').textContent = song.title;
      $('sugg-cover').src = song.cover;
      $('sugg-play').dataset.id = song.id;
      Player.sync();
    },

    // Thẻ cốt truyện: chương đang chờ và tiến độ (đọc tiến độ lưu trên máy).
    // Đọc xong chương mở vụ án mà chưa phá án thì thẻ dẫn thẳng vào hồ sơ.
    story() {
      fetch('../story/chapters.json')
        .then((r) => r.json())
        .then((d) => {
          const list = (d.chapters || []).filter(released);
          let saved = store.get('lpn:story') || {};
          if (saved.ver !== 2) saved = {};
          const done = saved.done || {};
          const open = saved.open || {};
          const flags = saved.flags || {};
          const n = list.filter((c) => done[c.id]).length;
          const nextI = list.findIndex((c) => !done[c.id]);
          const card = $('story-card');
          card.href = '../story/';
          card.classList.remove('is-case', 'is-new', 'has-new');
          $('story-fill').style.width = (list.length ? (n / list.length) * 100 : 0) + '%';
          News.update(list, done, open);
          News.check(list, done, flags);
          const cs = list.find((c) => c.case && done[c.id] && !flags[c.case.id + 'Done']);
          if (cs) {
            const c = cs.case;
            let k = 0;
            for (let i = 1; i <= c.steps; i++) if (flags[c.id + i]) k = i;
            card.href = '../story/' + c.page;
            card.classList.add('is-case');
            $('story-eyebrow').textContent = 'Hồ sơ mật · Chặng ' + Math.min(c.steps, k + 1) + '/' + c.steps;
            $('story-title').textContent = 'Vụ án ' + c.title;
            $('story-fill').style.width = (k / c.steps) * 100 + '%';
            return;
          }
          if (nextI < 0) {
            $('story-eyebrow').textContent = 'Cốt truyện · ' + n + '/' + list.length + ' chương';
            $('story-title').textContent = 'Đã đi hết hành trình';
            return;
          }
          const ch = list[nextI];
          const locked = ch.cost && !open[ch.id];
          const fresh = !!ch.announce;
          // Còn chương đọc được ngay (chưa tới giờ mở hay chưa đủ đốt thì thôi): thẻ lấp lánh nhắc vào đọc.
          const waiting = ch.openAt && Date.parse(ch.openAt) > Date.now();
          const dot = (store.get('lpn:wallet') || {}).dot || 0;
          card.classList.toggle('has-new', !waiting && (!locked || dot >= ch.cost));
          card.classList.toggle('is-new', fresh);
          if (fresh) card.href = '../story/?play=' + encodeURIComponent(ch.id);
          $('story-eyebrow').textContent = 'Cốt truyện · Chương ' + (ch.no || nextI + 1) + (fresh ? ' · Mới' : '/' + list.length) + (locked ? ' · cần ' + ch.cost + ' đốt cây' : '');
          $('story-title').textContent = locked ? 'Một chương bí mật' : ch.title;
        })
        .catch(() => { News.update([], {}, {}); });
    },

    gameStars() {
      const best = (store.get('sautim:v1') || {}).best || {};
      const per = {};
      for (const [key, v] of Object.entries(best)) {
        const id = key.split(':')[0];
        per[id] = Math.max(per[id] || 0, v.stars || 0);
      }
      const got = Object.values(per).reduce((a, b) => a + b, 0);
      const el = $('game-stars');
      el.replaceChildren();
      if (!got) { el.textContent = 'Chưa chơi lần nào, thử nha'; return; }
      el.appendChild(icon('M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5l-5.3 2.9 1.2-6-4.5-4.1 6-.7z'));
      el.appendChild(document.createTextNode(got + '/' + (SONGS.length || 6) * 3 + ' sao'));
    },
  };

  // ================= Nghe nhạc =================
  const Player = {
    audio: new Audio(),
    id: null,

    toggle(id) {
      const song = SONGS.find((s) => s.id === id);
      if (!song) return;
      if (this.id === id) {
        if (this.audio.paused) this.audio.play().catch(() => {});
        else this.audio.pause();
        return;
      }
      this.id = id;
      this.audio.src = song.src;
      this.audio.play().catch(() => {});
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: song.title,
          artist: 'Dành cho Thủy',
          artwork: [{ src: new URL(song.cover, location.href).href, sizes: '160x160', type: 'image/webp' }],
        });
      }
    },

    // Cập nhật nút phát ở gợi ý và trong danh sách.
    sync() {
      const playing = !this.audio.paused;
      const sugg = $('sugg-play');
      sugg.classList.toggle('playing', playing && sugg.dataset.id === this.id);
      for (const li of document.querySelectorAll('.track')) li.classList.toggle('playing', playing && li.dataset.id === this.id);
    },

    progress() {
      const a = this.audio;
      const p = a.duration ? (a.currentTime / a.duration) * 100 : 0;
      const li = document.querySelector('.track[data-id="' + this.id + '"] .t-bar');
      if (li) li.style.width = p.toFixed(1) + '%';
    },
  };
  Player.audio.preload = 'none';
  ['play', 'pause', 'ended'].forEach((ev) => Player.audio.addEventListener(ev, () => Player.sync()));
  Player.audio.addEventListener('timeupdate', () => Player.progress());
  Player.audio.addEventListener('ended', () => {
    const i = SONGS.findIndex((s) => s.id === Player.id);
    if (i >= 0) Player.toggle(SONGS[(i + 1) % SONGS.length].id);
  });

  function renderPlaylist() {
    const list = $('playlist');
    list.replaceChildren();
    for (const s of SONGS) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'track';
      b.dataset.id = s.id;
      const img = document.createElement('img');
      img.src = s.cover;
      img.alt = '';
      img.width = 48;
      img.height = 48;
      const name = document.createElement('span');
      name.className = 't-name';
      name.textContent = s.title;
      const st = document.createElement('span');
      st.className = 't-state';
      const sv = icon('M8 5v14l11-7z');
      sv.firstChild.setAttribute('class', 'ic-play');
      const pause = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      pause.setAttribute('d', 'M8 5v14M16 5v14');
      pause.setAttribute('class', 'ic-pause');
      sv.appendChild(pause);
      st.appendChild(sv);
      const bar = document.createElement('span');
      bar.className = 't-bar';
      b.append(img, name, st, bar);
      b.addEventListener('click', () => Player.toggle(s.id));
      li.appendChild(b);
      list.appendChild(li);
    }
    Player.sync();
  }

  // ================= Dấu "có cái mới" =================
  // Không có hộp thông báo: ô nào có cái mới thì rung nhẹ kèm chấm hồng, mở ra xem là thôi.
  // Mỗi mục nhớ lần xem cuối trên máy (lpn:seen:*). Lần đầu chưa có mốc thì coi như đã xem, để không báo nhầm.
  const Fresh = {
    tile: (name) => document.querySelector('.tile[data-open="' + name + '"]'),
    seen(k, now) {
      let v = store.get('lpn:seen:' + k);
      if (v == null) { v = now; store.set('lpn:seen:' + k, v); }
      return v;
    },
    // Nhật ký: người kia vừa đăng bài / bình luận (mốc lpn/players/{người kia}/diaryAt, diary.js ghi).
    diary() {
      const who = window.Sync && window.Sync.who;
      if (!who) return;
      const other = who === 'quang' ? 'thuy' : 'quang';
      fetch('https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/lpn/players/' + other + '/diaryAt.json', { cache: 'no-store' })
        .then((r) => r.json())
        .then((at) => this.tile('diary').classList.toggle('has-new', typeof at === 'number' && at > this.seen('diary', Date.now())))
        .catch(() => {});
    },
    // Âm nhạc: bài mới mở khoá chưa nghe; Album: thêm ảnh mới.
    songs() {
      const ids = SONGS.map((s) => s.id);
      const seen = this.seen('songs', ids);
      this.tile('music').classList.toggle('has-new', ids.some((id) => !seen.includes(id)));
    },
    album() {
      this.tile('album').classList.toggle('has-new', PHOTOS.length > this.seen('album', PHOTOS.length));
    },
    see(name) {
      if (name === 'music') store.set('lpn:seen:songs', SONGS.map((s) => s.id));
      else if (name === 'album') store.set('lpn:seen:album', PHOTOS.length);
      else if (name !== 'diary') return; // nhật ký tự ghi mốc khi mở (diary.js)
      this.tile(name).classList.remove('has-new');
    },
  };

  // ================= Bảng trượt =================
  const Panels = {
    open: null,
    show(name) {
      if (this.open) this.hide(true);
      const el = $('panel-' + name);
      if (!el) return;
      if (name === 'letter') loadLetter();
      if (name === 'album') renderAlbum();
      if (name === 'music') renderPlaylist();
      if (name === 'diary' && window.Diary) window.Diary.open();
      Fresh.see(name);
      $('backdrop').hidden = false;
      el.hidden = false;
      document.body.classList.add('locked');
      this.open = el;
      history.pushState({ panel: name }, '');
      el.querySelector('.close').focus({ preventScroll: true });
    },
    hide(fromHistory) {
      if (!this.open) return;
      this.open.hidden = true;
      this.open = null;
      $('backdrop').hidden = true;
      document.body.classList.remove('locked');
      if (!fromHistory && history.state && history.state.panel) history.back();
    },
  };
  window.addEventListener('popstate', () => {
    // Bước lùi do chính nút đóng ảnh gây ra: bảng phía dưới (album, nhật ký) vẫn mở.
    if (Viewer.skipPop) { Viewer.skipPop = false; return; }
    if (Viewer.open) Viewer.hide(true); else Panels.hide(true);
  });

  let letterLoaded = false;
  function loadLetter() {
    if (letterLoaded) return;
    letterLoaded = true;
    const box = $('letter');
    box.textContent = 'Đang mở thư…';
    fetch('../assets/letter.txt')
      .then((r) => r.text())
      .then((text) => {
        box.textContent = text.trim();
        const sign = document.createElement('span');
        sign.className = 'sign';
        sign.textContent = 'Anh Quang';
        box.appendChild(sign);
      })
      .catch(() => { box.textContent = 'Chưa mở được thư, em thử lại sau nha.'; letterLoaded = false; });
  }

  // ================= Album =================
  const PHOTOS = Array.from({ length: 18 }, (_, i) => ({
    thumb: '../assets/thumbs/anh-' + (i + 1) + '.webp',
    full: '../assets/img/Anh (' + (i + 1) + ').jpg',
  }));
  let albumDone = false;
  function renderAlbum() {
    if (albumDone) return;
    albumDone = true;
    const box = $('album');
    PHOTOS.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Xem ảnh ' + (i + 1));
      const img = document.createElement('img');
      img.src = p.thumb;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      b.appendChild(img);
      b.addEventListener('click', () => Viewer.show(i));
      box.appendChild(b);
    });
  }

  // Xem ảnh lớn: ảnh album, hoặc ảnh trong nhật ký (diary.js truyền danh sách { thumb, full } riêng).
  const Viewer = {
    open: false,
    i: 0,
    list: null,
    show(i, list) {
      this.list = list || PHOTOS;
      this.i = i;
      this.open = true;
      $('viewer').hidden = false;
      this.draw();
      history.pushState({ viewer: true }, '');
    },
    hide(fromHistory) {
      this.open = false;
      $('viewer').hidden = true;
      if (!fromHistory && history.state && history.state.viewer) { this.skipPop = true; history.back(); }
    },
    step(d) {
      const L = this.list;
      if (L.length < 2) return;
      this.i = (this.i + d + L.length) % L.length;
      this.draw();
    },
    draw() {
      const L = this.list;
      const img = $('viewer-img');
      img.src = L[this.i].thumb;
      const full = new Image();
      const want = this.i;
      full.onload = () => { if (want === this.i) img.src = full.src; };
      full.src = L[this.i].full;
      new Image().src = L[(this.i + 1) % L.length].full;
      $('viewer-count').textContent = L.length > 1 ? this.i + 1 + ' / ' + L.length : '';
      $('viewer').classList.toggle('single', L.length < 2);
    },
  };
  window.Viewer = Viewer;
  (() => {
    const v = $('viewer');
    v.querySelector('.v-close').addEventListener('click', () => Viewer.hide());
    v.querySelector('.v-prev').addEventListener('click', () => Viewer.step(-1));
    v.querySelector('.v-next').addEventListener('click', () => Viewer.step(1));
    // Vuốt ngang để sang ảnh khác; chạm vào vùng tối ngoài ảnh (không phải vuốt) để thoát, như Facebook.
    let x0 = null, swiped = false;
    v.addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
    v.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      swiped = Math.abs(dx) > 10;
      if (Math.abs(dx) > 50) Viewer.step(dx < 0 ? 1 : -1);
    });
    v.addEventListener('click', (e) => { if (e.target === v && !swiped) Viewer.hide(); });
  })();

  // ================= Màn khoá =================
  // Lưu mã băm của mật khẩu (giống trang cũ: 4680) thay vì ghi thẳng số ra.
  const LOCK_HASH = 'a9ed65df';
  // Mở khoá tạm chọn nick Anh Quang qua link ?anh=<khoá> (chỉ lưu mã băm tiền tố 'anhmo:', không lưu khoá thật).
  const ANH_HASH = '23b87826';
  const fnv = (str) => {
    let h = 0x811c9dc5;
    for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16);
  };
  (() => {
    try {
      const p = new URLSearchParams(location.search);
      const anh = p.get('anh');
      if (anh === null) return;
      if (anh && fnv('anhmo:' + anh) === ANH_HASH) localStorage.setItem('lpn:anhmo3', '1');
      p.delete('anh');
      const q = p.toString();
      history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
    } catch (e) { /* bỏ qua */ }
  })();
  // Nháp thiệp sau cập nhật (chờ anh Quang duyệt): sửa câu chữ tại đây.
  const UPDATE_CARD = {
    kicker: 'Có gì mới',
    title: 'Bản cập nhật mới',
    text: 'Sâu Tím vừa có thêm bài Có Em Chờ.',
    lead: 'Trước khi có chương mới, em đọc lại mấy chương gần đây nha:',
    ok: 'Đọc ngay',
    later: 'Để sau',
    href: '../story/',
  };
  const currentWho = () => { try { return localStorage.getItem('lpn:who'); } catch (e) { return null; } };
  // 14/11 tối khoá tạm nick Anh Quang; 15/11 anh Quang bảo mở lại: chọn được bình thường.
  const isAnhMo = () => true;
  const hasCapnhat1 = () => {
    try { const v = localStorage.getItem('lpn:capnhat1'); return !!v && v !== '0' && v !== 'false'; }
    catch (e) { return false; }
  };
  const forceBao = () => { try { return new URLSearchParams(location.search).get('bao'); } catch (e) { return null; } };
  // ================= Thiệp 100 ngày =================
  // Một lần mỗi máy, từ ngày thứ 100 (13/11 23:38:58) tới hết ngày thứ 102. Xem thử: home/?bao=100 (không đánh dấu đã xem).
  const Tram = {
    day() { return Math.floor((Date.now() - new Date(ANNIVERSARY)) / 864e5) + 1; },
    show() {
      const force = forceBao() === '100';
      const d = this.day();
      if (!force && (d < 100 || d > 102)) return false;
      if (!force && (store.get('lpn:news') || {}).ngay100) return false;
      if (document.documentElement.classList.contains('need-lock') || !$('tram').hidden) return false;
      $('news').hidden = true;
      $('tram').hidden = false;
      this.preview = force;
      return true;
    },
    close() {
      if (!this.preview) { const seen = store.get('lpn:news') || {}; seen.ngay100 = Date.now(); store.set('lpn:news', seen); }
      $('tram').hidden = true;
      if (News.item) setTimeout(() => News.show(), 350);
    },
  };
  // ================= Thông báo chương mới =================
  // Chương có releaseAt thì ẩn tới giờ đó (máy có early thấy sớm hơn), giống trang cốt truyện.
  const WHO = currentWho();
  const released = (ch) => {
    if (!ch.releaseAt) return true;
    const who = currentWho();
    let at = Date.parse(ch.releaseAt);
    if (ch.early && ch.early[who]) at = Math.min(at, Date.parse(ch.early[who]));
    return Date.now() >= at;
  };
  // Giờ mở chương (openAt + early) và các chương đã mở mà nick này chưa đọc — đúng luật status/openAt trong story.js.
  const waitLeft = (ch) => {
    let at = ch && ch.openAt ? Date.parse(ch.openAt) : 0;
    const who = currentWho();
    if (at && ch.early && ch.early[who]) at = Math.min(at, Date.parse(ch.early[who]));
    return at ? Math.max(0, Math.ceil((at - Date.now()) / 1000)) : 0;
  };
  const openUnread = (list, done, open) => {
    const out = [];
    for (let i = 0; i < list.length; i++) {
      const ch = list[i];
      if (waitLeft(ch) > 0 || done[ch.id]) continue;
      const ready = i === 0 || !!ch.anyOrder || !!done[list[i - 1].id];
      const opened = !ch.cost || !!open[ch.id] || !!done[ch.id];
      if (ready && opened) out.push(ch.title);
    }
    return out;
  };
  // Báo một lần trên mỗi máy, sau khi đã qua màn khoá: chương mới có announce (chưa đọc),
  // hoặc hồ sơ vụ án được mở lại (case.announce, đã đọc chương nhưng chưa phá án lượt này).
  // 23/12/2026, anh Quang dặn: mấy bảng báo cũ (chương, vụ án, bài hát đã lâu) thôi không hiện lại nữa, dịp này chỉ để Giáng sinh.
  // Báo mới sau này mang khoá khác thì vẫn hiện như thường. Xem lại một bảng cũ: home/?bao=c22.
  const BAO_CU = new Set(['c13', 'c19', 'c22', 'c23', 'c24', 'c25-mo', 'c26', 'vlts2', 'capnhat1', 'song:co-em-cho', 'song:yeu-duoc-khong']);
  const News = {
    item: null,
    songs: null,
    check(list, done, flags) {
      const seen = store.get('lpn:news') || {};
      // Xem thử bảng báo của một chương: home/?bao=c22 (không đánh dấu đã xem).
      const force = forceBao();
      const fc = force && list.find((c) => c.id === force && c.announce);
      if (fc) { this.item = { key: fc.id, a: fc.announce, href: '../story/?play=' + encodeURIComponent(fc.id), openAt: fc.openAt, preview: true }; this.show(); return; }
      if (this.item) return;
      const ch = list.find((c) => c.announce && !done[c.id] && !seen[c.announce.key || c.id] && !BAO_CU.has(c.announce.key || c.id));   // announce.key: báo lại khi chương đổi từ đếm ngược sang đã mở
      const cs = list.find((c) => c.case && c.case.announce && done[c.id] && !flags[c.case.id + 'Done'] && !seen[c.case.announce.key] && !BAO_CU.has(c.case.announce.key));
      if (ch) this.item = { key: ch.announce.key || ch.id, a: ch.announce, href: '../story/?play=' + encodeURIComponent(ch.id), openAt: ch.openAt }; // chưa tới giờ mở: trang cốt truyện hiện đếm ngược
      else if (cs) this.item = { key: cs.case.announce.key, a: cs.case.announce, href: '../story/' + cs.case.page, isCase: true };
      this.show();
    },
    // Thiệp một lần cho nick Thủy sau khi cập nhật: gộp thông báo bài Sâu Tím mới + các chương mở rồi chưa đọc.
    update(list, done, open) {
      if (BAO_CU.has('capnhat1') || this.item || forceBao() || currentWho() !== 'thuy' || hasCapnhat1()) return;
      const unread = openUnread(list, done, open);
      const extraSeen = ['song:co-em-cho'];
      if (Array.isArray(this.songs)) {
        for (const s of this.songs) if (s.announce && !s.locked && s.id !== 'co-em-cho') extraSeen.push('song:' + s.id);
      }
      for (const ch of list) if (ch.announce && waitLeft(ch) <= 0) extraSeen.push(ch.id);
      this.item = {
        key: 'capnhat1',
        isCapnhat: true,
        extraSeen,
        list: unread,
        href: UPDATE_CARD.href,
        a: {
          kicker: UPDATE_CARD.kicker,
          title: UPDATE_CARD.title,
          text: UPDATE_CARD.text,
          lead: unread.length ? UPDATE_CARD.lead : '',
          ok: UPDATE_CARD.ok,
          later: UPDATE_CARD.later,
        },
      };
      this.show();
    },
    // Bài mới trong Sâu Tím (announce trong game/beatmaps/index.json): báo một lần "Chúc mừng em đã mở khoá bài hát mới"
    song(list) {
      this.songs = list;
      if (this.item || forceBao()) return;
      if (currentWho() === 'thuy' && !hasCapnhat1() && !BAO_CU.has('capnhat1')) return;
      const seen = store.get('lpn:news') || {};
      const s = list.find((x) => x.announce && !x.locked && !seen['song:' + x.id] && !BAO_CU.has('song:' + x.id));
      if (!s) return;
      this.item = { key: 'song:' + s.id, song: true, href: '../game/?song=' + encodeURIComponent(s.id),
        a: { logo: s.cover, kicker: 'Sâu Tím · Bài hát mới', title: 'Chúc mừng em đã mở khoá bài hát mới', text: s.title + '. Đã thêm vào Sâu Tím rồi nha.', ok: 'Chơi ngay', later: 'Để sau' } };
      this.show();
    },
    show() {
      const it = this.item;
      if (!it || document.documentElement.classList.contains('need-lock') || !$('news').hidden || !$('tram').hidden || (window.SN19 && SN19.open) || (window.THUGIONG && THUGIONG.open)) return;
      const a = it.a;
      // Bảng báo kiểu cuộn băng (Băng số 1) có hình cuộn băng; chương thường chỉ có chữ;
      // sâu thám tử chỉ còn dùng cho hồ sơ vụ án, ảnh bìa cho bài hát mới.
      const tape = a.theme === 'tape';
      const sao = a.theme === 'sao';   // Chương 23: mẩu giấy viết tay như chương thường, thêm nét bút vẽ một ngôi sao băng ở góc
      const plain = !tape && !it.song && !it.isCase;
      $('news').classList.toggle('is-tape', tape);
      $('news').classList.toggle('is-plain', plain);
      $('news-sky').hidden = !sao;
      $('news-logo').hidden = tape || plain;
      $('news-art').hidden = !tape;
      if (tape) { const lab = $('news-art').querySelector('text'); if (lab) lab.textContent = a.tape || 'BĂNG SỐ 1'; } // Băng số 2 ghi nhãn riêng
      clearInterval(this.timer);
      const counting = !!((tape || plain) && it.openAt);
      $('news-count').hidden = !counting;
      if (counting) {
        const at = Date.parse(it.openAt), pad = (n) => String(n).padStart(2, '0');
        const tick = () => {
          const s = Math.max(0, Math.round((at - Date.now()) / 1000));
          // Mẩu giấy viết tay: đếm bằng lời (còn 9 tiếng 12 phút nữa); cuộn băng: đồng hồ số.
          if (plain) { const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.ceil(s % 3600 / 60); $('news-count').textContent = s ? 'còn ' + (d ? d + ' ngày ' : '') + (h ? h + ' tiếng ' : '') + (!d && m ? m + ' phút ' : '') + 'nữa' : 'mở rồi đó'; }
          else $('news-count').textContent = s ? 'Còn ' + pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60) : 'Đã mở';
        };
        tick();
        this.timer = setInterval(tick, 1000);
      }
      $('news').classList.toggle('is-song', !!it.song);
      if (a.logo) $('news-logo').src = a.logo;
      $('news-kicker').textContent = a.kicker || 'Cốt truyện · Chương mới';
      $('news-title').textContent = a.title;
      $('news-text').textContent = a.text;
      const hasList = !!(a.lead && it.list && it.list.length);
      $('news-lead').textContent = hasList ? a.lead : '';
      $('news-lead').hidden = !hasList;
      const ul = $('news-list');
      ul.innerHTML = '';
      if (hasList) {
        for (const t of it.list) {
          const li = document.createElement('li');
          li.textContent = '– ' + t;
          ul.appendChild(li);
        }
      }
      ul.hidden = !hasList;
      $('news-ok').textContent = a.ok || 'Đọc ngay';
      $('news-ok').href = it.href;
      $('news-later').textContent = a.later || 'Để sau';
      $('news').hidden = false;
    },
    seen() {
      if (!this.item || this.item.preview) return;
      const seen = store.get('lpn:news') || {};
      if (this.item.isCapnhat) {
        try { localStorage.setItem('lpn:capnhat1', '1'); } catch (e) { /* bỏ qua */ }
        for (const k of (this.item.extraSeen || [])) seen[k] = Date.now();
      } else {
        seen[this.item.key] = Date.now();
      }
      store.set('lpn:news', seen);
    },
    close() {
      this.seen();
      clearInterval(this.timer);
      this.item = null;
      $('news').hidden = true;
    },
  };
  // Hỏi bật thông báo (home/push.js): thẻ nhỏ ở đáy, chờ qua màn khoá và thông báo chương mới.
  // "Để sau" thì 3 ngày sau hỏi lại, tối đa 3 lần; đã bật, bị chặn hay máy không hỗ trợ thì thôi.
  const AskPush = {
    key: 'lpn:askPush',
    ready() {
      if (Date.now() < Date.parse('2026-12-26T00:00:00+07:00')) return false; // Noel: không hỏi gì chen vào
      const P = window.Push;
      const st = P ? P.state() : 'unsupported';
      if (st !== 'off' && st !== 'install') return false;
      const s = store.get(this.key) || { n: 0, at: 0 };
      return !s.done && s.n < 3 && Date.now() - s.at > 3 * 864e5;
    },
    show() {
      if (Push.state() === 'install') {
        $('ask-text').textContent = 'Muốn nhận, em thêm app ra màn hình chính (Chia sẻ → Thêm vào MH chính) rồi mở từ đó nha.';
        $('ask-ok').hidden = true;
        $('ask-later').textContent = 'Đã hiểu';
      }
      $('ask').hidden = false;
    },
    close(done) {
      const s = store.get(this.key) || { n: 0, at: 0 };
      store.set(this.key, { n: s.n + 1, at: Date.now(), done: !!done });
      $('ask').hidden = true;
    },
  };
  if (AskPush.ready()) {
    let tries = 0;
    const wait = setInterval(() => {
      const free = !document.documentElement.classList.contains('need-lock') && $('news').hidden && $('tram').hidden && $('backdrop').hidden && !(window.SN19 && SN19.open) || (window.THUGIONG && THUGIONG.open);
      if (free) { clearInterval(wait); setTimeout(() => { if ($('news').hidden) AskPush.show(); }, 1200); }
      else if (++tries > 900) clearInterval(wait);
    }, 1000);
  }
  $('ask-ok').addEventListener('click', async () => {
    $('ask-ok').disabled = true;
    const st = await Push.enable();
    $('ask-ok').hidden = true;
    $('ask-later').hidden = true;
    $('ask-title').textContent = st === 'on' ? 'Đã bật rồi!' : 'Chưa bật được';
    $('ask-text').textContent = st === 'on' ? 'Có gì mới app sẽ báo cho em ngay.'
      : st === 'denied' ? 'Thông báo đang bị tắt, em bật lại trong Cài đặt của máy nha.' : 'Em thử lại sau ở trang Cốt truyện nha.';
    setTimeout(() => AskPush.close(st === 'on' || st === 'denied'), 2600);
  });
  $('ask-later').addEventListener('click', () => AskPush.close(Push.state() === 'install'));
  $('news-ok').addEventListener('click', () => { News.seen(); clearInterval(News.timer); News.item = null; });
  $('news-later').addEventListener('click', () => News.close());
  $('tram-ok').addEventListener('click', () => Tram.close());
  window.addEventListener('pageshow', (e) => { if (e.persisted && !News.item) $('news').hidden = true; });

  const Lock = {
    pin: '',
    syncPrompt() {
      let isUp = false;
      try { isUp = sessionStorage.getItem('lpn:capnhat') === '1'; } catch (e) { /* bỏ qua */ }
      $('lock-title').textContent = isUp ? 'Có bản cập nhật mới' : 'Nhập mật khẩu nha';
      $('lock-sub').textContent = 'Nhập mật khẩu để cập nhật nha';
      $('lock-sub').hidden = !isUp;
    },
    show() {
      this.pin = '';
      this.draw();
      this.syncPrompt();
      $('lock-dots').hidden = false;
      $('lock-pad').hidden = false;
      $('lock-who').hidden = true;
      $('lock-msg').textContent = '';
      document.documentElement.classList.add('need-lock');
      try { localStorage.removeItem('lpn:unlock'); } catch (e) { /* bỏ qua */ }
      Player.audio.pause();
    },
    press(k) {
      if (k === 'del') this.pin = this.pin.slice(0, -1);
      else if (this.pin.length < 4) this.pin += k;
      this.draw();
      if (this.pin.length === 4) this.check();
    },
    draw() {
      [...$('lock-dots').children].forEach((d, i) => d.classList.toggle('on', i < this.pin.length));
    },
    check() {
      const dots = $('lock-dots');
      if (fnv('lpn:' + this.pin) === LOCK_HASH) {
        dots.classList.add('ok');
        try { localStorage.setItem('lpn:unlock', LOCK_HASH); } catch (e) { /* bỏ qua */ }
        $('lock-msg').textContent = '';
        setTimeout(() => {
          dots.classList.remove('ok');
          this.pin = '';
          this.draw();
          this.askWho();
        }, 280);
      } else {
        $('lock-msg').textContent = 'Sai rồi, thử lại nha';
        dots.classList.remove('shake');
        void dots.offsetWidth;
        dots.classList.add('shake');
        setTimeout(() => { this.pin = ''; this.draw(); }, 400);
      }
    },
  };
  Lock.syncWhoButtons = function () {
    const S = window.Sync;
    if (!S) return;
    const anhMo = isAnhMo();
    for (const b of $('lock-who').children) {
      const locked = b.dataset.who === 'quang' && !anhMo;
      b.disabled = locked;
      b.classList.toggle('on', b.dataset.who === S.who && !locked);
      b.querySelector('small').textContent = locked ? 'tạm khoá' : (b.dataset.who === S.who ? 'đang dùng' : '');
    }
  };
  // Sau khi mở khoá: hỏi ai đang dùng máy. Chọn người kia thì đổi tài khoản (sync.js) rồi tải lại trang.
  Lock.askWho = function () {
    const S = window.Sync;
    if (!S || S.preview) { this.done(); return; }
    $('lock-title').textContent = 'Ai đang dùng máy này?';
    $('lock-sub').hidden = true;
    $('lock-dots').hidden = true;
    $('lock-pad').hidden = true;
    this.syncWhoButtons();
    $('lock-who').hidden = false;
  };
  let pendingSyncReload = false;
  const reloadOnce = () => {
    const key = 'lpn:syncReload:' + location.pathname;
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, '1');
    } catch (e) { return false; }
    location.reload();
    return true;
  };
  window.LPN_onSync = () => {
    if (document.documentElement.classList.contains('need-lock')) { pendingSyncReload = true; return; }
    reloadOnce();
  };
  Lock.done = function () {
    try { sessionStorage.removeItem('lpn:capnhat'); } catch (e) { /* bỏ qua */ }
    this.syncPrompt();
    $('lock-dots').hidden = false;
    $('lock-pad').hidden = false;
    $('lock-who').hidden = true;
    $('lock-msg').textContent = '';
    document.documentElement.classList.remove('need-lock');
    if (pendingSyncReload) {
      pendingSyncReload = false;
      if (reloadOnce()) return;
    }
    setTimeout(() => { if (!(window.SN19 && SN19.show()) && !(window.THUGIONG && THUGIONG.show())) Tram.show(); News.show(); }, 400);
  };
  Lock.syncPrompt();
  // Thiệp sinh nhật 24/11 (sinh-nhat.js) bật trước; đóng thiệp thì mới tới các bảng báo khác.
  if (window.SN19) SN19.onClose = () => News.show();
  if (window.THUGIONG) THUGIONG.onClose = () => News.show(); // lá thư rủ Thủy thu giọng kể Noel (thu-giong.js)
  setTimeout(() => { if (!(window.SN19 && SN19.show()) && !(window.THUGIONG && THUGIONG.show())) Tram.show(); }, 300); // sau khi màn khoá (nếu có) đã bật
  $('lock-who').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    const S = window.Sync;
    if (!b || b.disabled || !S) return;
    if (b.dataset.who === 'quang' && !isAnhMo()) return;
    if (b.dataset.who === S.who) { Lock.done(); return; }
    for (const x of $('lock-who').children) x.disabled = true;
    $('lock-msg').textContent = 'Đang chuyển sang ' + S.WHO[b.dataset.who] + '…';
    if (await S.switchTo(b.dataset.who)) {
      try { sessionStorage.removeItem('lpn:capnhat'); } catch (e) { /* bỏ qua */ }
      location.reload();
      return;
    }
    $('lock-msg').textContent = 'Cần có mạng để chuyển, thử lại nha';
    Lock.syncWhoButtons();
  });
  $('lock-pad').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) Lock.press(b.dataset.k);
  });
  $('btn-lock').addEventListener('click', () => Lock.show());

  // ================= Sự kiện =================
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => Panels.show(b.dataset.open)));
  document.querySelectorAll('.panel .close').forEach((b) => b.addEventListener('click', () => Panels.hide()));
  $('backdrop').addEventListener('click', () => Panels.hide());
  $('btn-weather').addEventListener('click', () => Panels.show('weather'));
  $('btn-locate').addEventListener('click', () => Weather.locate());
  $('sugg-play').addEventListener('click', (e) => Player.toggle(e.currentTarget.dataset.id));
  window.addEventListener('keydown', (e) => {
    if (document.documentElement.classList.contains('need-lock')) {
      if (/^[0-9]$/.test(e.key)) Lock.press(e.key);
      else if (e.key === 'Backspace') Lock.press('del');
      return;
    }
    if (Viewer.open) {
      if (e.key === 'Escape') Viewer.hide();
      else if (e.key === 'ArrowRight') Viewer.step(1);
      else if (e.key === 'ArrowLeft') Viewer.step(-1);
    } else if (e.key === 'Escape') Panels.hide();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { Home.gameStars(); Home.story(); Weather.refresh(false); Fresh.diary(); }
  });

  window.LPN_HOME = { story: () => Home.story(), chao: () => Home.render(Home.sky) }; // noel.js gọi lúc 23:28 và 23:38 để câu chào, chương mới tự đổi

  // ================= Khởi động =================
  // Màn đầu dùng đúng ngày / đêm đã đoán trong <head>, để nền không đổi màu giữa chừng.
  Weather.current = window.LPN_SKY
    ? Object.assign(guessByClock(), { sky: window.LPN_SKY, night: !!window.LPN_NIGHT, label: window.LPN_NIGHT ? 'Buổi tối' : 'Hôm nay' })
    : guessByClock();
  Weather.apply();
  document.querySelector('.wx-partner-tag').textContent = IS_QUANG ? 'Chỗ em' : 'Chỗ anh';
  // TẠM ĐÓNG (1/11/2026 20:00, anh Quang dặn): Băng số 1 chưa hoàn thiện, cuộn băng giấu sau viên ngày chưa mở cho Thủy.
  // Mở lại: đổi TAPE_HOLD thành false (và HOLD trong story/hoi-uc.js).
  const TAPE_HOLD = false;
  // Băng số 1 (hồi ức trên TV): chữ "hồi ức" cũ ở cuối trang ẩn hẳn (Thủy đã biết chỗ đó).
  // Chỗ giấu mới (Chương 17 dặn): phía sau viên "Ngày thứ … bên nhau". Chạm vào viên thì vẫn mở trang widget như cũ;
  // đẩy viên sang trái thì nó trượt ra, lộ cuộn băng nhỏ "Hồi ức" nằm phía sau. Mở từ 20:00 ngày 1/11/2026
  // (trên máy chạy thử ở nhà thì lúc nào cũng mở). Sau này muốn xem lại, cứ đẩy chỗ đó là thấy.
  $('memory-link').hidden = true;
  (() => {
    const pill = $('days'), tape = $('tape-hide');
    // Máy anh Quang mở sớm để thử trước; máy Thủy đợi tới 20:00
    const open = (!TAPE_HOLD && Date.now() >= Date.parse('2026-11-01T20:00:00+07:00')) || !location.hostname.endsWith('workers.dev') || store.get('lpn:who') === 'quang' || localStorage.getItem('lpn:who') === 'quang';
    if (!pill || !tape || !open) return;
    const W = () => tape.offsetWidth + 10;
    let x0 = null, dx = 0, base = 0, moved = false, shown = false;
    const set = (x, anim) => { pill.style.transition = anim ? 'transform .35s cubic-bezier(.3, 1.3, .5, 1)' : 'none'; pill.style.transform = x ? 'translateX(' + -x + 'px)' : ''; tape.style.opacity = Math.min(1, x / W()); tape.classList.toggle('on', x >= W() - 1); $('today').style.opacity = 1 - Math.min(1, x / W()); }; // ngày tháng mờ đi để viên trượt qua không đè chữ
    const reveal = (on) => { shown = on; set(on ? W() : 0, true); if (on) store.set('lpn:tapeFound', 1); };
    pill.addEventListener('pointerdown', (e) => { x0 = e.clientX; base = shown ? W() : 0; dx = 0; moved = false; });
    addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      dx = x0 - e.clientX;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true;
      set(Math.max(0, Math.min(W() + 16, base + dx)), false);
    });
    addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; if (moved) reveal(base + dx > W() / 2); });
    addEventListener('pointercancel', () => { x0 = null; if (moved) reveal(shown); });
    // Vừa đẩy thì không tính là chạm (không mở trang widget); đang mở mà chạm vào viên thì đóng lại
    pill.addEventListener('click', (e) => { if (moved || shown) { e.preventDefault(); if (!moved) reveal(false); moved = false; } });
    pill.style.touchAction = 'pan-y';
    // Máy tính: viên là một đường link nên trình duyệt hay "kéo link" mất khi giữ chuột kéo; tắt kéo link để đẩy
    // được bằng chuột. Touchpad vuốt ngang hai ngón cũng đẩy viên ra / vào.
    pill.draggable = false;
    pill.addEventListener('dragstart', (e) => e.preventDefault());
    pill.style.userSelect = 'none';
    let wheelT = 0;
    pill.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
      e.preventDefault();
      if (performance.now() - wheelT < 400) return;
      wheelT = performance.now();
      reveal(e.deltaX > 0);
    }, { passive: false });
  })();
  // Thẻ trailer giờ là Băng số 2 (home/index.html .trailer-card.b2); lời cố định, không đổi theo giờ như Băng số 1.
  fetch('../game/beatmaps/index.json')
    .then((r) => r.json())
    .then((d) => {
      const opened = store.get('lpn:songs') || {};
      SONGS = d.songs.filter((s) => !s.locked || opened[s.id]).map((s) => ({ id: s.id, title: s.title, cover: s.cover, src: s.src }));
      News.song(d.songs);
      Home.gameStars();
      Home.story();
      Weather.apply();
      Fresh.songs();
    })
    .catch((err) => console.warn(err));
  Weather.refresh(false);
  Fresh.diary();
  Fresh.album();
  // App đang mở sẵn: mỗi phút xem người kia có viết gì mới không (chỉ đọc một con số nhỏ).
  setInterval(() => { if (!document.hidden) Fresh.diary(); }, 60 * 1000);
  // Đã cho phép vị trí từ trước thì tự dùng, không hỏi lại.
  if (navigator.permissions && navigator.permissions.query && !store.get('lpn:loc')) {
    navigator.permissions.query({ name: 'geolocation' }).then((p) => { if (p.state === 'granted') Weather.locate(); }).catch(() => {});
  }
  setInterval(() => Weather.refresh(false), WEATHER_TTL);
  // Chạm vào thông báo nhật ký (home/?mo=nhat-ky): mở thẳng bảng nhật ký, mở khoá xong là thấy.
  if (new URLSearchParams(location.search).get('mo') === 'nhat-ky') {
    history.replaceState(null, '', location.pathname);
    Panels.show('diary');
  }
})();
