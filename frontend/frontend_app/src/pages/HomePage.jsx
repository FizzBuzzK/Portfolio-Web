import Header from "@/ui_components/Header";
import { Link } from "react-router-dom";


/**
 * 
 * @returns 
 */
const HomePage = () => {

  //================================================
  return (
    <>
      {/* 1) Top nav / header */}
      <Header />


      {/* 2) Hero section */}
      <main className="padding-dx max-container py-12 md:py-16">
        <section className="w-full mx-auto max-w-7xl text-center">
          {/* Headline */}
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#181A2A]">
            Full-Stack & Data-Driven Engineering | FIU CS ’25
          </h1>

          {/* Sub-headline */}
          <p className="mt-4 md:mt-6 text-base md:text-lg leading-relaxed text-[#3B3C4A] max-w-3xl mx-auto">
            Full-stack development for data-driven applications.<br/> 
            From AI-driven flood-risk analytics to ML-powered insights, 
            I build production-ready applications that turn data science breakthroughs into real-world business impact.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/work"
              className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 w-[150px] text-sm font-medium border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white shadow hover:opacity-95 transition"
            >
              View Work
            </Link>
            
            <a
              href="https://www.linkedin.com/in/euikyun-ko-3b4549179/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 w-[150px] text-sm font-medium border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white underline-offset-4"
            >
              LinkedIn
            </a>
          </div>

          {/* Quick highlights */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-[#3B3C4A]">
            <div className="rounded-lg border border-[#e6eef7] bg-white px-4 py-3">FIU CS ’25</div>
            <div className="rounded-lg border border-[#e6eef7] bg-white px-4 py-3">Full-Stack + Software Engineering</div>
            <div className="rounded-lg border border-[#e6eef7] bg-white px-4 py-3">Machine Learning + Data Science</div>
            <div className="rounded-lg border border-[#e6eef7] bg-white px-4 py-3">Data Analytics + Data Visualization</div>
          </div>
        </section>
      </main>
    </>
  );
};

export default HomePage;
