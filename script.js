/* ============================================================
   ✏️  Personalize your greeting here
   ============================================================ */
const CONFIG = {
  // Shown on the page, e.g. "a brand-new year with you, my Harshini".
  name: "my Harshini",

  // The first line of the letter.
  greeting: "Dear Harshi,",

  // ✍️ Write your letter between the two ` marks below.
  //    Leave an empty line between paragraphs. Quotes, apostrophes and emojis are all fine
  //    (just don't use the ` character itself). **Like this** makes words stand out.
  //    {year} turns into the new year, e.g. 2027.
  letter: `
December 5, 2023... mana journey start ayina roju. Appudu naaku teliyadu, oka roju nuvvu naa life lo intha important person aipothavani. Kaani mellaga, naaku teliyakundane nuvvu naa happiness ki reason ayyav, naa mind ki peace ayyav, naa life lo nenu eppatiki lose avvakudadhu anukune person ayyav.

Manam kalisi entho dooram travel chesam. Enno navvulu, chinna chinna godavalu, alakalu, misunderstandings, malli kalisipovadalu, manaki maatrame sonthamaina enno memories... ivanni mana journey lo oka part.

Kaani veetanniti madhyalo oka vishayam maatram eppatiki maaradhu...

**Enni saarlu life malli start ayina, enni chances vachina, nenu malli malli choose chesukunedi ninne.**

Harshi, nenu perfect person ni kaakapovachu. Konni saarlu naa love ni sarigga express cheyalekapovachu. Ninnu hurt chese maatalu maatladi undochu. Nuvvu em feel avuthunnavo konni saarlu ardham chesukolekapoyi undochu. Kaani okati maatram eppatiki marchipoku... naa mistakes naa meedha neeku unna love ni kaadhu, naa meedha neeku unna nammakanni kaadhu, alage nee meedha naaku unna prema ni kooda tagginchalevu.

Nuvvu happy ga unnappudu maatrame nee pakkana undalani naaku ledhu. Nuvvu tired ga unnappudu, edavaalanipinchinappudu, life lo em jaruguthundo ardham kaanappudu, neeku nuvve nachanappudu kooda nee pakkana undalani undhi. Nuvvu strong ga undalsina avasaram lekunda, naa daggara nuvvu ela unna alage undagalige comfort ivvalani undhi.

Future lo em jaruguthundo naaku teliyadhu. Life manaki elanti situations testhundo kooda teliyadhu. Kaani naa future gurinchi eppudu alochinchina, andhulo nuvvu undalani maatram korukunta.

Inka enno birthdays kalisi celebrate chesukovali. Reason lekunda navvukovali. Chinna chinna vishayalaki godavapadali. Raatrantha maatladukovali. Enno kottha memories create chesukovali. Oka roju venakki tirigi choosukunnappudu, "Appatlo manam entha silly ga godavapadevaallamo kadha" ani navvukovali.

Nuvvu naa life loki vachinandhuku thank you. Nuvvu nuvvu ga unnandhuku thank you. Neeku teliyakundaane naa life lo enno ordinary moments ni beautiful memories ga marchinandhuku thank you.

Oka saari 2023 December 5 ki tirigi velle chance vasthe, ee roju naaku telisina prathidi telisi kooda, ninnu choose chesukovadam lo nenu okka second kooda alochinchanu.

**Nuvvu naa life lo just oka chapter kaadhu Harshi... naa life lo migilina anni chapters kooda neethone raayalani korukune person vi.**

Nenu eppudu perfect ga undakapovachu. Mana madhya eppudu anni happy gaane undakapovachu. Kaani mana relationship kosam, mana happiness kosam, ninnu happy ga choodatam kosam naa vantu effort eppudu pedathanu.

Oka roju nuvvu nee life ni venakki tirigi choosukunnappudu, "Nannu nijanga intha premaga choosukunna oka person naa life lo unnadu" ani feel avvali. Adhe naaku chaalu.

I love you Harshi. Appudu preminchanu, ippudu premisthunnanu, repu kooda inthakante ekkuvaga preminchalani korukuntunnanu.

**December 5, 2023 nunchi start ayina mana story ki happy ending kaadhu... beautiful ga continue ayye forever ending kaavali.**

Ee {year} neeku enno navvulu, enno sweet memories, entho happiness teesukuraavali. Nuvvu korukunna prathi kala nijam avvali. Ee year mana story lo inko beautiful chapter avvali. Ee year lo, inka raaboye prathi year lo kooda, nee cheyyi pattukuni nee pakkane untanu.

**Happy New Year, Harshi! 🎆**
`,

  // How you sign the letter.
  signature: "Forever yours. ❤️",
};

