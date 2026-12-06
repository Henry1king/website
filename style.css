:root {
  --plum: #3a1052;
  --grape: #7b2cbf;
  --orchid: #b05cf0;
  --pink: #ff4f9a;
  --rose: #ffb3d4;
  --blush: #fff3f9;
  --lav: #f1e6ff;
  --ink: #2a0f3d;
  --bg: #fff9fc;
  --card: #fff;
  --mute: #6d5a80;
  --g: linear-gradient(120deg,#ff6bb0,#ff4f9a 45%,#b43fd6);
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top,0px);
  padding-bottom: env(safe-area-inset-bottom,0px);
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --ink: #f6eaff;
    --bg: #1b0a29;
    --card: #2a1240;
    --blush: #2a1240;
    --lav: #34174f;
    --mute: #c9b2de;
    color-scheme: dark;
  }
}

:root[data-theme="dark"] {
  --ink: #f6eaff;
  --bg: #1b0a29;
  --card: #2a1240;
  --blush: #2a1240;
  --lav: #34174f;
  --mute: #c9b2de;
  color-scheme: dark;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: calc(80px + env(safe-area-inset-top,0px));
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font: 400 1.05rem/1.65 Outfit,system-ui,sans-serif;
  overflow-x: hidden;
}

img {
  max-width: 100%;
  display: block;
}

h1,
h2,
h3 {
  font-family: Fraunces,Georgia,serif;
  line-height: 1.08;
  margin: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

:focus-visible {
  outline: 3px solid var(--pink);
  outline-offset: 3px;
}

.wrap {
  width: min(1180px,92%);
  margin: auto;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .9rem 1.7rem;
  border-radius: 99px;
  font-weight: 600;
  border: 0;
  cursor: pointer;
  font: 600 1rem Outfit,sans-serif;
  transition: transform .25s,box-shadow .25s;
}

.btn.p {
  background: var(--g);
  color: #fff;
  box-shadow: 0 10px 28px -8px rgba(255,79,154,.7);
}

.btn.o {
  background: transparent;
  color: var(--ink);
  box-shadow: inset 0 0 0 2px var(--orchid);
}

.btn:hover {
  transform: translateY(-3px);
}

header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  padding-top: env(safe-area-inset-top,0px);
  backdrop-filter: blur(14px);
  background: color-mix(in srgb,var(--bg) 78%,transparent);
  border-bottom: 1px solid color-mix(in srgb,var(--orchid) 22%,transparent);
}

nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.logo {
  font: 700 1.7rem Fraunces,serif;
  display: flex;
  align-items: center;
  gap: .5rem;
  color: var(--grape);
}

.logo i {
  width: 34px;
  height: 34px;
  border-radius: 50% 50% 50% 8px;
  background: var(--g);
  display: grid;
  place-items: center;
  color: #fff;
  font: italic 700 1.1rem Fraunces;
  font-style: normal;
}

.logo b {
  color: var(--pink);
  font-weight: 700;
}

.links {
  display: flex;
  gap: 1.8rem;
  align-items: center;
}

.links a {
  font-weight: 500;
}

.links a:hover {
  color: var(--pink);
}

.burger {
  display: none;
  background: none;
  border: 0;
  font-size: 1.8rem;
  color: var(--ink);
  cursor: pointer;
}

.hero {
  padding: 130px 0 70px;
  position: relative;
  overflow: hidden;
  background: radial-gradient(60% 50% at 85% 10%,rgba(255,79,154,.22),transparent),radial-gradient(50% 50% at 5% 90%,rgba(123,44,191,.2),transparent);
}

.hero .wrap {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 3rem;
  align-items: center;
}

.tag {
  display: inline-block;
  background: var(--lav);
  color: var(--grape);
  padding: .4rem 1rem;
  border-radius: 99px;
  font-weight: 600;
  font-size: .9rem;
  margin-bottom: 1.2rem;
}

.hero h1 {
  font-size: clamp(2.7rem,6vw,5rem);
  font-weight: 700;
  color: var(--ink);
}

.hero h1 span {
  background: var(--g);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-style: italic;
}

