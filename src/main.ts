import "./assets/main.css";
import { createApp } from "vue";
import App from "./App.vue";
import Welcome from "./components/Welcome.vue";
import About from "./components/About.vue";
import Project from "./components/Project.vue";
import Footer from "./components/Footer.vue";
import '@fortawesome/fontawesome-free/css/all.min.css'

const app = createApp(App);
app
  .component("Welcome", Welcome)
  .component("About", About)
  .component("Project", Project)
  .component("Footer", Footer);
app.mount("#app");
