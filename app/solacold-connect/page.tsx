import Link from 'next/link';

export const metadata = {
  title: 'Nytech SolaCold Connect | Solar Cooling Hubs for Sustainable Farming',
  description:
    'Nytech SolaCold Connect is a solar-powered cold storage network for farmers, combining clean energy, digital marketplace access, and youth-led logistics for sustainable agriculture.',
};

export default function SolaColdConnectPage() {
  return (
    <div className="min-h-screen">
      <section className="section">
        <div className="container max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div>
              <span className="badge">Nytech SolaCold Connect</span>
              <h1 className="headline mb-6">Smart Solar Cooling HUBS for Sustainable Farming</h1>
              <p className="subhead mb-6">
                Solar-powered cold storage hubs designed to reduce post-harvest loss, improve farmer income, and build resilient rural supply chains.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="card border-cyan-500/30">
                  <p className="font-bold text-cyan-300">+234 901 944 9250</p>
                  <p className="text-slate-300 text-sm">WhatsApp and digital support for farmers and buyers.</p>
                </div>
                <div className="card border-cyan-500/30">
                  <p className="font-bold text-cyan-300">Solar Storage Hubs</p>
                  <p className="text-slate-300 text-sm">Reliable refrigeration powered by clean energy for rural communities.</p>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden min-h-[30rem] bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.18),_transparent_45%)]">
              <img
                src="/Smart Sola Cooling Hub for Sustainable Farming.png"
                alt="Smart Sola Cooling Hub for Sustainable Farming"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6">The Challenge</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card">
              <h3 className="text-xl font-bold mb-3">What farmers face today</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li>• Large harvest losses after harvest due to lack of cooling.</li>
                <li>• Unreliable electricity makes food spoilage unavoidable.</li>
                <li>• Low farmer profits from middlemen and market friction.</li>
                <li>• Higher consumer prices and food scarcity across communities.</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-3">Social and environmental impact</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li>• Food waste worsens poverty and hunger.</li>
                <li>• Fuel generators raise carbon emissions.</li>
                <li>• Youth unemployment remains high.</li>
                <li>• Women and cooperative farmers lack stable market access.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6">Nytech SolaCold Connect Solution</h2>
          <p className="subhead mb-10">
            A solar-powered agri-tech hub model that preserves produce, connects farmers to buyers, and uses youth-led logistics to move goods efficiently.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="card">
              <h3 className="text-xl font-bold mb-3">Cold Storage Hubs</h3>
              <p className="text-slate-300 text-sm">Affordable solar refrigeration hubs close to farms that keep produce fresh longer.</p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-3">Digital Marketplace</h3>
              <p className="text-slate-300 text-sm">WhatsApp and digital buyer connections to reduce middlemen and improve price transparency.</p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-3">Youth-Led Logistics</h3>
              <p className="text-slate-300 text-sm">Local delivery teams transport goods with speed and reliability while creating jobs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div>
              <h2 className="headline mb-6">How it works</h2>
              <ol className="space-y-5 text-slate-300 text-sm list-decimal list-inside">
                <li>Farmers bring fresh products to the solar-cooled hub.</li>
                <li>Products are preserved with renewable energy refrigeration.</li>
                <li>Buyers connect through WhatsApp and digital channels.</li>
                <li>Delivery teams collect and transport goods efficiently.</li>
                <li>Farmers keep more income and waste far less produce.</li>
              </ol>
            </div>
            <div className="card overflow-hidden min-h-[30rem] bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.14),_transparent_45%)]">
              <img
                src="/Terget beneficiaries Sustainable Agriculture Ecosystem.png"
                alt="Target beneficiaries for sustainable agriculture ecosystem"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6">Target Beneficiaries</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="card">
              <h3 className="text-lg font-bold mb-2">Small-scale farmers</h3>
              <p className="text-slate-300 text-sm">Affordable access to quality cooling and market connections.</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-2">Women farmers</h3>
              <p className="text-slate-300 text-sm">Inclusive services that strengthen women-led agriculture.</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-2">Rural cooperatives</h3>
              <p className="text-slate-300 text-sm">Shared infrastructure for community resilience and value capture.</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-2">Youth job seekers</h3>
              <p className="text-slate-300 text-sm">Logistics, operations, and digital roles at the heart of each hub.</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-2">Local food vendors</h3>
              <p className="text-slate-300 text-sm">Better supplies with fresher stock and lower waste.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] items-start">
            <div>
              <h2 className="headline mb-6">Revenue and sustainability</h2>
              <div className="grid gap-6">
                <div className="card">
                  <h3 className="text-lg font-bold mb-2">Storage fees</h3>
                  <p className="text-slate-300 text-sm">Cold storage rental for farmers that keeps produce safe and profitable.</p>
                </div>
                <div className="card">
                  <h3 className="text-lg font-bold mb-2">Logistics fees</h3>
                  <p className="text-slate-300 text-sm">Delivery, transport, and value chain coordination services.</p>
                </div>
                <div className="card">
                  <h3 className="text-lg font-bold mb-2">Marketplace commissions</h3>
                  <p className="text-slate-300 text-sm">Digital buyer-seller matching earns recurring platform revenue.</p>
                </div>
                <div className="card">
                  <h3 className="text-lg font-bold mb-2">Membership and partnerships</h3>
                  <p className="text-slate-300 text-sm">Subscriptions, social impact collaborations, and growth funding.</p>
                </div>
              </div>
            </div>
            <div className="card overflow-hidden min-h-[30rem] bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.14),_transparent_45%)]">
              <img
                src="/Revenue Model Agri-Ecosystem.png"
                alt="Revenue model for agri-ecosystem"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-5xl">
          <h2 className="headline mb-6">Impact & Growth plan</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card">
              <h3 className="text-lg font-bold mb-3">Core impact goals</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li>• Reduce post-harvest losses and food waste.</li>
                <li>• Increase farmer revenue and market access.</li>
                <li>• Create youth employment in logistics and operations.</li>
                <li>• Lower carbon emissions with solar energy.</li>
                <li>• Promote sustainable agricultural ecosystems.</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">Phased expansion</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li>Phase 1: Launch the pilot solar storage hub.</li>
                <li>Phase 2: Expand to neighboring farming communities.</li>
                <li>Phase 3: Scale nationally with partners and technology.</li>
                <li>Phase 4: Build a sustainable agri-tech social enterprise network.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] items-center">
            <div className="card">
              <h2 className="headline mb-6">Impact to Three Zeros</h2>
              <p className="text-slate-300 text-sm mb-4">
                Nytech SolaCold Connect supports the three-zero vision with clean energy, fair market access, and meaningful local employment.
              </p>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li>• Zero Net Carbon Emissions: Solar-powered refrigeration cuts fossil fuel reliance.</li>
                <li>• Zero Wealth Concentration: Farmers gain fair access to buyers and better prices.</li>
                <li>• Zero Unemployment: Youth employment in hub operations, logistics, and digital services.</li>
              </ul>
            </div>
            <div className="card overflow-hidden min-h-[30rem] bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.14),_transparent_45%)]">
              <img
                src="/Global Impact Enlinge with world of three zeros.png"
                alt="Global impact with world of three zeros"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container max-w-4xl text-center">
          <h2 className="headline mb-6">Nytech SolaCold Connect</h2>
          <p className="subhead mb-8">
            Clean energy, technology and social entrepreneurship working together to keep harvests fresh, strengthen rural incomes, and power sustainable agriculture.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/" className="btn-secondary">Back to home</Link>
            <a href="https://wa.me/2349019449250" className="btn-primary">Contact via WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
}
