# Add Google Maps in React and React Native

These are the steps for adding a Google Map in a React web app and in a React Native app. You get a map, a pin you can drop and drag, a Places search box, and a current-location button.

The samples are illustrations you can adapt. Every key is the placeholder `YOUR_GOOGLE_MAPS_API_KEY`. There is no real key in this page.

The screen below is Choose WFH location on iPhone, from Swiftlyy, an HRMS SaaS platform. The selected place is shown by its address name, Park Lane, Boiguda.

![iPhone screenshot of the Swiftlyy HRMS Choose WFH location screen, with a search for Paradise, a map pin, and the address Park Lane, Boiguda.](https://puneethvarma111.github.io/puneeth_portifolio-1/assets/blog/wfh-choose-location-ios.png)

The screen in the screenshot is the iPhone picker. A search for Paradise, the map pin, and the selected address Park Lane, Boiguda sit above Current location and Confirm location.

## 1. Install the web packages

On the web, load Google Maps with `@googlemaps/js-api-loader` version 2. That package injects the Maps script for you.

```bash
npm install @googlemaps/js-api-loader@2
```

## 2. Add the web API key

The browser reads the key from `VITE_GOOGLE_MAPS_API_KEY`. Vite only exposes variables that start with `VITE_`. Put the placeholder in `.env` and keep that file out of git.

```bash
VITE_GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
```

If the variable is missing, show the text "Map unavailable" and skip the script. An empty key still loads a broken map.

## 3. Turn on the web APIs

In Google Cloud, enable the Maps JavaScript API and Places API (New) for this key. Restrict the key to those APIs and to your site. A key that is restricted to the wrong API loads a blank map while search may still fail, or the other way around.

## 4. Load each Maps library once

Call `setOptions` once, with language `en-IN` and region `IN`. Then call `importLibrary` for `maps`, `places`, and `geocoding`. Save the promise the first time a library is asked for, and return that same promise after that.

Lazy-load the screen that contains the map with `React.lazy`, so the Maps script is not in the first bundle.

```jsx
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
```

## 5. Render the map

Give the map a real element with a height. Google Maps paints nothing, or a grey box, when the element has no size.

```jsx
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
```

The centre in that sample is only a starting camera. Search bias is a separate step.

## 6. Drop a pin and drag it

A click on the map creates one marker. Dragging that marker updates the same marker. Keep a single marker reference so a second click moves the pin instead of stacking markers.

```jsx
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
```

## 7. Read the current location in the browser

The Current location button asks the browser for one fix. Use high accuracy, a 10 second timeout, and no cached position. Tell the person which of the three failures happened: permission denied, position unavailable, or timeout.

```js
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
```

On success, pan the map to that point and run the same pin function from step 6.

## 8. Search with Places on the web

Use the new Places API: `AutocompleteSuggestion.fetchAutocompleteSuggestions`, then `Place.fetchFields` for `location` and `addressComponents`.

Use these rules so the field stays cheap and the list stays current:

1. Limit results to India with `includedRegionCodes: ["in"]`.
2. Bias results to the area the map is showing. If the map has no bounds yet, use a 50 km circle (50000 metres) around the centre.
3. Wait 375 ms after the last keystroke, and ignore queries shorter than 2 characters.
4. Pass one session token through the typing and the final details call, so they count as one session.
5. Ignore a response that is older than a newer keystroke.
6. Cache suggestions for 60 seconds. Key the cache by the query and a rounded map centre. Cache a resolved place by its place id.

```js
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
  const cacheKey = `${trimmed.toLowerCase()}|${centre.lat().toFixed(2)}|${centre.lng().toFixed(2)}`;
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
```

Create the session token when the person focuses the box, and create a new one after they pick a place.

## 9. Show the selection as an address name

Move the pin to `place.location`. The text you show is an address name built from the address components, in the same style as Park Lane, Boiguda. Do not print the raw position as the label.

```js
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
```

For the pin in the screenshot, that label is Park Lane, Boiguda.

## 10. Let the keyboard drive the suggestions

Arrow Down and Arrow Up move the active row. Enter selects it. Escape closes the list. Keep `aria-activedescendant` on the input so the highlighted row and the keyboard stay together.

```jsx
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
```

## 11. Fix grey tiles inside a dialog

If the map is created while its container has no size, the tiles stay grey after the dialog opens. Watch the container with a `ResizeObserver` and trigger a Maps resize when the size changes.

```js
export function watchMapSize(container, map) {
  const observer = new ResizeObserver(() => {
    google.maps.event.trigger(map, "resize");
  });
  observer.observe(container);
  return () => observer.disconnect();
}
```

## 12. Install the React Native packages

Use `react-native-maps` with the Google provider on Android and iOS, and `@react-native-community/geolocation` for the device location.

```bash
npm install react-native-maps @react-native-community/geolocation
```

Enable the Maps SDK for Android, the Maps SDK for iOS, and Places API (New). Restrict each native key to the SDK that uses it.

## 13. Configure Android

Declare fine and coarse location, and pass the Maps SDK key in the manifest. The app asks for fine location first and then coarse, at runtime. The manifest still has to list both.

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
  <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />

  <application>
    <meta-data
      android:name="com.google.android.geo.API_KEY"
      android:value="YOUR_GOOGLE_MAPS_API_KEY" />
  </application>
</manifest>
```

## 14. Configure iOS

Pass the key to the Maps SDK in `AppDelegate` before any map is created. Use the call that matches the language of that file.

```objc
#import <GoogleMaps/GoogleMaps.h>

- (BOOL)application:(UIApplication *)application
    didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  [GMSServices provideAPIKey:@"YOUR_GOOGLE_MAPS_API_KEY"];
  return YES;
}
```

```swift
import GoogleMaps

