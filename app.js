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

for (const link of page.links) {
  const a = document.createElement("a");
  a.href = link.url;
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
