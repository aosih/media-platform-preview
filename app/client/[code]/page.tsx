import { notFound } from "next/navigation";
import { coverageBySlug, eventById } from "@/lib/data";
import { ClientPortal } from "@/components/client/ClientPortal";

const PORTALS: Record<string, { eventId: string; coverage: string; eta: string }> = {
  turki: { eventId: "e10", coverage: "turki-wedding", eta: "2026-12-16" },
  sultan: { eventId: "e04", coverage: "sultan-wedding", eta: "2026-12-08" },
};

export function generateStaticParams() {
  return Object.keys(PORTALS).map((code) => ({ code }));
}

export default async function ClientPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const p = PORTALS[code];
  const ev = p && eventById(p.eventId);
  const cov = p && coverageBySlug(p.coverage);
  if (!p || !ev || !cov) notFound();
  return <ClientPortal code={code} ev={ev} cov={cov} eta={p.eta} />;
}
