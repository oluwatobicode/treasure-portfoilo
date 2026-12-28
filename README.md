# Treasure Odetokun

My portfolio, built with Next.js, TypeScript and Tailwind.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

```
src/
  app/          pages, the now-playing API route, sitemap
  components/
    layout/     logo, menu, now playing, theme button, socials, footer
    home/       photo, name, text and the intro
    work/       project cards, project sections, GitHub activity
    reviews/    client review cards
    ui/         icons, page title, tool logos
  data/         all the text you will want to change
  lib/          GitHub, Spotify, SEO and share image helpers
  fonts/        handwriting and greeting fonts
  assets/og/    pictures used inside the share images
  types/        shared types
public/images/  photo and project pictures
scripts/        connects your Spotify account
```

## Change something

- Projects: `src/data/projects.ts`
- Reviews: `src/data/reviews.ts`
- Tools: `src/data/tools.ts`
- Links, email, résumé: `src/data/site.ts`

## Add a project

1. Add it to `src/data/projects.ts`.
2. Put its picture in `public/images/projects` as `.webp`.
3. Put a `.jpg` copy named after its slug in `src/assets/og`, for the share image.

## Add a review

Add it to the `reviews` list in `src/data/reviews.ts`:

```ts
{
  project: "tendero",
  quote: "The client's own words.",
  name: "Their name",
  role: "Their role",
},
```

Real reviews replace the sample cards by themselves.
To hide the page until then, set `showSamples` to `false` in the same file.

## Now playing

1. Create an app at https://developer.spotify.com/dashboard (needs Spotify Premium).
2. Set its redirect URI to `http://127.0.0.1:8888/callback` and tick Web API.
3. Copy `.env.example` to `.env.local` and fill in the client ID and client secret.
4. Run `npm run spotify`, open the link and click Agree.

Spotify ends the login after 6 months. Run `npm run spotify` again when that happens.
It stays hidden until Spotify is connected.

## Credits

Icons: [Solar](https://www.figma.com/community/file/1166831539721848736) by 480 Design, CC BY 4.0.
