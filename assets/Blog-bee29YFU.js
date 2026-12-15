import{j as a,r as g}from"./drei-CmmP4Knl.js";import{m as x}from"./proxy-BRJPrdnl.js";import"./three-Tf6ExmAY.js";function A(e){return m(e).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"section"}function m(e){return e.replace(/`([^`]+)`/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1")}function P(e,n){const o=e.get(n)??0;return e.set(n,o+1),o===0?n:`${n}-${o+1}`}function T(e){const n=[],o=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;let i=0;for(const t of e.matchAll(o)){t.index>i&&n.push({type:"text",text:e.slice(i,t.index)});const s=t[0];if(s.startsWith("`"))n.push({type:"code",text:s.slice(1,-1)});else if(s.startsWith("**"))n.push({type:"strong",text:s.slice(2,-2)});else{const r=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(s);n.push({type:"link",text:r[1],href:r[2]})}i=t.index+s.length}return i<e.length&&n.push({type:"text",text:e.slice(i)}),n}function M(e){const n=e.replace(/\r\n/g,`
`).split(`
`),o=[],i=new Map;let t=0;for(;t<n.length;){const s=n[t];if(s.trim()===""){t+=1;continue}if(s.startsWith("```")){const l=s.slice(3).trim(),p=[];for(t+=1;t<n.length&&!n[t].startsWith("```");)p.push(n[t]),t+=1;t<n.length&&(t+=1),o.push({type:"code",lang:l,value:p.join(`
`)});continue}const r=/^(#{1,3})\s+(.+)$/.exec(s);if(r){const l=r[1].length,p=r[2].trim();o.push({type:"heading",level:l,text:p,id:P(i,A(p))}),t+=1;continue}const h=/^!\[([^\]]*)\]\(([^)]+)\)$/.exec(s.trim());if(h){o.push({type:"image",alt:h[1],src:h[2]}),t+=1;continue}if(/^[-*]\s+/.test(s)){const l=[];for(;t<n.length&&/^[-*]\s+/.test(n[t]);)l.push(n[t].replace(/^[-*]\s+/,"")),t+=1;o.push({type:"list",ordered:!1,items:l});continue}if(/^\d+\.\s+/.test(s)){const l=[];for(;t<n.length&&/^\d+\.\s+/.test(n[t]);)l.push(n[t].replace(/^\d+\.\s+/,"")),t+=1;o.push({type:"list",ordered:!0,items:l});continue}const c=[];for(;t<n.length&&n[t].trim()!==""&&!n[t].startsWith("```")&&!/^#{1,3}\s+/.test(n[t])&&!/^[-*]\s+/.test(n[t])&&!/^\d+\.\s+/.test(n[t])&&!/^!\[/.test(n[t].trim());)c.push(n[t].trim()),t+=1;o.push({type:"paragraph",text:c.join(" ")})}return o}function O(e){const n=[];for(const o of e)if(!(o.type!=="heading"||o.level===1)){if(o.level===2||n.length===0){n.push({...o,children:[]});continue}n[n.length-1].children.push(o)}return n}function I(e){return/^https?:\/\//i.test(e)||e.startsWith("#")||e.startsWith("/")?e:"#"}function u({text:e}){return T(e).map((n,o)=>{if(n.type==="code")return a.jsx("code",{children:n.text},o);if(n.type==="strong")return a.jsx("strong",{children:n.text},o);if(n.type==="link"){const i=I(n.href),t=/^https?:\/\//i.test(i);return a.jsx("a",{href:i,...t?{target:"_blank",rel:"noreferrer"}:{},children:n.text},o)}return a.jsx("span",{children:n.text},o)})}function E(e){return e.includes("wfh-choose-location")?"/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png":e}const _=({source:e,slug:n})=>{const o=M(e),i=O(o);return a.jsxs(a.Fragment,{children:[a.jsxs("nav",{className:"blog-toc","aria-label":"Contents",children:[a.jsx("p",{children:"Contents"}),a.jsx("ol",{children:i.map(t=>a.jsxs("li",{children:[a.jsx("a",{href:`#/blog/${n}/${t.id}`,children:m(t.text)}),t.children.length>0&&a.jsx("ol",{children:t.children.map(s=>a.jsx("li",{children:a.jsx("a",{href:`#/blog/${n}/${s.id}`,children:m(s.text)})},s.id))})]},t.id))})]}),o.map((t,s)=>{if(t.type==="heading"&&t.level===1)return null;if(t.type==="heading"){const r=t.level===2?"h2":"h3";return a.jsx(r,{id:t.id,children:a.jsx(u,{text:t.text})},t.id)}if(t.type==="paragraph")return a.jsx("p",{children:a.jsx(u,{text:t.text})},s);if(t.type==="list"){const r=t.ordered?"ol":"ul";return a.jsx(r,{children:t.items.map((h,c)=>a.jsx("li",{children:a.jsx(u,{text:h})},c))},s)}return t.type==="code"?a.jsx("pre",{tabIndex:0,"aria-label":t.lang?`${t.lang} sample`:"Code sample",children:a.jsx("code",{children:t.value})},s):t.type==="image"?a.jsx("figure",{children:a.jsx("img",{src:E(t.src),alt:t.alt,width:1284,height:2778,loading:"lazy",className:"blog-shot"})},s):null})]})},L="https://puneethvarma111.github.io";function j(e){return`${L}/puneeth_portifolio-1/blog/${e}.md`}function N(e){return`/puneeth_portifolio-1/blog/${e}.md`}function R(e){return`Read ${j(e)} and answer questions about it.`}function C(e,n){return`${e}${encodeURIComponent(R(n))}`}async function D(e){try{await navigator.clipboard.writeText(e);return}catch{const n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="0",n.style.left="-9999px",document.body.appendChild(n),n.select();const o=document.execCommand("copy");if(n.remove(),!o)throw new Error("copy failed")}}const G=[{name:"ChatGPT",href:"https://chatgpt.com/?q="},{name:"Claude",href:"https://claude.ai/new?q="},{name:"Perplexity",href:"https://www.perplexity.ai/search?q="}],U=({markdown:e,slug:n})=>{const[o,i]=g.useState(""),t=async()=>{try{await D(e),i("Copied")}catch{i("Copy failed")}window.setTimeout(()=>i(""),2e3)};return a.jsxs("div",{className:"mt-6 flex flex-wrap gap-2",children:[a.jsxs("button",{type:"button",className:"blog-action",onClick:t,"aria-label":"Copy as Markdown",children:[a.jsx("img",{src:`/puneeth_portifolio-1/assets/${o==="Copied"?"copy-done.svg":"copy.svg"}`,alt:"",className:"h-4 w-4"}),o||"Copy page"]}),a.jsx("a",{className:"blog-action",href:N(n),target:"_blank",rel:"noreferrer",children:"View as Markdown"}),G.map(s=>a.jsxs("a",{className:"blog-action",href:C(s.href,n),target:"_blank",rel:"noreferrer",children:["Open in ",s.name]},s.name)),a.jsx("span",{className:"sr-only","aria-live":"polite",children:o})]})},y=`# Google Maps integration in React and React Native: building location features for Swiftlyy HRMS

