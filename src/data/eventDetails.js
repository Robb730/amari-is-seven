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
    { publicId: "photo-01_r1kbqp", orientation: "portrait" },
  { publicId: "photo-02_niibij", orientation: "portrait" },
  { publicId: "photo-03_mtutfy", orientation: "landscape" },
    { publicId: "photo-04_t3nac7", orientation: "portrait" },
    { publicId: "photo-05_jxmedf", orientation: "portrait" },
    { publicId: "photo-06_z3dahc", orientation: "portrait" },
    { publicId: "photo-07_z3uagh", orientation: "portrait" },
    { publicId: "photo-08_d2fjnq", orientation: "portrait" },
    { publicId: "photo-09_aslyex", orientation: "portrait" },
    { publicId: "photo-10_neqlmg", orientation: "portrait" },
    { publicId: "photo-11_eizpjz", orientation: "portrait" },
  ],
};
