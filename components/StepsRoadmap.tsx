const steps = [
  {
    title: "Upload PDF Document",
    description: "Add your PDF document.",
  },
  {
    title: "AI Processes the Document",
    description: "AI analyzes your document and prepares it for conversation.",
  },
  {
    title: "Voice Chat with AI",
    description: "Discuss your document and get answers to your questions.",
  },
];

const StepsRoadmap = () => {
  return (
    <section
      className="wrapper collections-roadmap-section"
      aria-labelledby="collections-roadmap-title"
    >
      <h2 id="collections-roadmap-title" className="collections-roadmap-title">
        How it works
      </h2>
      <ol className="collections-roadmap-list">
        {steps.map((step, index) => (
          <li key={step.title} className="collections-roadmap-step">
            <div className="collections-step-number">{index + 1}</div>
            <div className="flex flex-col gap-1">
              <h3 className="collections-step-title">{step.title}</h3>
              <p className="collections-step-description">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default StepsRoadmap;
