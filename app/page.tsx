"use client";

import Image from 'next/image';
import { useState } from 'react';
import ContactForm from './ContactForm';
import LiveChat from './LiveChat';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <LiveChat />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-700/50 backdrop-blur-sm bg-slate-900/80">
        <div className="container flex flex-wrap items-center justify-between py-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950">
              <Image
                src="/NYTECH_LOGO.jpg"
                alt="NYTECH logo"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-bold text-lg text-slate-50">NYTECH AI & Software Solutions</div>
              <div className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Founded 2025</div>
            </div>
          </div>

          <button
            type="button"
            className="md:hidden fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/95 px-4 py-3 text-sm font-semibold text-slate-100 shadow-xl shadow-slate-950/40 hover:border-cyan-500 hover:text-cyan-300 transition"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.41 1.42L12 13.41l4.89 4.9a1 1 0 0 0 1.42-1.42L13.41 12l4.9-4.89a1 1 0 0 0 0-1.4Z"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M4 6h16a1 1 0 0 0 0-2H4a1 1 0 0 0 0 2Zm16 6H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2Zm0 8H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2Z"
                />
              </svg>
            )}
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>

          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#services" className="text-slate-300 hover:text-cyan-400 transition">Services</a>
            <a href="#portfolio" className="text-slate-300 hover:text-cyan-400 transition">Portfolio</a>
            <a href="#tech" className="text-slate-300 hover:text-cyan-400 transition">Technologies</a>
            <a href="/academy" className="text-slate-300 hover:text-cyan-400 transition">Academy</a>
            <a href="/solacold-connect" className="text-slate-300 hover:text-cyan-400 transition">SolaCold Connect</a>
            <a href="#contact" className="btn-primary">Contact</a>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div id="mobile-menu" className="md:hidden border-t border-slate-700/60 bg-slate-950/95 px-4 py-4 animate-fade-in-up">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400 transition">Services</a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400 transition">Portfolio</a>
              <a href="#tech" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400 transition">Technologies</a>
              <a href="/academy" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400 transition">Academy</a>
              <a href="/solacold-connect" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-cyan-400 transition">SolaCold Connect</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="btn-primary w-fit">Contact</a>
            </div>
          </div>
        ) : null}
      </nav>

      {/* Hero Section */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1.3fr_1fr] items-center">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-sm shadow-cyan-500/10">
              <span>Established 2025</span>
              <span className="h-1 w-1 rounded-full bg-cyan-300"></span>
              
            </div>
            <h1 className="hero-headline mb-6">
              We build intelligent, data‑driven software.
            </h1>
            <p className="subhead mb-8 max-w-2xl">
              NYTECH delivers enterprise-grade applications, intelligent automation, and data platforms with polished execution and strategic impact AI and automation solutions, web and mobile apps with analytics, and end‑to‑end platform engineering. From concept to cloud..
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">Start a project</a>
              <a href="#services" className="btn-secondary">Explore services</a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80 shadow-2xl shadow-cyan-500/15">
              <Image
                src="/AI_HUM.jpg"
                alt="AI human collaboration"
                width={720}
                height={540}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80">
                <Image
                  src="/ARTIFICIAL_INTELLIGENCE.jpg"
                  alt="Artificial intelligence illustration"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80">
                <Image
                  src="/PROGRAMMING.jpg"
                  alt="Programming and software development"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section dark">
        <div className="container max-w-4xl">
          <h2 className="headline mb-8">Our Service Offerings</h2>
          <p className="subhead mb-10">
            A perfect fit for your needs: Software Development, Mobile Apps, AI, and Data Analysis.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card">
              <h3 className="text-xl font-bold text-slate-100 mb-3">AI & Automation Solutions</h3>
              <p className="text-slate-300 text-sm">
                We build intelligent workflows and custom LLM/RAG applications to automate processes and unlock the value of your data.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-slate-100 mb-3">Data‑Driven App Development</h3>
              <p className="text-slate-300 text-sm">
                We create comprehensive web and mobile systems (ERPs, POS) with built‑in analytics for actionable insights.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-slate-100 mb-3">End‑to‑End Platform Engineering</h3>
              <p className="text-slate-300 text-sm">
                From concept to cloud, we design, build, and monitor reliable, scalable, cost‑effective platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="container max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr] items-center">
            <div className="relative h-72 w-full overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80 shadow-2xl shadow-cyan-500/10">
              <Image
                src="/NYTECH FOUNDER & CEO.jpg"
                alt="Portrait of the founder and CEO"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <span className="badge">Founder & CEO</span>
              <h2 className="headline mb-4">Engr. Nura Yusuf</h2>
              <p className="text-cyan-200 font-semibold">
                Mission: Build dependable AI and software systems that help organizations scale, automate, and operate with confidence.
              </p>
              <p className="text-slate-300 leading-8">
                Founded NYTECH in 2025 to deliver sophisticated software and AI solutions with a polished, enterprise-ready approach. Under this leadership, the company focuses on measurable outcomes, strong design, and reliable technical execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies / Portfolio */}
      <section id="portfolio" className="section">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6 text-center">Success Stories</h2>
          <p className="subhead mb-12 text-center max-w-2xl mx-auto">
            Real projects, real results. See how we&apos;ve helped businesses transform operations.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Case Study 1 */}
            <div className="card overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-cyan-600 to-cyan-400 p-6 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-3">🏢</div>
                  <h3 className="text-lg font-bold">ERP System</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="badge">AI Integration</span>
                  <span className="badge">Data Analytics</span>
                  <span className="badge">Cloud Platform</span>
                </div>
                <p className="text-slate-300 mb-4 text-sm">
                  Developed comprehensive ERP solution with AI-powered inventory tracking, automated workflows, and real-time analytics for streamlined business operations.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-bold text-cyan-400">60%</p>
                    <p className="text-xs text-slate-400">Efficiency Gain</p>
                  </div>
                  <div>
                    <p className="font-bold text-cyan-400">6 months</p>
                    <p className="text-xs text-slate-400">Delivery Time</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="card overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-cyan-500 to-cyan-300 p-6 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-3">📱</div>
                  <h3 className="text-lg font-bold">Mobile App Development</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="badge">React Native</span>
                  <span className="badge">Flutter</span>
                  <span className="badge">Swift</span>
                </div>
                <p className="text-slate-300 mb-4 text-sm">
                  Built cross-platform mobile applications with modern UI/UX, real-time data synchronization, and seamless backend integration.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-bold text-cyan-400">100+</p>
                    <p className="text-xs text-slate-400">Apps Delivered</p>
                  </div>
                  <div>
                    <p className="font-bold text-cyan-400">200+</p>
                    <p className="text-xs text-slate-400">Users</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 3 */}
            <div className="card overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-cyan-700 to-cyan-500 p-6 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-3">🤖</div>
                  <h3 className="text-lg font-bold">AI Chatbot Assistant</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="badge">LLM/RAG</span>
                  <span className="badge">NLP</span>
                  <span className="badge">Integration</span>
                </div>
                <p className="text-slate-300 mb-4 text-sm">
                  Created intelligent customer support chatbot using LLM and RAG technology, reducing support tickets by 70% while improving response quality.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-bold text-cyan-400">70%</p>
                    <p className="text-xs text-slate-400">Ticket Reduction</p>
                  </div>
                  <div>
                    <p className="font-bold text-cyan-400">95%</p>
                    <p className="text-xs text-slate-400">Accuracy Rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 4 */}
            <div className="card overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-cyan-400 to-cyan-600 p-6 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-3">📊</div>
                  <h3 className="text-lg font-bold">Data Analytics Dashboard</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="badge">Visualization</span>
                  <span className="badge">Real-time</span>
                  <span className="badge">Custom</span>
                </div>
                <p className="text-slate-300 mb-4 text-sm">
                  Developed custom business intelligence platform with real-time dashboards, predictive analytics, and automated reporting for strategic decision-making.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-bold text-cyan-400">80%</p>
                    <p className="text-xs text-slate-400">Time Saved</p>
                  </div>
                  <div>
                    <p className="font-bold text-cyan-400">50+</p>
                    <p className="text-xs text-slate-400">Reports</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="section">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6 text-center">See It In Action</h2>
          <p className="subhead mb-12 text-center max-w-2xl mx-auto">
            Watch our AI-powered solutions and automation in action. See how we transform businesses.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Main Demo Video */}
            <div className="card overflow-hidden">
              <div className="aspect-video relative bg-black flex items-center justify-center">
                <video 
                  className="w-full h-full object-cover"
                  controls
                  preload="metadata"
                  poster="/nytechimage.jpg"
                >
                  <source src="/NYTECH VID.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-100 mb-2">NYTECH Solutions Demo</h3>
                <p className="text-slate-300 text-sm">
                  See our AI-powered automation and software solutions in action
                </p>
              </div>
            </div>

            {/* Coding Demo Image */}
            <div className="card overflow-hidden">
              <div className="aspect-video relative bg-gradient-to-br from-cyan-900 to-cyan-700 flex items-center justify-center">
                <img 
                  src="/PROGRAMMING.jpg" 
                  alt="Coding and software development"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-100 mb-2">Development Workflow</h3>
                <p className="text-slate-300 text-sm">
                  Modern development practices and clean code architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose NYTECH */}
      <section className="section dark">
        <div className="container max-w-4xl">
          <h2 className="headline mb-8">Why Choose NYTECH</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card">
              <ol className="grid gap-4 text-sm">
                <li>
                  <span className="font-semibold text-cyan-400">AI & Data Specialists:</span>
                  <p className="text-slate-300 mt-1">We build intelligent systems not just code.</p>
                </li>
                <li>
                  <span className="font-semibold text-cyan-400">Full‑Stack Capability:</span>
                  <p className="text-slate-300 mt-1">UI to backend, AI to cloud, seamless delivery.</p>
                </li>
                <li>
                  <span className="font-semibold text-cyan-400">Proven Experience:</span>
                  <p className="text-slate-300 mt-1">ERP and POS real, business‑critical projects.</p>
                </li>
                <li>
                  <span className="font-semibold text-cyan-400">Ethical Foundation:</span>
                  <p className="text-slate-300 mt-1">Faith, integrity, responsibility, and trustworthy software.</p>
                </li>
              </ol>
            </div>
            <div className="card flex flex-col justify-center">
              <p className="subhead mb-6">
                We turn your data into your competitive advantage.
              </p>
              <a href="#contact" className="btn-primary inline-block w-fit">Discuss your challenge</a>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section bg-gradient-to-r from-cyan-600 to-cyan-700 text-white">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <p className="text-sm text-cyan-100">Projects Delivered</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <p className="text-sm text-cyan-100">Client Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-sm text-cyan-100">Support Available</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2+</div>
              <p className="text-sm text-cyan-100">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section id="tech" className="section">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6 text-center">Technologies We Master</h2>
          <p className="subhead mb-10 text-center max-w-2xl mx-auto">
            Cutting-edge tools and frameworks to build modern, scalable solutions
          </p>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">AI/ML</h4>
              <p className="text-xs text-slate-400">OpenAI, LangChain, TensorFlow</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">Backend</h4>
              <p className="text-xs text-slate-400">Node.js, Python, .NET, Go</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">Frontend</h4>
              <p className="text-xs text-slate-400">React, Next.js, TypeScript</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">Cloud</h4>
              <p className="text-xs text-slate-400">AWS, Azure, Docker, Kubernetes</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">Mobile</h4>
              <p className="text-xs text-slate-400">React Native, Flutter, Swift</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">Database</h4>
              <p className="text-xs text-slate-400">PostgreSQL, MongoDB, Redis</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">DevOps</h4>
              <p className="text-xs text-slate-400">CI/CD, Terraform, Monitoring</p>
            </div>
            <div className="card text-center">
              <h4 className="font-semibold text-slate-100 mb-2">Analytics</h4>
              <p className="text-xs text-slate-400">Power BI, Tableau, Looker</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section dark">
        <div className="container max-w-4xl">
          <h2 className="headline mb-8 text-center">What Clients Say</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card">
              <p className="text-sm text-slate-300 mb-4 italic">
                &quot;NYTECH transformed our operations with their AI automation system. We&apos;ve seen 40% efficiency gains.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-cyan-500/30"></div>
                <div>
                  <p className="font-semibold text-sm text-slate-100">Sarah Chen</p>
                  <p className="text-xs text-slate-400">CTO, MedTech Inc</p>
                </div>
              </div>
            </div>
            <div className="card">
              <p className="text-sm text-slate-300 mb-4 italic">
                &quot;Their ERP solution is exactly what we needed. Professional, reliable, and beautifully designed.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-cyan-500/30"></div>
                <div>
                  <p className="font-semibold text-sm text-slate-100">Ahmed Hassan</p>
                  <p className="text-xs text-slate-400">Operations Manager, RetailPro</p>
                </div>
              </div>
            </div>
            <div className="card">
              <p className="text-sm text-slate-300 mb-4 italic">
                &quot;Outstanding work ethics and technical expertise. They delivered ahead of schedule.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-cyan-500/30"></div>
                <div>
                  <p className="font-semibold text-sm text-slate-100">Emily Rodriguez</p>
                  <p className="text-xs text-slate-400">Founder, DataViz Co</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section bg-gradient-to-r from-cyan-600 to-cyan-700 text-white">
        <div className="container text-center">
          <h2 className="headline mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg text-cyan-100 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how AI and modern software can drive your success. Get a free consultation today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" className="bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-50 transition-colors">
              Get Started Today
            </a>
            <a href="https://wa.me/2349019449250" target="_blank" rel="noreferrer" className="bg-white/10 border border-white px-8 py-3 rounded-lg font-semibold text-white hover:bg-white/15 transition-colors">
              Message Us on WhatsApp
            </a>
            <a href="#services" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              View Our Services
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="headline mb-8 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <details className="card open:border-cyan-500 transition-colors">
              <summary className="font-semibold cursor-pointer text-slate-100">What industries do you serve?</summary>
              <p className="mt-4 text-sm text-slate-300">
                We work across multiple industries including healthcare, retail, finance, manufacturing, and more. Our solutions are tailored to your specific business needs.
              </p>
            </details>
            <details className="card open:border-cyan-500 transition-colors">
              <summary className="font-semibold cursor-pointer text-slate-100">How long does a typical project take?</summary>
              <p className="mt-4 text-sm text-slate-300">
                Project timelines vary based on complexity. A simple AI automation tool might take 2-4 weeks, while a full ERP system could take 3-6 months. We provide detailed timelines in our initial consultation.
              </p>
            </details>
            <details className="card open:border-cyan-500 transition-colors">
              <summary className="font-semibold cursor-pointer text-slate-100">Do you provide ongoing support and maintenance?</summary>
              <p className="mt-4 text-sm text-slate-300">
                Yes! We offer 24/7 support packages and regular maintenance plans to ensure your systems run smoothly and stay updated with the latest technologies.
              </p>
            </details>
            <details className="card open:border-cyan-500 transition-colors">
              <summary className="font-semibold cursor-pointer text-slate-100">Can you integrate with our existing systems?</summary>
              <p className="mt-4 text-sm text-slate-300">
                Absolutely. We specialize in creating seamless integrations with existing databases, APIs, and third-party services to maximize your current infrastructure.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section dark">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="headline mb-6">Let's build something great</h2>
              <p className="text-slate-300 mb-8">
                Tell us about your project. We'll reply within 1 business day.
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Email</p>
                  <a href="mailto:nytechaisoftware@gmail.com" className="text-cyan-400 hover:text-cyan-300">
                    info@nytechai.com.ng
                  </a>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">Phone</p>
                  <a
                    href="https://wa.me/2349019449250"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    +234 901 944 9250 (WhatsApp)
                  </a>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-3">Social</p>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">
                    Instagram →
                  </a>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-8">
        <div className="container flex flex-col gap-4 items-center justify-between text-slate-400 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} NYTECH AI & Software Solutions</p>
          <a href="https://wa.me/2349019449250" target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-cyan-100 font-semibold">
            Chat on WhatsApp
          </a>
        </div>
      </footer>
    </div>
  );
}
