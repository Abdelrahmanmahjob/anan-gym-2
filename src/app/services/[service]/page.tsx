import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RouteLoading } from "@/components/shared/RouteLoading";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { serviceSlugs, type ServiceSlug } from "@/components/services/service-data";

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

type ServicePageProps = { params: Promise<{ service: string }> };

export default function ServicePage({ params }: ServicePageProps) {
  return <Suspense fallback={<RouteLoading />}><ServiceContent params={params} /></Suspense>;
}

async function ServiceContent({ params }: ServicePageProps) {
  const { service } = await params;
  if (!serviceSlugs.includes(service as ServiceSlug)) notFound();
  return <ServiceDetails slug={service as ServiceSlug} />;
}
