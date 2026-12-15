import{j as a,r as f}from"./drei-CmmP4Knl.js";import{m as v}from"./proxy-BRJPrdnl.js";import"./three-Tf6ExmAY.js";function S(e){return m(e).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"section"}function m(e){return e.replace(/`([^`]+)`/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1")}function k(e,n){const o=e.get(n)??0;return e.set(n,o+1),o===0?n:`${n}-${o+1}`}function j(e){const n=[],o=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;let i=0;for(const t of e.matchAll(o)){t.index>i&&n.push({type:"text",text:e.slice(i,t.index)});const s=t[0];if(s.startsWith("`"))n.push({type:"code",text:s.slice(1,-1)});else if(s.startsWith("**"))n.push({type:"strong",text:s.slice(2,-2)});else{const r=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(s);n.push({type:"link",text:r[1],href:r[2]})}i=t.index+s.length}return i<e.length&&n.push({type:"text",text:e.slice(i)}),n}function M(e){const n=e.replace(/\r\n/g,`
`).split(`
`),o=[],i=new Map;let t=0;for(;t<n.length;){const s=n[t];if(s.trim()===""){t+=1;continue}if(s.startsWith("```")){const l=s.slice(3).trim(),p=[];for(t+=1;t<n.length&&!n[t].startsWith("```");)p.push(n[t]),t+=1;t<n.length&&(t+=1),o.push({type:"code",lang:l,value:p.join(`
`)});continue}const r=/^(#{1,3})\s+(.+)$/.exec(s);if(r){const l=r[1].length,p=r[2].trim();o.push({type:"heading",level:l,text:p,id:k(i,S(p))}),t+=1;continue}const d=/^!\[([^\]]*)\]\(([^)]+)\)$/.exec(s.trim());if(d){o.push({type:"image",alt:d[1],src:d[2]}),t+=1;continue}if(/^[-*]\s+/.test(s)){const l=[];for(;t<n.length&&/^[-*]\s+/.test(n[t]);)l.push(n[t].replace(/^[-*]\s+/,"")),t+=1;o.push({type:"list",ordered:!1,items:l});continue}if(/^\d+\.\s+/.test(s)){const l=[];for(;t<n.length&&/^\d+\.\s+/.test(n[t]);)l.push(n[t].replace(/^\d+\.\s+/,"")),t+=1;o.push({type:"list",ordered:!0,items:l});continue}const c=[];for(;t<n.length&&n[t].trim()!==""&&!n[t].startsWith("```")&&!/^#{1,3}\s+/.test(n[t])&&!/^[-*]\s+/.test(n[t])&&!/^\d+\.\s+/.test(n[t])&&!/^!\[/.test(n[t].trim());)c.push(n[t].trim()),t+=1;o.push({type:"paragraph",text:c.join(" ")})}return o}function O(e){const n=[];for(const o of e)if(!(o.type!=="heading"||o.level===1)){if(o.level===2||n.length===0){n.push({...o,children:[]});continue}n[n.length-1].children.push(o)}return n}function I(e){return/^https?:\/\//i.test(e)||e.startsWith("#")||e.startsWith("/")?e:"#"}function u({text:e}){return j(e).map((n,o)=>{if(n.type==="code")return a.jsx("code",{children:n.text},o);if(n.type==="strong")return a.jsx("strong",{children:n.text},o);if(n.type==="link"){const i=I(n.href),t=/^https?:\/\//i.test(i);return a.jsx("a",{href:i,...t?{target:"_blank",rel:"noreferrer"}:{},children:n.text},o)}return a.jsx("span",{children:n.text},o)})}function E(e){return e.includes("wfh-choose-location")?"/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png":e}const _=({source:e,slug:n})=>{const o=M(e),i=O(o);return a.jsxs(a.Fragment,{children:[a.jsxs("nav",{className:"blog-toc","aria-label":"Contents",children:[a.jsx("p",{children:"Contents"}),a.jsx("ol",{children:i.map(t=>a.jsxs("li",{children:[a.jsx("a",{href:`#/blog/${n}/${t.id}`,children:m(t.text)}),t.children.length>0&&a.jsx("ol",{children:t.children.map(s=>a.jsx("li",{children:a.jsx("a",{href:`#/blog/${n}/${s.id}`,children:m(s.text)})},s.id))})]},t.id))})]}),o.map((t,s)=>{if(t.type==="heading"&&t.level===1)return null;if(t.type==="heading"){const r=t.level===2?"h2":"h3";return a.jsx(r,{id:t.id,children:a.jsx(u,{text:t.text})},t.id)}if(t.type==="paragraph")return a.jsx("p",{children:a.jsx(u,{text:t.text})},s);if(t.type==="list"){const r=t.ordered?"ol":"ul";return a.jsx(r,{children:t.items.map((d,c)=>a.jsx("li",{children:a.jsx(u,{text:d})},c))},s)}return t.type==="code"?a.jsx("pre",{tabIndex:0,"aria-label":t.lang?`${t.lang} sample`:"Code sample",children:a.jsx("code",{children:t.value})},s):t.type==="image"?a.jsx("figure",{children:a.jsx("img",{src:E(t.src),alt:t.alt,width:1284,height:2778,loading:"lazy",className:"blog-shot"})},s):null})]})},N="https://puneethvarma111.github.io";function R(e){return`${N}/puneeth_portifolio-1/blog/${e}.md`}function T(e){return`/puneeth_portifolio-1/blog/${e}.md`}function C(e){return`Read ${R(e)} and answer questions about it.`}function L(e,n){return`${e}${encodeURIComponent(C(n))}`}async function G(e){try{await navigator.clipboard.writeText(e);return}catch{const n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="0",n.style.left="-9999px",document.body.appendChild(n),n.select();const o=document.execCommand("copy");if(n.remove(),!o)throw new Error("copy failed")}}const U=[{name:"ChatGPT",href:"https://chatgpt.com/?q="},{name:"Claude",href:"https://claude.ai/new?q="},{name:"Perplexity",href:"https://www.perplexity.ai/search?q="}],D=({markdown:e,slug:n})=>{const[o,i]=f.useState(""),t=async()=>{try{await G(e),i("Copied")}catch{i("Copy failed")}window.setTimeout(()=>i(""),2e3)};return a.jsxs("div",{className:"mt-6 flex flex-wrap gap-2",children:[a.jsxs("button",{type:"button",className:"blog-action",onClick:t,"aria-label":"Copy as Markdown",children:[a.jsx("img",{src:`/puneeth_portifolio-1/assets/${o==="Copied"?"copy-done.svg":"copy.svg"}`,alt:"",className:"h-4 w-4"}),o||"Copy page"]}),a.jsx("a",{className:"blog-action",href:T(n),target:"_blank",rel:"noreferrer",children:"View as Markdown"}),U.map(s=>a.jsxs("a",{className:"blog-action",href:L(s.href,n),target:"_blank",rel:"noreferrer",children:["Open in ",s.name]},s.name)),a.jsx("span",{className:"sr-only","aria-live":"polite",children:o})]})},w=`# Add Google Maps in React and React Native

