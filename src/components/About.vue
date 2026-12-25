<script setup lang="ts">
const ticker = ["NLP", "TIME SERIES", "ALPHA HUNTING", "DATA WRANGLING", "FIXED INCOME", "ENGINEERING"];

const moves = [
  { icon: "🗣️", tag: "NLP", title: "I read between the lines", text: "Bonds have gossip. I build models that turn written text about them into a sentiment signal." },
  { icon: "📈", tag: "TIME SERIES", title: "I interrogate the timeline", text: "Every series has a story: trend, rhythm, and plenty of noise. I build models to tell them apart." },
  { icon: "🔎", tag: "ALPHA", title: "I go treasure hunting", text: "As an investor and researcher, I chase alpha. Hunch, test, try to break it, repeat." },
  { icon: "🛠️", tag: "ENGINEERING", title: "I wrestle data for fun", text: "Messy tables in, tidy pipelines out. Data manipulation is my idea of a good time." },
];

const builds = [
  { title: "Data Cubes", text: "Multidimensional Snowflake databases that let finance data be seen from every angle." },
  { title: "Budget vs. Actuals", text: "A React and Flask app that catches spending wandering off-plan." },
  { title: "Debt Wrangler", text: "A database plus a React/Rust web app that keeps debt on a short leash." },
];

const toolbox = [
  { area: "Spells", items: ["Python", "Pandas", "SciPy", "Snowflake", "SQL"] },
  { area: "Playground", items: ["Fixed Income", "Derivatives", "Municipal Debt", "GASB"] },
  { area: "Power tools", items: ["React", "Vue", "Flask", "Django", "Rust", "AWS", "Docker"] },
];
</script>

<template>
  <main class="desk">
    <div class="ticker" aria-hidden="true">
      <div class="tape">
        <span v-for="(t, i) in [...ticker, ...ticker, ...ticker, ...ticker]" :key="i">▲ {{ t }}</span>
      </div>
    </div>

    <header class="hero">
      <p class="prompt">&gt; whoami<span class="cursor">▌</span></p>
      <h1>I teach machines to sniff out <em>alpha</em>.</h1>
      <p>Model builder. Investor. Researcher. Incurable data tinkerer.</p>
      <svg class="spark" viewBox="0 0 300 60" aria-hidden="true">
        <polyline pathLength="1" points="0,48 30,40 55,46 85,28 110,36 140,22 170,31 200,14 230,24 265,10 300,4" />
      </svg>
    </header>

    <section>
      <h2>What I actually do</h2>
      <div class="grid">
        <article v-for="m in moves" :key="m.tag" class="card">
          <span class="tag">{{ m.icon }} {{ m.tag }}</span>
          <h3>{{ m.title }}</h3>
          <p>{{ m.text }}</p>
        </article>
      </div>
    </section>

    <section>
      <h2>Contraptions I've built</h2>
      <ul class="builds">
        <li v-for="b in builds" :key="b.title">
          <strong>{{ b.title }}</strong>
          <span>{{ b.text }}</span>
        </li>
      </ul>
    </section>

    <section>
      <h2>My toolbox</h2>
      <div v-for="group in toolbox" :key="group.area" class="shelf">
        <h3>{{ group.area }}</h3>
        <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
      </div>
    </section>

    <footer>Stay curious. Backtest everything.</footer>
  </main>
</template>

<style scoped>
.desk {
  --bg: #0b0f1a;
  --panel: #141b2d;
  --text: #e6edf7;
  --green: #3dffa2;
  --pink: #ff5fa2;
  --gold: #ffd166;
  max-width: 860px;
  margin: 0 auto;
  padding: 0 1.25rem 2rem;
  overflow: hidden;
  border-radius: 18px;
  color: var(--text);
  background:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px) 0 0 / 100% 28px,
    var(--bg);
  font-family: system-ui, sans-serif;
  line-height: 1.55;
}

.ticker {
  margin: 0 -1.25rem;
  padding: 0.45rem 0;
  overflow: hidden;
  white-space: nowrap;
  background: var(--green);
  color: var(--bg);
  font: 700 0.8rem ui-monospace, monospace;
}
.tape { display: inline-block; animation: scroll 30s linear infinite; }
.tape span { margin-right: 2.5rem; }

.hero { padding: 2.5rem 0 1rem; }
.prompt { color: var(--green); font-family: ui-monospace, monospace; }
.cursor { animation: blink 1s steps(1) infinite; }
h1 { margin: 0.25rem 0; font-size: clamp(2rem, 6vw, 3.4rem); line-height: 1.1; }
h1 em {
  background: linear-gradient(90deg, var(--green), var(--gold), var(--pink));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.spark { width: 100%; height: 70px; }
.spark polyline {
  fill: none;
  stroke: var(--green);
  stroke-width: 2.5;
  stroke-dasharray: 1;
  filter: drop-shadow(0 0 6px var(--green));
  animation: draw 2.5s ease-out both;
}

h2 {
  margin: 2.25rem 0 1rem;
  color: var(--gold);
  font: 700 1.1rem ui-monospace, monospace;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.1rem; }
.card {
  padding: 1.1rem;
  background: var(--panel);
  border: 2px solid var(--green);
  border-radius: 14px;
  box-shadow: 6px 6px 0 var(--pink);
  transform: rotate(-1deg);
  transition: transform 0.2s, box-shadow 0.2s;
}
.card:nth-child(even) { transform: rotate(1deg); }
.card:hover { transform: rotate(0) translateY(-5px); box-shadow: 9px 11px 0 var(--gold); }
.card h3 { margin: 0.5rem 0 0.25rem; }
.card p { margin: 0; }
.tag { color: var(--green); font: 700 0.75rem ui-monospace, monospace; }

.builds { padding: 0; list-style: none; }
.builds li {
  margin-bottom: 0.75rem;
  padding: 0.6rem 1rem;
  border-left: 5px solid var(--pink);
  background: var(--panel);
}
.builds strong { display: block; color: var(--pink); }

.shelf h3 { margin: 1rem 0 0.4rem; font-size: 0.95rem; }
.chip {
  display: inline-block;
  margin: 0 0.4rem 0.5rem 0;
  padding: 0.2rem 0.75rem;
  border: 1px dashed var(--gold);
  border-radius: 999px;
  font-size: 0.85rem;
}
.chip:hover { background: var(--gold); color: var(--bg); }

footer { margin-top: 2rem; text-align: center; color: var(--green); font-family: ui-monospace, monospace; }

@keyframes scroll { to { transform: translateX(-50%); } }
@keyframes blink { 50% { opacity: 0; } }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .tape, .cursor, .spark polyline { animation: none; }
  .card { transition: none; }
}
</style>