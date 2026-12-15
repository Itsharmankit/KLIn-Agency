// Placeholder brand details: replace with your own.
export const site = {
  name: "KLIN",
  email: "example@klin.com",
  // Your Cal.com / Calendly link. Empty falls back to email.
  bookingUrl: "",
  // Path to your showreel video (e.g. "/showreel.mp4" in /public). Empty shows the live KLIN reel.
  showreel: "",
};
export const bookHref = site.bookingUrl || `mailto:${site.email}?subject=Intro%20call`;