These are the steps for adding a Google Map in a React web app and in a React Native app. You get a map, a pin you can drop and drag, a Places search box, and a current-location button.

The samples are illustrations you can adapt. Every key is the placeholder \`YOUR_GOOGLE_MAPS_API_KEY\`. There is no real key in this page.

The screen below is Choose WFH location on iPhone, from Swiftlyy, an HRMS SaaS platform. The selected place is shown by its address name, Park Lane, Boiguda.

![iPhone screenshot of the Swiftlyy HRMS Choose WFH location screen, with a search for Paradise, a map pin, and the address Park Lane, Boiguda.](https://puneethvarma111.github.io/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png)

The screen in the screenshot is the iPhone picker. A search for Paradise, the map pin, and the selected address Park Lane, Boiguda sit above Current location and Confirm location.

## 1. Install the web packages

On the web, load Google Maps with \`@googlemaps/js-api-loader\` version 2. That package injects the Maps script for you.

\`\`\`bash
npm install @googlemaps/js-api-loader@2
\`\`\`

## 2. Add the web API key

The browser reads the key from \`VITE_GOOGLE_MAPS_API_KEY\`. Vite only exposes variables that start with \`VITE_\`. Put the placeholder in \`.env\` and keep that file out of git.

\`\`\`bash
VITE_GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
\`\`\`

If the variable is missing, show the text "Map unavailable" and skip the script. An empty key still loads a broken map.

## 3. Turn on the web APIs

In Google Cloud, enable the Maps JavaScript API and Places API (New) for this key. Restrict the key to those APIs and to your site. A key that is restricted to the wrong API loads a blank map while search may still fail, or the other way around.

## 4. Load each Maps library once

Call \`setOptions\` once, with language \`en-IN\` and region \`IN\`. Then call \`importLibrary\` for \`maps\`, \`places\`, and \`geocoding\`. Save the promise the first time a library is asked for, and return that same promise after that.

Lazy-load the screen that contains the map with \`React.lazy\`, so the Maps script is not in the first bundle.

\`\`\`jsx
import { lazy, Suspense } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

const pending = new Map();
let optionsSet = false;

export function loadMapsLibrary(name) {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!key) return Promise.reject(new Error("Map unavailable"));
  if (!optionsSet) {
    setOptions({ key, language: "en-IN", region: "IN" });
    optionsSet = true;
  }
  if (!pending.has(name)) pending.set(name, importLibrary(name));
  return pending.get(name);
}

const PlacePicker = lazy(() => import("./PlacePicker"));

export function MapSlot() {
  if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
    return <p role="status">Map unavailable</p>;
  }
  return (
    <Suspense fallback={<p>Loading map…</p>}>
      <PlacePicker />
    </Suspense>
  );
}
\`\`\`

## 5. Render the map

Give the map a real element with a height. Google Maps paints nothing, or a grey box, when the element has no size.

\`\`\`jsx
import { useEffect, useRef } from "react";
import { loadMapsLibrary } from "./mapsLoader";

export function PlacePicker() {
  const nodeRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    loadMapsLibrary("maps").then(({ Map }) => {
      if (cancelled || !nodeRef.current) return;
      mapRef.current = new Map(nodeRef.current, {
        center: { lat: 17.4399, lng: 78.4983 },
        zoom: 14,
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return <div ref={nodeRef} style={{ height: 480 }} />;
}
\`\`\`

The centre in that sample is only a starting camera. Search bias is a separate step.

## 6. Drop a pin and drag it

A click on the map creates one marker. Dragging that marker updates the same marker. Keep a single marker reference so a second click moves the pin instead of stacking markers.

\`\`\`jsx
function attachPin(map, Marker, onMove) {
  let marker = null;
  map.addListener("click", (event) => {
    const position = event.latLng;
    if (!marker) {
      marker = new Marker({ map, position, draggable: true });
      marker.addListener("dragend", () => onMove(marker.getPosition()));
    } else {
      marker.setPosition(position);
    }
    onMove(position);
  });
}
\`\`\`

## 7. Read the current location in the browser

The Current location button asks the browser for one fix. Use high accuracy, a 10 second timeout, and no cached position. Tell the person which of the three failures happened: permission denied, position unavailable, or timeout.

\`\`\`js
export function readBrowserLocation() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10_000,
      maximumAge: 0,
    });
  });
}

export function locationErrorText(error) {
  if (error.code === error.PERMISSION_DENIED) return "Location permission was denied.";
  if (error.code === error.POSITION_UNAVAILABLE) return "Location is unavailable.";
  if (error.code === error.TIMEOUT) return "The location request timed out.";
  return "Location failed.";
}
\`\`\`

On success, pan the map to that point and run the same pin function from step 6.

## 8. Search with Places on the web

Use the new Places API: \`AutocompleteSuggestion.fetchAutocompleteSuggestions\`, then \`Place.fetchFields\` for \`location\` and \`addressComponents\`.

Use these rules so the field stays cheap and the list stays current:

1. Limit results to India with \`includedRegionCodes: ["in"]\`.
2. Bias results to the area the map is showing. If the map has no bounds yet, use a 50 km circle (50000 metres) around the centre.
3. Wait 375 ms after the last keystroke, and ignore queries shorter than 2 characters.
4. Pass one session token through the typing and the final details call, so they count as one session.
5. Ignore a response that is older than a newer keystroke.
6. Cache suggestions for 60 seconds. Key the cache by the query and a rounded map centre. Cache a resolved place by its place id.

\`\`\`js
const suggestionCache = new Map();
let requestSerial = 0;

export function debounce(fn, wait = 375) {
  let timer = 0;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

export async function searchWebPlaces(query, { map, sessionToken }) {
  const serial = ++requestSerial;
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const centre = map.getCenter();
  const cacheKey = \`\${trimmed.toLowerCase()}|\${centre.lat().toFixed(2)}|\${centre.lng().toFixed(2)}\`;
  const cached = suggestionCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const bounds = map.getBounds();
  const locationBias = bounds ?? { center: centre, radius: 50_000 };
  const { AutocompleteSuggestion } = await loadMapsLibrary("places");
  const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
    input: trimmed,
    sessionToken,
    includedRegionCodes: ["in"],
    locationBias,
  });
  if (serial !== requestSerial) return [];
  suggestionCache.set(cacheKey, { value: suggestions, expiresAt: Date.now() + 60_000 });
  return suggestions;
}

export async function readPlace(suggestion) {
  const place = suggestion.placePrediction.toPlace();
  await place.fetchFields({ fields: ["location", "addressComponents"] });
  return place;
}
\`\`\`

Create the session token when the person focuses the box, and create a new one after they pick a place.

## 9. Show the selection as an address name

Move the pin to \`place.location\`. The text you show is an address name built from the address components, in the same style as Park Lane, Boiguda. Do not print the raw position as the label.

\`\`\`js
const PARTS = {
  route: "street",
  sublocality_level_1: "area",
  locality: "city",
};

export function addressLabel(components) {
  const found = {};
  for (const component of components ?? []) {
    for (const type of component.types) {
      if (PARTS[type]) found[PARTS[type]] = component.longText ?? component.long_name;
    }
  }
  return [found.street, found.area].filter(Boolean).join(", ");
}
\`\`\`

For the pin in the screenshot, that label is Park Lane, Boiguda.

## 10. Let the keyboard drive the suggestions

Arrow Down and Arrow Up move the active row. Enter selects it. Escape closes the list. Keep \`aria-activedescendant\` on the input so the highlighted row and the keyboard stay together.

\`\`\`jsx
function onSearchKeyDown(event, { items, active, setActive, onPick, close }) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setActive((index) => Math.min(items.length - 1, index + 1));
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    setActive((index) => Math.max(0, index - 1));
  } else if (event.key === "Enter" && active >= 0) {
    event.preventDefault();
    onPick(items[active]);
  } else if (event.key === "Escape") {
    close();
  }
}
\`\`\`

## 11. Fix grey tiles inside a dialog

If the map is created while its container has no size, the tiles stay grey after the dialog opens. Watch the container with a \`ResizeObserver\` and trigger a Maps resize when the size changes.

\`\`\`js
export function watchMapSize(container, map) {
  const observer = new ResizeObserver(() => {
    google.maps.event.trigger(map, "resize");
  });
  observer.observe(container);
  return () => observer.disconnect();
}
\`\`\`

## 12. Install the React Native packages

Use \`react-native-maps\` with the Google provider on Android and iOS, and \`@react-native-community/geolocation\` for the device location.

\`\`\`bash
npm install react-native-maps @react-native-community/geolocation
\`\`\`

Enable the Maps SDK for Android, the Maps SDK for iOS, and Places API (New). Restrict each native key to the SDK that uses it.

## 13. Configure Android

Declare fine and coarse location, and pass the Maps SDK key in the manifest. The app asks for fine location first and then coarse, at runtime. The manifest still has to list both.

\`\`\`xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
  <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />

  <application>
    <meta-data
      android:name="com.google.android.geo.API_KEY"
      android:value="YOUR_GOOGLE_MAPS_API_KEY" />
  </application>
</manifest>
\`\`\`

## 14. Configure iOS

Pass the key to the Maps SDK in \`AppDelegate\` before any map is created. Use the call that matches the language of that file.

\`\`\`objc
#import <GoogleMaps/GoogleMaps.h>

- (BOOL)application:(UIApplication *)application
    didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  [GMSServices provideAPIKey:@"YOUR_GOOGLE_MAPS_API_KEY"];
  return YES;
}
\`\`\`

\`\`\`swift
import GoogleMaps

func application(
  _ application: UIApplication,
  didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
) -> Bool {
  GMSServices.provideAPIKey("YOUR_GOOGLE_MAPS_API_KEY")
  return true
}
\`\`\`

iOS location is when-in-use. Put the purpose sentence in Info.plist.

\`\`\`xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>YOUR_WHEN_IN_USE_PURPOSE</string>
\`\`\`

## 15. Render the React Native map

Set \`provider\` to \`PROVIDER_GOOGLE\` on both platforms so both use the native Maps SDK.

\`\`\`jsx
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

export function PlaceMap({ region, pin, onPress }) {
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={{ flex: 1 }}
      initialRegion={region}
      onPress={(event) => onPress(event.nativeEvent.coordinate)}
    >
      {pin ? (
        <Marker coordinate={pin} draggable onDragEnd={(event) => onPress(event.nativeEvent.coordinate)} />
      ) : null}
    </MapView>
  );
}
\`\`\`

## 16. Ask for location permission

Android requests fine location, then coarse, and shows a short rationale before the system dialog. iOS asks for when-in-use.

\`\`\`js
import { PermissionsAndroid, Platform } from "react-native";
import Geolocation from "@react-native-community/geolocation";

export async function requestLocationAccess() {
  if (Platform.OS === "android") {
    const fine = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: "Location",
        message: "Used to place a pin at your current location.",
        buttonPositive: "Continue",
      }
    );
    if (fine === PermissionsAndroid.RESULTS.GRANTED) return "fine";
    const coarse = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION
    );
    return coarse === PermissionsAndroid.RESULTS.GRANTED ? "coarse" : "denied";
  }

  await new Promise((resolve, reject) => {
    Geolocation.requestAuthorization(resolve, reject);
  });
  return "whenInUse";
}
\`\`\`

## 17. Read the current location on the phone

The first fix is often empty indoors, so walk a short chain. Android tries high accuracy for 12 seconds, then low accuracy for 20 seconds, then a cached position up to 2 minutes old. iOS tries low accuracy first, then high accuracy, then the cached position. When the person taps Current location for a new pin, skip the cached step and ask for a fresh read.

\`\`\`js
export function locationAttempts(platform) {
  if (platform === "android") {
    return [
      { enableHighAccuracy: true, timeout: 12_000, maximumAge: 0 },
      { enableHighAccuracy: false, timeout: 20_000, maximumAge: 0 },
      { maximumAge: 120_000 },
    ];
  }
  return [
    { enableHighAccuracy: false, maximumAge: 0 },
    { enableHighAccuracy: true, maximumAge: 0 },
    { maximumAge: 120_000 },
  ];
}

function readOnce(options) {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(resolve, reject, options);
  });
}

export async function readPhoneLocation(platform, { fresh = false } = {}) {
  const attempts = locationAttempts(platform).filter((attempt) => {
    if (!fresh) return true;
    return attempt.maximumAge !== 120_000;
  });
  let lastError;
  for (const attempt of attempts) {
    try {
      return await readOnce(attempt);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
\`\`\`

iOS attempts in this sample do not set a timeout. The 12 second and 20 second limits are the Android ones. After a fix arrives, move the pin and keep showing the address name once Places has resolved it.

## 18. Search with Places on React Native

There is no JavaScript map object here, so call Places API (New) over HTTP. Autocomplete, then place details, with a field mask so you only ask for the fields you need: the suggestion text and place id, then \`location\` and \`addressComponents\`.

Send the same session token on the details request. That closes the session. Use \`crypto.randomUUID\` when it exists, and another UUID when it does not. A UUID fits the token length Places accepts.

\`\`\`js
const AUTOCOMPLETE_URL = "https://places.googleapis.com/v1/places:autocomplete";

function placesHeaders(fieldMask) {
  return {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": "YOUR_GOOGLE_MAPS_API_KEY",
    "X-Goog-FieldMask": fieldMask,
  };
}

export function createSessionToken() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export async function autocompletePlaces({ input, sessionToken, locationBias }) {
  const response = await fetch(AUTOCOMPLETE_URL, {
    method: "POST",
    headers: placesHeaders(
      "suggestions.placePrediction.placeId,suggestions.placePrediction.text.text"
    ),
    body: JSON.stringify({
      input,
      sessionToken,
      includedRegionCodes: ["in"],
      locationBias,
    }),
  });
  if (!response.ok) throw new Error("Places autocomplete failed");
  const body = await response.json();
  return (body.suggestions ?? []).map((suggestion) => ({
    placeId: suggestion.placePrediction.placeId,
    label: suggestion.placePrediction.text.text,
  }));
}

export async function fetchPlaceDetails(placeId, sessionToken) {
  const url = new URL(\`https://places.googleapis.com/v1/places/\${placeId}\`);
  url.searchParams.set("sessionToken", sessionToken);
  const response = await fetch(url, {
    headers: placesHeaders("location,addressComponents"),
  });
  if (!response.ok) throw new Error("Place details failed");
  return response.json();
}
\`\`\`

Apply the same debounce, minimum length, stale-response guard, and 60 second cache as on the web. Build the visible label with the same address-component helper, and show that string. For this screen the string is Park Lane, Boiguda.

## 19. Bias search to the map you can see

\`react-native-maps\` reports a centre plus a latitude span and a longitude span. Places wants a rectangle. Half of each span on either side of the centre is that rectangle.

\`\`\`js
export function regionToLocationBias(region) {
  const { latitude, longitude, latitudeDelta, longitudeDelta } = region;
  return {
    rectangle: {
      low: {
        latitude: latitude - latitudeDelta / 2,
        longitude: longitude - longitudeDelta / 2,
      },
      high: {
        latitude: latitude + latitudeDelta / 2,
        longitude: longitude + longitudeDelta / 2,
      },
    },
  };
}
\`\`\`

## 20. Fix a blank map inside an Android modal

\`MapView\` can mount blank when it is created inside a \`Modal\` before the modal has a size. On Android, mount the map only after \`onShow\`, and wait one frame with \`requestAnimationFrame\`.

\`\`\`jsx
export function PickerModal({ visible }) {
  const [showMap, setShowMap] = useState(false);
  return (
    <Modal
      visible={visible}
      onShow={() => requestAnimationFrame(() => setShowMap(true))}
      onDismiss={() => setShowMap(false)}
    >
      {showMap ? <PlaceMap /> : null}
    </Modal>
  );
}
\`\`\`

Search can still run while the map view is blank, because Places does not need the map view.

## 21. Fix a beige map

A beige rectangle with a working search box is a configuration problem, not a component bug. Search talks to Places. The beige area is the Maps SDK drawing nothing. On Android that means the Maps SDK for Android is not enabled, or the key restrictions do not allow that SDK. Check the enabled APIs and the key restrictions before you change the component.
`,$="/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png";function B(e){const n=e.split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(n/220))}const g=[{slug:"google-maps-react-react-native-swiftlyy-hrms",title:"Add Google Maps in React and React Native",description:"Ordered steps for a Google Map, a draggable pin, Places search, and current location in React and React Native.",date:"2026-12-15",minutes:B(w),markdown:w,tags:["React","React Native","Google Maps","Places API"],cover:$,coverWidth:1284,coverHeight:2778,coverAlt:"iPhone screenshot of the Swiftlyy HRMS Choose WFH location screen: a search for Paradise, a map pin, the address Park Lane, Boiguda, Current location, and Confirm location."}];function K(e){return g.find(n=>n.slug===e)}function b(e){const[n,o,i]=e.split("-").map(Number);return new Date(Date.UTC(n,o-1,i)).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function h(e,n,o){let i=document.head.querySelector(`meta[${e}="${n}"]`);const t=!i;i||(i=document.createElement("meta"),i.setAttribute(e,n),document.head.appendChild(i));const s=i.getAttribute("content");return i.setAttribute("content",o),()=>{t?i.remove():s==null?i.removeAttribute("content"):i.setAttribute("content",s)}}function P(e){return new URL(e,window.location.origin).href}function x(e){return`${window.location.origin}${window.location.pathname}${e}`}function y({title:e,description:n,image:o,url:i,type:t="website",published:s}){f.useEffect(()=>{const r=document.title;document.title=e;const d=[h("name","description",n),h("property","og:title",e),h("property","og:description",n),h("property","og:type",t),h("property","og:url",i),h("name","twitter:card",o?"summary_large_image":"summary"),h("name","twitter:title",e),h("name","twitter:description",n)];o&&(d.push(h("property","og:image",o)),d.push(h("name","twitter:image",o))),s&&d.push(h("property","article:published_time",s));let c;return t==="article"&&(c=document.createElement("script"),c.type="application/ld+json",c.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting",headline:e,description:n,image:o?[o]:void 0,url:i,datePublished:s,author:{"@type":"Person",name:"Puneeth Varma",url:"https://www.linkedin.com/in/puneeth-varma-b49a9523a/"}}),document.head.appendChild(c)),()=>{document.title=r,d.forEach(l=>l()),c==null||c.remove()}},[e,n,o,i,t,s])}const A={hidden:{opacity:0,y:16},visible:{opacity:1,y:0}},z=({route:e})=>{if(f.useEffect(()=>{const n=requestAnimationFrame(()=>{if(e.view==="post"&&e.anchor){const o=document.getElementById(e.anchor);if(o){o.scrollIntoView();return}}window.scrollTo(0,0)});return()=>cancelAnimationFrame(n)},[e.view,e.slug,e.anchor]),e.view==="post"){const n=K(e.slug);return n?a.jsx(q,{post:n}):a.jsx(F,{slug:e.slug})}return a.jsx(H,{})},H=()=>(y({title:"Blog · Puneeth Varma",description:"Notes from Puneeth Varma on React and React Native, starting with Google Maps location features for Swiftlyy HRMS.",url:x("#/blog"),image:P(g[0].cover)}),a.jsxs(v.section,{className:"c-space pt-28 pb-20",variants:A,initial:"hidden",animate:"visible",transition:{duration:.45},children:[a.jsx("a",{href:"#home",className:"blog-back",children:"← Back to home"}),a.jsx("h1",{className:"text-heading mt-6",children:"Blog"}),a.jsx("p",{className:"subtext mt-3 max-w-2xl",children:"Notes from shipping React and React Native products, including the Swiftlyy HRMS mobile app and the web admin."}),a.jsx("div",{className:"mt-10 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full"}),a.jsx("ul",{className:"mt-10 flex flex-col gap-8",children:g.map(e=>a.jsx("li",{children:a.jsxs("a",{href:`#/blog/${e.slug}`,className:"group grid gap-6 rounded-2xl bg-gradient-to-b from-storm to-indigo p-4 transition duration-200 hover:-translate-y-1 sm:p-6 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center",children:[a.jsxs("div",{children:[a.jsxs("p",{className:"text-sm text-sand",children:[b(e.date)," · ",e.minutes," min read"]}),a.jsx("h2",{className:"mt-2 text-2xl text-white md:text-3xl",children:e.title}),a.jsx("p",{className:"subtext mt-3",children:e.description}),a.jsx("ul",{className:"mt-4 flex flex-wrap gap-2",children:e.tags.map(n=>a.jsx("li",{className:"rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-300",children:n},n))}),a.jsxs("p",{className:"mt-5 inline-flex items-center gap-2 text-white",children:["Read post",a.jsx("img",{src:"/puneeth_portifolio-1/assets/arrow-right.svg",className:"w-5",alt:""})]})]}),a.jsx("img",{src:e.cover,alt:"",width:e.coverWidth,height:e.coverHeight,className:"mx-auto h-auto max-h-[28rem] w-auto max-w-full object-contain md:max-h-[34rem]"})]})},e.slug))})]})),q=({post:e})=>(y({title:`${e.title} · Puneeth Varma`,description:e.description,url:x(`#/blog/${e.slug}`),image:P(e.cover),type:"article",published:e.date}),a.jsx(v.article,{className:"c-space pt-28 pb-20",variants:A,initial:"hidden",animate:"visible",transition:{duration:.45},children:a.jsxs("div",{className:"mx-auto w-full min-w-0 max-w-3xl",children:[a.jsxs("div",{className:"flex flex-wrap gap-x-4 gap-y-2",children:[a.jsx("a",{href:"#home",className:"blog-back",children:"← Back to home"}),a.jsx("a",{href:"#/blog",className:"blog-back",children:"All posts"})]}),a.jsxs("header",{className:"mt-6",children:[a.jsxs("p",{className:"text-sm text-sand",children:[b(e.date)," · ",e.minutes," min read · Puneeth Varma"]}),a.jsx("h1",{className:"mt-3 text-3xl font-bold text-white md:text-5xl text-balance",children:e.title}),a.jsx("ul",{className:"mt-4 flex flex-wrap gap-2",children:e.tags.map(n=>a.jsx("li",{className:"rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-300",children:n},n))}),a.jsx(D,{markdown:e.markdown,slug:e.slug})]}),a.jsx("figure",{className:"mt-8 flex justify-center",children:a.jsx("img",{src:e.cover,alt:e.coverAlt,width:e.coverWidth,height:e.coverHeight,className:"blog-shot"})}),a.jsx("div",{className:"blog-prose mt-10",children:a.jsx(_,{source:e.markdown,slug:e.slug})})]})})),F=({slug:e})=>(y({title:"Post not found · Puneeth Varma",description:"That blog post is not on this site.",url:x(`#/blog/${e}`)}),a.jsxs("section",{className:"c-space pt-28 pb-20",children:[a.jsx("a",{href:"#/blog",className:"blog-back",children:"← All posts"}),a.jsx("h1",{className:"text-heading mt-6",children:"Post not found"}),a.jsx("p",{className:"subtext mt-3 max-w-xl",children:"Nothing is published at this address. The blog list has the posts that are live."})]}));export{z as default};
