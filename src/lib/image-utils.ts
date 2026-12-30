/** Upgrade Cakebox catalogue URLs to sharper dimensions for cards and heroes. */
export function toHdCakeImage(url: string): string {
  if (!url.includes("cakebox.com")) return url;

  return url
    .replace(/height=\d+/g, "height=800")
    .replace(/width=\d+/g, "width=800")
    .replace(/canvas=[\d:]+/g, "canvas=800:800");
}
