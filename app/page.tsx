"use client";

import Image from 'next/image';
import { useState } from 'react';
import Navigation from './Navigation';
import ContactForm from './ContactForm';
import LiveChat from './LiveChat';

export default function Home() {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <LiveChat />
      <Navigation />

      {/* HERO SECTION */}
      <section className="section pt-12 md:pt-16 bg-gradient-to-b from-slate-900/50 to-slate-900/0">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="max-w-2xl">
              <h1 className="hero-headline mb-2">
                NYTECH AI and Software Solutions
              </h1>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                <span>Transforming Businesses with Intelligent Solutions</span>
                <span className="h-1 w-1 rounded-full bg-cyan-300"></span>
              </div>
              <h1 className="hero-headline mb-6">
                Transform Your Business with AI & Intelligent Automation
              </h1>
              <p className="subhead mb-8 max-w-2xl">
                NYTECH builds cutting-edge AI-powered software, intelligent agents, and automation systems that help businesses operate smarter, faster, and more efficiently.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary">Start a Project</a>
                <a href="#solutions" className="btn-secondary">Explore Solutions</a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80 shadow-2xl shadow-cyan-500/15 h-80">
                <Image
                  src="/AI_HUM.jpg"
                  alt="AI and human collaboration"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80 h-48">
                  <Image
                    src="/ARTIFICIAL_INTELLIGENCE.jpg"
                    alt="Artificial Intelligence"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80 h-48">
                  <Image
                    src="/PROGRAMMING.jpg"
                    alt="Software Development"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section">
        <div className="container max-w-4xl">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr] items-center">
            <div className="relative h-72 w-full overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950/80">
              <Image
                src="/NYTECH AI FOUNDER & CEO.jpg"
                alt="Engr. Nura Yusuf, NYTECH AI Founder & CEO"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <span className="badge">Founder & CEO</span>
              <h2 className="headline mb-4">Engr. Nura Yusuf</h2>
              <p className="text-cyan-200 font-semibold mb-4">
                Building dependable AI and software systems that help organizations scale, automate, and operate with confidence.
              </p>
              <p className="text-slate-300 leading-8">
                NYTECH AI was founded in 2025 to deliver sophisticated, production-ready AI and software solutions. We combine technical excellence, ethical foundations, and business acumen to transform how organizations work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS SECTION */}
      <section id="solutions" className="section dark">
        <div className="container max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="headline">Our Core Solutions</h2>
            <p className="subhead max-w-2xl mx-auto">
              Comprehensive technology solutions designed to solve real business challenges
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">AI Solutions</h3>
              <p className="text-slate-300 text-sm">Custom AI agents and intelligent automation systems</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">Automation</h3>
              <p className="text-slate-300 text-sm">Workflow automation and business process optimization</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">Software Development</h3>
              <p className="text-slate-300 text-sm">Web, mobile, and enterprise applications</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">Data Analytics</h3>
              <p className="text-slate-300 text-sm">Business intelligence and data visualization</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">AI Training</h3>
              <p className="text-slate-300 text-sm">Professional development and digital literacy programs</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">Web Development</h3>
              <p className="text-slate-300 text-sm">Modern, responsive, and scalable web platforms</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI & AUTOMATION SECTION */}
      <section id="ai-automation" className="section">
        <div className="container max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="headline">AI & Intelligent Automation</h2>
            <p className="subhead max-w-2xl mx-auto">
              Unlock efficiency with intelligent agents and automated workflows that work 24/7
            </p>
          </div>

          {/* AI Agent Showcase */}
          <div className="grid gap-6 md:grid-cols-2 mb-12">
            <div className="card">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-slate-100">Digital Marketing Agent</h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-300">In Development</span>
              </div>
              <p className="text-slate-300 text-sm">AI-powered marketing automation and content generation</p>
            </div>
            <div className="card">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-slate-100">Business Automation Agent</h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-500/20 text-green-300">Available</span>
              </div>
              <p className="text-slate-300 text-sm">Intelligent workflow and process automation</p>
            </div>
            <div className="card">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-slate-100">Data Analysis Agent</h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-500/20 text-green-300">Available</span>
              </div>
              <p className="text-slate-300 text-sm">Advanced data insights and reporting</p>
            </div>
            <div className="card">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-slate-100">Customer Support Agent</h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-500/20 text-green-300">Available</span>
              </div>
              <p className="text-slate-300 text-sm">Intelligent customer service automation</p>
            </div>
          </div>

          {/* Capabilities */}
          <div className="bg-slate-950/60 border border-slate-700/80 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-100 mb-6">What Our AI Agents Do</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex gap-3">
                <span className="text-cyan-400 flex-shrink-0">✓</span>
                <p className="text-slate-300">Automate repetitive business workflows</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 flex-shrink-0">✓</span>
                <p className="text-slate-300">Generate and manage content at scale</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 flex-shrink-0">✓</span>
                <p className="text-slate-300">Analyze complex data and provide insights</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 flex-shrink-0">✓</span>
                <p className="text-slate-300">Handle customer interactions intelligently</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIGITAL MARKETING AGENT - FLAGSHIP PROJECT */}
      <section className="section dark">
        <div className="container max-w-5xl">
          <div className="mb-12">
            <div className="inline-block mb-4">
              <span className="badge">Flagship Project</span>
            </div>
            <h2 className="headline mb-4">The Digital Marketing Agent</h2>
            <p className="subhead max-w-2xl">
              An AI-powered platform designed to revolutionize how businesses approach digital marketing automation
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 mb-8">
            {/* Problem & Solution */}
            <div className="card">
              <h3 className="text-xl font-bold text-slate-100 mb-4">The Challenge</h3>
              <p className="text-slate-300 mb-6">
                Digital marketing requires constant content creation, strategy planning, multi-platform publishing, and performance analysis. Manual processes are slow, expensive, and inconsistent.
              </p>
              <h3 className="text-xl font-bold text-slate-100 mb-4">Our Solution</h3>
              <p className="text-slate-300">
                An intelligent system that automates the entire marketing workflow with AI agents working in harmony.
              </p>
            </div>

            {/* Workflow */}
            <div className="card bg-slate-950/80">
              <h3 className="text-xl font-bold text-slate-100 mb-6">Workflow</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-300 font-semibold text-xs">1</span>
                  <div><p className="font-semibold text-slate-100">Strategy Agent</p><p className="text-slate-400 text-xs">Analyzes market & creates strategy</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-300 font-semibold text-xs">2</span>
                  <div><p className="font-semibold text-slate-100">Content Agent</p><p className="text-slate-400 text-xs">Generates compelling content</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-300 font-semibold text-xs">3</span>
                  <div><p className="font-semibold text-slate-100">Visual Agent</p><p className="text-slate-400 text-xs">Creates AI-generated visuals</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-300 font-semibold text-xs">4</span>
                  <div><p className="font-semibold text-slate-100">Publishing Agent</p><p className="text-slate-400 text-xs">Publishes across all platforms</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-300 font-semibold text-xs">5</span>
                  <div><p className="font-semibold text-slate-100">Analytics Agent</p><p className="text-slate-400 text-xs">Tracks & optimizes performance</p></div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-gradient-to-r from-cyan-900/30 to-cyan-800/30 border border-cyan-700/50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Key Features</h3>
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="font-semibold text-cyan-300 mb-2">AI Content Generation</p>
                <p className="text-slate-300 text-sm">Generate blog posts, social media content, email campaigns automatically</p>
              </div>
              <div>
                <p className="font-semibold text-cyan-300 mb-2">Multi-Platform Publishing</p>
                <p className="text-slate-300 text-sm">Publish to Twitter, LinkedIn, Instagram, Facebook simultaneously</p>
              </div>
              <div>
                <p className="font-semibold text-cyan-300 mb-2">Visual Generation</p>
                <p className="text-slate-300 text-sm">AI-generated images, graphics, and video thumbnails</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-slate-400 mb-4">Status: In Active Development</p>
            <a href="#contact" className="btn-primary">Learn More About This Project</a>
          </div>
        </div>
      </section>

      {/* AUTOMATION SERVICES */}
      <section className="section">
        <div className="container max-w-5xl">
          <h2 className="headline text-center mb-12">Automation Services</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">Workflow Automation</h3>
              <p className="text-slate-300 text-sm">Automate business processes end-to-end</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">Data Automation</h3>
              <p className="text-slate-300 text-sm">Intelligent data processing and integration</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">Social Media Automation</h3>
              <p className="text-slate-300 text-sm">Content creation and publishing automation</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">Email Automation</h3>
              <p className="text-slate-300 text-sm">Automated campaigns and personalization</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">Reporting Automation</h3>
              <p className="text-slate-300 text-sm">Automated analytics and report generation</p>
            </div>
            <div className="card">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">System Integration</h3>
              <p className="text-slate-300 text-sm">Connect and automate your entire tech stack</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section dark">
        <div className="container max-w-5xl">
          <h2 className="headline text-center mb-4">Our Services</h2>
          <p className="subhead text-center max-w-2xl mx-auto mb-12">
            Full-spectrum technology services for every stage of your digital transformation
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="card">
              <h3 className="text-lg font-bold text-cyan-300 mb-4">AI & Automation Solutions</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>AI Agent Development</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Workflow Automation</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Business Process Optimization</span></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold text-cyan-300 mb-4">Software Development</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Web Applications</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Mobile Apps</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Enterprise Systems</span></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold text-cyan-300 mb-4">Digital Marketing Automation</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Content Generation</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Campaign Management</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Social Media Automation</span></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold text-cyan-300 mb-4">Data & Analytics</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Data Analysis</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>BI Dashboards</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Predictive Analytics</span></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold text-cyan-300 mb-4">Website Development</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Business Websites</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>E-commerce Platforms</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Web Applications</span></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold text-cyan-300 mb-4">Training & Education</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>AI Workshops</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Programming Courses</span></li>
                <li className="text-slate-300 text-sm flex gap-2"><span className="text-cyan-400 flex-shrink-0">•</span><span>Certification Programs</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WEBSITE DEVELOPMENT */}
      <section className="section">
        <div className="container max-w-4xl">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="headline">Website Development</h2>
              <p className="subhead">
                Beautiful, fast, and conversion-focused websites that represent your business professionally
              </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-cyan-400 text-xl flex-shrink-0">→</span>
                  <div>
                    <p className="font-semibold text-slate-100">Business Websites</p>
                    <p className="text-slate-400 text-sm">Professional online presence</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-cyan-400 text-xl flex-shrink-0">→</span>
                  <div>
                    <p className="font-semibold text-slate-100">E-Commerce Platforms</p>
                    <p className="text-slate-400 text-sm">Sell online with confidence</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-cyan-400 text-xl flex-shrink-0">→</span>
                  <div>
                    <p className="font-semibold text-slate-100">Web Applications</p>
                    <p className="text-slate-400 text-sm">Custom platforms and tools</p>
                  </div>
                </div>
              </div>
              <a href="#contact" className="btn-primary inline-block">Build Your Website</a>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-700/30 rounded-[2rem] p-8 text-center">
              <div className="text-6xl mb-4">🌐</div>
              <p className="text-slate-300">Responsive. Modern. Fast. Secure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS / PORTFOLIO */}
      <section id="projects" className="section dark">
        <div className="container max-w-5xl">
          <h2 className="headline text-center mb-4">Featured Projects</h2>
          <p className="subhead text-center max-w-2xl mx-auto mb-12">
            Real projects solving real business challenges
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-cyan-600/20 to-cyan-500/20 border-b border-slate-700/50 p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🤖</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">Digital Marketing Agent</h3>
                    <p className="text-xs text-slate-400 mt-1">AI/Automation</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 bg-yellow-500/20 text-yellow-300">In Development</span>
                </div>
                <p className="text-slate-300 text-sm">Intelligent system for automating digital marketing workflows</p>
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-cyan-600/20 to-cyan-500/20 border-b border-slate-700/50 p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🏢</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">ERP System</h3>
                    <p className="text-xs text-slate-400 mt-1">Enterprise</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 bg-green-500/20 text-green-300">Delivered</span>
                </div>
                <p className="text-slate-300 text-sm">Comprehensive enterprise resource planning solution</p>
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-cyan-600/20 to-cyan-500/20 border-b border-slate-700/50 p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">Data Analytics Dashboard</h3>
                    <p className="text-xs text-slate-400 mt-1">Analytics</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 bg-green-500/20 text-green-300">Delivered</span>
                </div>
                <p className="text-slate-300 text-sm">Real-time business intelligence platform</p>
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-cyan-600/20 to-cyan-500/20 border-b border-slate-700/50 p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🧠</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">AI Chatbot System</h3>
                    <p className="text-xs text-slate-400 mt-1">AI</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 bg-green-500/20 text-green-300">Delivered</span>
                </div>
                <p className="text-slate-300 text-sm">Intelligent customer support automation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NYTECH AI ACADEMY */}
      <section className="section">
        <div className="container max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <span className="badge">Professional Education</span>
              <h2 className="headline">Nytech AI Academy</h2>
              <p className="subhead">
                Industry-aligned training programs in AI, software development, and digital skills
              </p>
              <p className="text-slate-300">
                Our academy is designed for professionals, entrepreneurs, and organizations looking to upskill and stay competitive in the AI-driven future. We offer practical, hands-on courses taught by industry experts.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="/academy" className="btn-primary">Explore Academy</a>
                <a href="/academy/courses" className="btn-secondary">View Courses</a>
              </div>
            </div>

            <div className="card bg-slate-950/80 space-y-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-100">Featured Courses</h3>
                <div className="border-b border-slate-700/50 pb-3">
                  <p className="font-semibold text-slate-100 text-sm">AI Foundations</p>
                  <p className="text-xs text-slate-400 mt-1">Intermediate • 12 weeks</p>
                </div>
                <div className="border-b border-slate-700/50 pb-3">
                  <p className="font-semibold text-slate-100 text-sm">Prompt Engineering</p>
                  <p className="text-xs text-slate-400 mt-1">Beginner • 8 weeks</p>
                </div>
                <div className="border-b border-slate-700/50 pb-3">
                  <p className="font-semibold text-slate-100 text-sm">Web Development</p>
                  <p className="text-xs text-slate-400 mt-1">Beginner • 10 weeks</p>
                </div>
                <div className="pb-3">
                  <p className="font-semibold text-slate-100 text-sm">Data Analysis</p>
                  <p className="text-xs text-slate-400 mt-1">Intermediate • 10 weeks</p>
                </div>
              </div>
              <a href="/academy/courses" className="btn-secondary w-full text-center">View All Courses</a>
            </div>
          </div>

          {/* Course Categories */}
          <div className="grid gap-4 md:grid-cols-3 mt-12">
            <div className="card text-center">
              <p className="text-3xl mb-3">🤖</p>
              <h4 className="font-semibold text-slate-100 mb-2">AI & ML</h4>
              <p className="text-slate-400 text-sm">AI fundamentals, LLMs, and advanced AI systems</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl mb-3">💻</p>
              <h4 className="font-semibold text-slate-100 mb-2">Software Development</h4>
              <p className="text-slate-400 text-sm">Web, mobile, and full-stack development</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl mb-3">📊</p>
              <h4 className="font-semibold text-slate-100 mb-2">Data & Analytics</h4>
              <p className="text-slate-400 text-sm">Data analysis, visualization, and insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE NYTECH AI */}
      <section className="section dark">
        <div className="container max-w-4xl">
          <h2 className="headline text-center mb-12">Why Choose NYTECH AI</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-bold text-cyan-300 mb-3">AI & Automation Specialists</h3>
                <p className="text-slate-300 text-sm">We build intelligent systems, not just code. Our expertise in AI, automation, and data-driven solutions sets us apart.</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-bold text-cyan-300 mb-3">Full-Stack Capability</h3>
                <p className="text-slate-300 text-sm">From UI design to backend systems, AI integration to cloud infrastructure, we handle the entire development cycle.</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-bold text-cyan-300 mb-3">Proven Track Record</h3>
                <p className="text-slate-300 text-sm">Real projects, real results. We've delivered business-critical systems that transform operations.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-bold text-cyan-300 mb-3">Ethical & Trustworthy</h3>
                <p className="text-slate-300 text-sm">Built on foundations of integrity, responsibility, and ethical practices. Your data and systems are secure.</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-bold text-cyan-300 mb-3">Scalable Solutions</h3>
                <p className="text-slate-300 text-sm">Systems designed to grow with your business. From startups to enterprises, we build for scale.</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-bold text-cyan-300 mb-3">24/7 Support</h3>
                <p className="text-slate-300 text-sm">Dedicated support and maintenance packages to keep your systems running optimally.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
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
              <div className="text-4xl font-bold mb-2">1000+</div>
              <p className="text-sm text-cyan-100">Students Trained</p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="section">
        <div className="container max-w-5xl">
          <h2 className="headline text-center mb-4">Technologies We Master</h2>
          <p className="subhead text-center max-w-2xl mx-auto mb-12">
            Cutting-edge tools and frameworks to build scalable, modern solutions
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="card">
              <h4 className="font-semibold text-cyan-300 mb-2">AI/ML</h4>
              <p className="text-slate-300 text-sm">OpenAI, LangChain, TensorFlow, Hugging Face</p>
            </div>
            <div className="card">
              <h4 className="font-semibold text-cyan-300 mb-2">Backend</h4>
              <p className="text-slate-300 text-sm">Node.js, Python, .NET, Go</p>
            </div>
            <div className="card">
              <h4 className="font-semibold text-cyan-300 mb-2">Frontend</h4>
              <p className="text-slate-300 text-sm">React, Next.js, TypeScript, Tailwind</p>
            </div>
            <div className="card">
              <h4 className="font-semibold text-cyan-300 mb-2">Cloud</h4>
              <p className="text-slate-300 text-sm">AWS, Azure, Docker, Kubernetes</p>
            </div>
            <div className="card">
              <h4 className="font-semibold text-cyan-300 mb-2">Mobile</h4>
              <p className="text-slate-300 text-sm">React Native, Flutter, Swift</p>
            </div>
            <div className="card">
              <h4 className="font-semibold text-cyan-300 mb-2">Database</h4>
              <p className="text-slate-300 text-sm">PostgreSQL, MongoDB, Redis</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section dark">
        <div className="container max-w-4xl">
          <h2 className="headline text-center mb-12">What Clients Say</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card">
              <p className="text-slate-300 mb-4 italic text-sm">"NYTECH AI transformed our operations with AI automation. We saw 40% efficiency gains immediately."</p>
              <p className="font-semibold text-slate-100 text-sm">Sarah Chen</p>
              <p className="text-slate-400 text-xs">CTO, MedTech Inc</p>
            </div>
            <div className="card">
              <p className="text-slate-300 mb-4 italic text-sm">"Professional, reliable, and beautifully designed. Exactly what we needed."</p>
              <p className="font-semibold text-slate-100 text-sm">Ahmed Hassan</p>
              <p className="text-slate-400 text-xs">Operations Manager, RetailPro</p>
            </div>
            <div className="card">
              <p className="text-slate-300 mb-4 italic text-sm">"Outstanding technical expertise and work ethics. Delivered ahead of schedule."</p>
              <p className="font-semibold text-slate-100 text-sm">Emily Rodriguez</p>
              <p className="text-slate-400 text-xs">Founder, DataViz Co</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="headline text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <button
                key={faq.id}
                onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                className="w-full card text-left hover:border-cyan-500 transition group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-100 group-hover:text-cyan-300 transition">{faq.question}</h3>
                  <span className={`text-cyan-400 transition transform ${expandedFAQ === faq.id ? 'rotate-180' : ''}`}>▼</span>
                </div>
                {expandedFAQ === faq.id && (
                  <p className="mt-4 text-slate-300 text-sm border-t border-slate-700/50 pt-4">{faq.answer}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section bg-gradient-to-r from-cyan-600 to-cyan-700 text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Build the Future with AI?</h2>
          <p className="text-lg text-cyan-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how intelligent automation and modern software can transform your business
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" className="bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-50 transition-colors">
              Start Your Project
            </a>
            <a href="https://wa.me/2349019449250" target="_blank" rel="noreferrer" className="bg-white/20 border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section dark">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="headline mb-6">Let's Build Something Great</h2>
              <p className="text-slate-300 mb-8">
                Tell us about your project. We'll respond within one business day.
              </p>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-400 mb-2">Email</p>
                  <a href="mailto:info@nytechai.com.ng" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                    info@nytechai.com.ng
                  </a>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Phone</p>
                  <a href="https://wa.me/2349019449250" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                    +234 901 944 9250 (WhatsApp)
                  </a>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-3">Connect</p>
                  <div className="flex gap-4">
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">
                      Instagram
                    </a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-700/50 py-8 bg-slate-950/50">
        <div className="container">
          <div className="flex flex-col gap-4 items-center justify-between text-slate-400 text-sm md:flex-row">
            <p>© {new Date().getFullYear()} NYTECH AI & Software Solutions. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="https://wa.me/2349019449250" target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-cyan-100 font-semibold transition">
                WhatsApp
              </a>
              <a href="/academy" className="text-cyan-300 hover:text-cyan-100 font-semibold transition">
                Academy
              </a>
              <a href="#contact" className="text-cyan-300 hover:text-cyan-100 font-semibold transition">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const faqs = [
  { id: 'q1', question: 'What industries do you serve?', answer: 'We work across healthcare, retail, finance, manufacturing, agriculture, education, and more. Our solutions are customized for your specific industry challenges.' },
  { id: 'q2', question: 'How long does a typical project take?', answer: 'Project timelines vary: simple AI tools (2-4 weeks), custom apps (6-12 weeks), enterprise systems (3-6 months). We provide detailed timelines after initial consultation.' },
  { id: 'q3', question: 'Do you offer ongoing support?', answer: 'Yes! We provide 24/7 support packages, regular maintenance, updates, and optimization services to keep your systems running smoothly.' },
  { id: 'q4', question: 'Can you integrate with existing systems?', answer: 'Absolutely. We specialize in seamless integrations with existing databases, APIs, legacy systems, and third-party services.' },
  { id: 'q5', question: 'What makes NYTECH different?', answer: 'We combine AI expertise, full-stack development capability, proven track record, and ethical foundations. We deliver production-ready solutions, not templates.' },
];
