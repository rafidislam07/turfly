import { TurfDetailView } from "@/components/turf-detail-view";

export default async function TurfDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <TurfDetailView id={id} />;
}
