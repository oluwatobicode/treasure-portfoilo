import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Colours from the dark theme
const PAGE = "#121110";
const INK = "#f3f0e9";
const SOFT = "#b0aaa0";
const RULE = "#2a2724";
const RUST = "#f2552c";

const FONTS = join(process.cwd(), "src/fonts/og");
const PICTURES = join(process.cwd(), "src/assets/og");

const dot = { width: 13, height: 13, borderRadius: 7, background: RUST };

const fonts = ["mrs-saint-delafield.ttf", "geist-regular.ttf", "geist-medium.ttf"].map((name) =>
  readFile(join(FONTS, name)),
);

// Reads a .jpg from src/assets/og as text the image maker understands
async function getPicture(name: string) {
  "use cache";
  const picture = await readFile(join(PICTURES, `${name}.jpg`));
  return `data:image/jpeg;base64,${picture.toString("base64")}`;
}

interface Options {
  title: string;
  text: string;
  // Handwriting for page names, plain letters for project names
  handwritten?: boolean;
  // Names of .jpg files in src/assets/og
  photo?: string;
  screenshot?: string;
}

// Draws the picture shown when a link to the site is shared
export async function createOgImage({ title, text, handwritten, photo, screenshot }: Options) {
  const [script, regular, medium] = await Promise.all(fonts);
  const [photoUrl, screenshotUrl] = await Promise.all(
    [photo, screenshot].map((name) => name && getPicture(name)),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: PAGE,
        color: INK,
        fontFamily: "Geist",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 80,
          top: 40,
          fontFamily: "Script",
          fontSize: 88,
        }}
      >
        <span style={{ letterSpacing: -7 }}>TO</span>
      </div>
      <div style={{ ...dot, position: "absolute", left: 186, top: 112 }} />

      {/* Title and text */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 40,
          bottom: 0,
          width: screenshotUrl ? 490 : 1040,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt="" width={168} height={168} style={{ borderRadius: 84 }} />
          )}
          <div
            style={
              handwritten
                ? {
                    fontFamily: "Script",
                    fontSize: 160,
                    lineHeight: 1.25,
                    marginLeft: photoUrl ? 30 : 0,
                  }
                : { display: "flex", fontSize: 76, fontWeight: 500, letterSpacing: -2 }
            }
          >
            {title}
          </div>
        </div>
        <div
          style={{ display: "flex", marginTop: 16, fontSize: 34, lineHeight: 1.45, color: SOFT }}
        >
          {text}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 80,
          bottom: 48,
          fontSize: 26,
          color: SOFT,
        }}
      >
        {site.name}
      </div>

      {screenshotUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={screenshotUrl}
          alt=""
          width={880}
          height={550}
          style={{
            position: "absolute",
            left: 620,
            top: 96,
            objectFit: "cover",
            objectPosition: "top left",
            borderRadius: 20,
            border: `1px solid ${RULE}`,
          }}
        />
      )}
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Script", data: script },
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: medium, weight: 500 },
      ],
    },
  );
}