/* Testing helpers (add to the URL):
     ?celebrate      skip straight to the celebration
     ?countdown=15   pretend midnight is 15 seconds away */

(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (items) => items[Math.floor(Math.random() * items.length)];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const removeAt = (list, index) => {
    const last = list.pop();
    if (index < list.length) list[index] = last;
  };
  const restartAnimation = (element, className) => {
    element.classList.remove(className);
    void element.offsetWidth; // force a reflow so the animation plays again
    element.classList.add(className);
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Which new year, and when is midnight? ---------- */

  const params = new URLSearchParams(location.search);
  const now = new Date();
  const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const testSeconds = Number(params.get("countdown"));
  // Midnight in the viewer's own time zone.
  const target = testSeconds > 0 ? Date.now() + testSeconds * 1000 : new Date(year, 0, 1).getTime();

  /* ---------- Fill in the personal bits ---------- */

  document.title = `Happy New Year ${year} 💖`;
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = year; });
  document.querySelectorAll("[data-name]").forEach((el) => { el.textContent = CONFIG.name; });
  $("#letterGreeting").textContent = CONFIG.greeting;

  // Blank lines separate paragraphs; single line breaks inside a paragraph are kept.
  const paragraphs = CONFIG.letter
    .replace(/\r\n?/g, "\n")
    .replaceAll("{year}", String(year))
    .split(/\n\s*\n/)
    .map((text) => text.split("\n").map((line) => line.trim()).join("\n").trim())
    .filter(Boolean);

  const letterBody = $("#letterBody");
  paragraphs.forEach((text, index) => {
    const paragraph = document.createElement("p");
    // split() alternates plain text with the text found between ** marks.
    const parts = text.split(/\*\*([\s\S]+?)\*\*/);
    parts.forEach((part, i) => {
      if (!part) return;
      if (i % 2 === 1) {
        const strong = document.createElement("strong");
        strong.textContent = part;
        paragraph.append(strong);
      } else {
        paragraph.append(part);
      }
    });
    if (parts.length === 3 && !parts[0] && !parts[2]) paragraph.classList.add("letter__highlight");
    paragraph.style.setProperty("--i", index);
    letterBody.append(paragraph);
  });

  const signature = $("#letterSignature");
  signature.textContent = CONFIG.signature;
  signature.style.setProperty("--i", paragraphs.length);

  /* ---------- Twinkling stars ---------- */

  class Sky {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      const count = Math.round(clamp((innerWidth * innerHeight) / 4500, 80, 260));
      // Positions are stored as 0..1 so stars stay put when the phone's address bar resizes the page.
      this.stars = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random() ** 1.3,
        r: rand(0.3, 1.3),
        alpha: rand(0.35, 1),
        speed: rand(0.0006, 0.002),
        phase: rand(0, Math.PI * 2),
      }));
      this.shootingStar = null;
      this.nextShootingStar = rand(4000, 9000);
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = this.canvas.clientWidth;
      this.h = this.canvas.clientHeight;
      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    draw(time, dt) {
      const { ctx, w, h } = this;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const star of this.stars) {
        ctx.globalAlpha = reduceMotion
          ? star.alpha
          : star.alpha * (0.55 + 0.45 * Math.sin(time * star.speed + star.phase));
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduceMotion) this.drawShootingStar(dt);
    }

    drawShootingStar(dt) {
      this.nextShootingStar -= dt * 16.667;
      if (!this.shootingStar && this.nextShootingStar <= 0) {
        this.shootingStar = {
          x: rand(0.3, 1) * this.w,
          y: rand(0, 0.35) * this.h,
          vx: -rand(9, 13),
          vy: rand(3.5, 5.5),
          life: 1,
        };
        this.nextShootingStar = rand(7000, 15000);
      }

      const star = this.shootingStar;
      if (!star) return;
      star.x += star.vx * dt;
      star.y += star.vy * dt;
      star.life -= 0.018 * dt;
      if (star.life <= 0 || star.x < -100 || star.y > this.h + 100) {
        this.shootingStar = null;
        return;
      }

      const { ctx } = this;
      const tailX = star.x - star.vx * 9;
      const tailY = star.y - star.vy * 9;
      const gradient = ctx.createLinearGradient(star.x, star.y, tailX, tailY);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${star.life})`);
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(star.x, star.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
  }

  /* ---------- Fireworks ---------- */

  const HUES = [0, 25, 45, 190, 215, 270, 300, 330];
  const HEART_HUES = [330, 340, 350, 0];

  class Fireworks {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.rockets = [];
      this.particles = [];
      this.flashes = [];
      this.mode = "off";
      this.autoTimer = 0;
      this.cleared = true;
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = this.canvas.clientWidth;
      this.h = this.canvas.clientHeight;
      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx.lineCap = "round";
      this.burstRadius = clamp(Math.min(this.w, this.h) * 0.2, 70, 160);
      this.maxParticles = this.w < 700 ? 900 : 1800;
    }

    randomType() {
      const roll = Math.random();
      if (roll < 0.3) return "heart";
      if (roll < 0.62) return "sphere";
      if (roll < 0.8) return "ring";
      return "glitter";
    }

    launch(x, y, type = this.randomType(), scale = 1) {
      if (document.hidden) return;
      const sx = clamp(x + rand(-40, 40), 10, this.w - 10);
      const sy = this.h + 10;
      this.rockets.push({
        x: sx, y: sy, px: sx, py: sy, sx, sy, tx: x, ty: y,
        angle: Math.atan2(y - sy, x - sx),
        distance: Math.hypot(x - sx, y - sy),
        speed: 2,
        hue: type === "heart" ? pick(HEART_HUES) : pick(HUES),
        type,
        scale,
      });
    }

    randomLaunch(scale = 1) {
      this.launch(rand(0.12, 0.88) * this.w, rand(0.1, 0.42) * this.h, undefined, scale);
    }

    explode(x, y, type, hue, scale) {
      const radius = this.burstRadius * scale;
      this.flashes.push({ x, y, r: radius * 0.7, alpha: 0.35, hue });

      let room = this.maxParticles - this.particles.length;
      const add = (vx, vy, props) => {
        if (room-- <= 0) return;
        this.particles.push({ x, y, px: x, py: y, vx, vy, alpha: 1, flicker: false, ...props });
      };

      if (type === "heart") {
        const friction = 0.95;
        // Particles travel speed / (1 - friction) in total, so this makes the heart ~radius wide.
        const k = (radius * (1 - friction)) / 16;
        const count = 64;
        for (let i = 0; i < count; i++) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.sin(t) ** 3;
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 2.6;
          const jitter = rand(0.96, 1.04);
          add(hx * k * jitter, hy * k * jitter, {
            friction, gravity: 0.012, decay: rand(0.009, 0.013),
            hue: hue + rand(-8, 8), light: rand(62, 72), size: 2.4,
          });
          if (i % 2 === 0) {
            add(hx * k * 0.55, hy * k * 0.55, {
              friction, gravity: 0.012, decay: rand(0.012, 0.016),
              hue: hue + 10, light: 82, size: 1.6,
            });
          }
        }
        return;
      }

      const friction = type === "glitter" ? 0.95 : 0.955;
      const maxSpeed = radius * (1 - friction);
      const count = Math.round((type === "ring" ? 56 : 90) * (this.w < 700 ? 0.75 : 1));
      for (let i = 0; i < count; i++) {
        let angle = rand(0, Math.PI * 2);
        let speed;
        if (type === "ring") {
          angle = (i / count) * Math.PI * 2;
          speed = maxSpeed * rand(0.95, 1);
        } else if (type === "glitter") {
          speed = maxSpeed * rand(0.3, 1);
        } else {
          speed = maxSpeed * (Math.random() < 0.65 ? rand(0.82, 1) : rand(0.15, 0.82));
        }
        const props = type === "glitter"
          ? { friction, gravity: 0.07, decay: rand(0.007, 0.011), hue: rand(38, 50), light: 68, size: 1.7, flicker: true }
          : { friction, gravity: 0.045, decay: rand(0.011, 0.02), hue: type === "ring" ? hue : hue + rand(-25, 25), light: rand(56, 70), size: rand(1.6, 2.6) };
        add(Math.cos(angle) * speed, Math.sin(angle) * speed, props);
      }
    }

    update(dt) {
      const { rockets, particles, flashes } = this;

      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];
        rocket.px = rocket.x;
        rocket.py = rocket.y;
        rocket.speed *= Math.pow(1.05, dt);
        const nx = rocket.x + Math.cos(rocket.angle) * rocket.speed * dt;
        const ny = rocket.y + Math.sin(rocket.angle) * rocket.speed * dt;
        if (Math.hypot(nx - rocket.sx, ny - rocket.sy) >= rocket.distance) {
          removeAt(rockets, i);
          this.explode(rocket.tx, rocket.ty, rocket.type, rocket.hue, rocket.scale);
        } else {
          rocket.x = nx;
          rocket.y = ny;
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;
        const friction = Math.pow(p.friction, dt);
        p.vx *= friction;
        p.vy = p.vy * friction + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;
        if (p.alpha <= 0) removeAt(particles, i);
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        flashes[i].alpha -= 0.05 * dt;
        if (flashes[i].alpha <= 0) removeAt(flashes, i);
      }
    }

    draw() {
      const { ctx, w, h } = this;
      if (!this.rockets.length && !this.particles.length && !this.flashes.length) {
        if (!this.cleared) {
          ctx.clearRect(0, 0, w, h);
          this.cleared = true;
        }
        return;
      }
      this.cleared = false;

      // Fade the previous frame towards transparent to leave glowing trails.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const flash of this.flashes) {
        const gradient = ctx.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, flash.r);
        gradient.addColorStop(0, `hsla(${flash.hue}, 100%, 85%, ${flash.alpha})`);
        gradient.addColorStop(1, `hsla(${flash.hue}, 100%, 60%, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(flash.x - flash.r, flash.y - flash.r, flash.r * 2, flash.r * 2);
      }

      ctx.lineWidth = 2;
      for (const rocket of this.rockets) {
        ctx.strokeStyle = `hsla(${rocket.hue}, 100%, 75%, 0.9)`;
        ctx.beginPath();
        ctx.moveTo(rocket.px, rocket.py);
        ctx.lineTo(rocket.x, rocket.y);
        ctx.stroke();
      }

      for (const p of this.particles) {
        const alpha = p.flicker && Math.random() < 0.35 ? p.alpha * 0.25 : p.alpha;
        ctx.strokeStyle = `hsla(${p.hue}, 100%, ${p.light}%, ${alpha})`;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = "source-over";
    }

    // "off": only taps; "calm": an occasional small firework; "party": a steady show.
    setMode(mode) {
      this.mode = mode;
      this.scheduleAuto();
    }

    scheduleAuto() {
      clearTimeout(this.autoTimer);
      if (this.mode === "off") return;
      const party = this.mode === "party";
      this.autoTimer = setTimeout(() => {
        this.randomLaunch(party ? rand(0.85, 1.15) : rand(0.55, 0.75));
        if (party && Math.random() < 0.3) setTimeout(() => this.randomLaunch(), 200);
        this.scheduleAuto();
      }, party ? rand(800, 1700) : rand(3500, 7000));
    }

    finale() {
      if (reduceMotion) {
        this.launch(this.w * 0.5, this.h * 0.28, "heart", 1.2);
        return;
      }
      const count = this.w < 700 ? 10 : 14;
      for (let i = 0; i < count; i++) {
        setTimeout(() => this.randomLaunch(rand(0.9, 1.2)), i * 230 + rand(0, 100));
      }
      const end = count * 230 + 400;
      setTimeout(() => this.launch(this.w * 0.5, this.h * 0.25, "heart", 1.35), end);
      setTimeout(() => this.launch(this.w * 0.22, this.h * 0.33, "heart", 0.85), end + 250);
      setTimeout(() => this.launch(this.w * 0.78, this.h * 0.33, "heart", 0.85), end + 500);
    }
  }

  const sky = new Sky($("#sky"));
  const fireworks = new Fireworks($("#fireworks"));

  let lastFrame = performance.now();
  const frame = (time) => {
    const dt = clamp((time - lastFrame) / 16.667, 0, 3);
    lastFrame = time;
    sky.draw(time, dt);
    fireworks.update(dt);
    fireworks.draw();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  /* ---------- Countdown → celebration ---------- */

  const stage = $("#stage");
  const countdownView = $("#countdownView");
  const celebrateView = $("#celebrateView");
  const finalCount = $("#finalCount");
  const daysUnit = $("#daysUnit");
  const digits = {
    days: $("#days"),
    hours: $("#hours"),
    minutes: $("#minutes"),
    seconds: $("#seconds"),
  };

  let celebrating = false;
  let midnightPassed = false;
  let timer = 0;

  function renderCountdown(msLeft) {
    const total = Math.ceil(msLeft / 1000);
    const values = {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60,
    };

    daysUnit.hidden = values.days === 0;
    for (const [unit, element] of Object.entries(digits)) {
      const text = String(values[unit]).padStart(2, "0");
      if (element.textContent !== text) {
        element.textContent = text;
        restartAnimation(element, "tick");
      }
    }

    if (total <= 10 && finalCount.textContent !== String(total)) {
      stage.classList.add("is-final");
      finalCount.hidden = false;
      finalCount.textContent = total;
      restartAnimation(finalCount, "pop");
    }
  }

  function showCelebration() {
    if (celebrating) return;
    celebrating = true;
    stage.classList.remove("is-final");
    finalCount.hidden = true;
    countdownView.hidden = true;
    celebrateView.hidden = false;
    fireworks.setMode(reduceMotion ? "off" : "party");
  }

  function onMidnight() {
    if (midnightPassed) return;
    midnightPassed = true;
    showCelebration();
    fireworks.finale();
  }

  function tick() {
    clearTimeout(timer);
    if (midnightPassed) return;
    const msLeft = target - Date.now();
    if (msLeft <= 0) {
      onMidnight();
      return;
    }
    if (!celebrating) renderCountdown(msLeft);
    // Wake up just after the next whole second.
    timer = setTimeout(tick, (msLeft % 1000 || 1000) + 20);
  }

  // Timers are paused while the phone is locked, so catch up as soon as the page is visible again.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) tick();
  });

  $("#skipBtn").addEventListener("click", () => {
    showCelebration();
    fireworks.finale();
  });

  /* ---------- Envelope & letter ---------- */

  const envelope = $("#envelope");
  const letter = $("#letter");

  function openLetter() {
    if (typeof letter.showModal === "function") letter.showModal();
    else letter.setAttribute("open", "");
  }

  function closeLetter() {
    if (typeof letter.close === "function") letter.close();
    else letter.removeAttribute("open");
    envelope.classList.remove("is-open");
  }

  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("is-open")) return;
    envelope.classList.add("is-open");
    fireworks.launch(fireworks.w * 0.5, fireworks.h * 0.22, "heart", 1.1);
    setTimeout(openLetter, reduceMotion ? 0 : 1100);
  });

  $("#closeLetter").addEventListener("click", closeLetter);
  letter.addEventListener("click", (event) => {
    if (event.target === letter) closeLetter(); // a click on the backdrop
  });
  letter.addEventListener("close", () => envelope.classList.remove("is-open"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && letter.hasAttribute("open")) closeLetter();
  });

  /* ---------- Tap anywhere for fireworks ---------- */

  const tapHint = $("#tapHint");
  if (!window.matchMedia("(pointer: coarse)").matches) {
    tapHint.textContent = "Click anywhere for fireworks 🎆";
  }

  document.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.target.closest("button, dialog")) return;
    fireworks.launch(event.clientX, event.clientY);
    tapHint.classList.add("is-hidden");
  });

  /* ---------- Start ---------- */

  fireworks.setMode(reduceMotion ? "off" : "calm");
  if (params.has("celebrate") && target > Date.now()) {
    showCelebration();
    fireworks.finale();
  }
  tick();
})();
