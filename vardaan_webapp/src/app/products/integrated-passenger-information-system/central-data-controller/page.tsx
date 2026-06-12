// app/cdc/page.tsx
import { FC } from "react";

const CentralDataController: FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans antialiased">
      {/* HERO SECTION - Split Asymmetric Matrix Pattern with Blueprint Grid */}
      <div className="relative border-b border-[#e5e0d3] blueprint-bg">
        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(to right, #0da89e08 1px, transparent 1px), linear-gradient(to bottom, #0da89e08 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <div className="container mx-auto px-6 py-20 md:py-24 relative">
          {/* Split Asymmetric Grid: 12-column structural layout */}
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            {/* Left Column - Heavy Title Configuration */}
            <div className="md:col-span-7 space-y-5 animate-entry">
              {/* Category tag with live status indicator */}
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#0da89e]"></div>
                <span className="text-[10px] tracking-[0.12em] uppercase font-bold text-[#5b6e7c]">Technical Deep Dive • Episode 02</span>
              </div>
              
              {/* Massive heavy-weight compressed title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Central Data<br />
                <span className="text-[#0da89e]">Controller (CDC)</span>
              </h1>
              
              {/* Editorial descriptive paragraph */}
              <p className="text-[#4a5568] text-base md:text-lg leading-relaxed ">
                The brain behind railway operations — orchestrating real-time data, managing communication, 
                and ensuring seamless train coordination across the entire network.
              </p>
              
              {/* Meta row with structural dividers */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 border border-[#e5e0d3] bg-white flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#1a1e24]">RK</span>
                  </div>
                  <span className="text-xs text-[#5b6e7c]">Rahul Kumar</span>
                </div>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">📅 8 min read</span>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">🏷️ Data Systems</span>
              </div>
            </div>
            
            {/* Right Column - Technical Metric Display Grid */}
            <div className="md:col-span-5">
              <div className="grid grid-cols-2 gap-3 animate-entry" style={{ animationDelay: '0.1s' }}>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Latency</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">&lt;500<span className="text-sm">ms</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Real-time processing</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Uptime</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">99.99<span className="text-sm">%</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Carrier grade</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Devices</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">50k<span className="text-sm">+</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Concurrent endpoints</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Throughput</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">100<span className="text-sm">Gbps</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Fiber backbone</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STRUCTURAL TOC BAR - sticky navigation */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#e5e0d3]">
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-wrap gap-6 justify-center text-[11px] tracking-wide uppercase font-semibold">
            <a href="#what-is-cdc" className="text-[#0da89e] hover:text-[#0d7a72] transition-colors">What is CDC?</a>
            <a href="#why-cdc" className="text-[#5b6e7c] hover:text-[#1a1e24]">Why CDC?</a>
            <a href="#how-it-works" className="text-[#5b6e7c] hover:text-[#1a1e24]">How it Works</a>
            <a href="#pros-cons" className="text-[#5b6e7c] hover:text-[#1a1e24]">Pros & Cons</a>
            <a href="#specs" className="text-[#5b6e7c] hover:text-[#1a1e24]">Tech Specs</a>
            <a href="#real-world" className="text-[#5b6e7c] hover:text-[#1a1e24]">Real World</a>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT - 12 Column Grid */}
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className=" mx-auto">
          
          {/* INTRO - Engineering Callout Block */}
          <div className="border-l-3 border-l-[#0da89e] bg-white border border-[#e5e0d3] p-6 mb-12">
            <p className="text-[#1a1e24] leading-relaxed text-base">
              Imagine a station with 50 platforms, 200 trains daily, and thousands of passengers. 
              How does everything stay organized? The answer is the <span className="font-bold text-[#0da89e]">Central Data Controller (CDC)</span> — 
              the invisible brain that processes, manages, and distributes all railway data in real-time.
            </p>
          </div>

          {/* ===== WHAT IS CDC? (Architectural Overview) ===== */}
          <div id="what-is-cdc" className="mb-16 scroll-mt-24">
            <div className="grid md:grid-cols-12 gap-6 md:gap-10">
              <div className="md:col-span-5">
                <div className="border-t-2 border-[#0da89e] pt-4">
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#1a1e24]">Central Data Controller</h2>
                  <p className="text-[11px] tracking-widest uppercase mt-2 text-[#5b6e7c]">System classification · CDC</p>
                </div>
              </div>
              <div className="md:col-span-7">
                <div className="border-t border-[#e5e0d3] pt-4">
                  <p className="text-[#4a5568] leading-relaxed">
                    The <span className="font-bold text-[#0da89e]">Central Data Controller (CDC)</span> is the core computing system 
                    that acts as the central nervous system for railway operations. It collects data from thousands of sensors, 
                    processes in milliseconds, and distributes accurate information to all display units.
                  </p>
                  <div className="bg-[#faf9f6] border border-[#e5e0d3] p-4 mt-4">
                    <p className="text-[11px] font-mono text-[#0da89e] tracking-wide">🎯 SIMPLE DEFINITION</p>
                    <p className="text-sm text-[#1a1e24] font-medium mt-1">CDC = Central Brain + Traffic Controller + Data Distributor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== VISUAL DIAGRAM - Premium structural card ===== */}
          <div className="bg-white border border-[#e5e0d3] p-8 mb-12">
            <h3 className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#5b6e7c] text-center mb-6">System Architecture • Data Flow</h3>
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6">
              <div className="border border-[#e5e0d3] bg-white px-4 py-3 text-center min-w-[80px]">
                <div className="text-2xl">🚂</div>
                <div className="text-[9px] font-bold mt-1">TRAINS</div>
              </div>
              <div className="text-[#0da89e] text-xl">→</div>
              <div className="border border-[#e5e0d3] bg-white px-4 py-3 text-center min-w-[80px]">
                <div className="text-2xl">📡</div>
                <div className="text-[9px] font-bold mt-1">SENSORS</div>
              </div>
              <div className="text-[#0da89e] text-xl">→</div>
              <div className="border-2 border-[#0da89e] bg-[#1a1e24] px-6 py-4 text-center min-w-[100px]">
                <div className="text-2xl text-white">🧠</div>
                <div className="text-[9px] font-bold text-[#0da89e] mt-1">CDC</div>
              </div>
              <div className="text-[#0da89e] text-xl">→</div>
              <div className="border border-[#e5e0d3] bg-white px-4 py-3 text-center min-w-[80px]">
                <div className="text-2xl">🖥️</div>
                <div className="text-[9px] font-bold mt-1">CGDB</div>
              </div>
              <div className="text-[#0da89e] text-xl">→</div>
              <div className="border border-[#e5e0d3] bg-white px-4 py-3 text-center min-w-[80px]">
                <div className="text-2xl">📱</div>
                <div className="text-[9px] font-bold mt-1">APPS</div>
              </div>
            </div>
            <p className="text-[9px] text-[#5b6e7c] text-center mt-6 tracking-wide">CDC receives → Processes → Sends to all displays in &lt;500ms</p>
          </div>

          {/* ===== WHY CDC? (Alternating asymmetric layout) ===== */}
          <div id="why-cdc" className="mb-16 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#e5e0d3] bg-white p-6">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <h3 className="font-black text-lg text-[#1a1e24] mb-3">Before CDC</h3>
                <div className="space-y-2 text-sm text-[#5b6e7c]">
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#e5e0d3]"></div><span>Manual announcements with delays</span></div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#e5e0d3]"></div><span>Outdated display information</span></div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#e5e0d3]"></div><span>Platform changes caused chaos</span></div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#e5e0d3]"></div><span>No real-time train tracking</span></div>
                </div>
              </div>
              <div className="border border-[#e5e0d3] bg-white p-6">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <h3 className="font-black text-lg text-[#1a1e24] mb-3">With CDC</h3>
                <div className="space-y-2 text-sm text-[#5b6e7c]">
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0da89e]"></div><span>Instant updates across all displays</span></div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0da89e]"></div><span>Real-time accurate information</span></div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0da89e]"></div><span>Automatic platform change alerts</span></div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0da89e]"></div><span>92% reduction in missed trains</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== HOW IT WORKS - Step by Step ===== */}
          <div id="how-it-works" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Operational Sequence</h2>
            </div>
            <div className="space-y-3">
              {[
                { step: "01", title: "Data Collection", desc: "CDC receives signals from train GPS, track sensors, station scanners, and manual inputs." },
                { step: "02", title: "Validation", desc: "The system checks if data is accurate, complete, and from trusted sources." },
                { step: "03", title: "Processing", desc: "AI algorithms calculate coach positions, platform assignments, and arrival times." },
                { step: "04", title: "Distribution", desc: "Processed data is pushed to CGDB units, platform screens, mobile apps, and PA systems." },
                { step: "05", title: "Monitoring", desc: "CDC continuously checks if all displays are working and data is being received." }
              ].map((item) => (
                <div key={item.step} className="border border-[#e5e0d3] bg-white p-4 flex gap-4 items-start">
                  <div className="text-[#0da89e] font-black text-xl tracking-tighter min-w-[48px]">{item.step}</div>
                  <div><span className="font-bold text-[#1a1e24]">{item.title}:</span><span className="text-[#5b6e7c] ml-2 text-sm">{item.desc}</span></div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== PROS & CONS ===== */}
          <div id="pros-cons" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Pros & Cons Analysis</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#e5e0d3] bg-white p-6">
                <div className="flex items-center gap-2 mb-4"><div className="w-2 h-2 bg-[#0da89e]"></div><h3 className="font-black">Advantages</h3></div>
                <ul className="space-y-2 text-sm text-[#5b6e7c]">
                  <li className="flex gap-2"><span className="text-[#0da89e]">+</span> Real-time accuracy within 500ms</li>
                  <li className="flex gap-2"><span className="text-[#0da89e]">+</span> Scales to 50,000+ devices</li>
                  <li className="flex gap-2"><span className="text-[#0da89e]">+</span> 85% reduction in human errors</li>
                  <li className="flex gap-2"><span className="text-[#0da89e]">+</span> Centralized management dashboard</li>
                </ul>
              </div>
              <div className="border border-[#e5e0d3] bg-white p-6">
                <div className="flex items-center gap-2 mb-4"><div className="w-2 h-2 bg-[#e5e0d3]"></div><h3 className="font-black">Limitations</h3></div>
                <ul className="space-y-2 text-sm text-[#5b6e7c]">
                  <li className="flex gap-2"><span className="text-[#5b6e7c]">—</span> High initial capital investment</li>
                  <li className="flex gap-2"><span className="text-[#5b6e7c]">—</span> Single point of failure risk</li>
                  <li className="flex gap-2"><span className="text-[#5b6e7c]">—</span> Requires 24/7 expert IT staff</li>
                  <li className="flex gap-2"><span className="text-[#5b6e7c]">—</span> Cybersecurity vulnerability surface</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ===== TECHNICAL SPECIFICATIONS TABLE ===== */}
          <div id="specs" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Technical Specifications</h2>
            </div>
            <div className="border border-[#e5e0d3] bg-white overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-[#e5e0d3]"><td className="py-3 px-4 font-bold w-40 text-[#1a1e24]">Processor</td><td className="py-3 px-4 text-[#5b6e7c]">Dual Intel Xeon Gold 64-Core / AMD EPYC 128-Core</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="py-3 px-4 font-bold text-[#1a1e24]">RAM</td><td className="py-3 px-4 text-[#5b6e7c]">512GB - 2TB ECC DDR5</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="py-3 px-4 font-bold text-[#1a1e24]">Storage</td><td className="py-3 px-4 text-[#5b6e7c]">100TB NVMe SSD (RAID 10)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="py-3 px-4 font-bold text-[#1a1e24]">Network</td><td className="py-3 px-4 text-[#5b6e7c]">100Gbps Fiber + 5G Backup</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="py-3 px-4 font-bold text-[#1a1e24]">Response Time</td><td className="py-3 px-4 text-[#5b6e7c]">&lt;500ms (99.99% uptime)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="py-3 px-4 font-bold text-[#1a1e24]">Concurrent Devices</td><td className="py-3 px-4 text-[#5b6e7c]">Up to 50,000 displays/sensors</td></tr>
                  <tr><td className="py-3 px-4 font-bold text-[#1a1e24]">Security</td><td className="py-3 px-4 text-[#5b6e7c]">AES-256 Encryption, ISO 27001</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ===== REAL-WORLD CASE STUDY ===== */}
          <div id="real-world" className="mb-16 scroll-mt-24">
            <div className="border border-[#0da89e] bg-white p-8">
              <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
              <h3 className="text-xl font-black text-[#1a1e24] mb-2">Case Study: Mumbai Railway Network</h3>
              <p className="text-sm text-[#5b6e7c] mb-6">7.5M daily passengers • 150+ stations • 5,000+ CGDB units</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center"><div className="text-2xl font-black text-[#0da89e]">92%</div><div className="text-[9px] uppercase tracking-wide">Less Wrong Boarding</div></div>
                <div className="text-center"><div className="text-2xl font-black text-[#0da89e]">40%</div><div className="text-[9px] uppercase tracking-wide">Faster Boarding</div></div>
                <div className="text-center"><div className="text-2xl font-black text-[#0da89e]">99.97%</div><div className="text-[9px] uppercase tracking-wide">System Uptime</div></div>
                <div className="text-center"><div className="text-2xl font-black text-[#0da89e]">15k+</div><div className="text-[9px] uppercase tracking-wide">Daily Data Points</div></div>
              </div>
            </div>
          </div>

          {/* ===== FAQ SECTION ===== */}
          <div id="faq" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-3">
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-sm mb-1">Q1: Is CDC only for trains?</h4><p className="text-xs text-[#5b6e7c]">No — CDC architecture adapts to metros, buses, airports, and any large-scale transportation system.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-sm mb-1">Q2: What happens if CDC fails?</h4><p className="text-xs text-[#5b6e7c]">Automatic failover to backup servers within seconds. Dual-redundant architecture ensures 99.99% uptime.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-sm mb-1">Q3: How is CDC different from CGDB?</h4><p className="text-xs text-[#5b6e7c]">CGDB is the display screen at coach entrances. CDC is the central computer that tells CGDB what to show.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-sm mb-1">Q4: Is CDC secure from cyber threats?</h4><p className="text-xs text-[#5b6e7c]">Military-grade AES-256 encryption, isolated network segments, and continuous SOC monitoring.</p></div>
            </div>
          </div>

          {/* Glossary */}
          <div className="border border-[#e5e0d3] bg-white p-6 mb-8">
            <h3 className="font-black text-sm uppercase tracking-wider mb-4">Protocol Glossary</h3>
            <div className="grid md:grid-cols-2 gap-3 text-xs">
              <div><span className="text-[#0da89e] font-bold">CGDB:</span> Coach Guidance Display Board</div>
              <div><span className="text-[#0da89e] font-bold">Latency:</span> Data transmission delay (&lt;500ms target)</div>
              <div><span className="text-[#0da89e] font-bold">Redundancy:</span> Backup systems for fault tolerance</div>
              <div><span className="text-[#0da89e] font-bold">Failover:</span> Automatic switch to secondary systems</div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLIANCE QUALITY FOOTER STRIP */}
      <div className="bg-[#1a1e24] border-t border-[#2d3748] py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">ISO 27001</span><span className="text-white text-[9px] ml-2">Certified</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">NIST CSF</span><span className="text-white text-[9px] ml-2">Compliant</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">GDPR</span><span className="text-white text-[9px] ml-2">Ready</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">Tier IV</span><span className="text-white text-[9px] ml-2">Data Center</span></div>
          </div>
          <div className="text-center text-[9px] text-[#5b6e7c] tracking-wide mt-6">© 2024 CDC Architecture — Central Data Controller — Engineering Reference</div>
        </div>
      </div>

     
    </div>
  );
};

export default CentralDataController;