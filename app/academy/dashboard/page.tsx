import Link from 'next/link';

export default function AcademyDashboardPage() {
  const courses = [
    { title: 'Artificial Intelligence Foundations', progress: 72, status: 'In progress' },
    { title: 'Prompt Engineering for AI', progress: 100, status: 'Completed' },
    { title: 'Professional Software Engineering', progress: 38, status: 'In progress' },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Student Dashboard</p>
        <h1 className="headline-large max-w-4xl">Your learning progress and certification hub</h1>
        <p className="subhead max-w-3xl">Track enrolled courses, see completion status, download certificates, and manage your student account.</p>
      </div>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="card space-y-4 bg-slate-950/95 border-slate-700/80">
          <h2 className="text-xl font-semibold text-slate-100">Certificates earned</h2>
          <p className="text-slate-300">3 verified certificates</p>
        </div>
        <div className="card space-y-4 bg-slate-950/95 border-slate-700/80">
          <h2 className="text-xl font-semibold text-slate-100">Current progress</h2>
          <p className="text-slate-300">72% average completion across active courses</p>
        </div>
        <div className="card space-y-4 bg-slate-950/95 border-slate-700/80">
          <h2 className="text-xl font-semibold text-slate-100">Notifications</h2>
          <p className="text-slate-300">New quiz available and certificate download ready.</p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
        <div className="card space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-slate-100">Enrolled courses</h2>
            <Link href="/academy/courses" className="btn-secondary">
              Browse courses
            </Link>
          </div>
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.title} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">{course.title}</h3>
                    <p className="text-slate-400 text-sm">{course.status}</p>
                  </div>
                  <p className="font-semibold text-cyan-300">{course.progress}%</p>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-cyan-500" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="card space-y-6 bg-slate-950/95 border-slate-700/80">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">Account settings</h2>
            <p className="text-slate-300 text-sm">Manage your profile, preferences, and notification settings.</p>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-4">
              <p className="font-semibold text-slate-100">Email</p>
              <p>student@nytech.ai</p>
            </div>
            <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-4">
              <p className="font-semibold text-slate-100">Membership</p>
              <p>Premium student</p>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
