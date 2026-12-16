import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const photo = await readFile(join(process.cwd(), "public", "profile.jpeg"));
  return new ImageResponse(
    <div style={{ display: "flex", ...size, borderRadius: "50%", overflow: "hidden" }}>
      <img
        alt=""
        src={`data:image/jpeg;base64,${photo.toString("base64")}`}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
      />
    </div>,
    size,
  );
}
