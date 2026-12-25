"use client"

import { useInView } from "react-intersection-observer"

const skills = [
  {
    title: "Programming & Data Analysis",
    items: ["Python", "R", "SQL", "NumPy", "pandas", "Git/GitHub"],
  },
  {
    title: "Machine Learning & LLMs",
    items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "LLM APIs", "Fine-tuning"],
  },
  {
    title: "AI Safety & Interpretability",
    items: ["LLM evaluation", "Adversarial benchmarking", "Activation analysis", "Activation patching", "Sparse autoencoders", "TransformerLens", "SAELens"],
  },
  {
    title: "Research Methods",
    items: ["Experimental design", "Statistical analysis", "Benchmark development", "Human validation", "Fault-injection evaluation"],
  },
]

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" className="py-20 bg-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Technical Skills</h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto mt-4"></div>
        </div>

        <div
          ref={ref}
          className={`grid sm:grid-cols-2 gap-6 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {skills.map((group) => (
            <div key={group.title} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-gray-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-gray-600 leading-relaxed">
          I am currently expanding my skills in mechanistic interpretability,
          agentic AI, scalable oversight, and safety engineering. I have
          completed BlueDot Impact&apos;s Future of AI and Technical AI
          Safety courses and am independently studying the ARENA curriculum.
        </p>
      </div>
    </section>
  )
}
