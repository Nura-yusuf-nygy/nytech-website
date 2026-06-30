export default function AcademyAdminPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Admin Panel</p>
        <h1 className="headline-large max-w-4xl">Nytech AI Academy administration</h1>
        <p className="subhead max-w-3xl">Manage courses, students, instructors, quizzes, certificates, and enrollment analytics.</p>
      </div>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Manage courses', description: 'Add, update and publish academy programs.' },
          { title: 'Manage students', description: 'View registrations and student progress.' },
          { title: 'Manage instructors', description: 'Assign instructors and review qualifications.' },
          { title: 'Upload lessons', description: 'Add lesson content, resources, and videos.' },
          { title: 'Manage quizzes', description: 'Create assessments and view results.' },
          { title: 'Generate certificates', description: 'Issue verified completion certificates.' },
          { title: 'View enrollments', description: 'Monitor course subscriptions and transactions.' },
          { title: 'Analytics', description: 'Track adoption and course performance.' },
          { title: 'Payments', description: 'Review checkout and payment records.' },
        ].map((card) => (
          <div key={card.title} className="card rounded-3xl border border-slate-700/80 bg-slate-950/90 p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-3">{card.title}</h3>
            <p className="text-slate-300 text-sm">{card.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
