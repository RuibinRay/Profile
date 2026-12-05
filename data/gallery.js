/*
 * data/gallery.js — photos that aren't from one country's travels: friends, family, campus life…
 *
 * They appear in Memories, under the World map, as albums: one album per category (the category is
 * the album's name). Travel photos don't go here: list them under their place in data/travel.js, or
 * upload them to assets/photos/<COUNTRY>/<place>/. A photo here with a `country` joins that
 * country's chapter instead.
 *
 * Each photo:
 *   src       path to the image, e.g. 'assets/media/life/friends/friends-01.webp'. Photos prepared with
 *             tools/prepare_media.py (README → "Prepared photos and certificates") come in three sizes and
 *             the site picks the one each screen needs; any other JPG/PNG/WebP is used as it is
 *   w, h      the width and height of that file in pixels (printed by the tool), so the page can lay it out
 *   alt       what the photo shows, for screen readers
 *   caption   one line shown on the photo
 *   category  the album it belongs to, e.g. 'Friends & Koko' or 'University life'
 *   country   ISO alpha-3 code (optional): puts the photo in that country's chapter, e.g. 'USA'
 *   place     city or place name (optional)
 *   date      'YYYY' or 'YYYY-MM' (optional)
 *   story     a longer note shown when the photo is opened (optional)
 *   public    set to false to keep a photo in the file but off the site
 *
 * Other images: keep them around 1600–2000 px on the long side and under ~500 KB so the page stays fast.
 */
window.SITE = window.SITE || {};

