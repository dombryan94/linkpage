// Builds the page from links.js. You shouldn't need to change this file.

const el = (id) => document.getElementById(id);

document.title = page.name;
el("name").textContent = page.name;
el("bio").textContent = page.bio;

for (const [name, value] of Object.entries({
  "--background": page.colours.background,
  "--text": page.colours.text,
  "--button": page.colours.button,
  "--button-text": page.colours.buttonText,
})) {
  document.documentElement.style.setProperty(name, value);
}

if (page.photo) {
  const img = document.createElement("img");
  img.src = page.photo;
  img.alt = page.name;
  el("photo").append(img);
} else {
  el("photo").textContent = page.name.charAt(0);
  el("photo").setAttribute("aria-hidden", "true");
}

// Black or white, whichever is easier to read on a #RRGGBB colour.
function readableOn(colour) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(colour.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#FFFFFF";
}

function logoImage(file) {
  const img = document.createElement("img");
  img.className = file.endsWith(".svg") ? "logo line" : "logo";
  img.src = file;
  img.alt = "";
  return img;
}

for (const social of page.socials) {
  const a = document.createElement("a");
  a.href = social.url;
  a.setAttribute("aria-label", social.name);
  a.append(logoImage(social.logo));
  el("socials").append(a);
}

for (const link of page.links) {
  const a = document.createElement("a");
  a.href = link.url;
  if (link.colour) {
    a.style.setProperty("--button", link.colour);
    a.style.setProperty("--button-text", readableOn(link.colour));
  }
  if (link.logo) a.append(logoImage(link.logo));
  if (link.ad) {
    const label = document.createElement("span");
    label.className = "ad";
    label.textContent = "Ad";
    a.append(label, " ");
    a.rel = "sponsored";
    el("ad-note").hidden = false;
  }
  a.append(link.title);
  a.addEventListener("click", () => countClick(link));

  const item = document.createElement("li");
  item.append(a);
  el("links").append(item);
}

// Sends the event straight to PostHog, with no cookies and nothing saved on the visitor's device.
function countClick(link) {
  if (!page.posthogKey) return;
  fetch(page.posthogHost + "/i/v0/e/", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: page.posthogKey,
      event: "link clicked",
      distinct_id: crypto.randomUUID(),
      properties: { title: link.title, url: link.url, $process_person_profile: false },
    }),
  }).catch(() => {});
}