func application(
  _ application: UIApplication,
  didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
) -> Bool {
  GMSServices.provideAPIKey("YOUR_GOOGLE_MAPS_API_KEY")
  return true
}
```

iOS location is when-in-use. Put the purpose sentence in Info.plist.

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>YOUR_WHEN_IN_USE_PURPOSE</string>
```

## 15. Render the React Native map

Set `provider` to `PROVIDER_GOOGLE` on both platforms so both use the native Maps SDK.

```jsx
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
```

## 16. Ask for location permission

Android requests fine location, then coarse, and shows a short rationale before the system dialog. iOS asks for when-in-use.

```js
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
```

## 17. Read the current location on the phone

The first fix is often empty indoors, so walk a short chain. Android tries high accuracy for 12 seconds, then low accuracy for 20 seconds, then a cached position up to 2 minutes old. iOS tries low accuracy first, then high accuracy, then the cached position. When the person taps Current location for a new pin, skip the cached step and ask for a fresh read.

```js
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
```

iOS attempts in this sample do not set a timeout. The 12 second and 20 second limits are the Android ones. After a fix arrives, move the pin and keep showing the address name once Places has resolved it.

## 18. Search with Places on React Native

There is no JavaScript map object here, so call Places API (New) over HTTP. Autocomplete, then place details, with a field mask so you only ask for the fields you need: the suggestion text and place id, then `location` and `addressComponents`.

Send the same session token on the details request. That closes the session. Use `crypto.randomUUID` when it exists, and another UUID when it does not. A UUID fits the token length Places accepts.

```js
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
  const url = new URL(`https://places.googleapis.com/v1/places/${placeId}`);
  url.searchParams.set("sessionToken", sessionToken);
  const response = await fetch(url, {
    headers: placesHeaders("location,addressComponents"),
  });
  if (!response.ok) throw new Error("Place details failed");
  return response.json();
}
```

Apply the same debounce, minimum length, stale-response guard, and 60 second cache as on the web. Build the visible label with the same address-component helper, and show that string. For this screen the string is Park Lane, Boiguda.

## 19. Bias search to the map you can see

`react-native-maps` reports a centre plus a latitude span and a longitude span. Places wants a rectangle. Half of each span on either side of the centre is that rectangle.

```js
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
```

## 20. Fix a blank map inside an Android modal

`MapView` can mount blank when it is created inside a `Modal` before the modal has a size. On Android, mount the map only after `onShow`, and wait one frame with `requestAnimationFrame`.

```jsx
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
```

Search can still run while the map view is blank, because Places does not need the map view.

## 21. Fix a beige map

A beige rectangle with a working search box is a configuration problem, not a component bug. Search talks to Places. The beige area is the Maps SDK drawing nothing. On Android that means the Maps SDK for Android is not enabled, or the key restrictions do not allow that SDK. Check the enabled APIs and the key restrictions before you change the component.
