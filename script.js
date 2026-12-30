const CONFIG = {
  music: "assets/music.wav",   

  photos: [
    { src: "assets/photo-1.jpg", caption: "Our favorite picture" },
    { src: "assets/photo-2.jpg", caption: "Us being us." },
    { src: "assets/photo-3.jpg", caption: "Random pic" },
    { src: "assets/photo-4.jpg", caption: "One of my faves with you." },
    { src: "assets/photo-5.jpg", caption: "Super pretty mo talaga dito" },
    { src: "assets/photo-6.jpg", caption: "Saved forever, baby. :p" }
  ],

  topThree: [
    { src: "assets/top-food-trip.jpg", caption: "Top food trip" },
    { src: "assets/top-tambayan.jpg", caption: "Top tambayan" },
    { src: "assets/top-photobooth.jpg", caption: "Top photobooth" }
  ],

  bakingPhoto: { src: "assets/baking.jpg", caption: "Our IDIM date" },

  
  welcome: [
    "I made us our own Wrapped, baby love. sobrang naging memorable itong year na 'to kasama ka.",
    "Lahat ng memories natin simula january, andito. sana magustuhan mo tong virtual gift ko sayo. bawi nalang tayo kapag nagkita.",
    "New year nd monthsary gift ko sayo to baby kasi wala ako gift noong monthsary natin :(",
    "slide mo na baby pa right hehe"
  ],

  baking: [
    "Baby, sa lahat ng dates natin ngayong taon, para sa akin ito yung pinaka special",
    "Special sa akin yung idim date natin kasi ayun yung date natin sa labas na may ginawa tayong pareho nating first time. umabot din tayo ng madaling araw nun kasi wala tayo masakyan hahaha. ",
    "Sobra akong nag enjoy baby nung nag bake tayo, kasi kakaibang experience siya sa ating dalawa. tsaka yung feeling na umuwi tayo nang madaling-araw nang hindi tayo nag-aalala sa oras."
  ],

  anniversary: [
    "September 30, anniversary natin love",
    "Thank you kasi nag stay ikaw kahit na may times na alam kong napapagod na ikaw. thank you baby kasi hindi mo po ako sinukuan. hindi ako magsasawang paulit-ulit na sabihin sayo kung gaano ako ka-swerte kasi ikaw yung naging girlfriend ko.",
    "kapag nag aaway tayo, aaminin ko napapagod ako, pero hanggang doon lang yon. napapagod man akong magkaaway tayo, pero hindi kita iiwan baby. hindi ako susuko sayo. kung kailangang habulin kita, gagawin ko yon baby. wag ka lang po mawawala.",
    "I love you so much, baby! super duper love kita."
  ],

  favorite: [
    "Baby love,",
    "Before this year ends, i just wanna thank you for all the memories we made this year. sobra akong nag enjoy sa lahat ng memories na ginawa natin. away, gala, spg moments, tulog, sweet moments, etc. lahat yan special for me kasi ikaw yung kasama ko.",
    "Thank you sa patience mo sa’kin, kapag iniinis kita tsaka kapag sobrang kulit ko. thank you sa lahat ng efforts mo, love. super na-appreciate ko lahat.",
    "You’re my favorite person. always."
  ],

  closing: [
    "Thank you for being part of my 2026, baby. sana nagustuhan mo itong small gift ko sayo hihi",
    "May we share many more years and blessings together, baby. stay strong sa atin! I love you in all ways, my love love. Happy new year!"
  ]
};

/* ---------- content ---------- */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

$$("[data-text]").forEach(el => {
  CONFIG[el.dataset.text].forEach(line => {
    const p = document.createElement("p");
    p.textContent = line;
    el.append(p);
  });
});

"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").forEach((m, i) => {
  const li = document.createElement("li");
  li.textContent = m;
  li.style.setProperty("--i", i);
  $("#months").append(li);
});

/* ---------- photos ---------- */
const allPhotos = [...CONFIG.photos, ...CONFIG.topThree, CONFIG.bakingPhoto];

