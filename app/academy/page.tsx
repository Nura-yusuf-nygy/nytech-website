import Link from 'next/link';
import CourseCard from './components/CourseCard';
import { courses, instructors, featuredCourseSlugs, faqs, testimonials } from './data/sampleData';

const featuredCourses = courses.filter((course) => featuredCourseSlugs.includes(course.slug));

export default function AcademyHome() {
  return (
    <div className="space-y-20">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-6">
          <span className="badge">Academy by NYTECH AI</span>
          <h1 className="headline-large max-w-3xl">Learn In-Demand Digital Skills with Nytech AI Academy</h1>
          <p className="subhead max-w-2xl">
            Professional training in Artificial Intelligence, Software Development, Data Analysis, Cybersecurity, Digital Skills, and Emerging Technologies.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/academy/courses" className="btn-primary">
              Explore Courses
            </Link>
            <Link href="/academy/register" className="btn-secondary">
              Enroll Now
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-700/70 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/10">
          <div className="space-y-6">
            <div className="rounded-3xl bg-slate-900/90 p-6">
              <h2 className="text-xl font-semibold text-slate-50 mb-3">Fast-track your career</h2>
              <p className="text-slate-300 text-sm leading-7">
                Build practical skills, earn certificates, and gain hands-on experience with training designed for professionals and teams.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-700/80 bg-slate-950/95 p-6">
                <h3 className="font-semibold text-slate-100">Certification-ready curriculum</h3>
                <p className="text-slate-400 text-sm mt-2">Career-aligned training modules with milestone assessments.</p>
              </div>
              <div className="rounded-3xl border border-slate-700/80 bg-slate-950/95 p-6">
                <h3 className="font-semibold text-slate-100">Live support & mentorship</h3>
                <p className="text-slate-400 text-sm mt-2">Expert instructors, guided projects, and student support built in.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark rounded-[2rem] border border-slate-800/80 bg-slate-950/90 p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="headline">Featured Courses</h2>
            <p className="text-slate-400 max-w-xl">Start with the academy’s most popular tracks for AI, software engineering, and data literacy.</p>
          </div>
          <Link href="/academy/courses" className="btn-secondary">
            View all courses
          </Link>
        </div>
        <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
          {featuredCourses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-3xl font-semibold mb-4">Learning Benefits</h2>
          <ul className="space-y-4 text-slate-300 text-sm">
            <li className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">Industry-ready curriculum designed for real business outcomes.</li>
            <li className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">Hands-on labs, live projects, and assessment-driven learning paths.</li>
            <li className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">Mentorship and career guidance from experienced technology instructors.</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="text-3xl font-semibold mb-4">Student Success Stories</h2>
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">
              <p className="text-slate-300 text-sm mb-3">“Nytech AI Academy helped me move into a new role with confidence. The practical projects made the difference.”</p>
              <p className="font-semibold text-slate-100">Mustapha Ali, Data Analyst</p>
            </div>
            <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">
              <p className="text-slate-300 text-sm mb-3">“The courses are premium, well structured and aligned with industry expectations.”</p>
              <p className="font-semibold text-slate-100">Daniel Udo, Software Engineer</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="headline">Meet the Instructors</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="card overflow-hidden">
              <div className="rounded-3xl overflow-hidden bg-slate-900/80">
                <img src={instructor.avatar} alt={instructor.name} className="h-56 w-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-100 mb-1">{instructor.name}</h3>
                <p className="text-cyan-300 text-sm mb-4">{instructor.title}</p>
                <p className="text-slate-300 text-sm mb-4">{instructor.bio}</p>
                <div className="space-y-1 text-sm text-slate-400">
                  {instructor.qualifications.map((qualification) => (
                    <p key={qualification}>• {qualification}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="headline">What Students Say</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="card">
              <p className="text-slate-300 italic mb-5">“{testimonial.quote}”</p>
              <p className="font-semibold text-slate-100">{testimonial.author}</p>
              <p className="text-slate-400 text-xs">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="headline">Frequently Asked Questions</h2>
        <div className="grid gap-4">
          {faqs.map((item) => (
            <div key={item.question} className="card">
              <h3 className="font-semibold text-slate-100 mb-3">{item.question}</h3>
              <p className="text-slate-300 text-sm">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-700/80 bg-slate-950/90 p-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="badge">Contact & Support</p>
            <h2 className="text-3xl font-semibold text-slate-100 mt-4">Connect with our academy team</h2>
            <p className="text-slate-300 mt-4">Have questions about a program, enrollment, or payment? Our team is ready to assist with onboarding and course guidance.</p>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-900/80 p-5 text-sm text-slate-300">
              <p className="font-semibold text-slate-100">Email</p>
              <p>info@nytechai.com.ng</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5 text-sm text-slate-300">
              <p className="font-semibold text-slate-100">Phone</p>
              <p>+234 800 123 4567</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
