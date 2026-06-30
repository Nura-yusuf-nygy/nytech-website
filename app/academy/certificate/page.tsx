import { certificateTemplates } from '../data/sampleData';

export default function CertificatePage() {
  const certificate = certificateTemplates[0];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Certificate</p>
        <h1 className="headline-large max-w-4xl">Download your verified Nytech AI Academy certificate</h1>
        <p className="subhead max-w-3xl">Use the certificate for career applications and employer verification.</p>
      </div>

      <div className="card rounded-[2rem] border border-slate-700/80 bg-slate-950/90 p-8">
        <div className="space-y-6">
          <div className="rounded-3xl border border-cyan-600/40 bg-slate-900/90 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Certificate of Completion</p>
            <h2 className="mt-6 text-3xl font-semibold text-slate-100">{certificate.studentName}</h2>
            <p className="text-slate-300 mt-2">has successfully completed</p>
            <p className="mt-4 text-xl font-semibold text-cyan-300">{certificate.courseTitle}</p>
            <p className="text-slate-400 mt-4">Date: {certificate.completedDate}</p>
            <p className="text-slate-400">Certificate ID: {certificate.id}</p>
            <p className="text-slate-400">Verification: {certificate.verificationNumber}</p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <button type="button" className="btn-primary">
              Download PDF
            </button>
            <button type="button" className="btn-secondary">
              Print certificate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
