import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "JDH Gas Services: Gas Safe registered heating and hot water experts in Burgess Hill and Mid Sussex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Premium brand (Dec 2026): flat navy ink + Ember action, same as the site,
// the Facebook cover and the post graphics. No gradients or glows.
// Satori can't read CSS variables or woff2, so values and static TTFs
// (instanced from the site's own Manrope/Inter) live here.
const INK = "#0f1f4b";
const EMBER = "#ff6b1a";
const SOFT = "#d3ddf7";

export default async function OpengraphImage() {
  const root = process.cwd();
  const [logo, van, gasSafe, display, body] = await Promise.all([
    readFile(join(root, "public/shield-logo.png"), "base64"),
    readFile(join(root, "public/images/og/van-og.jpg"), "base64"),
    readFile(join(root, "public/images/og/gas-safe-register.jpg"), "base64"),
    readFile(join(root, "src/fonts/og/Manrope-ExtraBold.ttf")),
    readFile(join(root, "src/fonts/og/Inter-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", background: INK, color: "#ffffff", fontFamily: "Inter" }}>
        {/* Copy */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "700px", padding: "60px 56px 56px 68px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={`data:image/png;base64,${logo}`} width={64} height={64} />
            <div style={{ display: "flex", fontFamily: "Manrope", fontSize: "30px", letterSpacing: "-0.5px" }}>JDH Gas Services</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Manrope", fontSize: "68px", lineHeight: 1.02, letterSpacing: "-2px" }}>
              Heating &amp; hot water experts
            </div>
            <div style={{ display: "flex", width: "72px", height: "5px", background: EMBER, borderRadius: "3px", margin: "26px 0 24px" }} />
            <div style={{ display: "flex", fontSize: "25px", color: SOFT, lineHeight: 1.4 }}>
              Boiler servicing, repairs and landlord certificates across Burgess Hill &amp; Mid Sussex.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={`data:image/jpeg;base64,${gasSafe}`} width={50} height={54} style={{ borderRadius: "6px" }} />
            <div style={{ display: "flex", flexDirection: "column", fontSize: "21px", color: SOFT, lineHeight: 1.35 }}>
              <div style={{ display: "flex" }}>Gas Safe registered 977838</div>
              <div style={{ display: "flex", color: "#ffffff" }}>01444 670101 · jdhgas.co.uk</div>
            </div>
          </div>
        </div>

        {/* Van photo, full height on the right */}
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${van}`} width={500} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: display, weight: 800, style: "normal" },
        { name: "Inter", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
