import Link from 'next/link';
import { getCourseBySlug, getInstructorById } from '../../data/sampleData';

type Params = {
  params: {
    slug: string;
  };
};

export default function CourseDetailPage({ params }: Params) {
  const course = getCourseBySlug(params.slug);

  if (!course) {
    return (
      <div className="space-y-6">
        <h1 className="headline">Course not found</h1>
        <p className="text-slate-300">Please return to the course catalog and select a valid program.</p>
      </div>
    );
  }

  const instructor = getInstructorById(course.instructorId);

  return (
    <div className="space-y-10">
      <div className="rounded-[2rem] border border-slate-700/70 bg-slate-950/90 overflow-hidden shadow-2xl shadow-cyan-500/10">
        <div className="relative h-96 overflow-hidden bg-slate-900">
          <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/90" />
          <div className="absolute bottom-8 left-8 max-w-2xl text-slate-50">
            <p className="badge mb-3">{course.category}</p>
            <h1 className="text-4xl font-bold leading-tight">{course.title}</h1>
            <p className="mt-4 max-w-xl text-slate-200">{course.description}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-8">
          <section className="card">
            <h2 className="text-2xl font-semibold text-slate-100 mb-4">About this course</h2>
            <p className="text-slate-300 leading-8">{course.description}</p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-semibold text-slate-100 mb-4">Learning outcomes</h2>
            <ul className="list-disc pl-5 space-y-3 text-slate-300 text-sm">
              {course.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-semibold text-slate-100 mb-4">Curriculum breakdown</h2>
            <div className="space-y-4">
              {course.curriculum.map((step) => (
                <div key={step} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-4">
                  <p className="text-slate-300 text-sm">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-semibold text-slate-100 mb-4">Requirements</h2>
            <ul className="list-disc pl-5 space-y-3 text-slate-300 text-sm">
              {course.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="card space-y-4">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-slate-100">Instructor</h3>
              {instructor ? (
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-3xl bg-slate-800">
                    <img src={instructor.avatar} alt={instructor.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-100">{instructor.name}</p>
                    <p className="text-slate-400 text-sm">{instructor.title}</p>
                  </div>
                </div>
              ) : (
                <p className="text-slate-400">Instructor details unavailable.</p>
              )}
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
              <p><span className="font-semibold text-slate-100">Duration:</span> {course.duration}</p>
              <p><span className="font-semibold text-slate-100">Level:</span> {course.level}</p>
              <p><span className="font-semibold text-slate-100">Lessons:</span> {course.lessons}</p>
              <p><span className="font-semibold text-slate-100">Students:</span> {course.students}</p>
              <p><span className="font-semibold text-slate-100">Certification:</span> {course.certification}</p>
            </div>
            <Link href={`/academy/checkout?course=${course.slug}`} className="btn-primary w-full text-center">
              Enroll now
            </Link>
          </div>

          <div className="card space-y-4">
            <h3 className="text-xl font-semibold text-slate-100">Certificate</h3>
            <p className="text-slate-300 text-sm">Earn a verified certificate with a unique verification number after completion.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
