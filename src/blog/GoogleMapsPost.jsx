const cover = `${import.meta.env.BASE_URL}assets/blog/wfh-choose-location.png`;

function Snippet({ label, children }) {
  return (
    <div className="my-6">
      <p className="mb-2 text-xs tracking-wide text-neutral-500 uppercase">
        {label}
      </p>
      <pre tabIndex={0}>
        <code>{children}</code>
      </pre>
    </div>
  );
}

const GoogleMapsPost = () => {
  return (
    <>
      <p>
        Swiftlyy is an HRMS SaaS platform. People clock in, apply for leave,
        and sometimes work from home. Two of those flows need a real place: the
        address someone is working from, and the point where they punched
        attendance. This post is how I built those location features on the web
        admin and on the React Native app.
      </p>
      <p>
        I took over the Swiftlyy mobile app and owned it through release on
        Google Play and the App Store. On mobile the work is React Native
        frontend development, backend API integration, and the store release.
        On the web admin I work in the React, TypeScript, and Vite frontend.
        Branch geofencing is part of how the system decides a punch. The
        browser and the app send coordinates. The server reverse-geocodes the
        punch, evaluates the branch geofence, and returns the geofence status
        and the distance from the branch.
      </p>

      <h2>The problem</h2>
      <p>
        A work-from-home day needs an address stored on the employee, not a
        note in a chat thread. A manager later needs a map of who punched in
        and who punched out, and whether that punch was in the office, outside
        the geofence, or a WFH punch. Branches already carry a latitude, a
        longitude, and a radius. The picker can fill those branch coordinates.
        The radius check stays on the server, so the web app and the phone app
        stay in agreement with each other.
      </p>
      <p>
        On 26 November 2026 I replaced the web work-from-home picker. It had
        been Leaflet. It became Google Maps. The same day, on mobile, I added{" "}
        <code>react-native-maps</code> and Places geocoding, and replaced an
        OpenStreetMap picker that ran inside a WebView. Native Maps SDK
        configuration and GPS fallback fixes landed with that change. The
        attendance punch map on the web followed in December 2026.
      </p>
      <figure>
        <img
          src={cover}
          alt="The Choose WFH location sheet in the Swiftlyy HRMS app, with Places autocomplete over a Google Map."
          width={720}
          height={1280}
          className="mx-auto w-full max-w-sm rounded-2xl border border-white/10"
        />
        <figcaption>
          The work-from-home picker in the Swiftlyy HRMS app. Search uses
          Places autocomplete, the pin sits on Google Maps, and Save address
          writes the employee profile.
        </figcaption>
      </figure>

      <h2>The web implementation</h2>
      <p>
        The admin portal loads Maps with <code>@googlemaps/js-api-loader</code>{" "}
        v2. <code>setOptions</code> sets the language to <code>en-IN</code> and
        the region to <code>IN</code>. <code>importLibrary</code> then loads{" "}
        <code>maps</code>, <code>places</code>, and <code>geocoding</code>.
        Each library loads once, the first time a screen needs it, and the
        promise is memoised so the next caller shares the same load. The map
        components are lazy-loaded with <code>React.lazy</code>, so the Maps
        script stays out of the first bundle.
      </p>
      <p>
        The key is read from <code>VITE_GOOGLE_MAPS_API_KEY</code>. When that
        variable is missing, the screen shows a &quot;Map unavailable&quot;
        fallback.
      </p>
      <p>
        The snippets in this post are simplified illustrations of the approach.
        They are not a copy of the Swiftlyy source.
      </p>
      <Snippet label="Load each library once">{`import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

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
}`}</Snippet>
      <p>
        The work-from-home UI is a sheet. The person can search with Places
        autocomplete, choose Current location (browser GPS), click the map to
        drop a pin, or drag the pin. The saved address is stored on the
        employee profile as <code>wfhAddress</code> / <code>wfhAddresses</code>.
        Address, city, state, country, and pincode are built from Google
        address components. Splitting one formatted string on commas breaks as
        soon as a locality contains a comma, which Bengaluru addresses often
        do.
      </p>
      <p>
        The search box is keyboard accessible. Arrow keys move through the
        suggestions, Enter selects the highlighted row, and Esc closes the
        list.
      </p>

      <h3>Attendance punch locations</h3>
      <p>
        In December 2026 I added the punch locations map and the report that
        sits with it. Each employee&apos;s punch-in and punch-out is a coloured
        dot: IN in green, OUT in amber. The selected marker is drawn larger.
        The map fits its bounds to the markers, and a recenter button does that
        again after the user has panned away. The same &quot;Map unavailable&quot;
        fallback is there, plus an &quot;Open in Maps&quot; link.
      </p>
      <p>
        Status badges are In office, Outside geofence, WFH, Location missing,
        and Not configured. The report can filter by status and export CSV,
        PDF, or XLSX. Data comes from{" "}
        <code>GET /api/attendance/dashboard/locations</code>, validated with
        zod. Coordinates arrive as strings or numbers. They are normalised, then
        range-checked, before a marker is created. The attendance calendar uses
        this same location view.
      </p>
      <p>
        Markers live in a <code>Map</code> keyed by id. An update diffs that
        map: new ids are added, moved ids get <code>setPosition</code>, missing
        ids are removed. Rebuilding every marker on each response flickers and
        is easy to leak. Cleanup on unmount removes whatever is left. A
        cancelled flag guards async loads, so a response that returns after the
        sheet has closed cannot touch the map. A <code>ResizeObserver</code>{" "}
        watches the container. Google Maps paints grey tiles when it is created
        inside a sheet or dialog that has no size yet. The observer fires once
        the sheet has laid out, and a resize event fills the tiles in. The
        markers are <code>google.maps.Marker</code> with custom symbols.
      </p>
      <Snippet label="Diff markers instead of recreating them">{`function syncMarkers(map, byId, points) {
  const seen = new Set();
  for (const point of points) {
    seen.add(point.id);
    const existing = byId.get(point.id);
    if (!existing) {
      byId.set(
        point.id,
        new google.maps.Marker({
          map,
          position: point.position,
          label: point.label,
          icon: point.symbol,
        })
      );
    } else {
      existing.setPosition(point.position);
    }
  }
  for (const [id, marker] of byId) {
    if (seen.has(id)) continue;
    marker.setMap(null);
    byId.delete(id);
  }
}`}</Snippet>

      <h3>Web clock-in</h3>
      <p>
        Clock-in on the web reads GPS with high accuracy, a 10 second timeout,
        and no cached position. Denied, unavailable, and timeout each have
        their own message. A single &quot;location failed&quot; string is not
        enough when someone is standing at the office door deciding whether to
        retry, enable permission, or switch to WFH.
      </p>
      <p>
        The punch-in call goes to the backend <code>validateGeoLoc</code>{" "}
        endpoint. The server decides inside or outside the office geofence. A
        failed location check blocks an office clock-in. A WFH punch proceeds
        without location, because that day is already tied to the saved
        work-from-home address.
      </p>

      <h2>The mobile implementation</h2>
      <p>
        The app uses <code>react-native-maps</code> with{" "}
        <code>PROVIDER_GOOGLE</code> on Android and iOS, so both platforms draw
        with the native Maps SDKs. Geolocation goes through{" "}
        <code>@react-native-community/geolocation</code>.
      </p>
      <p>
        The work-from-home picker is a full-screen modal. It has search and
        autocomplete, Use current location, tap to drop a pin, a draggable
        marker, the coordinates of that pin, Save address, and a delete flow
        for a pin that was saved earlier. Saving writes the employee record the
        same way the web does.
      </p>
      <p>
        Permission prompts differ by platform. Android requests fine location,
        then coarse location, and shows a rationale before the system dialog.
        iOS uses when-in-use authorization. The iOS Maps key is provided in{" "}
        <code>AppDelegate</code>.
      </p>
      <p>
        <code>react-native-maps</code> can mount a blank <code>MapView</code>{" "}
        when the view is created inside a <code>Modal</code> before that modal
        has a size. On Android the map is mounted only after the modal&apos;s{" "}
        <code>onShow</code>, deferred one frame with{" "}
        <code>requestAnimationFrame</code>.
      </p>
      <Snippet label="Mount the Android map after the modal is shown">{`function WfhMapModal({ visible }) {
  const [showMap, setShowMap] = useState(false);

  return (
    <Modal
      visible={visible}
      onShow={() => requestAnimationFrame(() => setShowMap(true))}
      onDismiss={() => setShowMap(false)}
    >
      {showMap ? (
        <MapView provider={PROVIDER_GOOGLE} style={{ flex: 1 }} />
      ) : null}
    </Modal>
  );
}`}</Snippet>
      <p>
        Places on mobile is REST, Places API (New): autocomplete, then place
        details. A field mask lists only the fields the picker needs, so the
        details call does not ask for a full place record. There is no
        JavaScript <code>Map</code> object on this side, so the visible region
        from <code>react-native-maps</code> is converted into a rectangle{" "}
        <code>locationBias</code>. The session token is <code>crypto.randomUUID</code>{" "}
        when that exists, with a UUID fallback when it does not.
      </p>
      <Snippet label="Visible region to a Places locationBias rectangle">{`function regionToLocationBias(region) {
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
}`}</Snippet>

      <h2>Places search and cost control</h2>
      <p>
        Web and mobile follow the same search rules, even though one uses{" "}
        <code>AutocompleteSuggestion</code> and <code>Place.fetchFields</code>{" "}
        and the other uses the REST versions of those calls.
      </p>
      <ul>
        <li>
          India only, with <code>includedRegionCodes: [&apos;in&apos;]</code>.
        </li>
        <li>
          Bias toward the area the map is showing. On the web, if bounds are
          not ready yet, the bias falls back to a 50 km circle around the map
          centre.
        </li>
        <li>Debounce of 375 ms, and a minimum of 2 characters.</li>
        <li>
          An autocomplete session token groups the typing and the final details
          lookup into one billed session. Without it, each keystroke can be its
          own billable call.
        </li>
        <li>
          A request counter drops stale responses. A slow result for
          &quot;Adh&quot; must not overwrite a later result for
          &quot;Adhayatma&quot;.
        </li>
        <li>
          Suggestions are cached for 60 seconds in a small LRU. The key is the
          query plus a rounded map centre, so a small pan reuses the list and a
          real move fetches again. A resolved place is cached by place id.
        </li>
      </ul>
      <Snippet label="Session token, India bias, and a stale-response guard">{`let requestSerial = 0;

async function searchPlaces(query, { token, bounds, centre }) {
  const serial = ++requestSerial;
  if (query.trim().length < 2) return [];

  const { suggestions } =
    await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input: query,
      sessionToken: token,
      includedRegionCodes: ["in"],
      locationBias: bounds ?? { center: centre, radius: 50_000 },
    });

  if (serial !== requestSerial) return [];
  return suggestions;
}`}</Snippet>
      <p>
        The caller debounces that function by 375 ms. After the person picks a
        row, <code>Place.fetchFields</code> loads the location and the address
        components on the same session token. The mobile details call sends the
        same idea as a field mask.
      </p>

      <h2>GPS and geofence checks</h2>
      <p>
        Mobile clock-in and clock-out read the fix to 6 decimal places and
        validate with the backend before clock-in. Backend error codes are
        mapped to plain sentences. <code>LOCATION_OUT_OF_BOUNDS</code> becomes
        &quot;You&apos;re outside your office location. Move within the allowed
        radius to clock in.&quot;
      </p>
      <p>
        The reader walks a short chain. Android tries high accuracy for 12
        seconds, then low accuracy for 20 seconds, then a cached position up
        to 2 minutes old. iOS tries low accuracy first, then high accuracy,
        then the cached position. The work-from-home picker requests a fresh
        read.
      </p>
      <Snippet label="Platform GPS order">{`function gpsAttempts(platform) {
  if (platform === "android") {
    return [
      { enableHighAccuracy: true, timeout: 12_000 },
      { enableHighAccuracy: false, timeout: 20_000 },
      { maximumAge: 120_000 },
    ];
  }
  return [
    { enableHighAccuracy: false },
    { enableHighAccuracy: true },
    { maximumAge: 120_000 },
  ];
}`}</Snippet>
      <p>
        Web office clock-in is stricter: high accuracy, 10 seconds, no cached
        position. If that check fails, the office punch is blocked. WFH punches
        proceed without a GPS read. In both clients the distance from the
        branch is a value the server returns with the geofence status.
      </p>

      <h2>Platform bugs and fixes</h2>
      <p>
        Grey tiles on the web were a layout bug. The map was constructed while
        the sheet&apos;s container still had no size. <code>ResizeObserver</code>{" "}
        runs after the sheet opens, triggers a Maps resize, and the tiles
        paint.
      </p>
      <p>
        A blank map inside the Android modal was the <code>MapView</code>{" "}
        mounting before <code>onShow</code>. Waiting for <code>onShow</code>,
        then one animation frame, fixed it. Search could still run, because
        Places does not need the map view.
      </p>
      <p>
        A blank beige map with a working search box was configuration. Search
        talks to Places. The beige rectangle is the Maps SDK drawing nothing.
        On Android that meant the Maps SDK for Android was not enabled, or the
        key restrictions did not allow that SDK. I check enabled APIs and key
        restrictions before I change component code when I see that combination
        again.
      </p>
      <p>
        A missing <code>VITE_GOOGLE_MAPS_API_KEY</code> is handled in the UI.
        The map area shows &quot;Map unavailable&quot; and the rest of the
        sheet still works.
      </p>

      <h2>Testing</h2>
      <p>
        Unit tests cover the geolocation retry chain, permission and timeout
        mapping, Places search and details mapping, the region-to-bias
        conversion, geo error messages, and the picker&apos;s confirm action.
        Those are the paths where a small mistake changes which coordinate, which
        suggestion, or which sentence the user sees. The native map surface
        stays with manual checks on a device.
      </p>

      <h2>Lessons learned</h2>
      <ul>
        <li>
          Load each Maps library once, and only when a screen needs it.
          Memoised <code>importLibrary</code> promises plus{" "}
          <code>React.lazy</code> keep the admin portal&apos;s first load free
          of the Maps script.
        </li>
        <li>
          Treat a blank map as a configuration symptom until the enabled SDKs
          and the key restrictions check out. A working search box only proves
          that Places is reachable.
        </li>
        <li>
          Group autocomplete keystrokes into one session. A session token, a
          375 ms debounce, a two-character minimum, and a 60 second cache are
          enough to keep the field responsive.
        </li>
        <li>
          Keep the geofence decision on the server. It already reverse-geocodes
          the punch and returns status and distance. Two clients computing the
          radius themselves will drift from the server and from each other.
        </li>
        <li>
          Diff markers by id. Watch sheet and dialog containers with{" "}
          <code>ResizeObserver</code>. On Android, mount <code>MapView</code>{" "}
          after the modal is actually shown.
        </li>
        <li>
          Write the GPS failure modes down. Denied, unavailable, timeout, and
          outside the office radius are different situations, and the copy
          should say which one happened.
        </li>
      </ul>

      <h2>Links</h2>
      <ul>
        <li>
          <a href="https://swiftlyy.ai/" target="_blank" rel="noreferrer">
            Swiftlyy
          </a>
        </li>
        <li>
          <a
            href="https://play.google.com/store/apps/details?id=com.swifltyyhrms"
            target="_blank"
            rel="noreferrer"
          >
            Swiftlyy HRMS on Google Play
          </a>
        </li>
        <li>
          <a
            href="https://apps.apple.com/us/app/swiftlyy-hrms/id6821891047"
            target="_blank"
            rel="noreferrer"
          >
            Swiftlyy HRMS on the App Store
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/puneeth-varma-b49a9523a/"
            target="_blank"
            rel="noreferrer"
          >
            Puneeth Varma on LinkedIn
          </a>
        </li>
      </ul>
    </>
  );
};

export default GoogleMapsPost;
