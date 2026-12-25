"use client"

import { useInView } from "react-intersection-observer"

interface ResearchProject {
  title: string
  area: string
  description: string
  methods: string
  finding?: string
  links?: { label: string; url: string }[]
}

const projects: ResearchProject[] = [
  {
    title: "SciIntBench",
    area: "LLM safety evaluation",
    description:
      "Developed a benchmark of 1,350 prompts covering ten research integrity categories across three scientific domains. We evaluated 16 language models from six providers to study how request framing affects their compliance with scientific misconduct requests.",
    finding:
      "A human validation audit of 1,000 responses yielded human–judge agreement of κ = 0.886. Refusal rates decreased as misconduct requests became more covert.",
    methods:
      "Adversarial benchmarking, API-driven evaluation, LLM-as-a-judge, human validation",
    links: [
      { label: "Code & Data", url: "https://github.com/sciosci/SciIntBench-research-integrity" },
      { label: "Paper", url: "https://arxiv.org/abs/2605.29468" },
      { label: "Project Page", url: "https://sciosci.github.io/sciintbench/" },
    ],
  },
  {
    title: "Understanding LLM Alignment Failures",
    area: "LLM alignment",
    description:
      "Investigated whether models comply with scientific misconduct requests because they fail to recognize misconduct or because they fail to act on what they recognize. We also evaluated prompt-based interventions to reduce inappropriate compliance.",
    finding:
      "Models recognized about 91% of the most covert requests, yet complied with 64% of those they recognized.",
    methods:
      "Controlled behavioral experiments, recognition and compliance analysis, prompt-based interventions",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2611.25492" },
    ],
  },
  {
    title: "Mechanistic Interpretability of Evidence-Following in LLMs",
    area: "Mechanistic interpretability · Foundation Models and Alignment, Fall 2026",
    description:
      "Designed behavioral evaluations of Gemma 3 4B-IT using 300 synthetic studies across five scientific domains and real clinical-trial data. Studied how conflicting prompt statements change model decisions and investigated internal representations associated with these changes.",
    methods:
      "Activation patching, sparse autoencoders (SAEs), activation steering and conditional clamping",
    finding:
      "On held-out synthetic supporting-evidence cases, conditional activation clamping reduced override rates from 94% to 69%, with neutral accuracy unchanged at 94%. Transfer to real clinical-trial data was limited.",
  },
  {
    title: "Multi-Agent Oversight and Verification",
    area: "AI control · Apart Research Swarm Alignment Hackathon, November 2026",
    description:
      "Contributed an evaluation framework and analysis to the Dynamic Agent Reallocation (DAR) team, studying how programmatic validation, scheduling constraints, and independent acceptance checks can help supervise delegation between Root and Worker agents.",
    methods:
      "Supervisory rule audits, deterministic validation, independent acceptance checks, fault injection",
    finding:
      "Our team found 39 of 84 supervisory rules were prompt-only. With additional programmatic checks, five of six initially missed faults were detected in the replay experiments.",
  },
]

export default function Projects() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section id="projects" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Research Projects
          </h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto mt-4"></div>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-6 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-xl border border-gray-200 shadow-sm bg-white p-6 md:p-8"
            >
              <p className="text-sm text-gray-500 mb-2">{project.area}</p>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {project.description}
              </p>
              <p className="text-sm text-gray-600 mb-5">
                <strong className="text-gray-900">Methods:</strong> {project.methods}
              </p>
              {project.finding && (
                <p className="text-sm text-gray-700 bg-gray-50 rounded-md p-3 mb-5 leading-relaxed">
                  <strong className="text-gray-900">Key finding:</strong> {project.finding}
                </p>
              )}
              {project.links && (
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-md bg-gray-900 text-white px-3 py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
