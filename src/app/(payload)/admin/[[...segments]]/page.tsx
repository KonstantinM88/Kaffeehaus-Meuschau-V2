import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import config from "@payload-config";
import type { Metadata } from "next";
import { importMap } from "../importMap";

export const dynamic = "force-dynamic";

type AdminPageProps = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<Record<string, string | string[]>>;
};

export async function generateMetadata({
  params,
  searchParams,
}: AdminPageProps): Promise<Metadata> {
  return generatePageMetadata({ config, params, searchParams });
}

export default function AdminPage({ params, searchParams }: AdminPageProps) {
  return RootPage({ config, params, searchParams, importMap });
}
