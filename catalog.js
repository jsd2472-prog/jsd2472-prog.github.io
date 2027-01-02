// Unified catalog for JSD CONCEPTS apps and all 11 released Wear OS 5/6 watch faces.
// Every watch face uses the matching brushed-titanium studio watch render from assets/.

const JSD_CATALOG = {
  apps: [
    {
      id: "wristwatch-tv",
      name: "Wristwatch TV",
      version: "v1.0.0",
      status: "Released",
      featured: true,
      image: "assets/app-wristwatch-tv.png",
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
      name: "JSD Apex Digital Butterfly",
      version: "v1.0.0",
      status: "New · Standalone",
      released: true,
      image: "assets/watch-apex-digital-butterfly.png",
      size: "754 KB APK",
      packageId: "com.watchface.apexdigitalbutterfly",
      sha256: "379542A495FBBF5B27FDF060B3B6F1A706E5CA008FB690731E52F8D53AB63965",
      description:
        "Standalone digital Wear OS 5/6 WFF v2 watch face featuring a vibrant amber butterfly centerpiece, full outer progress ring, oversized cyan digital time + AM/PM seconds, 6 customizable circular telemetry pods (Heart Rate, Steps, Calories, Rain %, Weather/Temp, and Alerts), 7 theme colors, 5 dial backgrounds, 5 time fonts, and Low-OPR OLED AOD.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdApexDigitalButterfly-WearOS6/releases/download/v1.0.0/ApexDigitalButterfly_wear_os.apk",
        companionApk:
          "https://github.com/jsd2472-prog/JsdApexDigitalButterfly-WearOS6/releases/download/v1.0.0/ApexDigitalButterfly_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/kEJmYyKxAf",
        releasePage:
          "https://github.com/jsd2472-prog/JsdApexDigitalButterfly-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Apex 45",
      version: "v1.0.0",
      status: "Apex Orange #8 (Final)",
      released: true,
      image: "assets/watch-apex-45.png",
      size: "742 KB APK",
      packageId: "jsd.watchface.apex45",
      sha256: "A5F5E5DB0ACBB001887730ECFDE2B916A8C7ECF63E603EFE1AB9E636458671F9",
      description:
        "The 8th and final watch face closing out the JSD Apex Orange Collection — dark honeycomb tactical WFF v2 dial with tapered 16-segment Steps & Battery arcs, bold digital time + AM/PM seconds, Rain %, UV Index, Alerts, Heart Rate, Battery %, live weather, and top JSD bezel medallion.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdApex45-WearOS6/releases/download/v1.0.0/JSDApex45_wear_os.apk",
        companionApk:
          "https://github.com/jsd2472-prog/JsdApex45-WearOS6/releases/download/v1.0.0/JSDApex45_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/KoesuADyhP",
        garminUrl: "https://apps.garmin.com/apps/1eb89ef5-0706-49a7-8994-7c42b7d098df",
        releasePage:
          "https://github.com/jsd2472-prog/JsdApex45-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Apex Carbon",
      version: "v1.0.1",
      status: "Released",
      released: true,
      image: "assets/watch-apex-carbon.png",
      size: "1.55 MB APK",
      packageId: "jsd.watchface.apexcarbon",
      sha256: "5B22844549A5D717018EAF85D8DF003EF6C9573CF4134A47D1CFC731ABB57BF8",
      description:
        "3K 2×2 diagonal twill carbon fiber WFF v2 dial woven with subtle Apex Orange (#FF6B00) micro-highlights, live fading luminous seconds comet trail (Smooth/1Hz/Off), 6 curated time fonts (Velocity Italic default + 5 more), white live weather icon + Hi/Lo, 4 transparent customizable telemetry slots over the carbon weave, bottom battery %, 8 themes, and interactive Android Companion Studio.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdApexCarbon-WearOS6/releases/download/v1.0.1/JsdApexCarbon_wear_os.apk",
        companionApk:
          "https://github.com/jsd2472-prog/JsdApexCarbon-WearOS6/releases/download/v1.0.1/JsdApexCarbon_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/ArEAxJhpaN",
        garminUrl: "https://apps.garmin.com/apps/5439ddda-143a-461b-919b-bfa69ecb687a",
        releasePage:
          "https://github.com/jsd2472-prog/JsdApexCarbon-WearOS6/releases/tag/v1.0.1"
      }
    },
    {
      name: "JSD Sovereign Amber",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-sovereign-amber.png",
      size: "2.34 MB APK",
      packageId: "jsd.watchface.sovereignamber",
      sha256: "514E45A2C5E367D64303A5FEDBFB6831F4F8858E384FBFF1C3927E14820CB32C",
      description:
        "Luxury horological analog WFF v2 dial featuring a 24K golden-thread bezel, live wrist-tilt gyro 'Smoke-in-Glass' refraction across 4 faceted jewel finishes, split 6h Weather Carousel & T+1/T°/T-1 rotary temp drum, 6 accent colors, 3 hand styles, and Low-OPR OLED AOD.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdSovereignAmber-WearOS6/releases/download/v1.0.0/JsdSovereignAmber_wear_os.apk",
        companionApk:
          "https://github.com/jsd2472-prog/JsdSovereignAmber-WearOS6/releases/download/v1.0.0/JsdSovereignAmber_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/rZ5ZfAbg29",
        garminUrl: "https://apps.garmin.com/apps/c4278ae7-b993-4d34-8e4e-c95369f9cefa",
        releasePage:
          "https://github.com/jsd2472-prog/JsdSovereignAmber-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Chrono Pulse",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-chrono-pulse.png",
      size: "1.05 MB APK",
      packageId: "jsd.watchface.chronopulse",
      sha256: "4FF43BBDA774B9A5309E5CF2217FBCE47CFEC6002ECA4ED167CA03CDA4092A15",
      description:
        "Yin-Yang hybrid analog-digital WFF v2 dial balancing porcelain ivory and deep obsidian halves with serif Roman numerals, symmetrical S-curve Battery & Steps meters, stacked 9h live weather, pulsing Apex Orange ECG heart rate, 4 dial finishes, 7 themes, and 4 hand styles.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/Chrono-pulse/releases/download/v1.0.0/JsdChronoPulse-1.0.0-release.apk",
        companionApk:
          "https://github.com/jsd2472-prog/Chrono-pulse/releases/download/v1.0.0/JsdChronoPulse_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/DPrD8e6S84",
        garminUrl: "https://apps.garmin.com/apps/19a40ab0-8d4f-4440-87d8-b0d367b078bb",
        releasePage:
          "https://github.com/jsd2472-prog/Chrono-pulse/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Monarch Apex",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-monarch-apex.png",
      size: "1.69 MB APK",
      packageId: "jsd.watchface.monarchapex",
      sha256: "C181ED6929C8EFFB28751530434AB377682D5766FE2CC512DB55A99C79CDE975",
      description:
        "Living botanical WFF v2 watch face pairing a purple-and-pink monarch butterfly over an Apex Orange sunflower with articulated hourly wing-flap animation, right-aligned 12/24h digital clock, live weather, Battery & Steps edge arcs, 4 botanical finishes, and 7 themes.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdMonarchApex-WearOS6/releases/download/v1.0.0/JsdMonarchApex_wear_os.apk",
        companionApk:
          "https://github.com/jsd2472-prog/JsdMonarchApex-WearOS6/releases/download/v1.0.0/JsdMonarchApex_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/oADLHuKwmV",
        garminUrl: "https://apps.garmin.com/apps/bb9c239b-4e91-43d4-8b45-3dab2d0b7661",
        releasePage:
          "https://github.com/jsd2472-prog/JsdMonarchApex-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Apex Compass",
      version: "v1.2.0",
      status: "Released",
      released: true,
      image: "assets/watch-apex-compass.png",
      size: "660 KB APK",
      packageId: "jsd.watchface.apexcompass",
      sha256: "01F4DDDD8B7E68B4D00895CB64FE1772FC5A52E7415F94AD2E76DEA1EC38FC55",
      description:
        "High-contrast tactical HUD WFF v2 dial with live 60fps wrist-tilt gyro compass bezel (3 layouts), orbiting seconds indicator dot, 4 curved corner telemetry arcs (Alerts, Steps, Battery, Rain), live weather & heart rate, 8 accent colors, and 5 bold military time fonts.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdApexCompass-WearOS6/releases/download/v1.2.0/JsdApexCompass-1.2.0-release.apk",
        companionApk:
          "https://github.com/jsd2472-prog/JsdApexCompass-WearOS6/releases/download/v1.2.0/JsdApexCompass_phone_companion.apk",
        facerUrl: "https://www.facer.io/watchface/0FD76B8Efl",
        garminUrl: "https://apps.garmin.com/apps/503c1eb7-86f8-4f03-806d-5fdcdede7223",
        releasePage:
          "https://github.com/jsd2472-prog/JsdApexCompass-WearOS6/releases/tag/v1.2.0"
      }
    },
    {
      name: "JSD StormCast",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-stormcast.png",
      size: "354 KB APK",
      packageId: "jsd.watchface.stormcast",
      sha256: "E4B5709F21C92EAA5222CAFCDC4130E370C4713D06629E31715D40C9F9608AF3",
      description:
        "Pure-OLED live weather & app-shortcut WFF v2 dial with 15 vibrant weather condition illustrations, daily Hi/Lo forecast range, 4 perimeter shortcut rings + top calendar slot, toggleable bottom battery arc, 8 accent colors (Apex Orange default), and 5 time fonts.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdStormCast-WearOS6/releases/download/v1.0.0/JsdStormCast-1.0.0-release.apk",
        driveApk:
          "https://drive.google.com/file/d/1uYEysSXSCpD5pQjs9nJ1IITW7uk7Mixg/view?usp=drivesdk",
        facerUrl: "https://www.facer.io/watchface/Nyxw9ZQDK7",
        garminUrl: "https://apps.garmin.com/apps/a8c21ba7-d1b2-4e58-a002-3e453ec47b7e",
        releasePage:
          "https://github.com/jsd2472-prog/JsdStormCast-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD CyberPod",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-cyberpod.png",
      size: "725 KB APK",
      packageId: "jsd.watchface.cyberpod",
      sha256: "AF2BDB0F027060F56FC736ADD269DC2E2619A2747E9C1A52958DB5EFBEFF8C61",
      description:
        "Motorsport 4-pod digital WFF v2 dial with oversized metallic time capsule, day & live seconds sub-dials, 4 customizable fairing telemetry pods (Weather, Battery, Steps, Heart Rate), 8 accent colors, 7 display fonts, 3 pod textures, and 4 capsule finishes.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdCyberPod-WearOS6/releases/download/v1.0.0/JsdCyberPod-1.0.0-release.apk",
        driveApk:
          "https://drive.google.com/file/d/1_E2xdteH1L0LPmVvH38HJR3cu3A9iVk5/view?usp=drivesdk",
        facerUrl: "https://www.facer.io/watchface/HHSjwXweU4",
        garminUrl: "https://apps.garmin.com/apps/fe986eb2-fd3a-4105-ad00-0f550706e658",
        releasePage:
          "https://github.com/jsd2472-prog/JsdCyberPod-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Tactical HUD",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-tactical-hud.png",
      size: "769 KB APK",
      packageId: "jsd.watchface.tacticalhud",
      sha256: "F971C04FA425D16C28ECF3A4B8663D6BB56A961EC55818527DDEC6AAD3542323",
      description:
        "Machined mechanical hybrid WFF v2 dial with 360° metallic Arabic numerals, mirrored dual bolted HUD panels (Heart Rate, Steps, Weather on left; Date, Digital Time, Battery on right — all 6 slots customizable), 8 accent colors, 4 chassis textures, and 4 hand styles.",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdTacticalHud-WearOS6/releases/download/v1.0.0/JsdTacticalHud-1.0.0-release.apk",
        driveApk:
          "https://drive.google.com/file/d/1BKu9If_Qpabba8mT2az4sEiPb4LHoX9y/view?usp=drivesdk",
        facerUrl: "https://www.facer.io/watchface/7fCBr8OxF8",
        garminUrl: "https://apps.garmin.com/apps/081f5b30-3687-457d-aac2-592353e08fe8",
        releasePage:
          "https://github.com/jsd2472-prog/JsdTacticalHud-WearOS6/releases/tag/v1.0.0"
      }
    },
    {
      name: "JSD Apex Orange",
      version: "v1.0.0",
      status: "Released",
      released: true,
      image: "assets/watch-apex-orange.png",
      size: "262 KB APK",
      packageId: "jsd.watchface.apexorange",
      sha256: "F0B3D1D8159CF1C74579098E39DD24B77BD059EAB8B4577C161595B63BBF241F",
      description:
        "The flagship JSD CONCEPTS hybrid analog + digital WFF v2 dial with signature Apex Orange (#FF6B00) default theme + 6 colors, 4 dial backgrounds, 4 bezel styles, 5 hand styles, and 5 customizable complications (Steps arc, Battery arc, Weather, Heart Rate, Alerts).",
      links: {
        githubApk:
          "https://github.com/jsd2472-prog/JsdApex-WearOS6/releases/download/v1.0.0/JsdApex-1.0.0-release.apk",
        driveApk:
          "https://drive.google.com/file/d/15_2FB4_8xlMctZ92s1Yrp0oY2mg7nxa_/view?usp=drivesdk",
        facerUrl: "https://www.facer.io/watchface/l2IF2kImSU",
        garminUrl: "https://apps.garmin.com/apps/af4c6f04-b79e-4751-9cfb-b34402f4b21a",
        releasePage:
          "https://github.com/jsd2472-prog/JsdApex-WearOS6/releases/tag/v1.0.0"
      }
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
          <img src="${app.image}" alt="${app.name} Wear OS watch preview" />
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
    .map((face) => {
      const actions = [];
      if (face.links.githubApk) {
        actions.push(`<a class="btn btn-primary" href="${face.links.githubApk}">Watch APK</a>`);
      }
      if (face.links.companionApk) {
        actions.push(`<a class="btn btn-secondary" href="${face.links.companionApk}">Phone APK</a>`);
      }
      if (face.links.driveApk) {
        actions.push(`<a class="btn btn-secondary" href="${face.links.driveApk}" target="_blank" rel="noopener">Drive</a>`);
      }
      if (face.links.facerUrl) {
        const cls = actions.length === 0 ? "btn btn-primary" : "btn btn-secondary";
        actions.push(`<a class="${cls}" href="${face.links.facerUrl}" target="_blank" rel="noopener">Facer ↗</a>`);
      }
      if (face.links.garminUrl) {
        actions.push(`<a class="btn btn-secondary" href="${face.links.garminUrl}" target="_blank" rel="noopener">Garmin ↗</a>`);
      }
      if (face.links.releasePage) {
        actions.push(`<a class="btn btn-secondary" href="${face.links.releasePage}" target="_blank" rel="noopener">Notes</a>`);
      }

      return `
        <article class="face-card released">
          <img class="face-preview-img" src="${face.image}" alt="${face.name} Wear OS watch preview" />
          <span class="badge live">${face.status} • ${face.version} • ${face.size}</span>
          <h3>${face.name}</h3>
          <p>${face.description}</p>
          <div class="face-actions">
            ${actions.join("")}
          </div>
          <div class="meta-line">${face.packageId}</div>
        </article>
      `;
    })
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
