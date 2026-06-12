// app/pdb/page.tsx
import { FC } from "react";

const GlancePlatformDisplayBoard: FC = () => {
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
            <div className="md:col-span-6 space-y-5 animate-entry">
              {/* Category tag with live status indicator */}
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#0da89e]"></div>
                <span className="text-[10px] tracking-[0.12em] uppercase font-bold text-[#5b6e7c]">Technical Deep Dive • Episode 03</span>
              </div>
              
              {/* Massive heavy-weight compressed title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Platform Display<br />
                <span className="text-[#0da89e]">Board (PDB)</span>
              </h1>
              
              {/* Editorial descriptive paragraph */}
              <p className="text-[#4a5568] text-base md:text-lg leading-relaxed ">
                Your real-time window to train information — Single Line (SLDB), Multiline (MLDB), 
                and At-A-Glance Display Boards (AGDB) explained from fundamentals to systems architecture.
              </p>
              
              {/* Meta row with structural dividers */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 border border-[#e5e0d3] bg-white flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#1a1e24]">PM</span>
                  </div>
                  <span className="text-xs text-[#5b6e7c]">Priya Mehta</span>
                </div>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">📅 14 min read</span>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">🏷️ Station Tech</span>
              </div>
            </div>
            
            {/* Right Column - Technical Metric Display Grid */}
            <div className="md:col-span-6">
              <div className="grid grid-cols-2 gap-3 animate-entry" style={{ animationDelay: '0.1s' }}>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Coverage</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">98<span className="text-sm">%</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Nationwide stations</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Deployment</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">24k<span className="text-sm">+</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Active displays</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Refresh Rate</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">3<span className="text-sm">s</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Real-time sync</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">Protocol</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">MQTT</div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Telemetry bus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STRUCTURAL TOC BAR - subtle sticky navigation */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#e5e0d3] backdrop-blur-none">
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-wrap gap-6 justify-center text-[11px] tracking-wide uppercase font-semibold">
            <a href="#what-is-pdb" className="text-[#0da89e] hover:text-[#0d7a72] transition-colors">What is PDB?</a>
            <a href="#sldb" className="text-[#5b6e7c] hover:text-[#1a1e24]">SLDB</a>
            <a href="#mldb" className="text-[#5b6e7c] hover:text-[#1a1e24]">MLDB</a>
            <a href="#agdb" className="text-[#5b6e7c] hover:text-[#1a1e24]">AGDB</a>
            <a href="#comparison" className="text-[#5b6e7c] hover:text-[#1a1e24]">Comparison</a>
            <a href="#faq" className="text-[#5b6e7c] hover:text-[#1a1e24]">FAQ</a>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT - 12 Column Grid */}
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className=" mx-auto">
          
          {/* INTRO - Engineering Callout Block */}
          <div className="border-l-3 border-l-[#0da89e] bg-white border border-[#e5e0d3] p-6 mb-12">
            <p className="text-[#1a1e24] leading-relaxed text-base">
              Have you ever looked at a railway platform screen and wondered why some displays show 
              just <span className="font-bold text-[#0da89e]">ONE train at a time</span>, some show 
              <span className="font-bold text-[#0da89e]"> MULTIPLE trains in a list</span>, and some show 
              <span className="font-bold text-[#0da89e]"> QUICK SUMMARY information</span>? 
              That's the difference between <strong>Single Line (SLDB)</strong>, <strong>Multiline (MLDB)</strong>, 
              and <strong>At-A-Glance Display Boards (AGDB)</strong>. All are types of Platform Display Boards (PDB), 
              but each serves a different purpose.
            </p>
          </div>

          {/* ===== WHAT IS PDB? (Architectural Overview) ===== */}
          <div id="what-is-pdb" className="mb-16 scroll-mt-24">
            <div className="grid md:grid-cols-12 gap-6 md:gap-10">
              <div className="md:col-span-5">
                <div className="border-t-2 border-[#0da89e] pt-4">
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#1a1e24]">Platform Display Board</h2>
                  <p className="text-[11px] tracking-widest uppercase mt-2 text-[#5b6e7c]">System classification · PDB</p>
                </div>
              </div>
              <div className="md:col-span-7">
                <div className="border-t border-[#e5e0d3] pt-4">
                  <p className="text-[#4a5568] leading-relaxed">
                    A <span className="font-bold text-[#0da89e]">Platform Display Board (PDB)</span> is any digital screen at a railway station that shows train information. 
                    PDBs come in three primary classifications, each engineered for specific operational contexts.
                  </p>
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    <div className="border border-[#e5e0d3] bg-white p-3 text-center">
                      <div className="text-2xl mb-1">📺</div>
                      <h3 className="font-black text-sm">SLDB</h3>
                      <p className="text-[10px] text-[#5b6e7c]">Single Line</p>
                    </div>
                    <div className="border border-[#e5e0d3] bg-white p-3 text-center">
                      <div className="text-2xl mb-1">📋</div>
                      <h3 className="font-black text-sm">MLDB</h3>
                      <p className="text-[10px] text-[#5b6e7c]">Multiline</p>
                    </div>
                    <div className="border border-[#e5e0d3] bg-white p-3 text-center">
                      <div className="text-2xl mb-1">👁️</div>
                      <h3 className="font-black text-sm">AGDB</h3>
                      <p className="text-[10px] text-[#5b6e7c]">At-A-Glance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== SLDB SECTION (premium alternating product portfolio style) ===== */}
          <div id="sldb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-2 md:order-1">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">01</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Single Line Architecture</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">Single Line Display Board (SLDB)</h2>
                <p className="text-[#4a5568] leading-relaxed mb-4">
                  A display that shows information for <strong className="text-[#0da89e]">only one train at a time</strong>, cycling through 
                  upcoming departures with full technical detail per train.
                </p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="border-l-2 border-[#0da89e] pl-3">
                    <div className="text-[9px] uppercase tracking-wider text-[#5b6e7c]">Use case</div>
                    <div className="text-sm font-semibold">Small stations</div>
                  </div>
                  <div className="border-l-2 border-[#0da89e] pl-3">
                    <div className="text-[9px] uppercase tracking-wider text-[#5b6e7c]">Cycle rate</div>
                    <div className="text-sm font-semibold">10-15 sec/train</div>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">SLDB • PLATFORM 3</div>
                  <div className="bg-[#1a1e24] p-5 text-center">
                    <div className="text-green-400 font-mono text-3xl font-bold">12627</div>
                    <div className="text-white text-lg font-semibold mt-1">KARNATAKA EXPRESS</div>
                    <div className="text-[#0da89e] text-sm mt-2">Arrives: 10:30 AM</div>
                    <div className="text-green-400 text-xs mt-1">● ON TIME</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== MLDB SECTION (alternating row inverted) ===== */}
          <div id="mldb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-1">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">MLDB • MAIN HALL</div>
                  <div className="bg-[#1a1e24] p-4">
                    <div className="grid grid-cols-5 gap-1 text-[9px] font-mono text-[#0da89e] border-b border-[#2d3748] pb-2 mb-2">
                      <div>TRAIN</div><div>DEST</div><div>TIME</div><div>DELAY</div><div>STATUS</div>
                    </div>
                    <div className="space-y-1 text-[10px] font-mono text-green-400"><div className="grid grid-cols-5 gap-1"><div>12627</div><div>NDLS</div><div>10:30</div><div>0</div><div>On Time</div></div></div>
                    <div className="space-y-1 text-[10px] font-mono text-yellow-400"><div className="grid grid-cols-5 gap-1"><div>12951</div><div>MMCT</div><div>11:15</div><div>15</div><div>Delayed</div></div></div>
                    <div className="space-y-1 text-[10px] font-mono text-white"><div className="grid grid-cols-5 gap-1"><div>12002</div><div>HWH</div><div>12:00</div><div>0</div><div>Scheduled</div></div></div>
                  </div>
                </div>
              </div>
              <div className="order-2">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">02</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Multiline Matrix</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">Multiline Display Board (MLDB)</h2>
                <p className="text-[#4a5568] leading-relaxed">
                  Shows information for <strong className="text-[#0da89e]">multiple trains simultaneously</strong> in a table format. 
                  Passengers can view all upcoming trains without waiting for screen cycling.
                </p>
                <div className="flex gap-2 mt-4"><div className="bg-[#0da89e] w-1.5 h-1.5 mt-1.5"></div><span className="text-xs">Best for main concourse & high-density stations</span></div>
              </div>
            </div>
          </div>

          {/* ===== AGDB SECTION ===== */}
          <div id="agdb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-2 md:order-1">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">03</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Glance Interface</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">At-A-Glance Display Board (AGDB)</h2>
                <p className="text-[#4a5568] leading-relaxed">
                  Condensed essential information — train #, time, platform, status. Engineered for <strong className="text-[#0da89e]">2-3 second comprehension</strong> in high-traffic zones.
                </p>
                <div className="grid grid-cols-2 gap-2 mt-4"><div className="text-xs">✓ Ultra-fast scanning</div><div className="text-xs">✓ Color-coded status</div></div>
              </div>
              <div className="order-1 md:order-2">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">AGDB • ENTRANCE</div>
                  <div className="bg-[#1a1e24] p-4 space-y-2">
                    <div className="grid grid-cols-4 gap-2 text-[10px] font-mono text-[#0da89e] border-b border-[#2d3748] pb-1"><div>TRAIN</div><div>TIME</div><div>PF</div><div>STATUS</div></div>
                    <div className="grid grid-cols-4 gap-2 text-[11px] font-mono text-green-400 bg-green-900/20 p-1"><div>12627</div><div>10:30</div><div>3</div><div>● On Time</div></div>
                    <div className="grid grid-cols-4 gap-2 text-[11px] font-mono text-yellow-400 bg-yellow-900/20 p-1"><div>12951</div><div>11:15</div><div>5</div><div>⚠️ +15</div></div>
                    <div className="grid grid-cols-4 gap-2 text-[11px] font-mono text-white p-1"><div>12002</div><div>12:00</div><div>2</div><div>🟢 Scheduled</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== COMPARISON TABLE - 3-COLUMN MODULAR GRID ===== */}
          <div id="comparison" className="mb-16 scroll-mt-24">
            <div className="border-t border-[#e5e0d3] pt-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-[#0da89e]"></div>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight">Technical Comparison Matrix</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <div className="border-b border-[#0da89e] pb-2 mb-3"><h3 className="font-black">SLDB</h3><span className="text-[9px] uppercase">Single Line</span></div>
                  <div className="space-y-2 text-xs"><div className="flex justify-between"><span>Trains</span><span className="font-mono">1 (cycling)</span></div><div className="flex justify-between"><span>Cost</span><span className="font-mono">Low</span></div><div className="flex justify-between"><span>Read speed</span><span className="font-mono">10-15s</span></div></div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <div className="border-b border-[#0da89e] pb-2 mb-3"><h3 className="font-black">MLDB</h3><span className="text-[9px] uppercase">Multiline</span></div>
                  <div className="space-y-2 text-xs"><div className="flex justify-between"><span>Trains</span><span className="font-mono">5-20+</span></div><div className="flex justify-between"><span>Cost</span><span className="font-mono">High</span></div><div className="flex justify-between"><span>Read speed</span><span className="font-mono">15-30s</span></div></div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <div className="border-b border-[#0da89e] pb-2 mb-3"><h3 className="font-black">AGDB</h3><span className="text-[9px] uppercase">At-A-Glance</span></div>
                  <div className="space-y-2 text-xs"><div className="flex justify-between"><span>Trains</span><span className="font-mono">8-15</span></div><div className="flex justify-between"><span>Cost</span><span className="font-mono">Medium</span></div><div className="flex justify-between"><span>Read speed</span><span className="font-mono">2-5s</span></div></div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== FAQ SECTION (micro border cards) ===== */}
          <div id="faq" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-2 mb-6"><div className="w-1 h-6 bg-[#0da89e]"></div><h2 className="text-2xl font-black">System FAQ</h2></div>
            <div className="space-y-3">
              <div className="border border-[#e5e0d3] bg-white p-4"><h4 className="font-bold text-sm">Q: Difference between MLDB and AGDB?</h4><p className="text-xs text-[#5b6e7c] mt-1">MLDB shows full details (destination, stops). AGDB shows only essentials: train#, time, platform, status — optimized for glance reading.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-4"><h4 className="font-bold text-sm">Q: Which display for elderly passengers?</h4><p className="text-xs text-[#5b6e7c] mt-1">AGDB with large fonts, high contrast, minimal information load is accessibility-optimized.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-4"><h4 className="font-bold text-sm">Q: Deployment costs?</h4><p className="text-xs text-[#5b6e7c] mt-1">SLDB lowest (₹15k-₹50k), MLDB highest (₹80k-₹3L+), AGDB mid-range (₹50k-₹1.5L).</p></div>
            </div>
          </div>

          {/* GLOSSARY + PRO TIPS using grid system */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="border border-[#e5e0d3] bg-white p-5"><h3 className="font-black text-sm uppercase tracking-wide">Glossary</h3><div className="space-y-1 text-xs mt-2"><div><span className="text-[#0da89e]">PDB:</span> Platform Display Board</div><div><span className="text-[#0da89e]">SLDB:</span> Single Line Display Board</div><div><span className="text-[#0da89e]">MLDB:</span> Multiline Display Board</div><div><span className="text-[#0da89e]">AGDB:</span> At-A-Glance Display Board</div></div></div>
            <div className="border border-[#e5e0d3] bg-white p-5"><h3 className="font-black text-sm uppercase tracking-wide">Pro Tips</h3><div className="text-xs space-y-1 mt-2"><div>✓ Entrance → AGDB for quick overview</div><div>✓ Waiting hall → MLDB for planning</div><div>✓ Platform → SLDB for focused info</div></div></div>
          </div>
        </div>
      </div>

      {/* COMPLIANCE QUALITY FOOTER STRIP */}
      <div className="bg-[#1a1e24] border-t border-[#2d3748] py-8 mt-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">ISO 22163</span><span className="text-white text-[9px] ml-2">Railway certified</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">C-DAC</span><span className="text-white text-[9px] ml-2">Compliance</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">RDSO</span><span className="text-white text-[9px] ml-2">Approved</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">TSI</span><span className="text-white text-[9px] ml-2">Conformity</span></div>
          </div>
          <div className="text-center text-[9px] text-[#5b6e7c] tracking-wide mt-6">© 2024 PDB Architecture — SLDB | MLDB | AGDB — Engineering Reference</div>
        </div>
      </div>

     
    </div>
  );
};

export default GlancePlatformDisplayBoard;