
## Food pantry / food bank section for funders (11 Nov 2026)
- The "What funders receive" list states reporting commitments (updates, photos, financial reports on request, recognition). Confirm the organization is happy to offer these.
- Funding-package button opens an email: make sure a short funding package (PDF) is ready to send back.

## Share previews (11 Nov 2026)
- [x] Live address is https://nnayadivinereachservices.com (from the FTP account, 11 Nov). ndrs.ca is not on HostGator: if the client owns it, redirect it here.
- [ ] The share card `public/social/home.jpg` is a designed brand card. Replace with a real NDRS photo the client owns (several photos in `Images/` carry other people's watermarks or look AI-generated, so they were not used).
- [ ] Hero cover image is still hosted on static.readdy.ai (`FilmChapter.tsx`): move it to Cloudinary or the repo.

## Contact details (11 Nov 2026, from the client)
- [x] Email nnayadivinereachservices@gmail.com, phone (647) 657-8716 (Canadian organisation: the Nigerian number was removed 13 Nov 2026), address 101 West Drive, Unit 3, Brampton, ON L6T 2J6: in `src/lib/contact.ts`, used in the contact section, footer, phone menu, donate section and Google structured data.
- [x] Web3Forms key for nnayadivinereachservices@gmail.com added 12 Nov 2026 (`WEB3FORMS_KEY` in `src/lib/contact.ts`): the contact form sends straight to that inbox.
- [ ] Office hours, social media links, registered charity number and tax-receipt details: removed from view until confirmed (they showed as "[to be added]").
- [ ] Online donation link: the Donate button opens an email to NDRS until a donation page exists.

## Programs and photos (3 Dec 2026)
- Programs named in NDRS's own style (Igbo words: nri = food, ndu = life, nne = mother, obi = heart, aka = hand, nnabata = welcome; please have an Igbo speaker confirm): Nri Community Table, Ndu Youth Rising, Nne Circle, Senior Breeze (kept), Obi Wellness, Nnabata Welcome, Aka Skills Lab, Igbo Roots & Generations (kept).
- African-setting pictures replaced with free Pexels photos in North American settings: the opening film (an AI clip of dancers on a red-earth field) is now a still photo of a family in African print at home; the Igbo Roots photo (elders on a street lined with palm trees) is now a father and daughter drumming at home; the contact panel's red-earth landscape is now an Ontario field at sunset. Add NDRS's own footage in `FilmChapter.tsx` (VIDEO) when available.

## NDRS's own photos added (25 Dec 2026)
- 15 real photos from 21 Dec 2026 (WhatsApp, supplied by Jacques; consent for faces confirmed by Jacques) in `public/media/ndrs/`, plus the 15-second packing video.
- Now real: the opening picture (volunteer packing hampers), "Every connection matters" (hamper crates of canned food), the contact panel (three people smiling at the office), and two new gallery albums: "December Food Hampers" (8 photos + video) and "Together at the Office" (7 photos).
- [ ] Confirm what the office occasion was (client visit, orientation, partner meeting...) so the album title and description can say so; it is written neutrally for now.
- Still stock (no matching real photo yet): "Every generation, one welcome" and "Igbo Roots & Generations" panels.
