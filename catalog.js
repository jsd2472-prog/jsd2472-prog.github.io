// Easy-to-edit catalog for JSD CONCEPTS apps and watch faces.
// Add new entries to APPS or WATCH_FACES whenever you publish a new build!

const JSD_CATALOG = {
  apps: [
    {
      id: "wristwatch-tv",
      name: "Wristwatch TV",
      version: "v1.0.0",
      status: "Released",
      featured: true,
      image: "jsd-emblem.jpg",
      tagline:
        "Standalone Live TV & IPTV player designed specifically for Galaxy Watch 5 Pro and Wear OS 6 (API 30–36).",
      compatibility: "Wear OS 3.5 – 6 • Standalone",
      size: "9.30 MB APK",
      packageId: "jsd.wristwatchtv",
      sha256: "211A697DB3E574B0C740BDAA8EEA844893E518EA1E2E5FA5EB2598F4D3D0C0A2",
      features: [
        "Material 3 Expressive UI",
        "Media3 ExoPlayer (HLS & DASH)",
        "Auto-Reconnect on Wi-Fi / LTE",
        "Rotary Bezel Volume",
        "Closed Captions & Audio-Only",
        "Voice Commands & Sleep Timer",
        "Quick Tile & Watch Complication",
        "M3U Playlists & XMLTV EPG"
      ],
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/WristwatchTV-WearOS6/releases/download/v1.0.0/WristwatchTV-1.0.0-release.apk",
        driveApk:
          "https://drive.google.com/file/d/1sogX07Dx83cqZF-ck4wAmA-hYMmWmpo7/view?usp=drivesdk",
        releasePage:
          "https://github.com/jsd2472-prog/WristwatchTV-WearOS6/releases/tag/v1.0.0"
      }
    }
  ],

  watchFaces: [
    {
      name: "JSD Apex Orange",
      status: "Coming Soon",
      previewTime: "10:09",
      previewSub: "SAT 06 • 94%",
      description:
        "High-contrast OLED analog/digital hybrid with luminous orange accents, battery arc, and 3 customizable complication slots."
    },
    {
      name: "Telemetry Pulse",
      status: "Coming Soon",
      previewTime: "22:45",
      previewSub: "72 BPM • 8.4K",
      description:
        "Clean fitness & media telemetry watch face engineered for ultra-low ambient power draw on Galaxy Watch displays."
    },
    {
      name: "Minimal Chrono",
      status: "Coming Soon",
      previewTime: "08:30",
      previewSub: "JSD CONCEPTS",
      description:
        "Sleek minimalist chronograph inspired by our circular orange monogram with smooth always-on ambient styling."
    }
  ]
};

function renderApps() {
  const container = document.getElementById("apps-container");
  if (!container) return;

  container.innerHTML = JSD_CATALOG.apps
    .map(
      (app) => `
      <article class="app-card ${app.featured ? "featured" : ""}">
        <div class="app-art">
          <img src="${app.image}" alt="${app.name} artwork" />
          <span class="badge">${app.size}</span>
        </div>
        <div class="app-body">
          <div class="badge-row">
            <span class="badge live">${app.status} • ${app.version}</span>
            <span class="badge">${app.compatibility}</span>
          </div>
          <h3>${app.name}</h3>
          <p>${app.tagline}</p>
          <ul class="feature-list">
            ${app.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
          <div class="btn-row">
            <a class="btn btn-primary" href="${app.links.githubApk}">Download APK (GitHub)</a>
            <a class="btn btn-secondary" href="${app.links.driveApk}" target="_blank" rel="noopener">Google Drive Mirror</a>
            <a class="btn btn-secondary" href="${app.links.releasePage}" target="_blank" rel="noopener">Release Notes</a>
          </div>
          <div class="meta-line">
            Package: ${app.packageId} &nbsp;|&nbsp; SHA-256: ${app.sha256}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderWatchFaces() {
  const container = document.getElementById("faces-container");
  if (!container) return;

  container.innerHTML = JSD_CATALOG.watchFaces
    .map(
      (face) => `
      <article class="face-card">
        <div class="watch-dial" aria-hidden="true">
          <span class="dial-time">${face.previewTime}</span>
          <span class="dial-sub">${face.previewSub}</span>
        </div>
        <span class="badge soon">${face.status}</span>
        <h3>${face.name}</h3>
        <p>${face.description}</p>
      </article>
    `
    )
    .join("");
}

function wireCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        btn.textContent = "Select & Copy";
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderApps();
  renderWatchFaces();
  wireCopyButtons();
});
