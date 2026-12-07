const IMG = [
  "images/00.jpg",
  "images/01.jpg",
  "images/02.jpg",
  "images/03.jpg",
  "images/04.jpg",
  "images/05.jpg",
  "images/06.jpg",
  "images/07.jpg",
  "images/08.jpg",
  "images/09.jpg",
  "images/10.jpg",
  "images/11.jpg",
  "images/12.jpg",
  "images/13.jpg",
  "images/14.jpg",
  "images/15.jpg",
  "images/16.jpg",
  "images/17.jpg",
  "images/18.jpg",
  "images/logo.svg"
];

const P = [
  [8, "Smile polo &amp; floral skirt", "Girls"],
  [5, "Royal blue tiered gown", "Party"],
  [4, "Denim jacket &amp; cargo set", "Boys"],
  [3, "Brown bow-detail set", "Girls"],
  [6, "Ruby ball gown", "Party"],
  [18, "Denim vest &amp; shorts set", "Boys"],
  [7, "Sage ruffle-sleeve set", "Girls"],
  [0, "Lilac pearl Smile set", "Girls"],
  [1, "Pink 3-piece skirt set", "Girls"],
  [2, "Tee &amp; cargo shorts", "Boys"],
  [12, "Embroidered school shoes", "Shoes"],
  [11, "Bow school shoes", "Shoes"],
  [10, "Personalised lunch bags", "School"],
  [13, "Flower block heels", "Shoes"],
  [14, "Chain loafers", "Shoes"],
  [15, "Knit sneakers", "Shoes"],
  [16, "Chunky black loafers", "Shoes"],
  [17, "Cream strap sneakers", "Shoes"],
  [9, "Comfort strap flats", "Shoes"]
];

document.querySelectorAll("[data-i]").forEach(e => e.src = IMG[e.dataset.i]);

const gr = document.getElementById("gr"), fl = document.getElementById("fl");

gr.innerHTML = P.map((p, k) => `<button class="card" data-c="${p[2]}" data-k="${k}"><span class="ov">${p[2]}</span><img loading="lazy" src="${IMG[p[0]]}" alt="${p[1].replace(/&amp;/g, 'and')}"><div class="m"><h3>${p[1]}</h3><small>Tap to view</small></div></button>`).join("");
["All", "Girls", "Boys", "Party", "Shoes", "School"].forEach((c, i) => {
  const b = document.createElement("button");
  b.textContent = c;
  b.setAttribute("aria-pressed", i == 0);
  b.onclick = () => {
    fl.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x == b));
    gr.querySelectorAll(".card").forEach(d => d.classList.toggle("hide", c != "All" && d.dataset.c != c));
  };
  fl.append(b);
});

const lb = document.getElementById("lb");

gr.onclick = e => {
  const c = e.target.closest(".card");
  if (!c) {
    return;
  }
  const p = P[c.dataset.k];
  li.src = IMG[p[0]];
  li.alt = p[1];
  lt.innerHTML = p[1];
  lc.textContent = p[2];
  lo.href = "https://wa.me/2348037702907?text=" + encodeURIComponent("Hello Risa’s Kiddies, I’d like to order: " + p[1].replace(/&amp;/g, "and") + " (" + p[2] + ").");
  lb.classList.add("on");
  cl.focus();
};

const closeLb = () => lb.classList.remove("on");

cl.onclick = closeLb;

lb.onclick = e => {
  if (e.target == lb) {
    closeLb();
  }
};

addEventListener("keydown", e => {
  if (e.key == "Escape") {
    closeLb();
  }
});

const W = ["Girls’ outfits", "Boys’ outfits", "Party gowns", "School shoes", "Sneakers", "Lunch bags", "Accessories"];

mq.innerHTML = [...W, ...W].map(w => `<span>${w}</span>`).join("");

bg.onclick = () => lk.classList.toggle("on");

lk.onclick = () => lk.classList.remove("on");

yr.textContent = new Date().getFullYear();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add("in");
    io.unobserve(e.target);
  }
}), { threshold: .12 });

document.querySelectorAll(".rv").forEach(e => io.observe(e));

const hm = document.getElementById("home"), gl = document.getElementById("gallery");

function route() {
  const k = location.hash.slice(1), g = k == "gallery";
  hm.hidden = g;
  gl.hidden = !g;
  closeLb();
  lk.classList.remove("on");
  const t = !g && k && document.getElementById(k);
  t ? t.scrollIntoView() : scrollTo(0, 0);
}

addEventListener("hashchange", route);

route();

function cascade() {
  gr.querySelectorAll(".card:not(.hide)").forEach(function (c, i) {
    c.style.animationDelay = Math.min(i, 14) * 45 + "ms";
    c.classList.remove("cin");
    void c.offsetWidth;
    c.classList.add("cin");
  });
}

addEventListener("hashchange", function () {
  var m = location.hash == "#gallery" ? gl : hm;
  m.classList.remove("vin");
  void m.offsetWidth;
  m.classList.add("vin");
  if (m == gl) {
    cascade();
  }
});

document.addEventListener("click", function (e) {
  var t = e.target.closest(".btn,.card,.fl button,.ct a,.why div,.burger,.x,.links a,.logo,.collage figure,.badge");
  if (!t) {
    return;
  }
  if (t.classList.contains("badge")) {
    t.classList.remove("spin");
    void t.offsetWidth;
    t.classList.add("spin");
    return;
  }
  if (t.matches(".btn,.card,.fl button,.ct a,.why div")) {
    var r = t.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement("span");
    s.className = "rp";
    s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
    t.appendChild(s);
    setTimeout(function () {
      s.remove();
    }, 750);
  }
  t.classList.remove("pop");
  void t.offsetWidth;
  t.classList.add("pop");
  if (t.matches(".fl button")) {
    cascade();
  }
  if (t.matches(".burger")) {
    setTimeout(function () {
      bg.textContent = lk.classList.contains("on") ? "✕" : "☰";
    }, 0);
  }
});
