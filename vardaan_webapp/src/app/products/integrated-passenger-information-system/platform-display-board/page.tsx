// app/pdb/page.tsx
import { FC } from "react";

const PlatformDisplayBoard: FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans antialiased">
      {/* HERO SECTION - Split Asymmetric Matrix Pattern with Blueprint Grid */}
      <div className="relative border-b border-[#e5e0d3]">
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
                <span className="text-[10px] tracking-[0.12em] uppercase font-bold text-[#5b6e7c]">Technical Deep Dive • Episode 03</span>
              </div>
              
              {/* Massive heavy-weight compressed title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Platform Display<br />
                <span className="text-[#0da89e]">Board (PDB)</span>
              </h1>
              
              {/* Editorial descriptive paragraph */}
              <p className="text-[#4a5568] text-base md:text-lg leading-relaxed ">
                Your real-time window to train information — Including Single Line (SLDB) and 
                Multiline Display Boards (MLDB) explained for everyone from beginners to experts.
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
                <span className="text-xs text-[#5b6e7c]">📅 12 min read</span>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">🏷️ Station Tech • Display Systems</span>
              </div>
            </div>
            
            {/* Right Column - Technical Metric Display Grid */}
            <div className="md:col-span-5">
              <div className="grid grid-cols-2 gap-3 animate-entry" style={{ animationDelay: '0.1s' }}>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">SLDB Cost</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">₹15k-50k</div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Budget-friendly</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">MLDB Cost</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">₹80k-3L+</div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Enterprise grade</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">SLDB Trains</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">1<span className="text-sm"> at a time</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Cycles 10-15 sec</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">MLDB Trains</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">5-20+</div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">At once visible</div>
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
            <a href="#what-is-pdb" className="text-[#0da89e] hover:text-[#0d7a72] transition-colors">What is PDB?</a>
            <a href="#sldb" className="text-[#5b6e7c] hover:text-[#1a1e24]">SLDB (Single Line)</a>
            <a href="#mldb" className="text-[#5b6e7c] hover:text-[#1a1e24]">MLDB (Multiline)</a>
            <a href="#comparison" className="text-[#5b6e7c] hover:text-[#1a1e24]">SLDB vs MLDB</a>
            <a href="#why-use" className="text-[#5b6e7c] hover:text-[#1a1e24]">Why Use?</a>
            <a href="#pros-cons" className="text-[#5b6e7c] hover:text-[#1a1e24]">Pros & Cons</a>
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
              just <span className="font-bold text-[#0da89e]">ONE train at a time</span> while others show 
              <span className="font-bold text-[#0da89e]"> MULTIPLE trains in a list</span>? That's the difference between 
              <span className="font-bold text-[#0da89e]"> Single Line Display Board (SLDB)</span> and 
              <span className="font-bold text-[#0da89e]"> Multiline Display Board (MLDB)</span>. Both are types of 
              Platform Display Boards (PDB), but they serve different purposes. This guide explains everything 
              in simple terms — no technical background needed!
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
                    A <span className="font-bold text-[#0da89e]">Platform Display Board (PDB)</span> is any digital screen at a 
                    railway station that shows train information. PDBs come in two main types:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-5">
                    <div className="border border-[#e5e0d3] bg-white p-4 text-center">
                      <div className="text-3xl mb-2">📺</div>
                      <h3 className="font-black text-[#1a1e24]">Single Line Display Board (SLDB)</h3>
                      <p className="text-xs text-[#5b6e7c] mt-1">Shows ONE train at a time</p>
                      <p className="text-[9px] text-[#5b6e7c] mt-1">"What's happening RIGHT NOW"</p>
                    </div>
                    <div className="border border-[#e5e0d3] bg-white p-4 text-center">
                      <div className="text-3xl mb-2">📋</div>
                      <h3 className="font-black text-[#1a1e24]">Multiline Display Board (MLDB)</h3>
                      <p className="text-xs text-[#5b6e7c] mt-1">Shows MULTIPLE trains in a list</p>
                      <p className="text-[9px] text-[#5b6e7c] mt-1">"What's happening NEXT & LATER"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== SLDB SECTION (Premium Alternating Product Portfolio) ===== */}
          <div id="sldb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-2 md:order-1">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">01</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Single Line Architecture</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">Single Line Display Board (SLDB)</h2>
                
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 mb-4">
                  <h3 className="font-bold text-[#1a1e24] text-base mb-2">📌 What is SLDB?</h3>
                  <p className="text-sm text-[#4a5568]">A <strong className="text-[#0da89e]">Single Line Display Board (SLDB)</strong> is a display that shows information for ONLY ONE train at a time. It cycles through trains one by one, showing full details for each before moving to the next.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">✅ Best Used For:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>Small stations with few trains</li>
                      <li>Budget-friendly installations</li>
                      <li>Older stations with space constraints</li>
                      <li>Single platform stations</li>
                      <li>Temporary or emergency displays</li>
                    </ul>
                  </div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#5b6e7c] text-sm">⚠️ Limitations:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>Only shows 1 train at a time</li>
                      <li>Passengers must wait for their train</li>
                      <li>Can't compare multiple trains</li>
                      <li>Not good for busy stations</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="order-1 md:order-2">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">SLDB • PLATFORM 3</div>
                  <div className="bg-[#1a1e24] p-6 text-center">
                    <div className="text-white text-[10px] mb-2 tracking-wide">SINGLE LINE DISPLAY BOARD (SLDB)</div>
                    <div className="text-4xl md:text-5xl font-mono font-black text-[#0da89e] mb-2">12627</div>
                    <div className="text-lg text-white font-semibold">KARNATAKA EXPRESS</div>
                    <div className="text-[#e8e4d9] text-base mt-2">Arrives: 10:30 AM</div>
                    <div className="text-[#0da89e] text-xs mt-2">● STATUS: ON TIME</div>
                  </div>
                  <p className="text-[9px] text-center text-[#5b6e7c] mt-3 tracking-wide">SLDB shows ONLY ONE train's complete information at a time</p>
                </div>
                
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4 mt-4">
                  <h3 className="font-bold text-[#1a1e24] text-sm mb-2">🔄 How SLDB Works:</h3>
                  <p className="text-xs text-[#5b6e7c]">The screen displays Train #1 for 10-15 seconds → then switches to Train #2 → then Train #3 → then repeats. It keeps cycling through all upcoming trains.</p>
                  <div className="flex justify-between mt-3 text-center text-[9px]">
                    <div className="flex-1 border-r border-[#e5e0d3]">Train A<br/>10 sec</div>
                    <div className="flex-1 border-r border-[#e5e0d3]">Train B<br/>10 sec</div>
                    <div className="flex-1 border-r border-[#e5e0d3]">Train C<br/>10 sec</div>
                    <div className="flex-1">Repeat 🔁</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== MLDB SECTION (Alternating Row Inverted) ===== */}
          <div id="mldb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-1">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">MLDB • MAIN CONCOURSE</div>
                  <div className="bg-[#1a1e24] p-4">
                    <div className="text-white text-[9px] mb-2 text-center tracking-wide">MULTILINE DISPLAY BOARD (MLDB)</div>
                    <div className="grid grid-cols-5 gap-1 text-[9px] font-mono text-[#0da89e] border-b border-[#2d3748] pb-2 mb-2">
                      <div>TRAIN</div><div>DEST</div><div>ARRIVAL</div><div>DELAY</div><div>STATUS</div>
                    </div>
                    <div className="space-y-1.5 text-[10px] font-mono">
                      <div className="grid grid-cols-5 gap-1 text-green-400"><div>12627</div><div>New Delhi</div><div>10:30</div><div>0 min</div><div>On Time</div></div>
                      <div className="grid grid-cols-5 gap-1 text-yellow-400"><div>12951</div><div>Mumbai</div><div>11:15</div><div>15 min</div><div>Delayed</div></div>
                      <div className="grid grid-cols-5 gap-1 text-white"><div>12002</div><div>Howrah</div><div>12:00</div><div>0 min</div><div>Scheduled</div></div>
                      <div className="grid grid-cols-5 gap-1 text-orange-400"><div>15603</div><div>Guwahati</div><div>13:45</div><div>30 min</div><div>Delayed</div></div>
                      <div className="grid grid-cols-5 gap-1 text-red-400"><div>14502</div><div>Amritsar</div><div>14:20</div><div>-</div><div>Cancelled</div></div>
                    </div>
                  </div>
                  <p className="text-[9px] text-center text-[#5b6e7c] mt-3 tracking-wide">MLDB shows MULTIPLE trains at once in a table/list format</p>
                </div>
              </div>
              
              <div className="order-2">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">02</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Multiline Matrix</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">Multiline Display Board (MLDB)</h2>
                
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 mb-4">
                  <h3 className="font-bold text-[#1a1e24] text-base mb-2">📌 What is MLDB?</h3>
                  <p className="text-sm text-[#4a5568]">A <strong className="text-[#0da89e]">Multiline Display Board (MLDB)</strong> shows information for MULTIPLE trains simultaneously in a table or list format. You can see all upcoming trains, their times, and statuses at a single glance — no waiting for cycling!</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">✅ Best Used For:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>Large, busy stations with many trains</li>
                      <li>Main concourse and waiting halls</li>
                      <li>Passengers planning their journey</li>
                      <li>Quick comparison between trains</li>
                      <li>Modern stations with good budgets</li>
                    </ul>
                  </div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">🌟 Advantages:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>See ALL trains at once — no waiting</li>
                      <li>Easy to compare timings</li>
                      <li>Better for passengers with anxiety</li>
                      <li>Professional appearance</li>
                    </ul>
                  </div>
                </div>
                
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3 mt-3">
                  <h3 className="font-bold text-[#1a1e24] text-xs mb-2">📊 What Information MLDB Shows (Column by Column):</h3>
                  <div className="grid grid-cols-5 gap-1 text-center text-[9px] font-medium">
                    <div className="border border-[#e5e0d3] p-1">🚂 Train No.</div>
                    <div className="border border-[#e5e0d3] p-1">📍 Destination</div>
                    <div className="border border-[#e5e0d3] p-1">⏰ Arrival Time</div>
                    <div className="border border-[#e5e0d3] p-1">⚠️ Delay</div>
                    <div className="border border-[#e5e0d3] p-1">🟢 Status</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== SLDB vs MLDB COMPARISON TABLE ===== */}
          <div id="comparison" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">SLDB vs MLDB: Which One to Use?</h2>
            </div>
            
            <div className="border border-[#e5e0d3] bg-white overflow-hidden mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#faf9f6] border-b border-[#e5e0d3]">
                    <th className="p-3 text-left font-black text-[#1a1e24]">Feature</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">Single Line (SLDB)</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">Multiline (MLDB)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Trains Displayed</td><td className="p-3 text-[#5b6e7c]">1 at a time (cycles)</td><td className="p-3 text-[#5b6e7c]">5-20+ at once</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Wait Time for Info</td><td className="p-3 text-[#5b6e7c]">Up to 2-3 minutes (depends on trains)</td><td className="p-3 text-[#5b6e7c]">Immediate (0 seconds)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Best For</td><td className="p-3 text-[#5b6e7c]">Small stations (less than 20 trains/day)</td><td className="p-3 text-[#5b6e7c]">Large stations (100+ trains/day)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Cost</td><td className="p-3 text-[#5b6e7c]">💰 Lower (₹15,000 - ₹50,000)</td><td className="p-3 text-[#5b6e7c]">💰💰 Higher (₹80,000 - ₹3,00,000+)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Screen Size</td><td className="p-3 text-[#5b6e7c]">Small to Medium (19" to 32")</td><td className="p-3 text-[#5b6e7c]">Large (43" to 85"+)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Reading Ease</td><td className="p-3 text-[#5b6e7c]">Easy — big text, one focus</td><td className="p-3 text-[#5b6e7c]">May need scanning, smaller text</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Information Detail</td><td className="p-3 text-[#5b6e7c]">Very detailed for current train</td><td className="p-3 text-[#5b6e7c]">Summary for multiple trains</td></tr>
                  <tr><td className="p-3 font-semibold text-[#1a1e24]">Passenger Stress</td><td className="p-3 text-[#5b6e7c]">May cause anxiety waiting for train info</td><td className="p-3 text-[#5b6e7c]">Low stress — everything visible</td></tr>
                </tbody>
              </table>
            </div>

            <div className="border-l-3 border-l-[#0da89e] bg-[#faf9f6] border border-[#e5e0d3] p-5">
              <h3 className="font-bold text-[#1a1e24] mb-2">🤔 How to Choose the Right Display Board:</h3>
              <ul className="space-y-2 text-sm text-[#5b6e7c]">
                <li><span className="font-bold text-[#0da89e]">Choose SLDB if:</span> Your station has less than 30 trains daily, budget is limited, or it's a small suburban station with single platform.</li>
                <li><span className="font-bold text-[#0da89e]">Choose MLDB if:</span> Your station handles 50+ trains daily, multiple platforms, passengers need to compare trains, or it's a major junction.</li>
                <li><span className="font-bold text-[#0da89e]">Modern Approach:</span> Use BOTH! SLDB at platform entrances for arriving train, MLDB at main concourse for overview.</li>
              </ul>
            </div>
          </div>

          {/* ===== WHY USE & WHERE TO USE ===== */}
          <div id="why-use" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Why Use PDB (SLDB/MLDB)? Where to Install?</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#e5e0d3] bg-white p-5">
                <h3 className="font-bold text-[#0da89e] text-lg mb-3">📋 Why Use PDB?</h3>
                <ul className="space-y-2 text-sm text-[#5b6e7c]">
                  <li><strong className="text-[#1a1e24]">✓ Reduces Passenger Confusion:</strong> No more asking "Which train is this?"</li>
                  <li><strong className="text-[#1a1e24]">✓ Real-time Updates:</strong> Instant delay and platform change notifications</li>
                  <li><strong className="text-[#1a1e24]">✓ 24/7 Operation:</strong> Works day and night without breaks</li>
                  <li><strong className="text-[#1a1e24]">✓ Saves Staff Time:</strong> Fewer passenger inquiries for basic info</li>
                  <li><strong className="text-[#1a1e24]">✓ Improves Safety:</strong> Passengers don't crowd around inquiry windows</li>
                  <li><strong className="text-[#1a1e24]">✓ Emergency Alerts:</strong> Can display urgent safety messages</li>
                </ul>
              </div>
              <div className="border border-[#e5e0d3] bg-white p-5">
                <h3 className="font-bold text-[#0da89e] text-lg mb-3">📍 Where to Install?</h3>
                <ul className="space-y-2 text-sm text-[#5b6e7c]">
                  <li><strong className="text-[#1a1e24]">Station Entrance:</strong> So passengers see info immediately</li>
                  <li><strong className="text-[#1a1e24]">Ticket Counter Area:</strong> Help passengers decide which train to book</li>
                  <li><strong className="text-[#1a1e24]">Waiting Hall:</strong> Keep waiting passengers informed</li>
                  <li><strong className="text-[#1a1e24]">Each Platform:</strong> Show platform-specific train info</li>
                  <li><strong className="text-[#1a1e24]">Foot Overbridge:</strong> Help passengers decide which side to go</li>
                  <li><strong className="text-[#1a1e24]">Accessibility Points:</strong> For elderly and disabled passengers</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ===== PROS & CONS COMPARISON ===== */}
          <div id="pros-cons" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Pros & Cons: SLDB vs MLDB</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* SLDB Pros Cons */}
              <div className="border border-[#e5e0d3] overflow-hidden">
                <div className="bg-[#faf9f6] p-3 text-center border-b border-[#e5e0d3]"><h3 className="font-black text-[#1a1e24]">📺 SINGLE LINE (SLDB)</h3></div>
                <div className="p-4">
                  <div className="border border-[#0da89e] bg-[#faf9f6] p-3 mb-3"><h4 className="font-bold text-[#0da89e] text-sm">✓ Pros</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Low cost — affordable for small stations</li><li>• Simple to operate and maintain</li><li>• Large, easy-to-read text</li><li>• Less power consumption</li><li>• Ideal for low-traffic stations</li></ul></div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3"><h4 className="font-bold text-[#5b6e7c] text-sm">✗ Cons</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Passengers must wait for their train to appear</li><li>• Can't compare multiple trains</li><li>• Not suitable for busy stations</li><li>• May cause crowding near display</li></ul></div>
                </div>
              </div>
              
              {/* MLDB Pros Cons */}
              <div className="border border-[#e5e0d3] overflow-hidden">
                <div className="bg-[#faf9f6] p-3 text-center border-b border-[#e5e0d3]"><h3 className="font-black text-[#1a1e24]">📋 MULTILINE (MLDB)</h3></div>
                <div className="p-4">
                  <div className="border border-[#0da89e] bg-[#faf9f6] p-3 mb-3"><h4 className="font-bold text-[#0da89e] text-sm">✓ Pros</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• All trains visible at once — no waiting</li><li>• Easy comparison between trains</li><li>• Professional and modern look</li><li>• Better for passenger experience</li><li>• Can show additional info (coach position, etc.)</li></ul></div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3"><h4 className="font-bold text-[#5b6e7c] text-sm">✗ Cons</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Higher cost for hardware</li><li>• More complex installation</li><li>• Smaller text (harder to read from distance)</li><li>• Requires more maintenance</li><li>• Higher power consumption</li></ul></div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== TECHNICAL SPECIFICATIONS TABLE ===== */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Technical Specifications Comparison</h2>
            </div>
            <div className="border border-[#e5e0d3] bg-white overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#faf9f6] border-b border-[#e5e0d3]">
                    <th className="p-3 text-left font-black text-[#1a1e24]">Specification</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">SLDB</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">MLDB</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Typical Size</td><td className="p-3 text-[#5b6e7c]">19" - 32"</td><td className="p-3 text-[#5b6e7c]">43" - 85"+</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Resolution</td><td className="p-3 text-[#5b6e7c]">1920x1080 or lower</td><td className="p-3 text-[#5b6e7c]">4K (3840x2160)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Brightness</td><td className="p-3 text-[#5b6e7c]">1500-3000 nits</td><td className="p-3 text-[#5b6e7c]">3000-5000 nits</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Refresh Rate</td><td className="p-3 text-[#5b6e7c]">Cycles every 10-15 sec</td><td className="p-3 text-[#5b6e7c]">Real-time (5-10 sec update)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Connectivity</td><td className="p-3 text-[#5b6e7c]">WiFi/Ethernet</td><td className="p-3 text-[#5b6e7c]">Fiber/5G/Ethernet</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Power</td><td className="p-3 text-[#5b6e7c]">30-80W</td><td className="p-3 text-[#5b6e7c]">100-250W</td></tr>
                  <tr><td className="p-3 font-semibold text-[#1a1e24]">Cost Range</td><td className="p-3 text-[#5b6e7c]">₹15,000 - ₹50,000</td><td className="p-3 text-[#5b6e7c]">₹80,000 - ₹3,00,000+</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ===== REAL-WORLD EXAMPLES ===== */}
          <div className="mb-16">
            <div className="border border-[#0da89e] bg-white p-6">
              <h3 className="text-xl font-black text-[#1a1e24] mb-4 text-center">🚆 Real-World Use Cases</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🏪 Small Station Example: Talegaon Station</h4>
                  <p className="text-xs text-[#5b6e7c]">30 trains/day, single platform → Uses <strong className="text-[#0da89e]">SLDB</strong> at platform entrance. Cost-effective and sufficient for passenger volume.</p>
                </div>
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🏢 Large Station Example: New Delhi</h4>
                  <p className="text-xs text-[#5b6e7c]">400+ trains/day, 16 platforms → Uses <strong className="text-[#0da89e]">MLDB</strong> at every entrance and waiting hall. Also has SLDB at individual platform ends.</p>
                </div>
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🚉 Metro Station Example: Rajiv Chowk</h4>
                  <p className="text-xs text-[#5b6e7c]">2 lines intersecting → Uses <strong className="text-[#0da89e]">MLDB</strong> showing both lines together for easy comparison.</p>
                </div>
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🔄 Hybrid Example: Howrah Station</h4>
                  <p className="text-xs text-[#5b6e7c]">Major junction → Uses <strong className="text-[#0da89e]">BOTH</strong>. MLDB in main hall for overview, SLDB on each platform for arrival focus.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ===== FAQ SECTION ===== */}
          <div id="faq" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Frequently Asked Questions (Noob-Friendly)</h2>
            </div>
            <div className="space-y-3">
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q1: I'm standing at the platform and the SLDB shows another train. What do I do?</h4><p className="text-sm text-[#5b6e7c]">Wait for 10-30 seconds. The screen will cycle to show your train. If you're in a hurry, look for the main MLDB in the waiting hall.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q2: Can MLDB show coach numbers like which coach is A1?</h4><p className="text-sm text-[#5b6e7c]">Yes! Modern MLDBs have an expanded view or a separate section showing coach position diagram for the next arriving train.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q3: Why does the display sometimes show "Delayed" in red?</h4><p className="text-sm text-[#5b6e7c]">Red means the train is significantly delayed (usually 30+ minutes) or cancelled. Orange/Yellow means minor delay (5-29 minutes). Green means on time.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q4: What's cheaper — SLDB or MLDB?</h4><p className="text-sm text-[#5b6e7c]">SLDB is much cheaper (₹15,000-₹50,000 vs ₹80,000-₹3,00,000+). Perfect for small stations with limited budget.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q5: Can I see past trains on MLDB?</h4><p className="text-sm text-[#5b6e7c]">Usually not. MLDB focuses on upcoming trains (next 3-6 hours). For historical data, check the railway app or enquiry counter.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q6: Does MLDB work at night?</h4><p className="text-sm text-[#5b6e7c]">Yes! Both SLDB and MLDB have auto-brightness sensors — they dim at night to not blind passengers but remain readable.</p></div>
            </div>
          </div>

          {/* ===== GLOSSARY ===== */}
          <div className="border border-[#e5e0d3] bg-white p-6 mb-8">
            <h3 className="font-black text-lg text-[#1a1e24] mb-4">📖 Glossary for Newcomers</h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div><strong className="text-[#0da89e]">PDB:</strong> Platform Display Board — any digital screen showing train info</div>
              <div><strong className="text-[#0da89e]">SLDB:</strong> Single Line Display Board — shows 1 train at a time</div>
              <div><strong className="text-[#0da89e]">MLDB:</strong> Multiline Display Board — shows multiple trains in a list</div>
              <div><strong className="text-[#0da89e]">Nits:</strong> Screen brightness unit (higher = visible in sunlight)</div>
              <div><strong className="text-[#0da89e]">Refresh Rate:</strong> How often the screen updates with new info</div>
              <div><strong className="text-[#0da89e]">Cycling:</strong> When SLDB switches from one train to another</div>
              <div><strong className="text-[#0da89e]">Real-time:</strong> Instant updates as things happen (delays, platform changes)</div>
            </div>
          </div>

          {/* Tips for Passengers */}
          <div className="border-l-3 border-l-[#0da89e] bg-[#faf9f6] border border-[#e5e0d3] p-6 mb-8">
            <h3 className="font-black text-lg text-[#1a1e24] mb-4">💡 Pro Tips for Passengers Using PDB</h3>
            <div className="grid md:grid-cols-2 gap-2">
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> If you see SLDB, be patient — your train will appear in the cycle</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> For MLDB, quickly scan the Status column first to find your train</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Check the display every few minutes — delays and platform changes happen</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Red text = cancelled or major delay. Orange = minor delay. Green = on time</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Don't trust your memory — always double-check the display</div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="border-t border-[#e5e0d3] pt-8 text-center">
            <p className="text-[#5b6e7c] italic text-sm">
              "Whether it's a Single Line Display at a small village station or a Multiline Display at a mega junction, 
              these boards are the silent storytellers of your railway journey. Now you know the difference — and that knowledge 
              will make your next train trip a little less confusing!"
            </p>
            <div className="mt-6 flex justify-center gap-2 flex-wrap">
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#PlatformDisplayBoard</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#SLDB</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#MLDB</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#RailwayTech</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#SmartStation</span>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLIANCE QUALITY FOOTER STRIP */}
      <div className="bg-[#1a1e24] border-t border-[#2d3748] py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">ISO 9001</span><span className="text-white text-[9px] ml-2">Certified</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">IP65 Rated</span><span className="text-white text-[9px] ml-2">Weatherproof</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">CE & RoHS</span><span className="text-white text-[9px] ml-2">Compliant</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">5 Year Warranty</span><span className="text-white text-[9px] ml-2">Standard</span></div>
          </div>
          <div className="text-center text-[9px] text-[#5b6e7c] tracking-wide mt-6">
            Platform Display Board (PDB) - Single Line (SLDB) & Multiline (MLDB) | Complete Guide
          </div>
          <div className="text-center text-[8px] text-[#5b6e7c] tracking-wide mt-1">
            © 2024 Railway Tech Blog | Designed for everyone - from beginners to experts
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default PlatformDisplayBoard;