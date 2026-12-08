import type { Access, CollectionConfig } from "payload";
import { adminLabel } from "./admin-copy";

const signedIn: Access = ({ req }) => Boolean(req.user);

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: adminLabel("Benutzerkonto"), plural: adminLabel("Benutzerkonten") },
  admin: { useAsTitle: "email" },
  auth: true,
  access: { create: signedIn, read: signedIn, update: signedIn, delete: signedIn },
  fields: [],
};
