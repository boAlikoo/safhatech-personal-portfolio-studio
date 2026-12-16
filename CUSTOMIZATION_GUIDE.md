# Customize a customer portfolio

1. Copy the complete `Source-Code/` folder into the customer’s independent project. Leave dependencies and build output behind, then run `npm ci`.
2. In `src/data/profile.json`, assign a unique lowercase ID such as `mira-studio`. Edit `initials`, `name`, `headline`, `headlineStrong`, `headlineAccent`, `intro`, `location`, `bio`, and the contact section wording. Bilingual objects always have `en` and `ar`.
3. Add a WebP portrait to `public/images/`. Set the actual dimensions and bilingual alt text in the portrait object. Use the same structure for `aboutPhoto`, or set either to `null`.
4. Edit `src/data/projects.json` to add, remove or reorder projects. Set `visible` to false to hide a project. Featured items sort first, then lower `order` values. Leave live and source links blank when they are unavailable. Mark fictional projects with `demo: true`.
5. In `src/data/experience.json` and `education.json`, add one object per entry. Use four-digit strings for years and `null` for the end of an ongoing entry. Entries sort newest-first. Use an empty array when a customer has no experience.
6. Edit `src/data/skills.json` and the optional files for certifications, achievements, languages and services. Assign unique IDs. In `settings.json`, enable each optional section you want. Empty sections stay hidden.
7. Put the CV in `public/documents/` and set `profile.cv` to `{"path":"/documents/mira-cv.pdf","filename":"Mira-CV.pdf"}`. Use `null` to hide the download. Review the PDF for private phone numbers, addresses and other details before publishing. Everything under `public/` is accessible to visitors.
8. Edit palette, fonts, width and gutter in `src/data/theme.json`. Replace local font files and the CSS in `public/fonts/` when changing typefaces. Include the appropriate licenses and test both scripts.
9. Edit both files in `src/locales/` for button, section and navigation labels. Use `settings.defaultLanguage` to choose the first-visit language. The visitor’s choice is stored under the profile ID.
10. Configure verified contact details under `profile.contact`. Write WhatsApp as digits including country code and telephone with a leading plus. Use HTTPS profile URLs. To add a link, append an entry with `id`, bilingual `label` and `url` to `additional`.
11. Update `profile.metadata` and the initial tags in `index.html` for browsers and crawlers. Use an absolute image URL in the Open Graph tag once the customer has a public domain. Set `metadata.favicon` and the HTML icon link to the same asset.
12. Run `npm run validate`, `npm test`, `npm run lint`, and `npm run build`. Preview with `npm run preview`. Check both languages, the portfolio dialog, CV download and contact links before deploying `dist/` for that customer.

### Example portrait

```json
{
  "src": "/images/mira.webp",
  "alt": { "en": "Portrait of Mira", "ar": "صورة ميرا" },
  "width": 1200,
  "height": 900
}
```

### Example project

```json
{
  "id": "mira-studio",
  "title": { "en": "Mira Studio", "ar": "استوديو ميرا" },
  "category": { "en": "Studio website", "ar": "موقع استوديو" },
  "summary": { "en": "A concise service showcase.", "ar": "عرض موجز للخدمات." },
  "description": { "en": "An accessible, image-led website.", "ar": "موقع سهل الاستخدام يركّز على الصور." },
  "cover": { "src": "/images/studio.webp", "alt": { "en": "Studio homepage", "ar": "صفحة الاستوديو الرئيسية" }, "width": 1200, "height": 800 },
  "images": [],
  "skills": [{ "en": "Design", "ar": "تصميم" }],
  "liveUrl": "",
  "githubUrl": "",
  "featured": true,
  "visible": true,
  "demo": true,
  "order": 1
}
```

Routine edits belong in JSON, assets or the initial metadata. The React files, validation and CSS implement the template and usually need no edits for a customer content update.

## Moving a customer into Studio

Duplicate Studio-Edition/Source-Code independently. Transfer the customer's src/data JSON and src/locales files and copy their referenced images and documents into public at the same paths. Keep the Studio theme.json to retain the Studio palette and type. The schema and validation rules are shared. Set the static metadata in index.html for the customer and run validation, tests and build before publishing.
