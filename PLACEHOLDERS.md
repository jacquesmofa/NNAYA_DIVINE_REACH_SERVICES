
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

## Multi-page redesign (25 Dec 2026, branch `multi-page`, preview https://jacquesmofa.github.io/NNAYA_DIVINE_REACH_SERVICES/)
Layout taken from Jacques' Readdy version "NDRS Brampton Community Service 2 best", kept in NNAYA's colours. Separate pages:
Home, About, Programs, Igbo Roots, Gallery, Get Support, Volunteer, Partner, Donate, Contact, Privacy, Accessibility.
- Program names are the client's own list (11 programs + Igbo Roots & Generations). The Igbo-style names written for the
  one-page site (Nri Community Table, Ndu Youth Rising, Nne Circle, Obi Wellness, Aka Skills Lab, Nnabata Welcome) are no longer used.
- Hidden until NDRS supplies them (nothing is shown in their place):
  - [ ] Founding story and founding year (About)
  - [ ] Executive Director, board members, leadership photos and biographies (About)
  - [ ] Whether programs are free (FAQ question left out)
  - [ ] Online donation link (Donate page offers phone, email and the donation-interest form instead) and tax-receipt status
  - [ ] Partner names and logos (Partner page)
  - [ ] Verified impact figures (the reference's Impact page was not published) and real news items (News page not published)
  - [ ] Registered charity number (footer)
- Privacy and Accessibility pages describe how this website works (form delivery by Web3Forms, no tracking cookies or analytics,
  WCAG 2.1 AA aim). NDRS should read and approve them.
- Photos: NDRS's own photos (Nov 8 food drive, Nov 17 hamper packing, Dec 21 hampers and office) on Home, About, Donate,
  Volunteer, Gallery. The reference's 4 Nov photo set was NOT used: several carry other photographers' watermarks, are
  internet festival photos or look AI-generated. Its AI panel pictures and AI opening film were replaced.
- Licence-free Pexels stand-ins (swap for NDRS photos when available): opening 6190863, "Support for every generation"
  6190862, Igbo Roots panel 6190864, "Every connection matters" 8914051, Contact 32224247, About 4262183,
  Programs 27254257, Igbo Roots page 6190865 / 6189934 / 6189928 / 6193567, Get Support 7579112, Partner 7414271.
