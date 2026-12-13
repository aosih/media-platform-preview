import { notFound } from "next/navigation";
import { EVENTS, eventById } from "@/lib/data";
import { EventDetail } from "@/components/dash/EventDetail";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ id: e.id }));
}

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ev = eventById(id);
  if (!ev) notFound();
  return <EventDetail ev={ev} />;
}
