import "./style.css";
import { headline, tagline } from "./content";

declare const __BUILD_TIME__: string;

const app = document.querySelector<HTMLElement>("#app")!;
app.innerHTML = `
  <h1 id="headline"></h1>
  <p class="tagline"></p>
  <p class="meta">Built at <time id="built"></time></p>
`;
app.querySelector("#headline")!.textContent = headline;
app.querySelector(".tagline")!.textContent = tagline;
const built = app.querySelector<HTMLTimeElement>("#built")!;
built.dateTime = __BUILD_TIME__;
built.textContent = new Date(__BUILD_TIME__).toUTCString();
