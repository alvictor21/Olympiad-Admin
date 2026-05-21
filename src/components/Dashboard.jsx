import StatCards from "./StatCards";
import Charts from "./Chart";

export default function Dashboard(){
    return(
        <>
            <div className="min-h-screen bg-amber-100 text-white">
                  {/* Background decoration */}

                  <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-8">
            
                    {/* Header */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-amber-800 bg-amber-500/10 border border-indigo-500/20 rounded-full px-3 py-1">
                          Admin Panel
                        </span>
                      </div>
                      <h1 className="text-3xl font-bold text-gray-800 mt-3 mb-1">Dashboard</h1>
                      <p className="text-slate-500 text-sm">Olimpiade Sains 2025 · Ringkasan data peserta</p>
                    </div>
                    <section className="mb-8">
                      <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500 mb-4">
                        Statistik Peserta
                      </h2>
                      <StatCards />
                    </section>
            
                    {/* Placeholder for next components */}
                    
                    
                       <section className="mb-8">
                        <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500 mb-4">
                          Grafik & Statistik
                        </h2>
                        <Charts />
                    </section> 
                    
            
                  </div>
                </div>
        </>
    )
}

