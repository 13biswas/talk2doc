import UploadForm from "@/components/UploadForm";

const Page = () => {
  return (
    <main className="new-doc">
      <section className="flex flex-col gap-5 text-center">
        <h1 className="page-title-xl">Add a New PDF Document</h1>
        <p className="subtitle">
          Upload a PDF document to generate your interactive experience of AI
          conversations. Once uploaded, you can ask questions, get summaries,
          and more.
        </p>
      </section>

      <UploadForm />
    </main>
  );
};

export default Page;
