# Photo queue (own photography for CarRentalGrid)

Made with ElevenLabs `bytedance-seedream-5-pro` (2K). Free plan: about 3 images a day, so 3 a day are made by a scheduled task.
For each item: generate, download the PNG (host elevenlabsusercontent.com, use the exact signed URL), check it by eye
(no text/letters, no logos, no AI artefacts on cars or hands; regenerate next day if bad), resize to
`media/<key>-{500,960,1280,1920}.jpg` (quality 84, progressive), then point the old keys at it in `worker/premium.js`
(`PHOTO_RENAMES` entry: `{ key: '<key>', src: 'gh:<key>', alt: '<alt>' }`; for keys in `PHOTO_SWAPS`, delete them there and
add a rename instead; for keys only in `ALLOW`, add a rename). Push to main (auto-deploys), check the live page, tick the item.

Style suffix added to every prompt:
"Editorial photograph for a premium travel brand, medium-format camera, natural light, muted earthy palette with warm ivory
highlights and deep graphite shadows, subtle film grain, calm uncluttered composition. Photorealistic. Absolutely no text,
no letters, no words, no signs with writing, no watermark, no logos or brand badges, blank license plates."
Never ask for space "for headline text" (the model then writes text).

| done | key | replaces | ratio | alt | prompt |
|---|---|---|---|---|---|
| x | cghero | hero | 16:9 | A dark hatchback on a cliff road high above the Mediterranean, seen from the air | High aerial drone photograph of a single dark graphite compact hatchback on a narrow cliff road carved into a pale limestone headland, deep blue sea below, dry golden scrub, long late-afternoon shadows |
| x | cgmalaga | malaga | 4:3 | A white city car on the palm-lined seafront in Málaga, with the old fortress on the hill behind | A white compact car parked on a palm-lined seafront promenade in Málaga, the harbour and a hill with old Moorish fortress walls in the distance, golden hour |
|  | cgmallorca | mallorca | 4:3 | A silver car on the winding cliff road to a lighthouse in northern Mallorca | A small silver car on a winding road along steep limestone cliffs above a turquoise sea in northern Mallorca, a white lighthouse on the far headland, clear late-afternoon light |
|  | cgfaro | faro, faroarch | 4:3 | A car parked above the golden cliffs and coves of the Algarve coast | A sand-coloured hatchback parked on a clifftop track above golden sandstone cliffs, sea stacks and turquoise coves on the Algarve coast of Portugal, warm evening light |
|  | cgrome | rome | 4:3 | A small green car on a quiet cobbled street in Rome | A small dark green car parked on a quiet cobbled street in Rome, ochre and terracotta façades with green shutters and ivy, soft early-morning light |
|  | cgtenerife | tenerife | 4:3 | A white SUV crossing the lava fields below Mount Teide, Tenerife | A white SUV on an empty road crossing dark volcanic lava fields in Teide National Park, Tenerife, the snow-dusted volcano peak behind, late-afternoon light |
|  | cgmarrakech | marrakech | 4:3 | A cream car beside a terracotta wall and palm trees in Marrakech | A cream-coloured car parked beside a terracotta pink wall with a carved wooden door in Marrakech, tall palm trees, the snow-capped Atlas mountains faint on the horizon, warm dusk light |
|  | cgalicante | alicante | 4:3 | A grey estate car on the coast road above the bay of Alicante at dusk | A grey estate car on a coastal road above a wide Mediterranean bay with a long sandy beach, a white city and a castle on a rocky hill, dry mountains behind, dusk |
|  | cgmiami | miami, miamibay | 4:3 | A white convertible on a causeway towards the Miami skyline at blue hour | A white convertible on a palm-lined causeway across Biscayne Bay towards the Miami skyline at blue hour, city lights reflecting on calm water |
|  | cgeconomy | careconomy, carsmall | 4:3 | A small pastel-blue city car in a whitewashed village lane | A small pastel-blue city car parked in a narrow sunlit lane of a whitewashed Mediterranean village, bougainvillea on the walls, soft morning light |
|  | cgcompact | cargolf, carcompact | 4:3 | A white compact hatchback by a stone wall on a country road | A white five-door compact hatchback parked beside a dry-stone wall on a quiet country road lined with olive trees, three-quarter front view, golden light |
|  | cgsuv | carsuv | 4:3 | A dark green SUV at a mountain pass overlook | A dark olive-green mid-size SUV parked on a gravel overlook at a high mountain pass, alpine meadows and switchback road below, crisp late-afternoon light |
|  | cgautomatic | gearauto | 4:3 | The automatic gear selector and console of a modern car | Close-up inside a modern car: a minimalist automatic gear selector and centre console in tan leather and brushed metal, warm daylight through the windscreen, shallow depth of field |
|  | cgseven | carseven | 4:3 | A seven-seat SUV with its boot open outside a holiday villa | A large pale grey seven-seat family SUV with its tailgate open, suitcases in the boot, parked on the gravel drive of a stone holiday villa with cypress trees, warm evening light, no people |
|  | cgelectric | evplug | 4:3 | A white electric car charging beside a pine forest | A sleek white electric car plugged in at a minimalist charging post beside a pine forest, cable connected, soft overcast morning light |
|  | cgconvertible | carconvertible | 4:3 | A red roadster with the roof down on a coast road | A deep red two-seat roadster with the roof down driving along an empty coastal road beside the sea, low golden sun |
|  | cgluxury | carluxury | 4:3 | A black luxury saloon outside a grand hotel at dusk | A black luxury saloon parked in front of the stone entrance of a grand hotel at dusk, warm lantern light, no people |
|  | cgairport | agpairport (PLACE_RENAMES, keep keepOn) | 4:3 | A traveller walking towards rental cars outside an airport terminal at dusk | A traveller seen from behind pulling a suitcase towards a row of clean rental cars outside a modern glass airport terminal at dusk, an airliner far behind |
|  | cgcabin | golfcockpit | 4:3 | A driver's view of a winding road through the windscreen | Driver's point of view inside a modern car cabin: hands on a leather steering wheel, a winding road through dry hills ahead, warm low sun |
|  | cgnext | bixby | 16:9 | A lone car on a switchback road climbing out of a red-rock gorge | High aerial photograph of a lone car on a serpentine switchback road climbing out of a deep red-rock gorge with a thin green river valley below, late-afternoon light |
|  | cgsigning | signing, contract | 4:3 | A hand signing a rental agreement next to a car key and passport | Close-up of a hand signing a printed agreement with a fountain pen on a light oak desk, a car key and a passport beside it, soft window light, shallow depth of field so the paper is unreadable |
|  | cgcompare | stelvio | 4:3 | A small hatchback and an SUV side by side at a mountain viewpoint | Two different cars, a small white hatchback and a dark grey SUV, parked side by side at a viewpoint on an empty mountain road, mist in the valleys, calm morning light, no people |
|  | cgguides | calendar | 4:3 | A road map, car key and espresso on a café table | An open paper road map without readable labels on a wooden café table, a car key, sunglasses and an espresso beside it, soft morning light |
|  | cgkeys | carkeys | 4:3 | A car key handed over across a counter | Close-up of one hand passing a modern car key fob to another hand across a pale stone counter, warm ambient light, shallow depth of field |
|  | cgdesk | rentalcounters | 4:3 | A calm car rental counter in an airport arrivals hall | A calm modern car rental service counter in a bright airport arrivals hall, pale stone and oak, warm pendant lights, a traveller with a suitcase at the counter seen from behind |
|  | cgcoast | sunriseroad | 16:9 | A car crossing a low bridge between islands on an ocean road | Aerial photograph of a single car crossing a low curved bridge between small rocky islands on a northern ocean coast road, dark sea, soft overcast evening light |
|  | cgroad | coast | 16:9 | A grey car on a road through golden hills and cypress trees | A dark grey car on an empty two-lane road through rolling golden hills and lone cypress trees, low side angle, warm late-afternoon light |
|  | cgcard | creditcard | 4:3 | A bank card held over a payment terminal at a rental desk | Close-up of a hand holding a plain dark bank card above a card payment terminal on a pale stone counter, a car key beside it, warm ambient light |
