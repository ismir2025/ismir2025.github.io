// The site's top-level menu as one dated list.
//
// Each group is a top-level menu entry. It is shown in the top-level menu on
// the days covered by one of its windows, ordered by the window's rank
// (rank 1 comes first after Home; equal ranks keep the order of this list).
// On other days the group is listed under About, so its pages stay reachable.
// Window dates are milestone names from MILESTONES or ISO dates (YYYY-MM-DD),
// both inclusive and read in Korea Standard Time; a missing end means open-ended.
// If a milestone moves (a deadline is extended, for example), change it here once.
//
// Items link either to a route name ("to") or to an external address ("href").
// A group with "href" and no items is a single link.

export const MILESTONES = {
  launch: "2024-11-01", // first public calls
  notification: "2025-06-06", // paper acceptance notifications
  virtualPlatform: "2025-09-18", // virtual platform opens, three days before the conference
  conferenceEnd: "2025-09-26", // last day, including the satellite events after the main conference
  afterConference: "2025-09-27", // first day after the conference
};

export const MENU = [
  {
    key: "program",
    lines: ["Program"],
    windows: [{ start: "notification", rank: 1 }],
    items: [
      { label: "Program", to: "program-overview" },
      { label: "Detailed Schedule", to: "program-detailed-schedule" },
      { label: "Keynote", to: "program-keynote" },
      { label: "Accepted Papers", to: "program-accepted-papers" },
      { label: "Tutorials", to: "program-tutorials" },
      { label: "Special Session", to: "program-special-session" },
      { label: "Music", to: "program-music" },
      { label: "K-Culture Night", to: "program-kculture-night" },
      { label: "Banquet and Jam Session", to: "program-banquet-and-jam-session" },
      { label: "BARAJI Concert", to: "program-baraji-concert" },
      { label: "RenCon", to: "program-rencon" },
    ],
  },
  {
    key: "virtual-platform",
    lines: ["Virtual", "Platform"],
    windows: [{ start: "virtualPlatform", rank: 2 }],
    href: "https://ismir2025program.ismir.net/",
  },
  {
    key: "author-info",
    lines: ["Author and Presenter", "Information"],
    windows: [{ start: "2025-02-09", end: "conferenceEnd", rank: 3 }],
    items: [
      { label: "Author Guidelines", to: "author-guidelines" },
      { label: "Presenter Guidelines", to: "presenter-guidelines" },
    ],
  },
  {
    key: "calls",
    lines: ["Calls"],
    windows: [
      { start: "launch", end: "2025-06-05", rank: 1 },
      { start: "notification", end: "conferenceEnd", rank: 4 },
    ],
    items: [
      { label: "Call For Papers", to: "call-for-papers" },
      { label: "Call For Tutorials", to: "call-for-tutorials" },
      { label: "Call For Music", to: "call-for-music" },
      { label: "Call For Late-Breaking Demo", to: "call-for-late-breaking-demo" },
      { label: "Call for MIREX", href: "https://www.music-ir.org/mirex/wiki/MIREX_HOME" },
      { label: "Call For Volunteers", to: "call-for-volunteers" },
    ],
  },
  {
    key: "attend",
    lines: ["Attend"],
    // Registration reached the menu on 2025-04-05 and became part of Attend on 2025-06-03.
    windows: [{ start: "2025-04-05", end: "conferenceEnd", rank: 5 }],
    items: [
      { label: "Registration", to: "attend-registration" },
      { label: "Financial Support", to: "attend-financial-support" },
      { label: "Accommodation", to: "attend-accommodation" },
      { label: "Visa & Entry Guide", to: "attend-visa-guide" },
      { label: "Code of Conduct", to: "attend-code-of-conduct" },
      { label: "Venue", to: "attend-venue" },
      { label: "Airport to/from Daejeon", to: "attend-airport-to-daejeon" },
      { label: "Local Transportation in Daejeon", to: "attend-local-transportation" },
      { label: "Campus Map", to: "attend-campus-map" },
    ],
  },
  {
    key: "sponsors",
    lines: ["Sponsors"],
    windows: [
      { start: "2025-04-19", end: "conferenceEnd", rank: 6 },
      { start: "afterConference", rank: 4 },
    ],
    items: [
      { label: "Sponsorship Opportunities", to: "sponsor-opportunities" },
      { label: "Meet the Sponsors", to: "sponsor-meet" },
    ],
  },
  {
    key: "diversity",
    lines: ["Diversity and", "Inclusion"],
    windows: [
      { start: "launch", end: "conferenceEnd", rank: 7 },
      { start: "afterConference", rank: 5 },
    ],
    items: [
      { label: "Mentoring", to: "diversity-mentoring" },
      { label: "Newcomer Squad", to: "diversity-newcomer-squad" },
    ],
  },
  {
    key: "satellite",
    lines: ["Satellite", "Events"],
    windows: [
      { start: "2025-03-05", end: "conferenceEnd", rank: 8 },
      { start: "afterConference", rank: 3 },
    ],
    items: [
      { label: "HCMIR", to: "satellite-hcmir" },
      { label: "DLfM", to: "satellite-dlfm" },
      { label: "LLM4MA", to: "satellite-llm4ma" },
    ],
  },
];

// About is always the last top-level entry. Its own pages come first, then the
// groups that are outside their windows on the current day.
export const ABOUT = {
  key: "about",
  lines: ["About"],
  items: [
    { label: "Organizing Committee", to: "about-organizing-committee" },
    { label: "Volunteers", to: "about-volunteers" },
    { label: "ISMIR 2025 Logo", to: "about-logo" },
  ],
};
