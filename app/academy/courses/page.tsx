import CourseCatalog from '../components/CourseCatalog';
import { categories, courses } from '../data/sampleData';

export default function CourseCatalogPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Course Catalog</p>
        <h1 className="headline-large max-w-4xl">Browse professional courses at Nytech AI Academy</h1>
        <p className="subhead max-w-3xl">Search by category and skill level. Each course includes instructor-led training, assessments, and certification.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <CourseCatalog courses={courses} categories={categories} />
        </div>
        <aside className="card space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-100 mb-3">Course Categories</h2>
            <div className="space-y-3 text-sm text-slate-300">
              {categories.map((category) => (
                <div key={category.id} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-4">
                  <p className="font-semibold text-slate-100">{category.name}</p>
                  <p className="text-slate-400 text-xs">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-100 mb-3">Why Nytech?</h2>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li>• Industry-vetted instructor-led training</li>
              <li>• Practical projects and mentor review</li>
              <li>• Certificate verification for employers</li>
              <li>• Local currency payments with Paystack/Flutterwave</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
