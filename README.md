# Battlefinder Atlas

Build a mobile-first React web app called "Warmonger": a free tool that helps writers, worldbuilders, game masters and screenwriters find real historical battles that resemble their fictional scenario.

Pages: Home ("/") and Results ("/results").

Home: a short hero (headline: "Find the real battle behind your story", plus a one-line subhead) followed by a scenario form with four sections, each a group of large tappable option cards:
1. Terrain (choose exactly 1): mountain_pass "Mountain pass / narrow defile"; open_plains "Open plains"; river_crossing "River crossing"; walled_city "Walled city / fortress / siege"; forest "Forest / woodland"; desert "Desert / arid land"; coast_sea "Coast / open water".
2. Force ratio, from your side's view (choose exactly 1): heavily_outnumbered "Heavily outnumbered"; roughly_equal "Roughly equal"; overwhelming_force "Overwhelming force".
3. Army composition (choose 1 to 3): heavy_cavalry "Heavy cavalry"; infantry "Infantry / shield-wall"; archers_skirmishers "Archers / skirmishers"; artillery_siege_engines "Artillery / siege engines"; naval "Naval".
4. Supply and logistics (choose exactly 1): well_supplied "Well-supplied"; cut_off_starving "Cut off / starving"; weather_crisis "Winter / weather crisis"; foraging "Foraging / living off the land".
Use the IDs before each quoted label exactly as the stored values. Show a small helper line under each section title. The "Find my battles" button stays disabled until all four sections are answered.

On submit, go to /results with the choices in the URL, for example /results?terrain=mountain_pass&ratio=heavily_outnumbered&comp=infantry,archers_skirmishers&supply=foraging. For now the Results page only shows the four chosen values as readable labels, plus a "Change my scenario" button.

Style: a dark war-room look: deep charcoal background, warm parchment-colored text, muted brass accent color, serif headings, clean sans-serif body text, generous spacing, tap targets of at least 44px, high contrast. No images needed. Add a simple footer that says "Free and open source".

Do not add a backend, login, database or any paid service. Do not change anything else.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/76934d0c-29cf-4a34-a363-1bcb3d2eeefb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
