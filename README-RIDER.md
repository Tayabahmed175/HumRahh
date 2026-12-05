# HumRah Rider module — final Figma export

Source of design: `final mock up for rider.zip` (33 mobile frames + 2 flow-lane labels, not app screens). This patch replaces the earlier approximate 22-screen Rider draft. It is based on the original `HumRahh-main.zip` App.js and preserves all 50 non-Rider routes.

## Install (Windows)
1. Stop Metro. Back up your current `App.js` if you edited it after uploading the original project.
2. Extract this ZIP directly into `C:\Users\user\MyApp` (the folder containing package.json). Merge the directories, replace App.js and context/RiderContext.js. Existing driver files, services, native build configuration, and package.json are not replaced. If your own App.js contains custom changes, merge the Rider import, RiderProvider and Rider Stack.Screen entries rather than overwriting those changes.
3. Run `npx react-native start --reset-cache` in one PowerShell terminal.
4. In another terminal, run `npx react-native run-android --no-packager`.
5. Log in/register and choose Rider Mode. Do not use the old RiderScreens.js file; it is no longer imported by App.js and may be deleted if it has no other custom uses.

## Files
- `App.js`: original navigation with 33 Rider routes registered under RiderProvider.
- `components/RiderUI.js`: reusable native header, badge, cards, inputs, buttons, location selectors and map panel.
- `context/RiderContext.js`: in-memory Rider booking, seat, profile, history, and saved-route state.
- `screens/rider/Rider*Screen.js`: each of the 33 named screen files now contains its own complete native screen component. Shared flow helpers and configuration live in `RiderFlowHelpers.js`; `RiderFlows.js` is retained only for legacy imports. `index.js` exports all 33 components.
- `assets/rider/`: only the illustrated map regions cropped from the supplied Figma export. No full-screen images are used to fake the interface. Tap a map panel to open the existing MapLibre/OpenStreetMap DriverMap component; the map modal can request an OSRM road route. Sample artwork is not a live map or live driver position.

## Test the flow
1. Home: select a pickup and destination using the existing LocationSearchModal. To exercise the module without a geocoding request, open Saved Routes and tap Find a Ride on a sample route. The initial current location is a mockup sample, not device GPS.
2. Finding a Ride → Matching Rides → Ride Details → Seat Selection → Confirm Join Request → Request Pending.
3. Request Pending: use the clearly labeled demo controls to accept, decline or expire the request.
4. Waiting for Driver → Driver Approaching → Driver Arrived at Pickup → Vehicle Verification → Rider Onboard → Active Ride → Approaching Drop-off → Arrived at Drop-off → Dropped Off → Trip Summary + Rate Driver. Use demo controls to advance simulated events, or choose alternate cancellation/missed-pickup branches.
5. My Rides: view current ride or history; open historical details. Upcoming example cards and an example history record are samples, not real bookings.
6. Saved Routes: use the + Save New Route button, or tap a saved route's ellipsis to edit/delete. Select locations and save. Route name is optional.
7. Navigation Drawer: switch modes when idle; an active booking shows Switch Mode Blocked. Other drawer destinations not supplied in the Figma export display an explanatory alert or reuse an existing screen.

## Limits
- Figma PNGs are the visual reference; native font rendering, screen size, OS status bar, safe-area insets, scroll behavior, and extra demo controls may differ. No pixel-by-pixel Android comparison was performed. The status bar is the device's actual status bar, not a fake clock.
- No new npm packages. Uses the original vector icons, React Navigation, SafeAreaView, existing LocationSearchModal, DriverMap and routing service. Your previous location API 401/403 errors may still occur: this patch deliberately does not overwrite your geocode.js or routing.js. Use saved example routes to test flow while the search API is being fixed.
- No backend, GPS tracking, real matching, actual schedule service, payment, real penalties, live driver communication or emergency dispatch. Demo data and controls are explicitly local. Filters and schedules update local selections; availability is sample data and seat capacity is the only enforced listing filter. Profile, saved routes, and booking data reset on restart. No sensitive user information is sent by the demo except places you submit via the existing search/routing services. The map illustrations use sample route labels even when your selected route differs.
- Static JavaScript/JSX syntax, relative imports and literal navigation destinations were checked. The original Android Kotlin/Gradle failure remains unresolved; Android build and runtime behavior are not verified.
