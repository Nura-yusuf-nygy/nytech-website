import { courses } from '../data/sampleData';

type SearchParams = {
  searchParams?: {
    course?: string;
  };
};

export default function CheckoutPage({ searchParams }: SearchParams) {
  const course = searchParams?.course ? courses.find((item) => item.slug === searchParams.course) : null;

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Checkout</p>
        <h1 className="headline-large max-w-4xl">Confirm your Nytech AI Academy enrollment</h1>
        <p className="subhead max-w-3xl">Secure your spot, select payment options, and complete enrollment for your selected course.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.3fr_0.8fr]">
        <div className="card space-y-6">
          <h2 className="text-2xl font-semibold text-slate-100">Payment details</h2>
          <div className="space-y-4 text-slate-300 text-sm">
            <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">
              <p className="font-semibold text-slate-100">Payment provider</p>
              <p>Paystack & Flutterwave ready integration</p>
            </div>
            <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-5">
              <p className="font-semibold text-slate-100">Secure checkout</p>
              <p>Checkout architecture is ready for payment integration with API hooks.</p>
            </div>
          </div>
          <button type="button" className="btn-primary">
            Continue to payment
          </button>
        </div>

        <aside className="card space-y-6 bg-slate-950/95 border-slate-700/80">
          <h2 className="text-xl font-semibold text-slate-100">Order summary</h2>
          {course ? (
            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-700/80 bg-slate-900/90 p-5">
                <p className="text-cyan-300 text-sm uppercase tracking-[0.3em] mb-2">{course.category}</p>
                <h3 className="text-lg font-semibold text-slate-100">{course.title}</h3>
                <p className="text-slate-400 text-sm">{course.duration} • {course.level}</p>
              </div>
            </div>
          ) : (
            <p className="text-slate-300">No course selected. Choose a course from the catalog first.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
