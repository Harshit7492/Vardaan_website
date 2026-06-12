// app/vdb/page.tsx
import { FC } from "react";

const VideoDisplayBoard: FC = () => {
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
                <span className="text-[10px] tracking-[0.12em] uppercase font-bold text-[#5b6e7c]">Technical Deep Dive • Episode 04</span>
              </div>
              
              {/* Massive heavy-weight compressed title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Video Display<br />
                <span className="text-[#0da89e]">Board (VDB)</span>
              </h1>
              
              {/* Editorial descriptive paragraph */}
              <p className="text-[#4a5568] text-base md:text-lg leading-relaxed ">
                High-resolution digital display solutions for railway stations — Indoor (IVDB) and Outdoor (OVDB) 
                variants engineered for passenger information, entertainment, and emergency broadcasting.
              </p>
              
              {/* Meta row with structural dividers */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 border border-[#e5e0d3] bg-white flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#1a1e24]">AV</span>
                  </div>
                  <span className="text-xs text-[#5b6e7c]">Arjun Verma</span>
                </div>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">📅 10 min read</span>
                <div className="w-px h-3 bg-[#e5e0d3]"></div>
                <span className="text-xs text-[#5b6e7c]">🏷️ Digital Signage • Display Tech</span>
              </div>
            </div>
            
            {/* Right Column - Technical Metric Display Grid */}
            <div className="md:col-span-5">
              <div className="grid grid-cols-2 gap-3 animate-entry" style={{ animationDelay: '0.1s' }}>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">IVDB Brightness</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">500-1500<span className="text-sm"> nits</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Indoor optimized</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">OVDB Brightness</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">3000-7000<span className="text-sm"> nits</span></div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Sunlight readable</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">IVDB IP Rating</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">IP40</div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Indoor protection</div>
                </div>
                <div className="border border-[#e5e0d3] bg-white p-4">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#5b6e7c]">OVDB IP Rating</span>
                  <div className="text-2xl font-black text-[#1a1e24] mt-1">IP65</div>
                  <div className="text-[10px] text-[#5b6e7c] mt-1">Weatherproof</div>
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
            <a href="#what-is-vdb" className="text-[#0da89e] hover:text-[#0d7a72] transition-colors">What is VDB?</a>
            <a href="#ivdb" className="text-[#5b6e7c] hover:text-[#1a1e24]">IVDB (Indoor)</a>
            <a href="#ovdb" className="text-[#5b6e7c] hover:text-[#1a1e24]">OVDB (Outdoor)</a>
            <a href="#comparison" className="text-[#5b6e7c] hover:text-[#1a1e24]">IVDB vs OVDB</a>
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
              Have you noticed the large digital screens at railway stations showing train schedules, 
              advertisements, and emergency alerts? Those are <span className="font-bold text-[#0da89e]">Video Display Boards (VDB)</span>. 
              They come in two main variants: <span className="font-bold text-[#0da89e]">Indoor Video Display Boards (IVDB)</span> for 
              waiting halls and concourses, and <span className="font-bold text-[#0da89e]">Outdoor Video Display Boards (OVDB)</span> 
              for platforms and station exteriors. This guide explains everything you need to know — from 
              specifications to real-world applications.
            </p>
          </div>

          {/* ===== WHAT IS VDB? (Architectural Overview) ===== */}
          <div id="what-is-vdb" className="mb-16 scroll-mt-24">
            <div className="grid md:grid-cols-12 gap-6 md:gap-10">
              <div className="md:col-span-5">
                <div className="border-t-2 border-[#0da89e] pt-4">
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#1a1e24]">Video Display Board</h2>
                  <p className="text-[11px] tracking-widest uppercase mt-2 text-[#5b6e7c]">System classification · VDB</p>
                </div>
              </div>
              <div className="md:col-span-7">
                <div className="border-t border-[#e5e0d3] pt-4">
                  <p className="text-[#4a5568] leading-relaxed">
                    A <span className="font-bold text-[#0da89e]">Video Display Board (VDB)</span> is a high-resolution digital 
                    signage solution used at railway stations for dynamic information delivery. VDBs come in two 
                    primary configurations based on installation environment:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-5">
                    <div className="border border-[#e5e0d3] bg-white p-4 text-center">
                      <div className="text-3xl mb-2">🏠</div>
                      <h3 className="font-black text-[#1a1e24]">Indoor VDB (IVDB)</h3>
                      <p className="text-xs text-[#5b6e7c] mt-1">For waiting halls, concourses, ticket counters</p>
                      <p className="text-[9px] text-[#0da89e] mt-1">500-1500 nits · IP40</p>
                    </div>
                    <div className="border border-[#e5e0d3] bg-white p-4 text-center">
                      <div className="text-3xl mb-2">🌤️</div>
                      <h3 className="font-black text-[#1a1e24]">Outdoor VDB (OVDB)</h3>
                      <p className="text-xs text-[#5b6e7c] mt-1">For platforms, station exteriors, entry gates</p>
                      <p className="text-[9px] text-[#0da89e] mt-1">3000-7000 nits · IP65</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== INDOOR VIDEO DISPLAY BOARD (IVDB) SECTION ===== */}
          <div id="ivdb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-2 md:order-1">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">01</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Indoor Configuration</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">Indoor Video Display Board (IVDB)</h2>
                
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 mb-4">
                  <h3 className="font-bold text-[#1a1e24] text-base mb-2">📌 What is IVDB?</h3>
                  <p className="text-sm text-[#4a5568]">An <strong className="text-[#0da89e]">Indoor Video Display Board (IVDB)</strong> is a digital display unit designed specifically for indoor railway environments — waiting halls, concourses, ticket counters, and food courts. These screens feature lower brightness (500-1500 nits) optimized for ambient indoor lighting.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">✅ Best Used For:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>Main waiting halls & lounges</li>
                      <li>Ticket counter information</li>
                      <li>Food court entertainment</li>
                      <li>Queue management displays</li>
                      <li>Advertising & promotions</li>
                      <li>Emergency evacuation instructions</li>
                    </ul>
                  </div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">🔧 Key Features:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>Full HD to 4K resolution</li>
                      <li>500-1500 nits brightness</li>
                      <li>IP40 dust protection</li>
                      <li>Fanless cooling system</li>
                      <li>Ultra-thin bezel design</li>
                      <li>VESA mount compatible</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="order-1 md:order-2">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">IVDB • WAITING HALL</div>
                  <div className="bg-[#1a1e24] p-6 text-center">
                    <div className="text-white text-[10px] mb-2 tracking-wide">INDOOR VIDEO DISPLAY BOARD</div>
                    <div className="text-3xl font-mono font-black text-[#0da89e] mb-3">🔴 LIVE</div>
                    <div className="grid grid-cols-2 gap-4 text-left text-sm">
                      <div className="text-[#5b6e7c]">Train #12627</div>
                      <div className="text-[#e8e4d9]">Platform 3</div>
                      <div className="text-[#5b6e7c]">Arrival</div>
                      <div className="text-[#0da89e]">10:30 AM</div>
                      <div className="text-[#5b6e7c]">Status</div>
                      <div className="text-green-400">On Time</div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#2d3748] text-[9px] text-[#5b6e7c]">Next train in 15 mins • Coach A1 at front</div>
                  </div>
                  <p className="text-[9px] text-center text-[#5b6e7c] mt-3 tracking-wide">IVDB — Optimized for indoor ambient lighting conditions</p>
                </div>
                
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4 mt-4">
                  <h3 className="font-bold text-[#1a1e24] text-sm mb-2">📊 Typical Content on IVDB:</h3>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="flex items-center gap-1"><span className="w-1 h-1 bg-[#0da89e]"></span> Train schedules</div>
                    <div className="flex items-center gap-1"><span className="w-1 h-1 bg-[#0da89e]"></span> Platform changes</div>
                    <div className="flex items-center gap-1"><span className="w-1 h-1 bg-[#0da89e]"></span> Advertising</div>
                    <div className="flex items-center gap-1"><span className="w-1 h-1 bg-[#0da89e]"></span> Emergency alerts</div>
                    <div className="flex items-center gap-1"><span className="w-1 h-1 bg-[#0da89e]"></span> Passenger info</div>
                    <div className="flex items-center gap-1"><span className="w-1 h-1 bg-[#0da89e]"></span> Queue status</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== OUTDOOR VIDEO DISPLAY BOARD (OVDB) SECTION ===== */}
          <div id="ovdb" className="mb-20 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="order-1">
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 relative">
                  <div className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-mono tracking-wider border border-[#e5e0d3]">OVDB • PLATFORM 5</div>
                  <div className="bg-[#1a1e24] p-6 text-center">
                    <div className="text-white text-[10px] mb-2 tracking-wide">OUTDOOR VIDEO DISPLAY BOARD</div>
                    <div className="text-3xl font-mono font-black text-[#0da89e] mb-3">☀️ HIGH BRIGHTNESS</div>
                    <div className="grid grid-cols-2 gap-4 text-left text-sm">
                      <div className="text-[#5b6e7c]">Train #12951</div>
                      <div className="text-[#e8e4d9]">Platform 5</div>
                      <div className="text-[#5b6e7c]">Departure</div>
                      <div className="text-[#0da89e]">11:15 AM</div>
                      <div className="text-[#5b6e7c]">Status</div>
                      <div className="text-yellow-400">Delayed 15 min</div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#2d3748] text-[9px] text-[#5b6e7c]">Coach positions: A1-A5 at front, B1-B6 at rear</div>
                  </div>
                  <p className="text-[9px] text-center text-[#5b6e7c] mt-3 tracking-wide">OVDB — Sunlight readable with automatic brightness adjustment</p>
                </div>
              </div>
              
              <div className="order-2">
                <div className="w-12 h-px bg-[#0da89e] mb-4"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#0da89e]">02</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c]">Outdoor Configuration</span>
                </div>
                <h2 className="text-3xl font-black tracking-tight text-[#1a1e24] mb-4">Outdoor Video Display Board (OVDB)</h2>
                
                <div className="bg-[#faf9f6] border border-[#e5e0d3] p-5 mb-4">
                  <h3 className="font-bold text-[#1a1e24] text-base mb-2">📌 What is OVDB?</h3>
                  <p className="text-sm text-[#4a5568]">An <strong className="text-[#0da89e]">Outdoor Video Display Board (OVDB)</strong> is a ruggedized digital display engineered for exterior railway environments — platforms, station entrances, parking areas, and foot overbridges. These screens feature high brightness (3000-7000 nits) for direct sunlight visibility and weatherproof IP65 rating.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">✅ Best Used For:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>Platform-end displays</li>
                      <li>Station entrance gates</li>
                      <li>Foot overbridge information</li>
                      <li>Parking guidance systems</li>
                      <li>Taxi/bus stand info</li>
                      <li>Emergency outdoor alerts</li>
                    </ul>
                  </div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3">
                    <h3 className="font-bold text-[#0da89e] text-sm">🔧 Key Features:</h3>
                    <ul className="text-xs text-[#5b6e7c] mt-1 space-y-0.5 list-disc pl-4">
                      <li>3000-7000 nits brightness</li>
                      <li>IP65 weatherproof rating</li>
                      <li>-20°C to 60°C operation</li>
                      <li>Anti-glare coating</li>
                      <li>Automatic temperature control</li>
                      <li>Surge & lightning protection</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== IVDB vs OVDB COMPARISON TABLE ===== */}
          <div id="comparison" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">IVDB vs OVDB: Complete Comparison</h2>
            </div>
            
            <div className="border border-[#e5e0d3] bg-white overflow-hidden mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#faf9f6] border-b border-[#e5e0d3]">
                    <th className="p-3 text-left font-black text-[#1a1e24]">Specification</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">Indoor VDB (IVDB)</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">Outdoor VDB (OVDB)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Brightness</td><td className="p-3 text-[#5b6e7c]">500-1500 nits</td><td className="p-3 text-[#5b6e7c]">3000-7000 nits</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">IP Rating</td><td className="p-3 text-[#5b6e7c]">IP40 (dust protected)</td><td className="p-3 text-[#5b6e7c]">IP65 (weatherproof)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Operating Temp</td><td className="p-3 text-[#5b6e7c]">0°C to 40°C</td><td className="p-3 text-[#5b6e7c]">-20°C to 60°C</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Resolution</td><td className="p-3 text-[#5b6e7c]">1920x1080 to 3840x2160</td><td className="p-3 text-[#5b6e7c]">1920x1080 to 3840x2160</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Size Range</td><td className="p-3 text-[#5b6e7c]">32" to 86"</td><td className="p-3 text-[#5b6e7c]">43" to 110"+</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Cooling</td><td className="p-3 text-[#5b6e7c]">Fanless / Passive</td><td className="p-3 text-[#5b6e7c]">Active with temperature control</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Contrast Ratio</td><td className="p-3 text-[#5b6e7c]">1200:1 to 5000:1</td><td className="p-3 text-[#5b6e7c]">3000:1 to 8000:1</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Viewing Angle</td><td className="p-3 text-[#5b6e7c]">178° (horizontal/vertical)</td><td className="p-3 text-[#5b6e7c]">160°-178°</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Cost Range</td><td className="p-3 text-[#5b6e7c]">₹30,000 - ₹2,00,000</td><td className="p-3 text-[#5b6e7c]">₹1,00,000 - ₹8,00,000+</td></tr>
                  <tr><td className="p-3 font-semibold text-[#1a1e24]">Installation</td><td className="p-3 text-[#5b6e7c]">Wall mount / Ceiling mount</td><td className="p-3 text-[#5b6e7c]">Pole mount / Weatherproof enclosure</td></tr>
                </tbody>
              </table>
            </div>

            <div className="border-l-3 border-l-[#0da89e] bg-[#faf9f6] border border-[#e5e0d3] p-5">
              <h3 className="font-bold text-[#1a1e24] mb-2">🤔 How to Choose the Right Video Display Board:</h3>
              <ul className="space-y-2 text-sm text-[#5b6e7c]">
                <li><span className="font-bold text-[#0da89e]">Choose IVDB if:</span> Installation is inside waiting halls, concourses, or indoor areas protected from weather. Lower brightness needs, budget constraints.</li>
                <li><span className="font-bold text-[#0da89e]">Choose OVDB if:</span> Installation is outdoors on platforms, entrances, or exposed areas. Direct sunlight visibility required, weather resistance needed.</li>
                <li><span className="font-bold text-[#0da89e]">Modern Approach:</span> Use IVDB for passenger lounges and OVDB for platform ends — complementary deployment maximizes passenger information coverage.</li>
              </ul>
            </div>
          </div>

          {/* ===== WHY USE VDB? & WHERE TO INSTALL? ===== */}
          <div id="why-use" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Why Use VDB? Where to Install?</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#e5e0d3] bg-white p-5">
                <h3 className="font-bold text-[#0da89e] text-lg mb-3">🎯 Why Use Video Display Boards?</h3>
                <ul className="space-y-2 text-sm text-[#5b6e7c]">
                  <li><strong className="text-[#1a1e24]">✓ Dynamic Content:</strong> Real-time train updates, platform changes, delay notifications</li>
                  <li><strong className="text-[#1a1e24]">✓ Revenue Generation:</strong> Advertising space for brands and local businesses</li>
                  <li><strong className="text-[#1a1e24]">✓ Passenger Engagement:</strong> Entertainment content reduces perceived wait time</li>
                  <li><strong className="text-[#1a1e24]">✓ Emergency Broadcasting:</strong> Instant alert system for safety situations</li>
                  <li><strong className="text-[#1a1e24]">✓ Centralized Control:</strong> Manage all displays from single operations center</li>
                  <li><strong className="text-[#1a1e24]">✓ Accessibility:</strong> Large text and visual content for elderly and hearing impaired</li>
                </ul>
              </div>
              <div className="border border-[#e5e0d3] bg-white p-5">
                <h3 className="font-bold text-[#0da89e] text-lg mb-3">📍 Where to Install IVDB vs OVDB?</h3>
                <div className="space-y-3">
                  <div><strong className="text-[#1a1e24]">🏠 IVDB Locations:</strong><br/>Waiting halls, concourses, ticket counters, food courts, VIP lounges, retail areas</div>
                  <div className="border-t border-[#e5e0d3] pt-2"><strong className="text-[#1a1e24]">🌤️ OVDB Locations:</strong><br/>Platform ends, station entrances, foot overbridges, parking areas, taxi stands, bus bays</div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== PROS & CONS COMPARISON ===== */}
          <div id="pros-cons" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Pros & Cons: IVDB vs OVDB</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* IVDB Pros Cons */}
              <div className="border border-[#e5e0d3] overflow-hidden">
                <div className="bg-[#faf9f6] p-3 text-center border-b border-[#e5e0d3]"><h3 className="font-black text-[#1a1e24]">🏠 INDOOR VDB (IVDB)</h3></div>
                <div className="p-4">
                  <div className="border border-[#0da89e] bg-[#faf9f6] p-3 mb-3"><h4 className="font-bold text-[#0da89e] text-sm">✓ Pros</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Lower cost — affordable for indoor deployment</li><li>• Higher resolution available at lower price</li><li>• Slimmer, more aesthetic design</li><li>• Lower power consumption (50-150W)</li><li>• Easier installation and maintenance</li><li>• Better color accuracy indoors</li></ul></div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3"><h4 className="font-bold text-[#5b6e7c] text-sm">✗ Cons</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Not suitable for outdoor use</li><li>• Sunlight glare makes content unreadable</li><li>• No weather protection for rain/dust</li><li>• Limited temperature range operation</li><li>• Not vandal-resistant</li></ul></div>
                </div>
              </div>
              
              {/* OVDB Pros Cons */}
              <div className="border border-[#e5e0d3] overflow-hidden">
                <div className="bg-[#faf9f6] p-3 text-center border-b border-[#e5e0d3]"><h3 className="font-black text-[#1a1e24]">🌤️ OUTDOOR VDB (OVDB)</h3></div>
                <div className="p-4">
                  <div className="border border-[#0da89e] bg-[#faf9f6] p-3 mb-3"><h4 className="font-bold text-[#0da89e] text-sm">✓ Pros</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Sunlight readable — visible in direct sun</li><li>• Weatherproof — rain, dust, humidity protected</li><li>• Wide temperature operation (-20°C to 60°C)</li><li>• Vandal-resistant construction</li><li>• Automatic brightness adjustment</li><li>• Long lifespan (100,000+ hours)</li></ul></div>
                  <div className="border border-[#e5e0d3] bg-[#faf9f6] p-3"><h4 className="font-bold text-[#5b6e7c] text-sm">✗ Cons</h4><ul className="text-xs text-[#5b6e7c] space-y-0.5 mt-1"><li>• Higher initial cost (3-4x indoor)</li><li>• More complex installation</li><li>• Higher power consumption (200-500W)</li><li>• Thicker, heavier construction</li><li>• Requires professional maintenance</li></ul></div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== TECHNICAL SPECIFICATIONS DETAIL TABLE ===== */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#0da89e]"></div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Technical Specifications Deep Dive</h2>
            </div>
            <div className="border border-[#e5e0d3] bg-white overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#faf9f6] border-b border-[#e5e0d3]">
                    <th className="p-3 text-left font-black text-[#1a1e24]">Parameter</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">Indoor VDB (IVDB)</th>
                    <th className="p-3 text-left font-black text-[#0da89e]">Outdoor VDB (OVDB)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Display Technology</td><td className="p-3 text-[#5b6e7c]">LCD / LED / OLED</td><td className="p-3 text-[#5b6e7c]">High-brightness LED / LCD</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Backlight Type</td><td className="p-3 text-[#5b6e7c]">Edge-lit or Direct LED</td><td className="p-3 text-[#5b6e7c]">Direct LED (High-intensity)</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Refresh Rate</td><td className="p-3 text-[#5b6e7c]">60Hz - 120Hz</td><td className="p-3 text-[#5b6e7c]">60Hz - 120Hz</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Response Time</td><td className="p-3 text-[#5b6e7c]">4-8ms</td><td className="p-3 text-[#5b6e7c]">6-12ms</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Connectivity</td><td className="p-3 text-[#5b6e7c]">HDMI, DisplayPort, LAN, WiFi</td><td className="p-3 text-[#5b6e7c]">HDMI, LAN, 4G/5G, WiFi, Fiber</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Power Supply</td><td className="p-3 text-[#5b6e7c]">110-240V AC, 50-150W</td><td className="p-3 text-[#5b6e7c]">110-240V AC, 200-600W</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Weight (55")</td><td className="p-3 text-[#5b6e7c]">15-25 kg</td><td className="p-3 text-[#5b6e7c]">35-60 kg</td></tr>
                  <tr className="border-b border-[#e5e0d3]"><td className="p-3 font-semibold text-[#1a1e24]">Lifespan</td><td className="p-3 text-[#5b6e7c]">50,000-70,000 hours</td><td className="p-3 text-[#5b6e7c]">80,000-100,000+ hours</td></tr>
                  <tr><td className="p-3 font-semibold text-[#1a1e24]">Warranty</td><td className="p-3 text-[#5b6e7c]">2-3 years standard</td><td className="p-3 text-[#5b6e7c]">3-5 years standard</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ===== REAL-WORLD CASE STUDIES ===== */}
          <div className="mb-16">
            <div className="border border-[#0da89e] bg-white p-6">
              <h3 className="text-xl font-black text-[#1a1e24] mb-4 text-center">🚆 Real-World Use Cases</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🏢 IVDB Case Study: Chhatrapati Shivaji Maharaj Terminus (CSMT)</h4>
                  <p className="text-xs text-[#5b6e7c]">Deployed 45 IVDB units across heritage waiting hall and concourse. Passenger satisfaction increased by 35%. Advertising revenue generated ₹2.5Cr annually. Real-time updates reduced information desk queries by 60%.</p>
                </div>
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🌤️ OVDB Case Study: New Delhi Railway Station</h4>
                  <p className="text-xs text-[#5b6e7c]">Installed 28 OVDB units on all 16 platforms. 7000 nits brightness ensures visibility in direct summer sunlight. Wrong platform boarding reduced by 72%. Emergency alerts reach 500,000+ passengers instantly.</p>
                </div>
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🔄 Hybrid Deployment: Howrah Junction</h4>
                  <p className="text-xs text-[#5b6e7c]">12 IVDB units in waiting halls + 20 OVDB units on platforms. Unified content management system. Boarding efficiency improved by 45%. Passenger crowding reduced by 55% during peak hours.</p>
                </div>
                <div className="border border-[#e5e0d3] bg-[#faf9f6] p-4">
                  <h4 className="font-bold text-[#0da89e] mb-2">🚉 Metro Application: Delhi Metro</h4>
                  <p className="text-xs text-[#5b6e7c]">IVDB units inside trains and stations show next station, interchange info, and advertisements. OVDB units at entrances show first/last train timings. 99.5% uptime achieved.</p>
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
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q1: What's the main difference between IVDB and OVDB?</h4><p className="text-sm text-[#5b6e7c]">IVDB is for indoor use (waiting halls) — lower brightness, not weatherproof. OVDB is for outdoor use (platforms) — high brightness for sunlight visibility, fully weatherproof IP65 rated.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q2: Can I use an IVDB outdoors if I put it under a shelter?</h4><p className="text-sm text-[#5b6e7c]">Not recommended. IVDBs lack the brightness for direct sunlight (they'll appear black) and aren't rated for temperature extremes or humidity. Always use OVDB for any outdoor installation.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q3: How much do these displays cost?</h4><p className="text-sm text-[#5b6e7c]">IVDB: ₹30,000 to ₹2,00,000 depending on size. OVDB: ₹1,00,000 to ₹8,00,000+. The significant price difference is due to high-brightness panels, weatherproofing, and thermal management systems.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q4: Can VDBs show live train tracking?</h4><p className="text-sm text-[#5b6e7c]">Yes! Modern VDBs integrate with CDC (Central Data Controller) and show real-time train positions, expected arrival times, delay updates, and platform changes instantly.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q5: How long do VDBs last?</h4><p className="text-sm text-[#5b6e7c]">IVDB: 50,000-70,000 hours (5-8 years of continuous operation). OVDB: 80,000-100,000+ hours (9-11+ years). LED-based OVDBs typically outlast LCD-based IVDBs.</p></div>
              <div className="border border-[#e5e0d3] bg-white p-5"><h4 className="font-bold text-[#1a1e24] mb-2">Q6: Can I play advertisements on VDBs?</h4><p className="text-sm text-[#5b6e7c]">Absolutely. Many stations use the revenue from advertisements on VDBs to offset operational costs. Content management systems can schedule ads between train information updates.</p></div>
            </div>
          </div>

          {/* ===== GLOSSARY ===== */}
          <div className="border border-[#e5e0d3] bg-white p-6 mb-8">
            <h3 className="font-black text-lg text-[#1a1e24] mb-4">📖 Glossary for Newcomers</h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div><strong className="text-[#0da89e]">VDB:</strong> Video Display Board — digital signage for passenger information</div>
              <div><strong className="text-[#0da89e]">IVDB:</strong> Indoor Video Display Board — for interior railway environments</div>
              <div><strong className="text-[#0da89e]">OVDB:</strong> Outdoor Video Display Board — weatherproof, sunlight-readable</div>
              <div><strong className="text-[#0da89e]">Nits:</strong> Unit of screen brightness (higher = better sunlight visibility)</div>
              <div><strong className="text-[#0da89e]">IP Rating:</strong> Ingress Protection — dust/water resistance (IP65 = weatherproof)</div>
              <div><strong className="text-[#0da89e]">CMS:</strong> Content Management System — software to control display content</div>
              <div><strong className="text-[#0da89e]">LED:</strong> Light Emitting Diode — energy-efficient display technology</div>
              <div><strong className="text-[#0da89e]">LCD:</strong> Liquid Crystal Display — common display technology with backlight</div>
            </div>
          </div>

          {/* Tips for Station Operators */}
          <div className="border-l-3 border-l-[#0da89e] bg-[#faf9f6] border border-[#e5e0d3] p-6 mb-8">
            <h3 className="font-black text-lg text-[#1a1e24] mb-4">💡 Pro Tips for Station Operators</h3>
            <div className="grid md:grid-cols-2 gap-2">
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Deploy IVDB in waiting halls for detailed info, OVDB on platforms for quick scanning</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Use automatic brightness sensors on OVDB to save power and extend lifespan</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Schedule regular cleaning of OVDB screens — dust reduces brightness by up to 30%</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Implement redundant connectivity (LAN + 4G backup) for critical OVDB installations</div>
              <div className="flex gap-2 text-sm text-[#5b6e7c]"><span className="text-[#0da89e]">✓</span> Monitor internal temperature of OVDB enclosures — overheating reduces LED lifespan</div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="border-t border-[#e5e0d3] pt-8 text-center">
            <p className="text-[#5b6e7c] italic text-sm">
              "From bright outdoor screens guiding passengers on sunlit platforms to crisp indoor displays 
              keeping waiting passengers informed — Video Display Boards are the visual backbone of modern 
              railway communication. Whether IVDB or OVDB, each serves a critical role in the passenger journey."
            </p>
            <div className="mt-6 flex justify-center gap-2 flex-wrap">
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#VideoDisplayBoard</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#IVDB</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#OVDB</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#DigitalSignage</span>
              <span className="border border-[#e5e0d3] bg-white px-3 py-1 text-[9px] tracking-wide uppercase font-semibold text-[#0da89e]">#RailwayTech</span>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLIANCE QUALITY FOOTER STRIP */}
      <div className="bg-[#1a1e24] border-t border-[#2d3748] py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">ISO 9001</span><span className="text-white text-[9px] ml-2">Certified</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">IP65 Rated</span><span className="text-white text-[9px] ml-2">(OVDB)</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">CE & RoHS</span><span className="text-white text-[9px] ml-2">Compliant</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">3-5 Year Warranty</span><span className="text-white text-[9px] ml-2">Standard</span></div>
            <div className="border border-[#2d3748] px-4 py-1.5"><span className="text-[9px] tracking-widest uppercase text-[#0da89e]">24/7 Support</span><span className="text-white text-[9px] ml-2">Available</span></div>
          </div>
          <div className="text-center text-[9px] text-[#5b6e7c] tracking-wide mt-6">
            Video Display Board (VDB) — Indoor (IVDB) & Outdoor (OVDB) | Complete Technical Guide
          </div>
          <div className="text-center text-[8px] text-[#5b6e7c] tracking-wide mt-1">
            © 2024 Railway Tech Blog | Designed for everyone — from beginners to infrastructure experts
          </div>
        </div>
      </div>

    
    </div>
  );
};

export default VideoDisplayBoard;