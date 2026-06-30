import Link from 'next/link';
import type { Course } from '../data/sampleData';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card overflow-hidden shadow-xl shadow-cyan-500/10">
      <div className="relative h-52 overflow-hidden bg-slate-950">
        <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="badge">{course.level}</span>
        </div>
        <h3 className="font-semibold text-xl text-slate-100 mb-3">{course.title}</h3>
        <p className="text-slate-300 text-sm leading-7 mb-4">{course.description}</p>
        <div className="grid grid-cols-2 gap-3 text-xs text-slate-400 mb-5">
          <div>
            <p className="font-semibold text-slate-100">{course.duration}</p>
            <p>Duration</p>
          </div>
          <div>
            <p className="font-semibold text-slate-100">{course.lessons}</p>
            <p>Lessons</p>
          </div>
        </div>
        <Link href={`/academy/courses/${course.slug}`} className="btn-secondary w-full text-center">
          View course
        </Link>
      </div>
    </article>
  );
}