.hero p {
  max-width: 32rem;
  color: var(--mute);
  margin: 1.4rem 0 2rem;
  font-size: 1.15rem;
}

.cta {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.stats {
  display: flex;
  gap: 2.2rem;
  margin-top: 2.6rem;
}

.stats b {
  font: 700 1.8rem Fraunces;
  color: var(--deep);
  display: block;
}

.stats small {
  color: var(--ink);
  opacity: .75;
  font-weight: 500;
}

.stats div {
  border-left: 4px solid var(--pink);
  padding-left: .8rem;
}

.collage {
  position: relative;
  height: 620px;
}

.collage figure {
  margin: 0;
  position: absolute;
  overflow: hidden;
  box-shadow: 0 24px 50px -18px rgba(58,16,82,.55);
  border: 6px solid var(--card);
}

.collage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.c1 {
  width: 56%;
  height: 78%;
  left: 0;
  top: 6%;
  border-radius: 200px 200px 24px 24px;
  animation: fl 7s ease-in-out infinite;
}

.c2 {
  width: 44%;
  height: 50%;
  right: 0;
  top: 0;
  border-radius: 28px 28px 120px 28px;
  animation: fl 8s ease-in-out -2s infinite;
}

.c3 {
  width: 42%;
  height: 44%;
  right: 2%;
  bottom: 2%;
  border-radius: 120px 24px 24px 24px;
  animation: fl 9s ease-in-out -4s infinite;
}

.badge {
  position: absolute;
  left: 38%;
  bottom: 4%;
  z-index: 3;
  background: var(--g);
  color: #fff;
  border-radius: 50%;
  width: 120px;
  height: 120px;
  display: grid;
  place-items: center;
  text-align: center;
  font: 700 1rem/1.15 Fraunces;
  transform: rotate(-12deg);
  box-shadow: 0 14px 30px -10px rgba(255,79,154,.8);
}

@keyframes fl {
  50% {
    transform: translateY(-14px);
  }
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
  opacity: .5;
}

.mq {
  background: var(--plum);
  color: #fff;
  overflow: hidden;
  padding: 1rem 0;
  transform: rotate(-1.2deg);
  margin: 20px 0 50px;
}

.mq div {
  display: flex;
  gap: 3rem;
  white-space: nowrap;
  width: max-content;
  animation: mq 28s linear infinite;
  font: italic 500 1.5rem Fraunces;
}

.mq span::after {
  content: "✦";
  color: var(--pink);
  margin-left: 3rem;
}

@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}

section {
  padding: 80px 0;
}

.sh {
  text-align: center;
  max-width: 42rem;
  margin: 0 auto 2.5rem;
}

.sh h2 {
  font-size: clamp(2rem,4.5vw,3.3rem);
}

.sh p {
  color: var(--mute);
  margin: .8rem 0 0;
}

.fl {
  display: flex;
  flex-wrap: wrap;
  gap: .7rem;
  justify-content: center;
  margin-bottom: 2.5rem;
}

.fl button {
  border: 0;
  cursor: pointer;
  padding: .65rem 1.4rem;
  border-radius: 99px;
  background: var(--lav);
  color: var(--ink);
  font: 500 .98rem Outfit;
  transition: .25s;
}

.fl button[aria-pressed=true] {
  background: var(--g);
  color: #fff;
  box-shadow: 0 8px 20px -8px rgba(255,79,154,.8);
}

.grid {
  columns: 4 240px;
  column-gap: 1.4rem;
}

.card {
  break-inside: avoid;
  margin: 0 0 1.4rem;
  background: var(--card);
  border-radius: 26px;
  overflow: hidden;
  box-shadow: 0 14px 34px -18px rgba(58,16,82,.45);
  cursor: pointer;
  position: relative;
  border: 0;
  padding: 0;
  display: block;
  width: 100%;
  text-align: left;
  color: inherit;
  font: inherit;
}

.card img {
  width: 100%;
  transition: transform .6s;
}

.card:hover img {
  transform: scale(1.06);
}

.card .m {
  padding: .9rem 1.1rem 1.1rem;
}

.card h3 {
  font-size: 1.15rem;
}

.card small {
  color: var(--pink);
  font-weight: 600;
}