Swiftlyy is an HRMS SaaS platform. People clock in, apply for leave, and sometimes work from home. Two of those flows need a real place: the address someone is working from, and the point where they punched attendance. This is the implementation I shipped on the web admin and on the React Native app, written so another React or React Native developer can follow the same approach.

The samples below are simplified illustrations. They are not a copy of the Swiftlyy source. They use the placeholder \`YOUR_GOOGLE_MAPS_API_KEY\` and contain no real key. Where a snippet needs a stand-in that the product does not publish (a cache cap, a marker scale), the comment says so. The timings, the 50 km bias, the coordinate precision, and the error sentence in the prose are the ones from the work.

I took over the Swiftlyy mobile app and owned it through release on Google Play and the App Store. On mobile the work is React Native frontend development, backend API integration, and the store release. On the web admin I work in the React, TypeScript, and Vite frontend. Branch geofencing is part of how the system decides a punch. The browser and the app send coordinates. The server reverse-geocodes the punch, evaluates the branch geofence, and returns the geofence status and the distance from the branch.

## The problem

A work-from-home day needs an address stored on the employee. A manager later needs a map of who punched in and who punched out, and whether that punch was in the office, outside the geofence, or a WFH punch. Branches already carry a latitude, a longitude, and a radius. The same style of picker can fill those branch coordinates. The radius check stays on the server, so the web app and the phone app stay in agreement.

On 26 November 2026 I replaced the web work-from-home picker. It had been Leaflet. It became Google Maps. The same day, on mobile, I added \`react-native-maps\` and Places geocoding, and replaced an OpenStreetMap picker that ran inside a WebView. Native Maps SDK configuration and GPS fallback fixes landed with that change. The attendance punch map on the web followed in December 2026.

![iPhone screenshot of the Swiftlyy HRMS Choose WFH location screen, with a search for Paradise, a map pin, and the address Park Lane, Boiguda.](https://puneethvarma111.github.io/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png)

The screen in the screenshot is the iPhone work-from-home picker. A search for Paradise, the map pin, and the selected address Park Lane, Boiguda sit above Current location and Confirm location.

## Setup

Do the platform setup before you mount a map. A missing or restricted key does not throw a useful error. On Android it draws a blank beige map while Places search still works, because search and the map tiles are different products.

### Packages

The web admin loads Maps with \`@googlemaps/js-api-loader\` v2. Attendance responses are checked with zod. The app uses \`react-native-maps\` with the Google provider on Android and iOS, and \`@react-native-community/geolocation\` for GPS.

\`\`\`bash
npm install @googlemaps/js-api-loader@2 zod
npm install react-native-maps @react-native-community/geolocation
\`\`\`

Enable the Maps JavaScript API for the web key. Enable the Maps SDK for Android, the Maps SDK for iOS, and Places API (New) for the native app. Restrict each key to the SDK that uses it. The beige-map bug later in this post is what happens when the Android SDK is not enabled, or the key restrictions do not allow it.

### Web environment variable

The browser key is read from \`VITE_GOOGLE_MAPS_API_KEY\`. Vite only exposes variables that start with \`VITE_\` to client code. Put the placeholder in \`.env\` and keep that file out of git.

\`\`\`bash
VITE_GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
\`\`\`

When the variable is missing, the map area renders the text "Map unavailable" and the rest of the sheet still works. Do not fall through to a script tag with an empty key. That fails later, inside the map, with a blank tile pane.

### Android manifest

\`react-native-maps\` with \`PROVIDER_GOOGLE\` reads the Maps SDK key from the manifest. Location permission is requested at runtime, fine first and then coarse, but the permissions still have to be declared.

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

### iOS AppDelegate

On iOS the Maps key is provided in \`AppDelegate\`, before any map view is created. The call is \`provideAPIKey\`. Use whichever language that file is written in.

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

iOS location uses when-in-use authorization. The purpose string is the system dialog the person actually reads. Put a real sentence in the placeholder.

\`\`\`xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>YOUR_WHEN_IN_USE_PURPOSE</string>
\`\`\`

## Web loader

Load the Maps JavaScript libraries through the v2 loader. Call \`setOptions\` once, with language \`en-IN\` and region \`IN\`, then \`importLibrary\` for \`maps\`, \`places\`, and \`geocoding\`. Each library loads the first time something needs it. The promise is memoised, so the next caller awaits the same load instead of injecting the script again.

Map screens themselves are \`React.lazy\`. The admin portal's first bundle does not include the Maps script. The sheet's chunk pulls it in when the person opens the picker.

\`\`\`jsx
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

export function MapUnavailable({ children }) {
  return (
    <div role="status" className="map-fallback">
      Map unavailable
      {children}
    </div>
  );
}
\`\`\`

\`\`\`jsx
import { lazy, Suspense } from "react";
import { MapUnavailable } from "./mapsLoader";

const WfhMapSheet = lazy(() => import("./WfhMapSheet"));
const PunchLocationsMap = lazy(() => import("./PunchLocationsMap"));

export function MapSlot({ ready, children }) {
  if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
    return <MapUnavailable />;
  }
  return <Suspense fallback={<p>Loading map…</p>}>{children}</Suspense>;
}
\`\`\`

\`geocoding\` is loaded the same way, the first time a screen needs a geocoder. The punch distance is not one of those times. That number comes back from the server.

## Work-from-home picker on the web

The picker is a sheet. The person can search with Places autocomplete, choose Current location, click the map to drop a pin, or drag the pin. The libraries stay behind \`loadMapsLibrary\`, so opening the sheet is what starts the network.

### Search, current location, and the pin

The map click writes a pin. Dragging that pin writes the same state. Current location is a browser GPS read. The search box is wired in the next section. This component is the shell those pieces share.

\`\`\`jsx
import { useEffect, useRef, useState } from "react";
import { loadMapsLibrary } from "./mapsLoader";

export function WfhMapSheet({ onSave }) {
  const nodeRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [pin, setPin] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let map;
    let listener;

    loadMapsLibrary("maps")
      .then(({ Map, Marker }) => {
        if (cancelled || !nodeRef.current) return;
        map = new Map(nodeRef.current, { center: { lat: 20.5937, lng: 78.9629 }, zoom: 5 });
        mapRef.current = map;
        listener = map.addListener("click", (event) => {
          dropPin(Marker, event.latLng);
        });
      })
      .catch(() => setError("Map unavailable"));

    return () => {
      cancelled = true;
      listener?.remove();
      markerRef.current?.setMap(null);
    };
  }, []);

  function dropPin(Marker, latLng) {
    const position = { lat: latLng.lat(), lng: latLng.lng() };
    if (!markerRef.current) {
      markerRef.current = new Marker({
        map: mapRef.current,
        position,
        draggable: true,
      });
      markerRef.current.addListener("dragend", () => {
        const next = markerRef.current.getPosition();
        setPin({ lat: next.lat(), lng: next.lng() });
      });
    } else {
      markerRef.current.setPosition(position);
    }
    setPin(position);
  }

  function useCurrentLocation() {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latLng = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        mapRef.current?.panTo(latLng);
        loadMapsLibrary("maps").then(({ Marker }) => dropPin(Marker, {
          lat: () => latLng.lat,
          lng: () => latLng.lng,
        }));
      },
      () => setError("Current location is unavailable."),
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 0 }
    );
  }

  return (
    <section>
      <div ref={nodeRef} style={{ minHeight: 320 }} />
      {error ? <p role="alert">{error}</p> : null}
      <button type="button" onClick={useCurrentLocation}>Current location</button>
      <button type="button" disabled={!pin} onClick={() => onSave(pin)}>Save address</button>
    </section>
  );
}
\`\`\`

The centre and zoom in that sample are only a starting camera. India is the search bias, which is separate from the initial camera.

### Keyboard access

Suggestions are a listbox. Arrow keys move the active row, Enter selects it, and Escape closes the list. The active index is state, so the highlighted row and \`aria-activedescendant\` stay together.

\`\`\`jsx
import { useState } from "react";

export function SearchBox({ items, onPick }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const activeId = active >= 0 ? \`suggestion-\${active}\` : undefined;

  function onKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.min(items.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      onPick(items[active]);
      setOpen(false);
    } else if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <div>
      <input
        role="combobox"
        aria-expanded={open}
        aria-controls="suggestion-list"
        aria-activedescendant={activeId}
        onKeyDown={onKeyDown}
      />
      {open && (
        <ul id="suggestion-list" role="listbox">
          {items.map((item, index) => (
            <li
              id={\`suggestion-\${index}\`}
              key={item.placeId}
              role="option"
              aria-selected={index === active}
            >
              <button type="button" onClick={() => onPick(item)}>{item.label}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
\`\`\`

### Saving the address

The saved value is stored on the employee profile as \`wfhAddress\` / \`wfhAddresses\`. Address, city, state, country, and pincode are built from Google address components. A formatted string split on commas breaks as soon as a locality contains a comma, which the Bengaluru addresses in the screenshot do.

The component types below are the usual ones for those five fields. Treat the mapping as the shape of the parser, and keep the field names the profile already uses.

\`\`\`js
const WANTED = {
  street_number: "streetNumber",
  route: "route",
  locality: "city",
  administrative_area_level_1: "state",
  country: "country",
  postal_code: "pincode",
};

export function addressFromComponents(components) {
  const parts = {};
  for (const component of components) {
    for (const type of component.types) {
      if (WANTED[type]) parts[WANTED[type]] = component.longText ?? component.long_name;
    }
  }
  const street = [parts.streetNumber, parts.route].filter(Boolean).join(" ");
  return {
    address: street,
    city: parts.city ?? "",
    state: parts.state ?? "",
    country: parts.country ?? "",
    pincode: parts.pincode ?? "",
  };
}

export function withSavedAddress(profile, address) {
  return {
    ...profile,
    wfhAddress: address,
    wfhAddresses: [...(profile.wfhAddresses ?? []), address],
  };
}
\`\`\`

Web and mobile both write the employee record this way. After the person picks a suggestion, \`Place.fetchFields\` loads \`location\` and \`addressComponents\` on the same autocomplete session. The shared search section shows that call.

## Attendance punch locations

In December 2026 I added the punch locations map and the report that sits with it. Each employee's punch-in and punch-out is a coloured dot: IN in green, OUT in amber. The selected marker is drawn larger. The map fits its bounds to the markers, and a recenter button does that again after the person has panned away. The "Map unavailable" fallback is the same component as the picker. There is also an "Open in Maps" link.

### Markers, colours, and the report

Data comes from \`GET /api/attendance/dashboard/locations\`. The response is validated with zod. Coordinates may arrive as strings or numbers. They are normalised, then range-checked, before a marker is created. A real latitude sits between -90 and 90. A real longitude sits between -180 and 180. The attendance calendar uses this same location view.

Status badges are In office, Outside geofence, WFH, Location missing, and Not configured. The report filters by that status and exports the filtered rows as CSV, PDF, or XLSX. The sample builds the CSV. PDF and XLSX are the same rows handed to the other writers.

The green, amber, and the two scales are stand-ins so the sample draws an IN dot, an OUT dot, and a larger selected marker. They are not a measured style token.

\`\`\`js
import { z } from "zod";

const STATUSES = [
  "In office",
  "Outside geofence",
  "WFH",
  "Location missing",
  "Not configured",
];

const coordinate = z.union([z.string(), z.number()]).transform((value, ctx) => {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) {
    ctx.addIssue({ code: "custom", message: "coordinate is not a number" });
    return z.NEVER;
  }
  return number;
});

const point = z
  .object({ latitude: coordinate, longitude: coordinate })
  .refine((value) => value.latitude >= -90 && value.latitude <= 90, "latitude out of range")
  .refine((value) => value.longitude >= -180 && value.longitude <= 180, "longitude out of range");

export const locationsResponse = z.object({
  rows: z.array(
    z.object({
      id: z.string(),
      status: z.enum(STATUSES),
      punchIn: point.nullable(),
      punchOut: point.nullable(),
    })
  ),
});

export async function loadPunchLocations(signal) {
  const response = await fetch("/api/attendance/dashboard/locations", { signal });
  return locationsResponse.parse(await response.json());
}

export function filterByStatus(rows, status) {
  if (!status) return rows;
  return rows.filter((row) => row.status === status);
}

export function toCsv(rows) {
  const header = ["id", "status", "inLat", "inLng", "outLat", "outLng"];
  const body = rows.map((row) =>
    [
      row.id,
      row.status,
      row.punchIn?.latitude ?? "",
      row.punchIn?.longitude ?? "",
      row.punchOut?.latitude ?? "",
      row.punchOut?.longitude ?? "",
    ].join(",")
  );
  return [header.join(","), ...body].join("\\n");
}

export function markerSymbol(kind, selected) {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    fillColor: kind === "IN" ? "green" : "orange",
    fillOpacity: 1,
    strokeColor: "white",
    strokeWeight: 1,
    scale: selected ? 12 : 8,
  };
}

export function fitToPoints(map, points) {
  const bounds = new google.maps.LatLngBounds();
  for (const point of points) bounds.extend(point.position);
  if (!bounds.isEmpty()) map.fitBounds(bounds);
}

export function mapsLink(latitude, longitude) {
  return \`https://www.google.com/maps/search/?api=1&query=\${latitude},\${longitude}\`;
}
\`\`\`

\`punchIn\` and \`punchOut\` in that schema are names for the illustration. Parse whatever the dashboard payload calls those two points, then hand the markers a stable id.

### Diffing markers and the grey-tile fix

Markers live in a \`Map\` keyed by id. An update diffs that map: new ids are added, moved ids get \`setPosition\`, missing ids are removed. Rebuilding every marker on each response flickers and is easy to leak. The markers are \`google.maps.Marker\` instances with those custom symbols.

A cancelled flag guards the fetch. A response that arrives after the sheet has closed cannot touch the map. Cleanup on unmount removes whatever is left.

Google Maps paints grey tiles when it is created inside a sheet or dialog that has no size yet. A \`ResizeObserver\` on the container fires once the sheet has laid out, and a resize event fills the tiles in.

\`\`\`js
import { useEffect, useRef } from "react";

export function syncMarkers(map, byId, points) {
  const seen = new Set();
  for (const point of points) {
    seen.add(point.id);
    const existing = byId.get(point.id);
    const icon = markerSymbol(point.kind, point.selected);
    if (!existing) {
      byId.set(
        point.id,
        new google.maps.Marker({
          map,
          position: point.position,
          label: point.kind,
          icon,
        })
      );
    } else {
      existing.setPosition(point.position);
      existing.setIcon(icon);
    }
  }
  for (const [id, marker] of byId) {
    if (seen.has(id)) continue;
    marker.setMap(null);
    byId.delete(id);
  }
}

export function watchMapSize(container, map) {
  const observer = new ResizeObserver(() => {
    google.maps.event.trigger(map, "resize");
  });
  observer.observe(container);
  return () => observer.disconnect();
}

export function usePunchMap(containerRef) {
  const byId = useRef(new Map());

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    let map;
    let stopWatching = () => {};

    loadMapsLibrary("maps")
      .then(async ({ Map }) => {
        if (cancelled || !containerRef.current) return;
        map = new Map(containerRef.current);
        stopWatching = watchMapSize(containerRef.current, map);
        const data = await loadPunchLocations(controller.signal);
        if (cancelled) return;
        const points = data.rows.flatMap((row) => {
          const next = [];
          if (row.punchIn) {
            next.push({
              id: \`\${row.id}-in\`,
              kind: "IN",
              position: { lat: row.punchIn.latitude, lng: row.punchIn.longitude },
            });
          }
          if (row.punchOut) {
            next.push({
              id: \`\${row.id}-out\`,
              kind: "OUT",
              position: { lat: row.punchOut.latitude, lng: row.punchOut.longitude },
            });
          }
          return next;
        });
        syncMarkers(map, byId.current, points);
        fitToPoints(map, points);
      })
      .catch((error) => {
        if (error.name === "AbortError" || cancelled) return;
      });

    return () => {
      cancelled = true;
      controller.abort();
      stopWatching();
      for (const marker of byId.current.values()) marker.setMap(null);
      byId.current.clear();
    };
  }, [containerRef]);
}
\`\`\`

The recenter button calls \`fitToPoints\` again with the points you kept from the last successful load.

## Web clock-in

Clock-in on the web reads GPS with high accuracy, a 10 second timeout, and no cached position. Denied, unavailable, and timeout each have their own message. The sentences below name the three cases. They are the shape of that mapping, not a transcript of the UI copy.

A punch-in calls the backend \`validateGeoLoc\`. The server decides whether the point is inside or outside the office geofence. If the location check fails, an office clock-in is blocked. A work-from-home punch proceeds without a GPS read, because that day is already tied to the saved address.

\`\`\`js
export function readWebClockPosition() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10_000,
      maximumAge: 0,
    });
  });
}

export function messageForGeolocationError(error) {
  if (error.code === error.PERMISSION_DENIED) return "Location permission was denied.";
  if (error.code === error.POSITION_UNAVAILABLE) return "Location is unavailable.";
  if (error.code === error.TIMEOUT) return "The location request timed out.";
  return "Location failed.";
}

export async function clockInAtOffice() {
  let position;
  try {
    position = await readWebClockPosition();
  } catch (error) {
    throw new Error(messageForGeolocationError(error));
  }
  const result = await validateGeoLoc({
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  });
  if (!result.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function clockInWfh() {
  return punchWithoutLocation({ type: "wfh" });
}
\`\`\`

\`validateGeoLoc\` is the backend call. The browser does not compute the distance to the branch. Branches store latitude, longitude, and radius, and the picker can fill the branch coordinates, but the geofence result is the status and the distance the server returns.

## Mobile map

The app uses \`react-native-maps\` with \`PROVIDER_GOOGLE\` on Android and iOS, so both platforms draw with the native Maps SDKs. Geolocation goes through \`@react-native-community/geolocation\`.

\`\`\`jsx
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

export function OfficeMap({ region, pin, onPress }) {
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={{ flex: 1 }}
      initialRegion={region}
      onPress={(event) => onPress(event.nativeEvent.coordinate)}
    >
      {pin ? (
        <Marker
          coordinate={pin}
          draggable
          onDragEnd={(event) => onPress(event.nativeEvent.coordinate)}
        />
      ) : null}
    </MapView>
  );
}
\`\`\`

### The work-from-home modal

The picker is a full-screen modal: search and autocomplete, Use current location, tap to drop a pin, a draggable marker, the coordinates of that pin, Save address, and a flow to delete a pin that was saved earlier. Saving writes the employee record the same way the web does. The picker asks for a fresh GPS read. A saved home address should be where the phone is now, so this screen does not take the cached step from the fallback chain.

\`\`\`jsx
export function WfhPickerModal({ visible, saved, onSave, onDelete, onClose }) {
  const [showMap, setShowMap] = useState(false);
  const [pin, setPin] = useState(saved ?? null);

  return (
    <Modal
      visible={visible}
      onShow={() => requestAnimationFrame(() => setShowMap(true))}
      onDismiss={() => setShowMap(false)}
    >
      <SearchBox onPick={(place) => setPin(place.coordinate)} />
      {showMap ? <OfficeMap pin={pin} onPress={setPin} /> : null}
      {pin ? (
        <Text>
          {pin.latitude.toFixed(6)}, {pin.longitude.toFixed(6)}
        </Text>
      ) : null}
      <Button title="Use current location" onPress={() => readFreshPin().then(setPin)} />
      <Button title="Save address" onPress={() => onSave(pin)} />
      {saved ? <Button title="Delete saved pin" onPress={onDelete} /> : null}
      <Button title="Close" onPress={onClose} />
    </Modal>
  );
}
\`\`\`

Showing the coordinates with \`toFixed(6)\` matches the clock-in precision. The picker displays the pin the person is about to save.

### Places REST and the field mask

Places on mobile is REST, Places API (New): autocomplete, then place details. There is no JavaScript \`Map\` object on this side. A field mask lists only the fields the picker needs, so the details call does not ask for a full place record.

Autocomplete returns a place id and the suggestion text. Details, called with the same session token, returns \`location\` and \`addressComponents\`. That is enough to move the pin and to build address, city, state, country, and pincode. The session token is a UUID from \`crypto.randomUUID\` when that exists, and a UUID from the fallback when it does not. Places API (New) wants that token to be a short URL-safe string. A UUID fits.

\`\`\`js
const AUTOCOMPLETE_URL = "https://places.googleapis.com/v1/places:autocomplete";

function authHeaders(fieldMask) {
  return {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": "YOUR_GOOGLE_MAPS_API_KEY",
    "X-Goog-FieldMask": fieldMask,
  };
}

export async function autocompletePlaces({ input, sessionToken, locationBias }) {
  const response = await fetch(AUTOCOMPLETE_URL, {
    method: "POST",
    headers: authHeaders(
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
    headers: authHeaders("location,addressComponents"),
  });
  if (!response.ok) throw new Error("Place details failed");
  return response.json();
}
\`\`\`

Passing \`sessionToken\` on the details request closes the autocomplete session, so the keystrokes and the details lookup are one billed session.

### Visible region to a bias rectangle

\`react-native-maps\` reports a region as a centre plus a latitude delta and a longitude delta. Places wants a rectangle with a low corner and a high corner. Half the delta on each side of the centre is that rectangle.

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

### The Android blank map

\`react-native-maps\` can mount a blank \`MapView\` when the view is created inside a \`Modal\` before that modal has a size. On Android the map is mounted only after the modal's \`onShow\`, deferred one frame with \`requestAnimationFrame\`. The modal sample above already does that. Search can still run while the map is blank, because Places does not need the map view. If search works and the map is beige rather than blank-white, that is the SDK or the key restriction, not this mount order.

### Permissions

Android requests fine location, then coarse location, and shows a rationale before the system dialog. iOS asks for when-in-use authorization. The rationale string here is an illustration of that step.

\`\`\`js
import { PermissionsAndroid, Platform } from "react-native";
import Geolocation from "@react-native-community/geolocation";

export async function requestLocationAccess() {
  if (Platform.OS === "android") {
    const fine = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: "Location",
        message: "Used to save a work-from-home address and to clock in.",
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

### GPS fallback chain

The reader walks a short chain. Android tries high accuracy for 12 seconds, then low accuracy for 20 seconds, then a cached position up to 2 minutes old. iOS tries low accuracy first, then high accuracy, then the cached position. Only the last step accepts a cached fix. The work-from-home picker requests a fresh read, so it stops before that cached step.

\`\`\`js
export function gpsAttempts(platform) {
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

export async function readMobilePosition(platform, { fresh = false } = {}) {
  const attempts = gpsAttempts(platform).filter((attempt) => {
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

iOS attempts do not set a timeout in this sample. The 12 second and 20 second limits are the Android ones.

### Clock in and clock out

Mobile clock-in and clock-out read the fix to 6 decimal places and validate with the backend before clock-in. Backend error codes are mapped to plain sentences. \`LOCATION_OUT_OF_BOUNDS\` becomes "You're outside your office location. Move within the allowed radius to clock in."

\`\`\`js
export function toSixDecimals(value) {
  return Number(value.toFixed(6));
}

export function messageForBackendGeoError(code) {
  if (code === "LOCATION_OUT_OF_BOUNDS") {
    return "You're outside your office location. Move within the allowed radius to clock in.";
  }
  return "We could not confirm your location.";
}

export async function clockIn(platform) {
  const position = await readMobilePosition(platform);
  const latitude = toSixDecimals(position.coords.latitude);
  const longitude = toSixDecimals(position.coords.longitude);
  const result = await validateGeoLoc({ latitude, longitude });
  if (!result.ok) throw new Error(messageForBackendGeoError(result.code));
  return { latitude, longitude };
}
\`\`\`

The generic sentence in \`messageForBackendGeoError\` is a stand-in for codes other than \`LOCATION_OUT_OF_BOUNDS\`. The out-of-bounds sentence is the one the app shows.

## Places search on both clients

Web and mobile follow the same search rules. The web calls \`AutocompleteSuggestion.fetchAutocompleteSuggestions\` and then \`Place.fetchFields\`. Mobile calls the REST versions above. The rules around those calls are shared.

- India only, with \`includedRegionCodes: ['in']\`.
- Bias toward the area the map is showing. On the web, if bounds are not ready yet, the bias falls back to a 50 km circle around the map centre. That radius is 50000 metres.
- Debounce of 375 ms, and a minimum of 2 characters.
- An autocomplete session token groups the typing and the final details lookup into one billed session.
- A request counter drops stale responses. A slow result for "Adh" must not overwrite a later result for "Adhayatma".
- Suggestions are cached for 60 seconds in a small LRU. The key is the query plus a rounded map centre, so a small pan reuses the list and a real move fetches again. A resolved place is cached by place id.

The cache cap in the sample is a stand-in. The production cache is a small LRU. The 60 second lifetime is the real one.

\`\`\`js
const CACHE_TTL_MS = 60_000;
const SMALL_CACHE_LIMIT = 32;

export function createSessionToken() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export class TtlCache {
  constructor(limit = SMALL_CACHE_LIMIT) {
    this.limit = limit;
    this.entries = new Map();
  }

  get(key) {
    const hit = this.entries.get(key);
    if (!hit) return undefined;
    if (hit.expiresAt <= Date.now()) {
      this.entries.delete(key);
      return undefined;
    }
    this.entries.delete(key);
    this.entries.set(key, hit);
    return hit.value;
  }

  set(key, value, ttl = CACHE_TTL_MS) {
    this.entries.delete(key);
    this.entries.set(key, { value, expiresAt: Date.now() + ttl });
    while (this.entries.size > this.limit) {
      const oldest = this.entries.keys().next().value;
      this.entries.delete(oldest);
    }
  }
}

export function suggestionKey(query, centre) {
  const lat = centre ? centre.lat.toFixed(2) : "0";
  const lng = centre ? centre.lng.toFixed(2) : "0";
  return \`\${query.trim().toLowerCase()}|\${lat}|\${lng}\`;
}

export function webLocationBias(map) {
  const bounds = map.getBounds?.();
  if (bounds) return bounds;
  const centre = map.getCenter();
  return { center: centre, radius: 50_000 };
}

let requestSerial = 0;

export function createPlaceSearch({ cache, fetchSuggestions }) {
  return async function search(query, context) {
    const serial = ++requestSerial;
    const trimmed = query.trim();
    if (trimmed.length < 2) return [];

    const key = suggestionKey(trimmed, context.centre);
    const cached = cache.get(key);
    if (cached) return cached;

    const suggestions = await fetchSuggestions({
      input: trimmed,
      sessionToken: context.sessionToken,
      includedRegionCodes: ["in"],
      locationBias: context.bias,
    });
    if (serial !== requestSerial) return [];
    cache.set(key, suggestions);
    return suggestions;
  };
}

export function debounce(fn, wait = 375) {
  let timer = 0;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
\`\`\`

On the web, \`fetchSuggestions\` is the JS call. After the person picks a row, fetch the place fields and store that place under its place id. The same cache class works for both, with a different key.

\`\`\`js
export async function webSuggestions({ input, sessionToken, locationBias }) {
  const { AutocompleteSuggestion } = await loadMapsLibrary("places");
  const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
    input,
    sessionToken,
    includedRegionCodes: ["in"],
    locationBias,
  });
  return suggestions;
}

export async function webPlaceFields(suggestion) {
  const place = suggestion.placePrediction.toPlace();
  await place.fetchFields({ fields: ["location", "addressComponents"] });
  return place;
}
\`\`\`

Round the centre in the cache key only. The bias sent to Places is still the visible bounds, or the 50 km circle when the web map has no bounds yet. Mobile passes \`regionToLocationBias(region)\` as that bias.

## Geofence checks

The distance from the punch to the branch is calculated on the server. The server reverse-geocodes the punch coordinates and evaluates the branch geofence. The response carries the geofence status and the distance from the branch. Branches store latitude, longitude, and radius. Filling those coordinates with the picker is a client concern. Deciding inside or outside is not.

Office clock-in on the web is blocked when the location check fails. WFH punches proceed without location. Mobile validates with the backend before clock-in and maps \`LOCATION_OUT_OF_BOUNDS\` to the sentence in the previous section.

## Platform bugs

Grey tiles on the web were a layout bug. The map was constructed while the sheet's container still had no size. \`ResizeObserver\` runs after the sheet opens, triggers a Maps resize, and the tiles paint.

A blank map inside the Android modal was the \`MapView\` mounting before \`onShow\`. Waiting for \`onShow\`, then one animation frame, fixed it.

A blank beige map with a working search box was configuration. Search talks to Places. The beige rectangle is the Maps SDK drawing nothing. On Android that meant the Maps SDK for Android was not enabled, or the key restrictions did not allow that SDK. Check enabled APIs and key restrictions before changing component code when you see that combination.

A missing \`VITE_GOOGLE_MAPS_API_KEY\` is handled in the UI. The map area shows "Map unavailable".

## Testing

Unit tests cover the geolocation retry chain, permission and timeout mapping, Places search and details mapping, the region-to-bias conversion, geo error messages, and the picker's confirm action. Those are the paths where a small mistake changes which coordinate, which suggestion, or which sentence the user sees.

The cases worth pinning:

- Android order is high accuracy for 12 seconds, then low accuracy for 20 seconds, then a cached fix up to 2 minutes old.
- iOS order is low accuracy, then high accuracy, then the cached fix.
- A fresh read, the one the picker asks for, does not accept the cached step.
- Denied, unavailable, and timeout map to three different messages.
- \`LOCATION_OUT_OF_BOUNDS\` maps to "You're outside your office location. Move within the allowed radius to clock in."
- A region becomes a rectangle whose corners are half a delta from the centre.
- Autocomplete responses keep the place id and the text the field mask asked for.
- Confirm on the picker saves the pin that is currently shown.

The native map surface stays with manual checks on a device. A unit test will not catch a beige tile or a modal that mounted too early.

## Lessons learned

- Load each Maps library once, and only when a screen needs it. Memoised \`importLibrary\` promises plus \`React.lazy\` keep the admin portal's first load free of the Maps script.
- Treat a blank map as a configuration symptom until the enabled SDKs and the key restrictions check out. A working search box only proves that Places is reachable.
- Group autocomplete keystrokes into one session. A session token, a 375 ms debounce, a two-character minimum, and a 60 second cache are enough to keep the field responsive.
- Keep the geofence decision on the server. It already reverse-geocodes the punch and returns status and distance. Two clients computing the radius themselves will drift from the server and from each other.
- Diff markers by id. Watch sheet and dialog containers with \`ResizeObserver\`. On Android, mount \`MapView\` after the modal is actually shown.
- Write the GPS failure modes down. Denied, unavailable, timeout, and outside the office radius are different situations, and the copy should say which one happened.

## Links

- [Swiftlyy](https://swiftlyy.ai/)
- [Swiftlyy HRMS on Google Play](https://play.google.com/store/apps/details?id=com.swifltyyhrms)
- [Swiftlyy HRMS on the App Store](https://apps.apple.com/us/app/swiftlyy-hrms/id6821891047)
- [Puneeth Varma on LinkedIn](https://www.linkedin.com/in/puneeth-varma-b49a9523a/)
`,B="/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png";function W(e){const n=e.split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(n/220))}const f=[{slug:"google-maps-react-react-native-swiftlyy-hrms",title:"Google Maps integration in React and React Native: building location features for Swiftlyy HRMS",description:"A step-by-step guide to the Google Maps work-from-home pickers, Places autocomplete, and attendance punch locations on the Swiftlyy HRMS web admin and React Native app.",date:"2026-12-15",minutes:W(y),markdown:y,tags:["React","React Native","Google Maps","Places API"],cover:B,coverWidth:1284,coverHeight:2778,coverAlt:"iPhone screenshot of the Swiftlyy HRMS Choose WFH location screen: a search for Paradise, a map pin, the address Park Lane, Boiguda, Current location, and Confirm location."}];function $(e){return f.find(n=>n.slug===e)}function v(e){const[n,o,i]=e.split("-").map(Number);return new Date(Date.UTC(n,o-1,i)).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function d(e,n,o){let i=document.head.querySelector(`meta[${e}="${n}"]`);const t=!i;i||(i=document.createElement("meta"),i.setAttribute(e,n),document.head.appendChild(i));const s=i.getAttribute("content");return i.setAttribute("content",o),()=>{t?i.remove():s==null?i.removeAttribute("content"):i.setAttribute("content",s)}}function k(e){return new URL(e,window.location.origin).href}function w(e){return`${window.location.origin}${window.location.pathname}${e}`}function b({title:e,description:n,image:o,url:i,type:t="website",published:s}){g.useEffect(()=>{const r=document.title;document.title=e;const h=[d("name","description",n),d("property","og:title",e),d("property","og:description",n),d("property","og:type",t),d("property","og:url",i),d("name","twitter:card",o?"summary_large_image":"summary"),d("name","twitter:title",e),d("name","twitter:description",n)];o&&(h.push(d("property","og:image",o)),h.push(d("name","twitter:image",o))),s&&h.push(d("property","article:published_time",s));let c;return t==="article"&&(c=document.createElement("script"),c.type="application/ld+json",c.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting",headline:e,description:n,image:o?[o]:void 0,url:i,datePublished:s,author:{"@type":"Person",name:"Puneeth Varma",url:"https://www.linkedin.com/in/puneeth-varma-b49a9523a/"}}),document.head.appendChild(c)),()=>{document.title=r,h.forEach(l=>l()),c==null||c.remove()}},[e,n,o,i,t,s])}const S={hidden:{opacity:0,y:16},visible:{opacity:1,y:0}},Y=({route:e})=>{if(g.useEffect(()=>{const n=requestAnimationFrame(()=>{if(e.view==="post"&&e.anchor){const o=document.getElementById(e.anchor);if(o){o.scrollIntoView();return}}window.scrollTo(0,0)});return()=>cancelAnimationFrame(n)},[e.view,e.slug,e.anchor]),e.view==="post"){const n=$(e.slug);return n?a.jsx(z,{post:n}):a.jsx(H,{slug:e.slug})}return a.jsx(F,{})},F=()=>(b({title:"Blog · Puneeth Varma",description:"Notes from Puneeth Varma on React and React Native, starting with Google Maps location features for Swiftlyy HRMS.",url:w("#/blog"),image:k(f[0].cover)}),a.jsxs(x.section,{className:"c-space pt-28 pb-20",variants:S,initial:"hidden",animate:"visible",transition:{duration:.45},children:[a.jsx("a",{href:"#home",className:"blog-back",children:"← Back to home"}),a.jsx("h1",{className:"text-heading mt-6",children:"Blog"}),a.jsx("p",{className:"subtext mt-3 max-w-2xl",children:"Notes from shipping React and React Native products, including the Swiftlyy HRMS mobile app and the web admin."}),a.jsx("div",{className:"mt-10 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full"}),a.jsx("ul",{className:"mt-10 flex flex-col gap-8",children:f.map(e=>a.jsx("li",{children:a.jsxs("a",{href:`#/blog/${e.slug}`,className:"group grid gap-6 rounded-2xl bg-gradient-to-b from-storm to-indigo p-4 transition duration-200 hover:-translate-y-1 sm:p-6 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center",children:[a.jsxs("div",{children:[a.jsxs("p",{className:"text-sm text-sand",children:[v(e.date)," · ",e.minutes," min read"]}),a.jsx("h2",{className:"mt-2 text-2xl text-white md:text-3xl",children:e.title}),a.jsx("p",{className:"subtext mt-3",children:e.description}),a.jsx("ul",{className:"mt-4 flex flex-wrap gap-2",children:e.tags.map(n=>a.jsx("li",{className:"rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-300",children:n},n))}),a.jsxs("p",{className:"mt-5 inline-flex items-center gap-2 text-white",children:["Read post",a.jsx("img",{src:"/puneeth_portifolio-1/assets/arrow-right.svg",className:"w-5",alt:""})]})]}),a.jsx("img",{src:e.cover,alt:"",width:e.coverWidth,height:e.coverHeight,className:"mx-auto h-auto max-h-[28rem] w-auto max-w-full object-contain md:max-h-[34rem]"})]})},e.slug))})]})),z=({post:e})=>(b({title:`${e.title} · Puneeth Varma`,description:e.description,url:w(`#/blog/${e.slug}`),image:k(e.cover),type:"article",published:e.date}),a.jsx(x.article,{className:"c-space pt-28 pb-20",variants:S,initial:"hidden",animate:"visible",transition:{duration:.45},children:a.jsxs("div",{className:"mx-auto w-full min-w-0 max-w-3xl",children:[a.jsxs("div",{className:"flex flex-wrap gap-x-4 gap-y-2",children:[a.jsx("a",{href:"#home",className:"blog-back",children:"← Back to home"}),a.jsx("a",{href:"#/blog",className:"blog-back",children:"All posts"})]}),a.jsxs("header",{className:"mt-6",children:[a.jsxs("p",{className:"text-sm text-sand",children:[v(e.date)," · ",e.minutes," min read · Puneeth Varma"]}),a.jsx("h1",{className:"mt-3 text-3xl font-bold text-white md:text-5xl text-balance",children:e.title}),a.jsx("ul",{className:"mt-4 flex flex-wrap gap-2",children:e.tags.map(n=>a.jsx("li",{className:"rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-300",children:n},n))}),a.jsx(U,{markdown:e.markdown,slug:e.slug})]}),a.jsx("figure",{className:"mt-8 flex justify-center",children:a.jsx("img",{src:e.cover,alt:e.coverAlt,width:e.coverWidth,height:e.coverHeight,className:"blog-shot"})}),a.jsx("div",{className:"blog-prose mt-10",children:a.jsx(_,{source:e.markdown,slug:e.slug})})]})})),H=({slug:e})=>(b({title:"Post not found · Puneeth Varma",description:"That blog post is not on this site.",url:w(`#/blog/${e}`)}),a.jsxs("section",{className:"c-space pt-28 pb-20",children:[a.jsx("a",{href:"#/blog",className:"blog-back",children:"← All posts"}),a.jsx("h1",{className:"text-heading mt-6",children:"Post not found"}),a.jsx("p",{className:"subtext mt-3 max-w-xl",children:"Nothing is published at this address. The blog list has the posts that are live."})]}));export{Y as default};
