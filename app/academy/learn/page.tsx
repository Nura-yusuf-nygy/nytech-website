"use client";

export default function LearningInterfacePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Learning Interface</p>
        <h1 className="headline-large max-w-4xl">Interactive lesson player for Nytech AI Academy</h1>
        <p className="subhead max-w-3xl">Watch lessons, access resources, track progress, and keep notes in one place.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.8fr_0.95fr]">
        <div className="card space-y-6">
          <div className="aspect-video rounded-3xl overflow-hidden bg-slate-900">
            <video
              controls
              className="h-full w-full object-cover"
              poster="/nytechimage.jpg"
            >
              <source src="/NYTECH VID.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-cyan-300 uppercase tracking-[0.25em]">Lesson 5 of 12</p>
                <h2 className="text-3xl font-semibold text-slate-100">Designing AI-Ready Interfaces</h2>
              </div>
              <p className="text-slate-400">24:18 mins</p>
            </div>
            <p className="text-slate-300 leading-7">Learn how to structure lessons, prompts, and user workflows for AI-enabled applications that deliver better decision-making.</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card space-y-4">
            <h3 className="text-xl font-semibold text-slate-100">Lesson navigation</h3>
            <ol className="space-y-3 text-slate-300 text-sm">
              {['Introduction', 'AI Foundations', 'Data Collection', 'Prompt Design', 'Assessment', 'Certification'].map((lesson) => (
                <li key={lesson} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-4">{lesson}</li>
              ))}
            </ol>
          </div>
          <div className="card space-y-4">
            <h3 className="text-xl font-semibold text-slate-100">Downloadable resources</h3>
            <ul className="space-y-3 text-slate-300 text-sm">
              {['Course handbook', 'Prompt templates', 'Project brief', 'Certificate guidelines'].map((file) => (
                <li key={file} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-4">{file}</li>
              ))}
            </ul>
          </div>
          <div className="card space-y-4">
            <h3 className="text-xl font-semibold text-slate-100">Notes</h3>
            <textarea
              rows={6}
              placeholder="Take notes for this lesson..."
              className="form-field w-full resize-none bg-slate-950/90"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