SITE.gallery = {
  photos: [
    { src: 'assets/media/life/friends/friends-01.webp', w: 1536, h: 2048, caption: 'Friends', category: 'Friends & Koko' },
    { src: 'assets/media/life/friends/friends-02.webp', w: 1536, h: 2048, caption: 'Friends', category: 'Friends & Koko' },
    { src: 'assets/media/life/friends/friends-03.webp', w: 1536, h: 2048, caption: 'Friends', category: 'Friends & Koko' },
    { src: 'assets/media/life/friends/friends-04.webp', w: 1536, h: 2048, caption: 'Friends', category: 'Friends & Koko' },
    { src: 'assets/media/life/koko/koko-01.webp', w: 2048, h: 1152, caption: 'My dog Koko', category: 'Friends & Koko' },
    { src: 'assets/media/life/koko/koko-02.webp', w: 2048, h: 1152, caption: 'My dog Koko', category: 'Friends & Koko' },
    // Friends & Family: 42 photos, from the "Photos by Ray" folder
    { src: 'assets/media/life/memories/20250619-beach-sunset-group-back.webp', w: 1280, h: 1707, alt: 'Five people seen from behind raising their arms toward a sunset over the sea', category: 'Friends & Family', date: '2025-06' },
    { src: 'assets/media/life/memories/2026-06-19-shanghai.webp', w: 2048, h: 2048, alt: 'Two people in animal-ear headbands taking a selfie in front of a pastel fairytale castle', caption: 'Shanghai', category: 'Friends & Family', place: 'Shanghai', date: '2026-06' },
    { src: 'assets/media/life/memories/2026-05-17-1310.webp', w: 1536, h: 2048, alt: 'Two people sitting together on a lounger beside an infinity pool and lake', category: 'Friends & Family', date: '2026-05' },
    { src: 'assets/media/life/memories/2025-12-31-toronto.webp', w: 1440, h: 1440, alt: 'Six people posing in front of a large lit Christmas tree with star decorations at dusk', caption: 'Toronto', category: 'Friends & Family', place: 'Toronto', date: '2025-12' },
    { src: 'assets/media/life/memories/20251223-snow-selfie-ray-and-woman.webp', w: 1152, h: 2048, alt: 'Two people in winter clothes taking a selfie beside snowy shrubs and a brick building', category: 'Friends & Family', date: '2025-12' },
    { src: 'assets/media/life/memories/20251227-glass-floor-group-shanghai.webp', w: 1152, h: 2048, alt: 'Six people photographed from below through a glass floor, posing close together', caption: 'On a glass floor, Shanghai', category: 'Friends & Family', date: '2025-12' },
    { src: 'assets/media/life/memories/20250706-beach-group-8-screenshot.webp', w: 2048, h: 921, alt: 'Nine people posing on a sandy beach under a cloudy sky, shown with black side bars', category: 'Friends & Family', date: '2025-07' },
    { src: 'assets/media/life/memories/2025-06-04-costa-rica.webp', w: 1440, h: 1800, alt: 'Two people in a forest stream pool with small waterfalls and lush tropical plants', caption: 'Costa Rica', category: 'Friends & Family', place: 'Costa Rica', date: '2025-06' },
    { src: 'assets/media/life/memories/20250605-ray-selfie-forest-two-women.webp', w: 1536, h: 2048, alt: 'Selfie of three people in front of green trees and a muddy river', category: 'Friends & Family', date: '2025-06' },
    { src: 'assets/media/life/memories/20250615-ray-and-woman-hills-nature.webp', w: 2048, h: 1536, alt: 'Two people at a balcony railing with green forested hills and blue sky behind', category: 'Friends & Family', date: '2025-06' },
    { src: 'assets/media/life/memories/20250619-beach-sunset-group-front.webp', w: 1707, h: 1280, alt: 'Five people in casual clothes posing on a rocky beach at sunset', category: 'Friends & Family', date: '2025-06' },
    { src: 'assets/media/life/memories/2025-04-01-boston-common.webp', w: 1440, h: 1440, alt: 'Three people crouching and sitting near a green Tadpole Playground arch with frog statue', caption: 'Boston Common', category: 'Friends & Family', place: 'Boston Common', date: '2025-04' },
    { src: 'assets/media/life/memories/20250427-polaroids-group-photos.webp', w: 1536, h: 2048, alt: 'Four instant photos of friends posing together indoors, laid on a cream carpet', category: 'Friends & Family', date: '2025-04' },
    { src: 'assets/media/life/memories/2024-09-15-revere-beach.webp', w: 1440, h: 1440, alt: 'Instant photo of five people playfully posing on a beach with high-rise buildings behind', caption: 'Revere Beach', category: 'Friends & Family', place: 'Revere Beach', date: '2024-09' },
    { src: 'assets/media/life/memories/20240926-restaurant-table-group.webp', w: 1536, h: 2048, alt: 'Six people seated at a covered restaurant table, some making hand gestures', category: 'Friends & Family', date: '2024-09' },
    { src: 'assets/media/life/memories/2024-08-11-9258.webp', w: 611, h: 406, alt: 'Man in suit and tie looking at paper, two others beside him at a railing', category: 'Friends & Family', date: '2024-08' },
    { src: 'assets/media/life/memories/2024-01-27-boston-massachusetts.webp', w: 1440, h: 1440, alt: 'Photo-booth print of four people in dark formal wear against a gold geometric backdrop, two frames', caption: 'Boston, Massachusetts', category: 'Friends & Family', place: 'Boston, Massachusetts', date: '2024-01' },
    { src: 'assets/media/life/memories/2023-07-09-tabacon-thermal-resort-spa.webp', w: 1440, h: 1440, alt: 'Three people in a warm pool beside small waterfalls, surrounded by tropical plants', caption: 'Tabacón Thermal Resort, Costa Rica', category: 'Friends & Family', place: 'Tabacón Thermal Resort, Costa Rica', date: '2023-07' },
    { src: 'assets/media/life/memories/2023-06-03-1609.webp', w: 900, h: 900, alt: 'Six young men in black graduation gowns, some with caps, arms around each other', category: 'Friends & Family', date: '2023-06' },
    { src: 'assets/media/life/memories/2023-06-05-playa-conchal-guanacaste-costa-rica.webp', w: 1276, h: 1276, alt: 'Two people in teal water, one holding a drink, the other a ball', caption: 'Playa Conchal, Guanacaste, Costa Rica', category: 'Friends & Family', place: 'Playa Conchal, Guanacaste, Costa Rica', date: '2023-06' },
    { src: 'assets/media/life/memories/2023-06-06-8827.webp', w: 1276, h: 1276, alt: 'Person seen from behind swimming in the open sea, rocky islets on the horizon', category: 'Friends & Family', date: '2023-06' },
    { src: 'assets/media/life/memories/2023-06-25-6724.webp', w: 1440, h: 1440, alt: 'Person lying face down on a small rug between a blue curtain and bedding', category: 'Friends & Family', date: '2023-06' },
    { src: 'assets/media/life/memories/2023-02-12-2924.webp', w: 1440, h: 1440, alt: 'Three people posing with playful gestures in a rocky natural pool', category: 'Friends & Family', date: '2023-02' },
    { src: 'assets/media/life/memories/2023-01-05-9012.webp', w: 1279, h: 958, alt: 'Large group of young people posing with peace signs beside a hotpot table, Christmas garland behind', category: 'Friends & Family', date: '2023-01' },
    { src: 'assets/media/life/memories/2578-graduation-2023-gowns.webp', w: 1202, h: 1800, alt: 'Seven people in bright colored graduation gowns and caps, one holding a 2023 sign', caption: 'Graduation, 2023', category: 'Friends & Family', date: '2023' },
    { src: 'assets/media/life/memories/2022-12-25-6755.webp', w: 1440, h: 1080, alt: 'Four people under a large tree, one sitting on a branch, mountain and house behind', category: 'Friends & Family', date: '2022-12' },
    { src: 'assets/media/life/memories/2022-07-17-7484.webp', w: 960, h: 960, alt: 'Group selfie beside a park railing, one person making a peace sign', category: 'Friends & Family', date: '2022-07' },
    { src: 'assets/media/life/memories/2022-07-17-9310.webp', w: 1080, h: 1080, alt: 'Eight people standing on a city sidewalk corner, some holding drinks, wearing masks', category: 'Friends & Family', date: '2022-07' },
    { src: 'assets/media/life/memories/2021-06-01-7978.webp', w: 1024, h: 1024, alt: 'Collage of old printed photos of young children posing outdoors', category: 'Friends & Family', date: '2021-06' },
    { src: 'assets/media/life/memories/2021-05-30-0759.webp', w: 1440, h: 1440, alt: 'Seven masked young people sitting on concrete steps in front of a covered court', category: 'Friends & Family', date: '2021-05' },
    { src: 'assets/media/life/memories/2020-07-10-8194.webp', w: 1080, h: 1080, alt: 'Man leaning behind four small basketball player figurines on a glass table', category: 'Friends & Family', date: '2020-07' },
    { src: 'assets/media/life/memories/2020-04-24-6802.webp', w: 1440, h: 1440, alt: 'Two people holding wine glasses beside a lit pool at night, birthday cake in front', category: 'Friends & Family', date: '2020-04' },
    { src: 'assets/media/life/memories/2019-12-04-0434.webp', w: 1080, h: 1080, alt: 'Nine people in winter clothes sitting on a bench in front of a red maple-leaf wall mural', category: 'Friends & Family', date: '2019-12' },
    { src: 'assets/media/life/memories/2019-12-31-6548.webp', w: 873, h: 873, alt: 'Four young men posing outdoors against a fence with greenery, two holding cups', category: 'Friends & Family', date: '2019-12' },
    { src: 'assets/media/life/memories/6139-selfie-ray-and-woman.webp', w: 2048, h: 1154, alt: 'Two people taking a selfie, one making a peace sign, in front of a large inscribed boulder', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/6147-couple-traditional-costume.webp', w: 2048, h: 1151, alt: 'Two people in ornate traditional costumes before a gold folding screen with lotus flowers', caption: 'In traditional costume', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/6137-woman-at-korean-bbq.webp', w: 2048, h: 1151, alt: 'Smiling woman making hang-loose gestures across a table with a barbecue grill', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/2584-graduation-lifting-friend-2.webp', w: 2048, h: 1367, alt: 'Seven young men in a studio, lifting one of them sideways', caption: 'Graduation photos', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/2580-graduation-party-props.webp', w: 2048, h: 1367, alt: 'Seven people in a studio wearing novelty hats, glasses and holding emoji pillows', caption: 'Graduation photos', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/491-group-canada-maple-leaf.webp', w: 1152, h: 2048, alt: 'Six people seated on a bench in front of a red maple leaf wall mural', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/group-selfie-shanghai-oriental-pearl-tower.webp', w: 2048, h: 1152, alt: 'Upward-angle selfie of six faces circled around, with a lit tower beside them', caption: 'By the Oriental Pearl Tower, Shanghai', category: 'Friends & Family' },
    { src: 'assets/media/life/memories/2583-graduation-lifting-friend.webp', w: 2048, h: 1367, alt: 'Six friends in a studio, lifting one of them sideways', caption: 'Graduation photos', category: 'Friends & Family' },
    // Views: 23 photos, from the "Photos by Ray" folder
    { src: 'assets/media/life/memories/6146-shanghai-lujiazui-night.webp', w: 2048, h: 1151, alt: 'Illuminated skyline across a river at night, with Oriental Pearl Tower glowing red', caption: 'Lujiazui, Shanghai, at night', category: 'Views' },
    { src: 'assets/media/life/memories/2026-06-10-changchun-shanghai-yiwu.webp', w: 1440, h: 1080, alt: 'Multi-level indoor shopping atrium with glass lattice roof, rock feature, shops and a Starbucks sign', category: 'Views', date: '2026-06' },
    { src: 'assets/media/life/memories/2026-06-10-shenzhen.webp', w: 1440, h: 1440, alt: 'Spiral tunnel of bookshelves with a curved table of books and orange lighting', caption: 'Shenzhen', category: 'Views', place: 'Shenzhen', date: '2026-06' },
    { src: 'assets/media/life/memories/2026-06-11-seoul-south-korea.webp', w: 1440, h: 1440, alt: 'Street corner with a large curved building with colorful 20th-anniversary graphics; sign reads KT&G in Korean and English', caption: 'Seoul, South Korea', category: 'Views', place: 'Seoul, South Korea', date: '2026-06' },
    { src: 'assets/media/life/memories/2025-03-01-8392.webp', w: 1440, h: 1440, alt: 'Large stone mansion at the end of a gravel path lined with bare trees', category: 'Views', date: '2025-03' },
    { src: 'assets/media/life/memories/2025-01-12-las-vegas.webp', w: 1440, h: 1440, alt: 'Covered pedestrian street with a bright neon LED canopy overhead and glowing signs', caption: 'Las Vegas', category: 'Views', place: 'Las Vegas', date: '2025-01' },
    { src: 'assets/media/life/memories/2024-10-31-9876.webp', w: 1440, h: 1440, alt: 'Autumn forest with fallen orange leaves, evergreen saplings and a large boulder', category: 'Views', date: '2024-10' },
    { src: 'assets/media/life/memories/2023-06-25-1193.webp', w: 1440, h: 1440, alt: 'Red and green apartment buildings with balconies behind parked SUVs; plate reads Costa Rica', category: 'Views', date: '2023-06' },
    { src: 'assets/media/life/memories/2022-12-19-4009.webp', w: 1440, h: 1080, alt: 'White Suzuki outboard motor on a boat over green water, forested rocky coastline beyond', category: 'Views', date: '2022-12' },
    { src: 'assets/media/life/memories/2022-07-15-6017.webp', w: 1440, h: 1440, alt: 'Dark, blurry night shot of a curved brick building with windows and awnings', category: 'Views', date: '2022-07' },
    { src: 'assets/media/life/memories/2022-07-15-6250.webp', w: 1440, h: 1440, alt: 'Beach at dusk with a Ferris wheel, roller coaster and seagulls; blurry head in foreground', category: 'Views', date: '2022-07' },
    { src: 'assets/media/life/memories/2022-07-18-8732.webp', w: 1440, h: 1440, alt: 'Museum gallery with a giant desk lamp sculpture, red lounge chair and framed photographs', category: 'Views', date: '2022-07' },
    { src: 'assets/media/life/memories/2020-12-06-8864.webp', w: 1080, h: 1080, alt: 'Green hillside valley under blue sky with large white clouds', category: 'Views', date: '2020-12' },
    { src: 'assets/media/life/memories/2020-11-09-1681.webp', w: 1440, h: 1440, alt: 'Two hikers descending mossy stone steps through dense green forest', category: 'Views', date: '2020-11' },
    { src: 'assets/media/life/memories/img-6223.webp', w: 1365, h: 2048, alt: 'White church steeple and brick clock tower against deep blue sky, modern buildings around', category: 'Views' },
    { src: 'assets/media/life/memories/6138-dalian-forest-zoo-entrance.webp', w: 2048, h: 1151, alt: 'Ferris wheel and rock-style gate over a crowded parking lot; sign reads Dalian Forest Zoo in Chinese', caption: 'Dalian Forest Zoo', category: 'Views' },
    { src: 'assets/media/life/memories/img-6209.webp', w: 2048, h: 1365, alt: 'Park with stone benches, bare trees, a columned bandstand and city buildings behind', category: 'Views' },
    { src: 'assets/media/life/memories/img-6210.webp', w: 2048, h: 1365, alt: 'Empty paved park plaza with a pavilion, bare trees and clear blue sky', category: 'Views' },
    { src: 'assets/media/life/memories/6145-shanghai-lujiazui-day.webp', w: 2048, h: 1536, alt: 'Hazy river skyline with the Oriental Pearl Tower, skyscrapers and cargo barges in Shanghai', caption: 'Lujiazui, Shanghai, by day', category: 'Views' },
    { src: 'assets/media/life/memories/6149-13de-marzo-teddy-store.webp', w: 1536, h: 2048, alt: 'Storefront reading 13DE MARZO with giant teddy bears in windows, two drinks with bear charms in foreground', caption: '13 de Marzo', category: 'Views' },
    { src: 'assets/media/life/memories/6141-coastal-bay-sea-bridge.webp', w: 2048, h: 1151, alt: 'Elevated view of a bay with small islands, a parking lot and multi-lane sea bridge', caption: 'A bay and its sea bridge', category: 'Views' },
    { src: 'assets/media/life/memories/6140-coastal-bay-sea-bridge.webp', w: 2048, h: 1151, alt: 'Elevated view of forested hills, calm sea and a long curved multi-lane bridge', caption: 'A bay and its sea bridge', category: 'Views' },
    { src: 'assets/media/life/memories/6135-shinchan-korean-bbq-restaurant.webp', w: 2048, h: 1151, alt: 'Restaurant booths with grills, cartoon character decor, posters and built-in screens', caption: 'A Shin-chan Korean barbecue restaurant', category: 'Views' },
    // Ray and Nature: 16 photos, from the "Photos by Ray" folder
    { src: 'assets/media/life/memories/6140-coastal-bay-sea-bridge.webp', w: 2048, h: 1151, alt: 'Elevated view of forested hills, calm sea and a long curved multi-lane bridge', caption: 'A bay and its sea bridge', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/2578-graduation-2023-gowns.webp', w: 1202, h: 1800, alt: 'Seven people in bright colored graduation gowns and caps, one holding a 2023 sign', caption: 'Graduation, 2023', category: 'Ray and Nature', date: '2023' },
    { src: 'assets/media/life/memories/6139-selfie-ray-and-woman.webp', w: 2048, h: 1154, alt: 'Two people taking a selfie, one making a peace sign, in front of a large inscribed boulder', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/6146-shanghai-lujiazui-night.webp', w: 2048, h: 1151, alt: 'Illuminated skyline across a river at night, with Oriental Pearl Tower glowing red', caption: 'Lujiazui, Shanghai, at night', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/img-6223.webp', w: 1365, h: 2048, alt: 'White church steeple and brick clock tower against deep blue sky, modern buildings around', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/6138-dalian-forest-zoo-entrance.webp', w: 2048, h: 1151, alt: 'Ferris wheel and rock-style gate over a crowded parking lot; sign reads Dalian Forest Zoo in Chinese', caption: 'Dalian Forest Zoo', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/img-6209.webp', w: 2048, h: 1365, alt: 'Park with stone benches, bare trees, a columned bandstand and city buildings behind', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/2584-graduation-lifting-friend-2.webp', w: 2048, h: 1367, alt: 'Seven young men in a studio, lifting one of them sideways', caption: 'Graduation photos', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/2580-graduation-party-props.webp', w: 2048, h: 1367, alt: 'Seven people in a studio wearing novelty hats, glasses and holding emoji pillows', caption: 'Graduation photos', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/491-group-canada-maple-leaf.webp', w: 1152, h: 2048, alt: 'Six people seated on a bench in front of a red maple leaf wall mural', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/img-6210.webp', w: 2048, h: 1365, alt: 'Empty paved park plaza with a pavilion, bare trees and clear blue sky', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/2583-graduation-lifting-friend.webp', w: 2048, h: 1367, alt: 'Six friends in a studio, lifting one of them sideways', caption: 'Graduation photos', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/6145-shanghai-lujiazui-day.webp', w: 2048, h: 1536, alt: 'Hazy river skyline with the Oriental Pearl Tower, skyscrapers and cargo barges in Shanghai', caption: 'Lujiazui, Shanghai, by day', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/6149-13de-marzo-teddy-store.webp', w: 1536, h: 2048, alt: 'Storefront reading 13DE MARZO with giant teddy bears in windows, two drinks with bear charms in foreground', caption: '13 de Marzo', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/6141-coastal-bay-sea-bridge.webp', w: 2048, h: 1151, alt: 'Elevated view of a bay with small islands, a parking lot and multi-lane sea bridge', caption: 'A bay and its sea bridge', category: 'Ray and Nature' },
    { src: 'assets/media/life/memories/6135-shinchan-korean-bbq-restaurant.webp', w: 2048, h: 1151, alt: 'Restaurant booths with grills, cartoon character decor, posters and built-in screens', caption: 'A Shin-chan Korean barbecue restaurant', category: 'Ray and Nature' },
    // Other: 14 photos, from the "Photos by Ray" folder
    { src: 'assets/media/life/memories/2019-08-28-1593.webp', w: 991, h: 991, alt: 'Black and white long-haired dog sitting on a tiled floor, looking at camera', category: 'Other', date: '2019-08' },
    { src: 'assets/media/life/memories/2022-03-30-6861.webp', w: 1080, h: 1080, alt: 'Brown and white puppy lying on a wood floor near a laundry basket', category: 'Other', date: '2022-03' },
    { src: 'assets/media/life/memories/2022-01-31-7306.webp', w: 1080, h: 1080, alt: 'Sleeping newborn puppy, white and brown, curled on a gray carpet', category: 'Other', date: '2022-01' },
    { src: 'assets/media/life/memories/2022-01-28-6958.webp', w: 1440, h: 1440, alt: 'Close-up of a newborn black and white puppy\'s pink paw held against a fingertip', category: 'Other', date: '2022-01' },
    { src: 'assets/media/life/memories/2021-05-26-1660.webp', w: 1440, h: 810, alt: 'Silhouette of a seated person facing a swirling pink and blue stylized sky', category: 'Other', date: '2021-05' },
    { src: 'assets/media/life/memories/2019-11-17-7693.webp', w: 1080, h: 1080, alt: 'Black and white dog sitting on grass, looking left, leash visible', category: 'Other', date: '2019-11' },
    { src: 'assets/media/life/memories/img-6170.webp', w: 1365, h: 2048, alt: 'Gray squirrel standing on grass with leaves, a dark pole crossing the frame', category: 'Other' },
    { src: 'assets/media/life/memories/6143-stuffed-squid.webp', w: 1151, h: 2048, alt: 'Plate of stuffed squid with green oil and orange sauce on a white tablecloth', caption: 'Stuffed squid', category: 'Other' },
    { src: 'assets/media/life/memories/img-6171.webp', w: 1365, h: 2048, alt: 'Pigeon walking on patchy sunlit grass and twigs', category: 'Other' },
    { src: 'assets/media/life/memories/img-6150.webp', w: 1365, h: 2048, alt: 'Gray squirrel on sunlit grass, caught mid-movement, slightly soft', category: 'Other' },
    { src: 'assets/media/life/memories/6148-red-pot-noodle-soup.webp', w: 1440, h: 1920, alt: 'Dark red lidded ceramic pot holding orange broth with folded noodle, on a white plate', caption: 'Noodle soup in a clay pot', category: 'Other' },
    { src: 'assets/media/life/memories/6144-beef-wellington.webp', w: 1151, h: 2048, alt: 'Three sliced portions of beef wellington on a plate with a card reading Beef Wellington', caption: 'Beef Wellington', category: 'Other' },
    { src: 'assets/media/life/memories/6136-korean-bbq-table.webp', w: 2048, h: 1151, alt: 'Table with a grill of pork belly, raw meat platters and side dishes', caption: 'Korean barbecue', category: 'Other' },
    { src: 'assets/media/life/memories/6142-spotted-deer.webp', w: 1151, h: 2048, alt: 'Spotted deer sniffing a black trash bag among bushes', caption: 'A spotted deer', category: 'Other' }
    // { src: 'assets/media/life/campus/campus-01.webp', w: 2048, h: 1536, alt: '…', caption: '…', category: 'University life', date: '2025-10', story: '', public: true },
  ]
};