function fillPolaroid(figure, photo, index) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "Palakihin: " + photo.caption);
  const img = document.createElement("img");
  img.alt = photo.caption;
  img.onerror = () => {
    img.onerror = null;
    img.src = index === allPhotos.length - 1 ? "assets/placeholder-baking.svg" : "assets/placeholder.svg";
  };
  img.src = photo.src;
  const cap = document.createElement("figcaption");
  cap.textContent = photo.caption;
  btn.append(img);
  btn.onclick = () => openLightbox(index, btn);
  figure.append(btn, cap);
}

CONFIG.photos.forEach((photo, i) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid reveal";
  fillPolaroid(fig, photo, i);
  $("#gallery").append(fig);
});
CONFIG.topThree.forEach((photo, i) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid reveal";
  fillPolaroid(fig, photo, CONFIG.photos.length + i);
  $("#topThree").append(fig);
});
fillPolaroid($("#bakingPhoto"), CONFIG.bakingPhoto, allPhotos.length - 1);

/* ---------- slides ---------- */
const slides = $$(".slide");
let current = 0;

const progress = $("#progress");
slides.forEach((s, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", `Go to section ${i + 1}: ${s.getAttribute("aria-label")}`);
  b.onclick = () => go(i);
  progress.append(b);
});

// Scroll-triggered animations, one observer per slide
const observers = slides.map(slide => {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && slide.classList.contains("active")) {
        e.target.classList.add("in");
        $$("[data-count]", e.target).forEach(countUp);
        io.unobserve(e.target);
      }
    });
  }, { root: slide, threshold: 0.1 });
  return io;
});

function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  cancelAnimationFrame(el.raf);
  const tick = now => {
    const t = Math.min(1, Math.max(0, (now - start) / 1400));
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) el.raf = requestAnimationFrame(tick);
  };
  el.raf = requestAnimationFrame(tick);
}

function go(i) {
  clearShareFeedback();
  current = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, n) => {
    const on = n === current;
    s.classList.toggle("active", on);
    s.classList.toggle("past", n < current);
    s.inert = !on;
    observers[n].disconnect();
    if (on) {
      s.scrollTop = 0;
      $$(".reveal:not(.in)", s).forEach(el => observers[n].observe(el));
    }
  });
  $$("button", progress).forEach((b, n) => {
    b.classList.toggle("done", n <= current);
    n === current ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current");
  });
}

$$("[data-next]").forEach(b => (b.onclick = () => go(current + 1)));

const shareSlideButton = $("#shareSlide");
const shareFeedback = $("#shareFeedback");
const shareStatus = $("#shareStatus");
const shareAgainButton = $("#shareAgain");
const shareDownload = $("#shareDownload");
let shareImageUrl = null;
let preparedShareFile = null;
let shareGeneration = 0;

function clearShareFeedback() {
  shareGeneration++;
  shareSlideButton.disabled = false;
  if (shareImageUrl) URL.revokeObjectURL(shareImageUrl);
  shareImageUrl = null;
  preparedShareFile = null;
  shareDownload.removeAttribute("href");
  shareDownload.removeAttribute("download");
  shareDownload.hidden = true;
  shareAgainButton.hidden = true;
  shareAgainButton.disabled = false;
  shareFeedback.hidden = true;
  shareStatus.textContent = "";
}

function canvasToPng(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error("Could not encode a slide as PNG."));
    }, "image/png");
  });
}

