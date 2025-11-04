import React from "react";


/**
 * 
 * @returns 
 */
export default function AboutPage() {


  //================================================
  return (
    <main className="padding-dx max-container py-12 text-[#3B3C4A]">

      {/* Title */}
      <h2 className="pb-6 text-3xl md:text-4xl font-semibold text-[#181A2A] tracking-wide">
        About
      </h2>


      {/* About FizzBuzzK Lab */}
      <section className="max-w-5xl mt-12 space-y-4 leading-relaxed md:text-lg">
        <h3 className="text-2xl font-semibold text-[#181A2A] mb-10">
          About FizzBuzzK Lab
        </h3>

        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>FizzBuzzK Lab</strong> serves as a personal portfolio platform built with{" "}
            <strong>Django</strong> (for backend APIs) and <strong>React</strong> (for frontend UI),{" "}
            showcasing experimentation, design, and continuous learning.
          </li>
          <li>
            It focuses on providing platforms for innovative web applications that combine{" "}
            <strong>software engineering</strong> and <strong>data science</strong>.
          </li>
          <li>
            Projects include AI-driven apps, predictive modeling tools, and cloud-deployed full-stack systems.
          </li>
          <li>
            The goal is to turn ideas into production-grade products that improve everyday decision-making through technology.
          </li>
        </ul>
      </section>


      {/* About Me */}
      <section className="max-w-5xl mt-12 space-y-4 leading-relaxed md:text-lg">
        <h3 className="text-2xl font-semibold text-[#181A2A] mb-10">
          About Developer
        </h3>

        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Computer Science student at Florida International University (FIU)</strong>, graduating in{" "}
            <strong>December 2025</strong>.
          </li>
          <li>
            Passionate about building scalable, intelligent software that combines{" "}
            <strong>full-stack development</strong> and <strong>data-driven insights</strong>.
          </li>
          <li>
            Experienced with technologies like <strong>Next.js</strong>, <strong>React</strong>,{" "}
            <strong>Node.js</strong>, <strong>MongoDB</strong>, <strong>Python</strong>, and{" "}
            <strong>Scikit-learn</strong>.
          </li>
          <li>
            Dedicated to creating real-world solutions through clean design, automation, and strong technical architecture.
          </li>
          <li>
            Always learning and exploring areas like <strong>AI integration</strong>,{" "}
            <strong>data analytics</strong>, and <strong>machine learning</strong>.
          </li>
        </ul>
      </section>

  
      {/* Goals */}
      <section className="max-w-5xl mt-12 space-y-4 leading-relaxed md:text-lg">
        <h3 className="text-2xl font-semibold text-[#181A2A] mb-3">
          Vision & Goals
        </h3>
        <ul className="list-disc list-inside space-y-2">
          <li>
            Build meaningful, data-driven applications that make information more useful and accessible.
          </li>
          <li>
            Integrate AI tools into modern web platforms to enhance automation and decision support.
          </li>
          <li>
            Contribute to projects that create a positive impact in technology, education, and research.
          </li>
          <li>
            Continue sharing knowledge and collaborating with developers, designers, and innovators.
          </li>
        </ul>
      </section>


      {/* Developer Links */}
      <section className="max-w-5xl mt-12 space-y-4 leading-relaxed md:text-lg">
        <div className="flex flex-wrap items-center gap-4 mt-6">
          <a
            href="https://github.com/FizzBuzzK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white transition font-medium"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/euikyun-ko-3b4549179/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white transition font-medium"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
