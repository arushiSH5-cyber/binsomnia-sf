// Binsomnia SF: AI Bin Audit. Looks at a photo of an open bin and lists every known SF item inside,
// so Bin Doctor can score contamination and print a feedback tag in one tap.
import { createClientFromRequest } from "npm:@base44/sdk";

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const { file_url, bin, items } = await req.json().catch(() => ({}));
    if (typeof file_url !== "string" || !/^https:\/\//.test(file_url)) {
      return Response.json({ error: "file_url is required" }, { status: 400 });
    }
    const binName = ["recycle", "compost", "landfill"].includes(bin) ? bin : "recycle";
    const list = (Array.isArray(items) ? items : [])
      .filter((i) => i && typeof i.id === "string" && typeof i.name === "string")
      .slice(0, 60)
      .map((i) => ({ id: i.id.slice(0, 40), name: i.name.slice(0, 80) }));
    if (!list.length) return Response.json({ error: "items are required" }, { status: 400 });

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt:
        `This is a photo looking into a San Francisco ${binName} bin. List EVERY item from this list that you can see in the bin ` +
        "(each id once). Only include items you can actually see. Answer with ids only.\n" +
        list.map((i) => `${i.id}: ${i.name}`).join("\n"),
      file_urls: [file_url],
      response_json_schema: {
        type: "object",
        properties: { item_ids: { type: "array", items: { type: "string", enum: list.map((i) => i.id) } } },
        required: ["item_ids"],
      },
    });
    const obj = typeof result === "string" ? JSON.parse(result) : result;
    const ids = Array.isArray(obj?.item_ids) ? [...new Set(obj.item_ids)] : [];
    return Response.json({ item_ids: ids });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}
