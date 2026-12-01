# Marlowe Estates (demo site)

Multi-page React site for a fictional luxury brokerage.

## Run it

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/properties` | All listings, search and filters (`?mode=rent&city=Miami&type=villa&beds=4&wf=1`) |
| `/properties/:id` | Property detail, tour booking, mortgage estimate |
| `/neighbourhoods` | The five cities |
| `/about` | Story, values, team, testimonials |
| `/mortgage` | Mortgage calculator |
| `/contact` | Enquiry form and offices (`?topic=selling` preselects the topic) |

## Where to edit

- **All copy, listings, agents, cities, contact details:** `src/data.js`
- **Colours:** the variables at the top of `src/styles.css` (`--ac` is the accent)
- **Images and videos:** `public/assets/`

## Before going live

- Names, phone numbers (555), addresses, listings and stats are placeholders.
- Photos and videos are placeholders from the design reference; replace them with your own.
- Forms validate and show a confirmation but don't send anywhere yet.
- The site uses client-side routing: on the host, send unknown paths to `index.html`.
