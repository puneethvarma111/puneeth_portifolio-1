import mapsGuide from "../../public/blog/google-maps-react-react-native-swiftlyy-hrms.md?raw";

const cover = `${import.meta.env.BASE_URL}assets/blog/wfh-choose-location-iphone.png`;

function readingMinutes(markdown) {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const posts = [
  {
    slug: "google-maps-react-react-native-swiftlyy-hrms",
    title:
      "Google Maps integration in React and React Native: building location features for Swiftlyy HRMS",
    description:
      "A step-by-step guide to the Google Maps work-from-home pickers, Places autocomplete, and attendance punch locations on the Swiftlyy HRMS web admin and React Native app.",
    date: "2026-12-15",
    minutes: readingMinutes(mapsGuide),
    markdown: mapsGuide,
    tags: ["React", "React Native", "Google Maps", "Places API"],
    cover,
    coverWidth: 1200,
    coverHeight: 2470,
    coverAlt:
      "iPhone showing the Swiftlyy HRMS Choose WFH location sheet: Places suggestions for Adhayatma over a Google Map, coordinates 12.97160, 77.59460, Use current location, and Save address.",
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
