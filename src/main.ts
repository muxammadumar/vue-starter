import { createApp } from "vue";

import App from "./App.vue";
import router from "./router";
import { i18n } from "./i18n";

// IMPORTANT: Keep these imports right before createApp()
import "./style/main.scss";
import "./style/tailwind/main.css";
import "@/style/element/theme.scss";
import "@/style/element/components.scss";

createApp(App).use(router).use(i18n).mount("#app");
