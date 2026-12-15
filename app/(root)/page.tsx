import React from "react";
import HeroSection from "@/components/HeroSection";
import StepsRoadmap from "@/components/StepsRoadmap";
import DocCard from "@/components/DocCard";
import { getAllDocs } from "@/lib/actions/doc.actions";
import Search from "@/components/Search";
import { auth } from "@clerk/nextjs/server";

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) => {
  const { query } = await searchParams;
  const { userId } = await auth();
  const docResults = userId ? await getAllDocs(query) : null;
  const docs = docResults?.success ? (docResults.data ?? []) : [];

  return (
    <main className="wrapper container">
      <HeroSection />
      <StepsRoadmap />

      {userId && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
            <h2 className="text-3xl font-serif font-bold text-[#d7e2e6]">
              Talk to your Documents
            </h2>
            <Search />
          </div>

          <div className="collections-docs-grid">
            {docs.map((doc) => (
              <DocCard
                key={doc._id}
                title={doc.title}
                author={doc.author}
                coverURL={doc.coverURL}
                slug={doc.slug}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default Page;
