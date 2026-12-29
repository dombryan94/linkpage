// This is the only file you need to edit.
// Change the words between the quotes, save, and refresh the page.

const page = {
  name: "Alex Example",
  bio: "I make things and post about them.",

  // Put your photo in this folder and write its file name here.
  // Leave it as "" to show your first initial instead.
  photo: "",

  links: [
    { title: "My website", url: "https://example.com" },
    { title: "My latest video", url: "https://example.com/video" },

    // If you earn money from a link, add ad: true. It puts a clear "Ad" label on it.
    { title: "The camera I use", url: "https://example.com/camera", ad: true },

    { title: "Email me", url: "mailto:hello@example.com" },
  ],

  colours: {
    background: "#F9F0D0",
    text: "#1A1A1A",
    button: "#1A1A1A",
    buttonText: "#FFFFFF",
  },

  // Optional: count clicks for free with PostHog (posthog.com).
  // Paste your project API key (it starts with phc_). Leave as "" for no tracking.
  posthogKey: "",
  posthogHost: "https://us.i.posthog.com", // EU accounts: https://eu.i.posthog.com
};
