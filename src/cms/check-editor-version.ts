import { APIError, type CollectionBeforeOperationHook } from "payload";
import { adminTranslator } from "./admin-copy";

export function checkEditorVersion(collection: "pages" | "news"): CollectionBeforeOperationHook {
  return async ({ args, operation, req }) => {
    const version = req.headers.get("x-editor-version");
    if (operation !== "update" || !version || !req.user || !("id" in args)) return;
    if (typeof args.id !== "string" && typeof args.id !== "number") return;

    const current = await req.payload.findByID({
      collection,
      id: args.id,
      draft: true,
      depth: 0,
      overrideAccess: false,
      req,
      select: { updatedAt: true },
    });
    if (current.updatedAt !== version) {
      throw new APIError(
        adminTranslator(req.i18n.language)(
          "Die Seite wurde geändert. Laden Sie sie neu, bevor Sie speichern."
        ),
        409
      );
    }
  };
}
