"use client"
import Image from "next/image"
import { useInView } from "react-intersection-observer"
import { ChevronUp, ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"

export default function About() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [canScrollUp, setCanScrollUp] = useState(false)
  const [canScrollDown, setCanScrollDown] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current
      setCanScrollUp(scrollTop > 0)
      setCanScrollDown(scrollTop < scrollHeight - clientHeight - 1)
    }
  }

  useEffect(() => {
    checkScrollability()
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", checkScrollability)
      return () => container.removeEventListener("scroll", checkScrollability)
    }
  }, [])

  const scrollUp = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        top: -120,
        behavior: "smooth",
      })
    }
  }

  const scrollDown = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        top: 120,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">About Me</h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto mt-4"></div>
        </div>



  <div
  ref={ref}
  className={`grid md:grid-cols-2 gap-12 items-start transition-all duration-1000 ${
    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
  }`}
>

<div className="relative w-full aspect-[3/4]">
  <Image
    src="/almene-headshot.jpg"
    alt="Almene De Meran Meguimtsop"
    fill
    className="object-cover rounded-lg shadow-lg"
  />
</div>
          <div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I am a PhD student in Computer Science at the University of
              Colorado Boulder, advised by{" "}
              <a
                href="https://www.colorado.edu/cs/daniel-acuna"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Prof. Daniel Acuna
              </a>
              {" "}in the Science of Science and Computational Discovery Lab.
              My research focuses on AI safety, alignment, interpretability,
              and control. I am interested in understanding how AI systems
              make decisions, why they sometimes fail to behave as intended,
              and how we can make them more reliable as they become increasingly
              capable and autonomous.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              My current work includes evaluating language models, studying
              alignment failures, and exploring mechanistic interpretability
              methods to understand and influence model behavior. I am also
              interested in scalable oversight and AI control, particularly
              in developing ways to monitor and verify the work of increasingly
              autonomous AI agents. I am motivated by applications in scientific
              discovery, reducing catastrophic risks from advanced AI, and
              other socially beneficial uses of AI.
            </p>
            <p className="text-gray-600 mb-6">
              My academic path has been interdisciplinary. Before starting my
              PhD, I earned a master's degree in Physics, a master's degree in
              Data Science, and a postgraduate diploma in Quantitative Life
              Sciences. These experiences shape my interest in building AI
              systems that are both capable and reliable.
            </p>
            <div className="flex space-x-4 mb-8">
              <a
                href="#contact"
                className="px-6 py-3 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Contact Me
              </a>
              <a
              href="/Almene_Meguimtsop_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-900 text-gray-900 rounded-md hover:bg-gray-100 transition-colors"
            >
              View CV
            </a>
            </div>

            {/* Enhanced Recent News Section with Scrollable Feature */}
            <div className="relative">
              <h3 className="text-2xl font-semibold mb-4" style={{ borderBottom: "#42368D 1px solid" }}>
                Recent News
              </h3>

              {/* Scroll Controls */}
              <div className="absolute right-0 top-0 flex flex-col gap-1 z-10">
                <button
                  onClick={scrollUp}
                  disabled={!canScrollUp}
                  className={`p-1 rounded-full transition-all duration-200 ${canScrollUp
                    ? "bg-blue-100 hover:bg-blue-200 text-blue-600 shadow-sm"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  aria-label="Scroll up"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  onClick={scrollDown}
                  disabled={!canScrollDown}
                  className={`p-1 rounded-full transition-all duration-200 ${canScrollDown
                    ? "bg-blue-100 hover:bg-blue-200 text-blue-600 shadow-sm"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  aria-label="Scroll down"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable News Container */}
              <div className="relative">
                {/* Top Fade Indicator */}
                <div
                  className={`absolute top-0 left-0 right-8 h-4 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none transition-opacity duration-300 ${canScrollUp ? "opacity-100" : "opacity-0"
                    }`}
                />

                {/* Scrollable Content */}


                <div
  ref={scrollContainerRef}
  className="space-y-3 text-gray-600 max-h-80 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400"
  style={{
    scrollbarWidth: "thin",
    scrollbarColor: "#d1d5db #f3f4f6",
  }}
>
  {/* December 2026 */}
  <div className="p-3 bg-gradient-to-r from-blue-50 to-transparent rounded-lg border-l-4 border-blue-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🎓 <strong>[12/2026]</strong> Completed BlueDot Impact&apos;s Technical AI
      Safety course, building on the Future of AGI course.
    </p>
  </div>

  {/* November 2026 preprint */}
  <div className="p-3 bg-gradient-to-r from-purple-50 to-transparent rounded-lg border-l-4 border-purple-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      📝 <strong>[11/2026]</strong> Our preprint{" "}
      <a
        href="https://arxiv.org/abs/2611.25492"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-blue-600 hover:text-blue-800 underline"
      >
        Why Do LLMs Help with Scientific Misconduct Requests?
      </a>
      {" "}is available on arXiv. We study the gap between recognizing
      misconduct and acting on that recognition, and evaluate ways to improve
      model behavior.
    </p>
  </div>

  {/* Swarm Alignment Hackathon */}
  <div className="p-3 bg-gradient-to-r from-teal-50 to-transparent rounded-lg border-l-4 border-teal-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🤖 <strong>[11/2026]</strong> Participated in the Apart Research Swarm
      Alignment Hackathon, collaborating on a project about multi-agent
      oversight, verification, and reliability.
    </p>
  </div>

  {/* Invited talk at AIMS Cameroon */}
  <div className="p-3 bg-gradient-to-r from-indigo-50 to-transparent rounded-lg border-l-4 border-indigo-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🎤 <strong>[10/2026]</strong> Gave an invited talk at the African
      Institute for Mathematical Sciences (AIMS) in Cameroon, titled{" "}
      <em>
        AI in Scientific Research: Where are we, what could go wrong and how to avoid it?
      </em>
      {" "}I also shared my academic journey and advice on preparing for
      graduate school with AIMS students.
    </p>
  </div>

  {/* CU Cafe */}
  <div className="p-3 bg-gradient-to-r from-orange-50 to-transparent rounded-lg border-l-4 border-orange-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      ☕ <strong>[09/2026]</strong> I am serving as Lead of{" "}
      <a
        href="https://www.colorado.edu/biofrontiers/education/cu-cafe"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        CU Café
      </a>
      , a graduate student and postdoc community at CU Boulder focused on
      mentoring, professional development, and community building.
    </p>
  </div>

  {/* ICSSI + MLSS */}
  <div className="p-3 bg-gradient-to-r from-purple-50 to-transparent rounded-lg border-l-4 border-purple-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🔬 <strong>[06–07/2026]</strong> Presented{" "}
      <em>
        How Willing Are LLMs to Commit Scientific Fraud? A Study of 16
        Commercial and Open Models
      </em>{" "}
      as a talk at{" "}
      <a
        href="https://icssi.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        ICSSI 2026
      </a>{" "}
      and as a poster at the{" "}
      <a
        href="https://cfe.columbia.edu/events/machine-learning-summer-school-2026"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Machine Learning Summer School 2026
      </a>{" "}
      at Columbia University.
    </p>
  </div>

  {/* SciIntBench preprint */}
  <div className="p-3 bg-gradient-to-r from-blue-50 to-transparent rounded-lg border-l-4 border-blue-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      📝 <strong>[05/2026]</strong> Our new preprint{" "}
      <a
        href="https://arxiv.org/abs/2605.29468"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-blue-600 hover:text-blue-800 underline"
      >
        <em>
          SciIntBench: Measuring LLM Compliance with Research Integrity Norms
          Under Adversarial Framing
        </em>
      </a>{" "}
      is available on arXiv.{" "}
      <a
        href="https://sciosci.github.io/sciintbench/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Project Page
      </a>
      {" · "}
      <a
        href="https://github.com/sciosci/SciIntBench-research-integrity"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Code & Data
      </a>
    </p>
  </div>

  {/* Disparate Beliefs */}
  <div className="p-3 bg-gradient-to-r from-teal-50 to-transparent rounded-lg border-l-4 border-teal-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🤖 <strong>[05/2026]</strong> Our paper{" "}
      <em>
        The Disparate Beliefs of Large Language Models About Science and
        Scientists
      </em>{" "}
      is under review at the Proceedings of the National Academy of Sciences.
    </p>
  </div>

  {/* SMART Program */}
<div className="p-3 bg-gradient-to-r from-pink-50 to-transparent rounded-lg border-l-4 border-pink-400 hover:shadow-sm transition-shadow duration-200">
  <p className="text-sm">
    🌱 <strong>[04/2026]</strong> Nominated as the Professional Development
    Chair for CU Boulder&apos;s{" "}
    <a
      href="https://www.colorado.edu/support/gar/undergraduate-stem-research/smart-program-information"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:text-blue-800 underline"
    >
      SMART Program
    </a>
    , coordinating professional development programming and mentoring
    undergraduate STEM researchers throughout the summer research program.
  </p>
</div>

  {/* GSAB */}
  <div className="p-3 bg-gradient-to-r from-green-50 to-transparent rounded-lg border-l-4 border-green-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🎓 <strong>[04/2026]</strong> Selected as the Computer Science
      representative on CU Boulder&apos;s{" "}
      <a
        href="https://www.colorado.edu/engineering/graduate-student-advisory-board-gsab"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Graduate Student Advisory Board
      </a>{" "}
      for the College of Engineering and Applied Science.
    </p>
  </div>

  {/* Newton Leadership Fellowship */}
  <div className="p-3 bg-gradient-to-r from-yellow-50 to-transparent rounded-lg border-l-4 border-yellow-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🏆 <strong>[03/2026]</strong> Selected as a{" "}
      <a
        href="https://www.colorado.edu/lead/our-programs/newton-fellowship"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        2026–2027 Newton Leadership Fellow
      </a>{" "}
      at the University of Colorado Boulder.
    </p>
  </div>

  {/* ATLC */}
  <div className="p-3 bg-gradient-to-r from-red-50 to-transparent rounded-lg border-l-4 border-red-400 hover:shadow-sm transition-shadow duration-200">
    <p className="text-sm">
      🎤 <strong>[05/2025]</strong> Presented{" "}
      <em>Disparities in Large Language Models for and About Science</em> at
      the{" "}
      <a
        href="https://atlconf.spp.gatech.edu/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Atlanta Conference on Science and Innovation Policy
      </a>
      .
    </p>
  </div>
</div>

                {/* Bottom Fade Indicator */}
                <div
                  className={`absolute bottom-0 left-0 right-8 h-4 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none transition-opacity duration-300 ${canScrollDown ? "opacity-100" : "opacity-0"
                    }`}
                />
              </div>

              {/* Scroll Progress Indicator */}
              <div className="mt-2 flex justify-center">
                <div className="flex space-x-1">
                  {[...Array(3)].map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 w-8 rounded-full transition-all duration-300 ${index === 0 && canScrollUp === false
                        ? "bg-blue-400"
                        : index === 1 && canScrollUp && canScrollDown
                          ? "bg-blue-400"
                          : index === 2 && canScrollDown === false && canScrollUp
                            ? "bg-blue-400"
                            : "bg-gray-200"
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
