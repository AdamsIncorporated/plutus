<script setup lang="ts">
const work = [
  { title: "Bond Sentiment (NLP)", text: "Turning written text about bonds into a sentiment signal." },
  { title: "Financial Data Cubes", text: "Multidimensional Snowflake databases built for visualizing finance data." },
  { title: "Budget vs. Actuals", text: "A React and Flask app that shows where spending differs from plan." },
  { title: "Debt Management", text: "A database and React/Rust web app for managing debt." },
];

const skills = [
  { area: "Data", items: "Python · Pandas · SciPy · Snowflake · SQL" },
  { area: "Finance", items: "Fixed Income · Derivatives · Municipal Debt · GASB" },
  { area: "Engineering", items: "React · Vue · Flask · Django · Rust · AWS · Docker" },
];
</script>

<template>
  <div class="resume-container">
    <section>
      <h2 class="section-title">Data Science × Finance</h2>
      <p>I turn financial data into decisions.</p>
    </section>

    <section>
      <h2 class="section-title">Selected Work</h2>
      <div v-for="w in work" :key="w.title" class="experience">
        <h3 class="job-title">{{ w.title }}</h3>
        <p class="role">{{ w.text }}</p>
      </div>
    </section>

    <section>
      <h2 class="section-title">Skills</h2>
      <ul class="list experience">
        <li v-for="s in skills" :key="s.area">
          <strong>{{ s.area }}:</strong> {{ s.items }}
        </li>
      </ul>
    </section>
  </div>
</template>