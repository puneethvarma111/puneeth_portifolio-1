import mapsGuide from "../../public/blog/google-maps-react-react-native-swiftlyy-hrms.md?raw";

const cover = `${import.meta.env.BASE_URL}assets/blog/wfh-choose-location-ios.png`;

function readingMinutes(markdown) {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const posts = [
  {
    slug: "google-maps-react-react-native-swiftlyy-hrms",
    title: "Add Google Maps in React and React Native",
    description:
      "Ordered steps for a Google Map, a draggable pin, Places search, and current location in React and React Native.",
    date: "2026-12-15",
    minutes: readingMinutes(mapsGuide),
    markdown: mapsGuide,
    tags: ["React", "React Native", "Google Maps", "Places API"],
    cover,
    coverWidth: 1284,
    coverHeight: 2778,
    coverAlt:
      "iPhone screenshot of the Swiftlyy HRMS Choose WFH location screen: a search for Paradise, a map pin, the address Park Lane, Boiguda, Current location, and Confirm location.",
  },
];

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
