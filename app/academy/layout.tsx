import type { Metadata } from 'next';
import AcademyHeader from './components/AcademyHeader';

export const metadata: Metadata = {
  title: 'Nytech AI Academy | Professional Training & Certification',
  description:
    'Nytech AI Academy provides premium technology and AI training within NYTECH AI & Software Solutions Nig. Ltd.',
};

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <AcademyHeader />
      <main className="section container max-w-6xl">{children}</main>
      <footer className="border-t border-slate-800 bg-slate-950/95 text-slate-400">
        <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-100">Nytech AI Academy</p>
            <p className="text-sm text-slate-400 max-w-xl">
              Training, certification and digital skills for professionals and teams.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="/academy" className="text-cyan-300 hover:text-cyan-100 transition">
              Academy
            </a>
            <a href="/academy/courses" className="text-cyan-300 hover:text-cyan-100 transition">
              Courses
            </a>
            <a href="/academy/login" className="text-cyan-300 hover:text-cyan-100 transition">
              Student Login
            </a>
            <a href="/" className="text-cyan-300 hover:text-cyan-100 transition">
              NYTECH AI Home
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
