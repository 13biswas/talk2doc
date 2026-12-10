import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MicOff, Mic } from "lucide-react";

import { getDocBySlug } from "@/lib/actions/doc.actions";
import VapiControls from "@/components/VapiControls";

export default async function DocDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const { slug } = await params;
  const result = await getDocBySlug(slug);

  if (!result.success || !result.data) {
    redirect("/");
  }

  const doc = result.data;

  return (
    <div className="doc-page-container">
      <Link href="/" className="back-btn-floating">
        <ArrowLeft className="size-6 text-[#d7e2e6]" />
      </Link>

      <VapiControls doc={doc} />
    </div>
  );
}
