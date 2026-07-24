// ─────────────────────────────────────────────────────────────
// EDIT ME: this is the only file you should need to touch to
// update the party details. Everything else reads from here.
// ─────────────────────────────────────────────────────────────

export const eventDetails = {
  childName: "Amari",
  age: 7,

  // ISO date string, in the LOCAL timezone of the party.
  // Format: "YYYY-MM-DDTHH:MM:SS"
  dateISO: "2026-08-23T12:00:00+10:00",

  // Shown as formatted text under the countdown.
  displayDate: "Sunday, August 23, 2026",
  displayTime: "12:00 PM – 4:00 PM",

  venue: {
    name: "Klassic Knight",
    address: "Klassic Knight, 72A Maida Avenue, Sunshine North Vic 3020",
    // Paste a Google Maps share link here (Share > Copy Link)
    mapsUrl: "https://maps.app.goo.gl/tdChZDxKPcV8ySxM6",
  },

  rsvp: {
    // Swap this out once you know how RSVPs will be collected:
    // a Google Form link, a phone number, a messenger link, etc.
    url: "",
    contactName: "Amari's Mom",
    contactNumber: "0917-000-0000",
  },

  gallery: [
    { src: "/images/gallery/photo-01.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-02.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-03.webp", orientation: "landscape" },
    { src: "/images/gallery/photo-04.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-05.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-06.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-07.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-08.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-09.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-10.webp", orientation: "portrait" },
    { src: "/images/gallery/photo-11.webp", orientation: "portrait" },
  ],
};
