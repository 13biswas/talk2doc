import React from "react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="wrapper mb-10 md:mb-16">
      <div className="collections-hero-card">
        <div className="collections-hero-content">
          <h1 className="collections-hero-title">
            Docs → Conversation in seconds.
          </h1>

          <div className="collections-hero-main">
            <div className="collections-hero-illustration-desktop">
              <Image
                src="/assets/hero-illustration-new.png"
                alt="talk2doc hero illustration"
                width={340}
                height={255}
                className="object-contain"
              />
            </div>

            <div className="collections-hero-illustration">
              <Image
                src="/assets/hero-illustration-new.png"
                alt="talk2doc hero illustration"
                width={280}
                height={210}
                className="object-contain"
              />
            </div>

            <div className="collections-hero-text">
              <p className="collections-hero-description">
                Interact with your PDF documents via AI conversations. Ask
                questions, get summaries, and more.
                <br className="hidden md:block" />
                Upload your PDF documents and start chatting with them today!
              </p>
              <Link
                href="/docs/new"
                className="collections-cta-primary mt-4 flex items-center justify-center"
              >
                <span className="text-3xl font-light mb-1 mr-2">+</span>
                <span>Add new document</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