.card .ov {
  position: absolute;
  inset: 0 0 auto auto;
  margin: .8rem;
  background: var(--card);
  color: var(--grape);
  border-radius: 99px;
  padding: .25rem .8rem;
  font-size: .8rem;
  font-weight: 600;
}

.card.hide {
  display: none;
}

.band {
  background: linear-gradient(135deg,var(--plum),var(--grape) 60%,#c13a9b);
  color: #fff;
  border-radius: 44px;
  padding: 3.5rem;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 3rem;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.band h2 {
  font-size: clamp(2rem,4vw,3rem);
}

.band p {
  opacity: .9;
}

.band ul {
  padding: 0;
  list-style: none;
  margin: 1.4rem 0 2rem;
  display: grid;
  gap: .6rem;
}

.band li::before {
  content: "♥";
  color: var(--rose);
  margin-right: .7rem;
}

.band img {
  border-radius: 28px;
  box-shadow: 0 24px 50px -18px #0008;
}

.sch {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: .8rem;
}

.sch img {
  height: 100%;
  object-fit: cover;
  aspect-ratio: 1;
  border-radius: 22px;
}

.sch img:first-child {
  grid-column: span 2;
  grid-row: span 2;
}

.why {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 1.3rem;
}

.why div {
  background: var(--card);
  border-radius: 28px;
  padding: 2rem 1.5rem;
  text-align: center;
  box-shadow: 0 12px 30px -20px rgba(58,16,82,.5);
  border: 1px solid var(--lav);
}

.why .ic {
  width: 64px;
  height: 64px;
  border-radius: 22px;
  background: var(--g);
  display: grid;
  place-items: center;
  font-size: 1.7rem;
  margin: 0 auto 1rem;
}

.why h3 {
  font-size: 1.25rem;
  margin-bottom: .4rem;
}

.why p {
  margin: 0;
  color: var(--mute);
  font-size: .97rem;
}

.order {
  background: var(--lav);
  border-radius: 44px;
  padding: 3.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.order form {
  display: grid;
  gap: 1rem;
}

.order label {
  font-weight: 600;
  font-size: .92rem;
  display: grid;
  gap: .35rem;
}

.order input,
.order select,
.order textarea {
  padding: .9rem 1.1rem;
  border-radius: 16px;
  border: 2px solid transparent;
  background: var(--card);
  color: var(--ink);
  font: inherit;
}

.order input:focus,
.order select:focus,
.order textarea:focus {
  outline: none;
  border-color: var(--pink);
}

.note {
  min-height: 1.4rem;
  font-weight: 600;
  color: var(--grape);
}

footer {
  background: var(--plum);
  color: #e9d5ff;
  padding: 60px 0 30px;
  margin-top: 40px;
}

footer .wrap {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 2rem;
}

footer h3 {
  color: #fff;
  font-size: 1.2rem;
  margin-bottom: .8rem;
}

footer a:hover {
  color: var(--rose);
}

footer .logo {
  color: #fff;
}

.copy {
  text-align: center;
  margin-top: 2.5rem;
  font-size: .9rem;
  opacity: .7;
}

.lb {
  position: fixed;
  inset: 0;
  background: rgba(30,8,45,.85);
  backdrop-filter: blur(8px);
  display: none;
  place-items: center;
  z-index: 100;
  padding: 1rem;
}

.lb.on {
  display: grid;
}

.lb div {
  background: var(--card);
  border-radius: 30px;
  max-width: 520px;
  width: 100%;
  overflow: hidden;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
}

.lb img {
  max-height: 62vh;
  object-fit: contain;
  background: var(--blush);
  width: 100%;
}

.lb section {
  padding: 1.2rem 1.5rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.lb h3 {
  font-size: 1.4rem;
}

.lb small {
  color: var(--mute);
}

.x {
  position: absolute;
  top: calc(14px + env(safe-area-inset-top,0px));
  right: 18px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 0;
  background: #fff;
  color: var(--plum);
  font-size: 1.4rem;
  cursor: pointer;
}

.rv {
  opacity: 0;
  transform: translateY(26px);
  transition: 1s;
}

.rv.in {
  opacity: 1;
  transform: none;
}

@media (max-width: 900px) {
  .hero .wrap,
  .band,
  .order,
  footer .wrap {
    grid-template-columns: 1fr;
  }
  .collage {
    height: 480px;
  }
  .why {
    grid-template-columns: 1fr 1fr;
  }
  .band,
  .order {
    padding: 2rem 1.4rem;
    border-radius: 32px;
  }
  .burger {
    display: block;
  }
  .links {
    position: absolute;
    top: calc(72px + env(safe-area-inset-top,0px));
    left: 0;
    right: 0;
    background: var(--bg);
    flex-direction: column;
    padding: 1.5rem;
    display: none;
    gap: 1.1rem;
  }
  .links.on {
    display: flex;
  }
}

.tz {
  background: var(--lav);
  border-radius: 44px;
  padding: 3.5rem 2rem;
  text-align: center;
}

.tz h2 {
  font-size: clamp(2rem,4vw,3rem);
}

.tz p {
  color: var(--mute);
  max-width: 36rem;
  margin: 1rem auto 2rem;
}

.sch {
  grid-template-columns: 1fr 1fr;
}

.sch img:first-child {
  grid-column: auto;
  grid-row: auto;
}

.sch img {
  aspect-ratio: 3/4;
}

.ct {
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 1.3rem;
  max-width: 760px;
  margin: 0 auto;
}

.ct a {
  background: var(--card);
  border: 1px solid var(--lav);
  border-radius: 28px;
  padding: 2rem 1.5rem;
  text-align: center;
  box-shadow: 0 12px 30px -20px rgba(58,16,82,.5);
  transition: transform .25s;
}

.ct a:hover {
  transform: translateY(-5px);
}

.ct .ic {
  width: 64px;
  height: 64px;
  border-radius: 22px;
  background: var(--g);
  display: grid;
  place-items: center;
  font-size: 1.7rem;
  margin: 0 auto 1rem;
}

.ct h3 {
  font-size: 1.25rem;
}

.ct p {
  margin: .3rem 0 0;
  color: var(--grape);
  font-weight: 600;
  word-break: break-word;
}

#gallery section {
  padding-top: 130px;
}

main[hidden] {
  display: none;
}

@media (max-width: 900px) {
  .ct {
    grid-template-columns: 1fr;
  }
}

.btn,
.fl button,
.ct a,
.why div {
  position: relative;
  overflow: hidden;
}

.rp {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,.6);
  pointer-events: none;
  opacity: 0;
  transform: scale(0);
  animation: rp .7s ease-out;
}

.ct .rp,
.why .rp,
.fl .rp {
  background: rgba(255,79,154,.35);
}

@keyframes rp {
  0% {
    opacity: .9;
    transform: scale(0);
  }
  100% {
    opacity: 0;
    transform: scale(1);
  }
}

.pop {
  animation: pop .5s cubic-bezier(.2,1.3,.4,1);
}

@keyframes pop {
  35% {
    transform: scale(.9);
  }
  70% {
    transform: scale(1.06);
  }
}

.logo.pop .lg {
  animation: spin .8s ease;
}

@keyframes spin {
  to {
    transform: rotate(360deg) scale(1.15);
  }
}

.badge.lgo.spin {
  animation: bs 1s cubic-bezier(.3,1.2,.5,1);
}

@keyframes bs {
  from {
    transform: rotate(-8deg);
  }
  to {
    transform: rotate(712deg);
  }
}

.cin {
  animation: cin .55s cubic-bezier(.2,1.2,.4,1) backwards;
}

@keyframes cin {
  from {
    opacity: 0;
    transform: scale(.8) translateY(24px);
  }
}

.vin {
  animation: vin .65s cubic-bezier(.2,.9,.3,1);
}

@keyframes vin {
  from {
    opacity: 0;
    transform: translateY(34px) scale(.98);
  }
}

.lb.on {
  animation: fd .3s;
}

.lb.on>div {
  animation: lbp .5s cubic-bezier(.2,1.4,.4,1);
}

@keyframes fd {
  from {
    opacity: 0;
  }
}

@keyframes lbp {
  from {
    opacity: 0;
    transform: scale(.7) rotate(-4deg);
  }
}

.links.on {
  animation: dd .35s ease;
}

@keyframes dd {
  from {
    opacity: 0;
    transform: translateY(-14px);
  }
}

.burger {
  transition: transform .35s;
}

.burger.pop {
  animation: none;
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
  .rv {
    opacity: 1;
    transform: none;
  }
  html {
    scroll-behavior: auto;
  }
}

:root {
  --bg: #fff0f7;
  --lav: #ffd6ea;
  --blush: #ffe3f1;
  --deep: #d6338a;
}

.hero {
  background: radial-gradient(50% 45% at 90% 8%,rgba(255,79,154,.45),transparent),radial-gradient(45% 45% at 0% 100%,rgba(176,92,240,.3),transparent),linear-gradient(160deg,#ffcfe5,#ffeaf4 50%,#f6defa);
}

.hero h1 {
  color: var(--plum);
}

.hero h1 span {
  background: linear-gradient(120deg,#ff4f9a,#d6338a 60%,#b43fd6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.tag {
  background: var(--pink);
  color: #fff;
}

.mq {
  background: linear-gradient(90deg,#ff4f9a,#d6338a 45%,#7b2cbf);
}

.mq span::after {
  color: #fff;
}

.sh h2,
.tz h2 {
  color: var(--deep);
}

.fl button {
  background: #ffd0e6;
  color: var(--plum);
}

.card {
  border: 2px solid #ffc4df;
}

.card .ov {
  background: var(--pink);
  color: #fff;
}

.band {
  background: linear-gradient(135deg,#ff4f9a,#c13a9b 55%,#7b2cbf);
}

.band li::before {
  color: #fff;
}

.tz {
  background: linear-gradient(135deg,#ffbfdc,#ffe1f0 60%,#f0d9ff);
}

#why {
  background: linear-gradient(180deg,transparent,#ffdcee 18%,#ffdcee 82%,transparent);
}

.why div,
.ct a {
  border: 2px solid #ffb3d4;
}

.ct p {
  color: var(--deep);
}

footer {
  background: linear-gradient(135deg,#7b2cbf,#c42f8a 70%,#ff4f9a);
}

footer .logo,
footer h3 {
  color: #fff;
}

header {
  border-bottom: 2px solid #ffc0dc;
}

.links a:hover {
  color: var(--pink);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #2d0b30;
    --lav: #5a1a55;
    --blush: #3d1040;
    --deep: #ff7ab8;
  }
  .hero {
    background: radial-gradient(50% 45% at 90% 8%,rgba(255,79,154,.5),transparent),linear-gradient(160deg,#4a1247,#2d0b30);
  }
  .hero h1 {
    color: #fff;
  }
  .tz {
    background: linear-gradient(135deg,#6a1a5e,#3d1040);
  }
  #why {
    background: #3d1040;
  }
  .card,
  .why div,
  .ct a {
    border-color: #7a2a6e;
  }
  .fl button {
    background: #5a1a55;
    color: #fff;
  }
}

.lg {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  box-shadow: 0 0 0 3px #fff,0 6px 16px -6px rgba(214,51,138,.7);
}

.lg.big {
  width: 96px;
  height: 96px;
  margin: 0 auto 1.2rem;
}

.badge.lgo {
  width: 132px;
  height: 132px;
  padding: 0;
  background: none;
  border: 5px solid #fff;
  object-fit: cover;
  transform: rotate(-8deg);
  box-shadow: 0 14px 30px -10px rgba(214,51,138,.8);
}

footer .lg {
  width: 56px;
  height: 56px;
  box-shadow: 0 0 0 3px rgba(255,255,255,.9);
}

.ct{justify-content:center}
.ct a{display:flex;flex-direction:column;align-items:center}
.ct .ic svg{display:block}

footer .wrap>div{text-align:center}
footer .wrap>div p{max-width:22rem;margin:.6rem auto 0}
footer .logo{justify-content:center}
footer h3{margin-top:0}

@media (min-width:901px){footer .wrap{grid-template-columns:repeat(3,1fr);align-items:start}
}