async function createSlideImage(slide, slideIndex) {
  if (typeof html2canvas !== "function") {
    throw new Error("The image export library did not load.");
  }

  const width = Math.max(1, slide.clientWidth);
  const scale = Math.min(2, Math.max(1, 1080 / width));
  const height = Math.max(slide.scrollHeight, window.innerHeight);
  const canvas = await html2canvas(slide, {
    backgroundColor: null,
    scale,
    width,
    height,
    windowWidth: width,
    windowHeight: window.innerHeight,
    scrollX: 0,
    scrollY: 0,
    onclone: clonedDocument => {
      const exportStyle = clonedDocument.createElement("style");
      exportStyle.textContent = ".slide::before { display: none !important; }";
      clonedDocument.head.append(exportStyle);
      
      const clonedSlides = clonedDocument.querySelectorAll(".slide");
      clonedSlides.forEach((clonedSlide, index) => {
        const active = index === slideIndex;
        clonedSlide.classList.toggle("active", active);
        clonedSlide.classList.remove("past");
        clonedSlide.inert = !active;
        Object.assign(clonedSlide.style, {
          position: "absolute",
          top: "0",
          right: "auto",
          bottom: "auto",
          left: "0",
          width: `${width}px`,
          height: active ? `${height}px` : "0",
          minHeight: active ? `${window.innerHeight}px` : "0",
          overflow: active ? "visible" : "hidden",
          visibility: active ? "visible" : "hidden",
          opacity: active ? "1" : "0",
          transform: "none",
          transition: "none"
        });

        if (active) {
          clonedSlide.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
          clonedSlide.querySelectorAll("[data-count]").forEach(el => {
            el.textContent = el.dataset.count;
          });
          clonedSlide.querySelectorAll("[data-no-export]").forEach(el => el.remove());
        }
      });

      const deck = clonedDocument.querySelector("#deck");
      Object.assign(deck.style, { position: "relative", height: `${height}px`, overflow: "visible" });
      Object.assign(clonedDocument.documentElement.style, { height: `${height}px`, overflow: "visible" });
      Object.assign(clonedDocument.body.style, { height: `${height}px`, overflow: "visible" });
    }
  });

  const blob = await canvasToPng(canvas);
  const label = (slide.getAttribute("aria-label") || `slide-${slideIndex + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const number = String(slideIndex + 1).padStart(2, "0");
  const file = new File([blob], `our-love-wrapped-${number}-${label}.png`, { type: "image/png" });
  canvas.width = 0;
  canvas.height = 0;
  return file;
}

async function sharePreparedPicture() {
  const file = preparedShareFile;
  const generation = shareGeneration;
  if (!file || !navigator.share) return;

  shareAgainButton.disabled = true;
  try {
    await navigator.share({ files: [file], title: "Our Love Wrapped 2026" });
    if (generation === shareGeneration) shareStatus.textContent = "Done. You can also download this picture.";
  } catch (error) {
    if (generation !== shareGeneration) return;
    if (error.name === "AbortError") {
      shareStatus.textContent = "Sharing cancelled. You can try again or download the picture.";
      shareAgainButton.hidden = false;
    } else {
      console.error("Could not share this Wrapped slide.", error);
      shareStatus.textContent = "Couldn't open the share sheet. Try Share picture again or download it.";
    }
  } finally {
    if (generation === shareGeneration) shareAgainButton.disabled = false;
  }
}

shareSlideButton.onclick = async () => {
  clearShareFeedback();
  const generation = shareGeneration;
  const slideIndex = current;
  shareSlideButton.disabled = true;
  shareFeedback.hidden = false;
  shareStatus.textContent = "Preparing this slide as a picture…";

  try {
    preparedShareFile = await createSlideImage(slides[slideIndex], slideIndex);
    if (generation !== shareGeneration) return;
    shareImageUrl = URL.createObjectURL(preparedShareFile);
    shareDownload.href = shareImageUrl;
    shareDownload.download = preparedShareFile.name;
    shareDownload.hidden = false;

    let canShareImage = false;
    if (navigator.share && navigator.canShare) {
      try {
        canShareImage = navigator.canShare({ files: [preparedShareFile] });
      } catch (error) {
        console.warn("File sharing is unavailable; using the download option.", error);
      }
    }

    if (canShareImage) {
      shareStatus.textContent = "Opening share options…";
      try {
        await navigator.share({ files: [preparedShareFile], title: "Our Love Wrapped 2026" });
        if (generation === shareGeneration) shareStatus.textContent = "Done. You can also download this picture.";
      } catch (error) {
        if (generation !== shareGeneration) return;
        if (error.name === "AbortError") {
          shareStatus.textContent = "Sharing cancelled. You can try again or download the picture.";
        } else {
          console.error("Could not share this Wrapped slide.", error);
          shareStatus.textContent = "Couldn't open the share sheet. Try Share picture again or download it.";
          shareAgainButton.hidden = false;
        }
      }
    } else {
      shareStatus.textContent = "Picture ready. Tap Download picture.";
    }
  } catch (error) {
    if (generation !== shareGeneration) return;
    console.error("Could not create this Wrapped slide image.", error);
    const detail = error instanceof Error ? error.message : String(error);
    shareStatus.textContent = `Couldn't create the picture: ${detail}`;
  } finally {
    if (generation === shareGeneration) shareSlideButton.disabled = false;
  }
};

