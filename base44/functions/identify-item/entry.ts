// Binsomnia SF: identify which SF waste item is in a photo.
// The browser uploads the photo (UploadFile) and sends its URL plus the item list here,
// because Base44 only allows InvokeLLM from backend functions.
import { createClientFromRequest } from "npm:@base44/sdk";

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const { file_url, items } = await req.json().catch(() => ({}));
    if (typeof file_url !== "string" || !/^https:\/\//.test(file_url)) {
      return Response.json({ error: "file_url is required" }, { status: 400 });
    }
    const list = (Array.isArray(items) ? items : [])
      .filter((i) => i && typeof i.id === "string" && typeof i.name === "string")
      .slice(0, 60)
      .map((i) => ({ id: i.id.slice(0, 40), name: i.name.slice(0, 80) }));
    if (!list.length) return Response.json({ error: "items are required" }, { status: 400 });

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt:
        "You help people in San Francisco sort waste. Look at the photo and choose the ONE item from this list " +
        'that best matches the main object. Answer with its id only, or "none" if nothing fits.\n' +
        list.map((i) => `${i.id}: ${i.name}`).join("\n"),
      file_urls: [file_url],
      response_json_schema: {
        type: "object",
        properties: { item_id: { type: "string", enum: [...list.map((i) => i.id), "none"] } },
        required: ["item_id"],
      },
    });
    const obj = typeof result === "string" ? JSON.parse(result) : result;
    return Response.json({ item_id: obj?.item_id ?? "none" });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}
