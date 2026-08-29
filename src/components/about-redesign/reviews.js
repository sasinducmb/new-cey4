/*
 * Customer reviews shown on the About page.
 *
 * There is no reviews endpoint on the API, so this section is driven by
 * the list below. It ships empty on purpose: the names, dates and ratings
 * in the design belong to real people, and writing quotes for them here
 * would put words in their mouths. Paste the real review text in and the
 * section appears on the page by itself.
 *
 * Each entry takes the shape:
 *
 *   {
 *     id: "prasanna",
 *     name: "Prasanna Dalugoda",
 *     date: "21 Feb 2025",
 *     location: "Colombo, Sri Lanka",
 *     rating: 5,
 *     text: "…the customer's own words…",
 *     avatar: "/assets/img/about/reviews/prasanna.jpg", // optional
 *   }
 *
 * The seven reviewers in the design, ready to fill in:
 *
 *   Prasanna Dalugoda   · 21 Feb 2025   · Colombo, Sri Lanka
 *   Chathuranga Madushan· 11 Mar 2025   · Ahangama, Sri Lanka
 *   Sashindu Kavishka   · 12 Oct 2025   · Dehiwala, Sri Lanka
 *   Uditha Indunil      · 08 Oct 2025   · Kegalle, Sri Lanka
 *   Dilrukshan          · 15 Dec 2025   · Kandy, Sri Lanka
 *   Shanuka             · 10 Jan 2026
 *   Pavoshka            · 27 Apr 2026
 *
 * Without `avatar`, the card falls back to an initials tile.
 */
const reviews = [];

export default reviews;