shareAgainButton.onclick = sharePreparedPicture;

$("#replay").onclick = () => {
  $$(".reveal").forEach(el => el.classList.remove("in"));
  $$("[data-count]").forEach(el => { cancelAnimationFrame(el.raf); el.textContent = "0"; });
  go(0);
};

document.addEventListener("keydown", e => {
  if (!$("#lightbox").hidden) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showPhoto(photoIndex + 1);
    if (e.key === "ArrowLeft") showPhoto(photoIndex - 1);
    if (e.key === "Tab") {               // keep focus inside the viewer
      const f = $$("button", $("#lightbox"));
      const n = (f.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + f.length) % f.length;
      e.preventDefault();
      f[n].focus();
    }
    return;
  }
  if (e.key === "ArrowRight") go(current + 1);
  if (e.key === "ArrowLeft") go(current - 1);
});

// Swipe left / right (up-down stays normal scrolling)
let touch = null;
$("#deck").addEventListener("touchstart", e => {
  touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
}, { passive: true });
$("#deck").addEventListener("touchend", e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.x;
  const dy = e.changedTouches[0].clientY - touch.y;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
  touch = null;
}, { passive: true });

/* ---------- lightbox ---------- */
let photoIndex = 0;
let opener = null;
function showPhoto(i) {
  photoIndex = (i + allPhotos.length) % allPhotos.length;
  const source = $$(".polaroid img")[photoIndex];   // same order as allPhotos
  $("#lbImg").src = source.src;
  $("#lbImg").alt = source.alt;
  $("#lbCap").textContent = allPhotos[photoIndex].caption;
}
function openLightbox(i, from) {
  opener = from;
  showPhoto(i);
  $("#lightbox").hidden = false;
  $("#lbClose").focus();
}
function closeLightbox() {
  $("#lightbox").hidden = true;
  if (opener) opener.focus();
}
$("#lbClose").onclick = closeLightbox;
$("#lbPrev").onclick = () => showPhoto(photoIndex - 1);
$("#lbNext").onclick = () => showPhoto(photoIndex + 1);
$("#lightbox").onclick = e => { if (e.target.id === "lightbox") closeLightbox(); };

/* ---------- hearts ---------- */
function heart(x, delay = 0) {
  const h = document.createElement("i");
  h.textContent = "♥";
  h.style.color = ["#FF4F9A", "#FFB477", "#8739D9"][Math.floor(Math.random() * 3)];
  h.style.left = x + "%";
  h.style.fontSize = 12 + Math.random() * 18 + "px";
  h.style.animationDuration = 6 + Math.random() * 5 + "s";
  h.style.animationDelay = delay + "s";
  h.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
  h.addEventListener("animationend", () => h.remove());
  $("#hearts").append(h);
}
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) setInterval(() => { if (!document.hidden) heart(Math.random() * 95); }, 900);

/* ---------- music (manual only, walang autoplay) ---------- */
const audio = $("#audio");
audio.src = CONFIG.music;
const label = $("#musicLabel");
function musicState() {
  const on = !audio.paused;
  $("#music").classList.toggle("playing", on);
  $("#music").setAttribute("aria-pressed", on);
  label.textContent = on ? "Pause music" : "Play music";
}
$("#music").onclick = () => {
  if (audio.paused) audio.play().catch(() => (label.textContent = "Music file not found"));
  else audio.pause();
};
audio.addEventListener("play", musicState);
audio.addEventListener("pause", musicState);

go(0);
