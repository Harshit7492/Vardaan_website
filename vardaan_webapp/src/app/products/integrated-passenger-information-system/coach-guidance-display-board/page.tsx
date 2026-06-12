// app/page.tsx
import { FC } from "react";

const CoachGuidanceDisplayBoard: FC = () => {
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
                <span className="text-[10px] tracking-[0.12em] uppercase font-bold text-[#5b6e7c]">Next-Gen Railway Technology</span>
              </div>
              
              {/* Massive heavy-weight compressed title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Coach Guidance<br />
                <span className="text-[#0da89e]">Display Board</span>
              </h1>
              
              {/* Editorial descriptive paragraph */}
              <p className="text-[#4a5568] text-base md:text-lg leading-relaxed max-w-lg">
                High-visibility LED display unit installed at coach entrances providing 
                real-time coach numbering, platform alignment, and train identification 
                for arriving railway services.
              </p>
              
              {/* Feature badges with structural borders */}
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="border border-[#e5e0d3] bg-white px-3 py-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#0da89e]"></div>
                    <span className="text-[10px] tracking-wide uppercase font-medium text-[#5b6e7c]">Real-time Updates</span>
                  </div>
                </div>
                <div className="border border-[#e5e0d3] bg-white px-3 py-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#0da89e]"></div>
                    <span className="text-[10px] tracking-wide uppercase font-medium text-[#5b6e7c]">High Visibility LED</span>
                  </div>
                </div>
                <div className="border border-[#e5e0d3] bg-white px-3 py-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#0da89e]"></div>
                    <span className="text-[10px] tracking-wide uppercase font-medium text-[#5b6e7c]">Platform Integration</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Mock Display (Technical Metric Style) */}
            <div className="md:col-span-5 flex justify-center animate-entry" style={{ animationDelay: '0.1s' }}>
              <div className="w-full max-w-[280px]">
                <div className="border border-[#e5e0d3] bg-[#1a1e24] p-5">
                  <div className="border border-[#2d3748] bg-black p-6 text-center">
                    <div className="text-5xl font-mono font-black text-[#0da89e] mb-2 tracking-tight">A-12</div>
                    <div className="text-[9px] tracking-[0.2em] uppercase text-[#5b6e7c] mb-3">Coach Number</div>
                    <div className="w-12 h-px bg-[#2d3748] mx-auto mb-3"></div>
                    <div className="text-lg font-mono font-bold text-[#e8e4d9]">Platform 3</div>
                    <div className="text-[10px] font-mono text-[#5b6e7c] mt-1">Train #12627</div>
                    <div className="flex justify-center gap-2 mt-4">
                      <div className="w-1.5 h-1.5 bg-[#0da89e]"></div>
                      <div className="w-1.5 h-1.5 bg-[#e5e0d3]"></div>
                      <div className="w-1.5 h-1.5 bg-[#5b6e7c]"></div>
                    </div>
                  </div>
                </div>
                <p className="text-[9px] text-center text-[#5b6e7c] mt-3 tracking-wide">CGDB • Coach Entrance Display</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-COLUMN MODULAR GRID - What, Why, When, Where */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* What */}
          <div className="border border-[#e5e0d3] bg-white p-5">
            <div className="w-10 h-10 border border-[#e5e0d3] bg-[#faf9f6] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-black text-lg text-[#1a1e24] mb-2">What is CGDB?</h3>
            <p className="text-[13px] text-[#5b6e7c] leading-relaxed">
              High-visibility LED display unit at coach entrances providing real-time coach numbering, platform alignment, and train identification.
            </p>
          </div>

          {/* Why */}
          <div className="border border-[#e5e0d3] bg-white p-5">
            <div className="w-10 h-10 border border-[#e5e0d3] bg-[#faf9f6] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-black text-lg text-[#1a1e24] mb-2">Why CGDB?</h3>
            <p className="text-[13px] text-[#5b6e7c] leading-relaxed">
              Eliminates confusion during peak hours, reduces platform congestion, prevents boarding errors, and enhances passenger safety.
            </p>
          </div>

          {/* When */}
          <div className="border border-[#e5e0d3] bg-white p-5">
            <div className="w-10 h-10 border border-[#e5e0d3] bg-[#faf9f6] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-black text-lg text-[#1a1e24] mb-2">When to Use?</h3>
            <p className="text-[13px] text-[#5b6e7c] leading-relaxed">
              Deployed during train arrivals, departures, platform changes, peak traffic hours, and emergency situations.
            </p>
          </div>

          {/* Where */}
          <div className="border border-[#e5e0d3] bg-white p-5">
            <div className="w-10 h-10 border border-[#e5e0d3] bg-[#faf9f6] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-black text-lg text-[#1a1e24] mb-2">Where Installed?</h3>
            <p className="text-[13px] text-[#5b6e7c] leading-relaxed">
              Mounted at every coach entrance door, key platform positions, and transfer hubs across major railway stations.
            </p>
          </div>
        </div>
      </div>

      {/* CONVENIENCE & EASE OF USE - Premium Alternating Row */}
      <div className="border-t border-[#e5e0d3] border-b border-[#e5e0d3] bg-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-[#0da89e]"></div>
                <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-[#5b6e7c]">Passenger Benefits</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#1a1e24]">
                Convenience & <span className="text-[#0da89e]">Ease of Use</span>
              </h2>
              <div className="space-y-3">
                {[
                  "Real-time updates eliminate guesswork - passengers know exactly where to stand",
                  "High-contrast LED display visible from 50+ meters, even in bright sunlight",
                  "Multilingual support with intuitive color-coding system",
                  "Zero learning curve - read and follow, no training required",
                  "Accessible design with large fonts and audio integration capability"
                ].map((text, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 bg-[#0da89e] mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-[#4a5568]">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual - Technical Spec Card */}
            <div className="border border-[#e5e0d3] bg-[#faf9f6] p-6">
              <div className="text-center mb-4">
                <div className="w-20 h-20 border border-[#e5e0d3] bg-white rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-10 h-10 text-[#0da89e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-[#0da89e]">50m+</div>
                <div className="text-[10px] tracking-wider uppercase text-[#5b6e7c]">Visual Distance</div>
                <div className="w-12 h-px bg-[#e5e0d3] mx-auto my-3"></div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-[#5b6e7c]">
                  <div>Sunlight Readable</div>
                  <div>180° Viewing Angle</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PROS & CONS - Reversed Alternating Row */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Visual - Pros/Cons Matrix */}
          <div className="order-2 md:order-1">
            <div className="border border-[#e5e0d3] bg-white">
              <div className="divide-y divide-[#e5e0d3]">
                <div className="flex justify-between items-center p-3">
                  <span className="text-[#0da89e] text-sm font-medium">✓ Real-time Updates</span>
                  <span className="text-[#5b6e7c] text-sm">✗ Power Dependency</span>
                </div>
                <div className="flex justify-between items-center p-3">
                  <span className="text-[#0da89e] text-sm font-medium">✓ High Visibility</span>
                  <span className="text-[#5b6e7c] text-sm">✗ Installation Cost</span>
                </div>
                <div className="flex justify-between items-center p-3">
                  <span className="text-[#0da89e] text-sm font-medium">✓ Reduced Congestion</span>
                  <span className="text-[#5b6e7c] text-sm">✗ Maintenance Required</span>
                </div>
                <div className="flex justify-between items-center p-3">
                  <span className="text-[#0da89e] text-sm font-medium">✓ Error Prevention</span>
                  <span className="text-[#5b6e7c] text-sm">✗ Network Connectivity</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-5 order-1 md:order-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-[#0da89e]"></div>
              <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-[#5b6e7c]">Balanced Assessment</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#1a1e24]">
              Pros & <span className="text-[#5b6e7c]">Cons</span>
            </h2>

            <div className="border border-[#e5e0d3] bg-[#faf9f6] p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 bg-[#0da89e]"></div>
                <h3 className="font-black text-[#1a1e24]">Advantages</h3>
              </div>
              <ul className="space-y-1.5 text-sm text-[#4a5568]">
                <li>• Eliminates last-minute confusion, reduces boarding time by 40%</li>
                <li>• Prevents passengers from boarding incorrect coaches</li>
                <li>• Works in all weather conditions - rain, fog, or sunlight</li>
                <li>• Reduces staff workload for manual announcements</li>
              </ul>
            </div>

            <div className="border border-[#e5e0d3] bg-[#faf9f6] p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 bg-[#e5e0d3]"></div>
                <h3 className="font-black text-[#1a1e24]">Limitations</h3>
              </div>
              <ul className="space-y-1.5 text-sm text-[#4a5568]">
                <li>• Initial installation requires significant capital investment</li>
                <li>• Dependent on stable power supply and network connectivity</li>
                <li>• Requires periodic maintenance and LED replacements</li>
                <li>• System upgrades may cause temporary service disruption</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* TECHNICAL EXPLANATION - 3-Column Modular Grid */}
      <div className="border-t border-[#e5e0d3] bg-white">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-px bg-[#0da89e]"></div>
              <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-[#5b6e7c]">Technical Deep Dive</span>
              <div className="w-8 h-px bg-[#0da89e]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#1a1e24] mb-3">Complete Technical Explanation</h2>
            <p className="text-[#5b6e7c] max-w-2xl mx-auto">Everything you need to know about CGDB technology and implementation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {/* How It Works */}
            <div className="border border-[#e5e0d3] bg-[#faf9f6] p-5">
              <div className="text-2xl mb-3">💡</div>
              <h3 className="font-black text-[#1a1e24] mb-2">How It Works</h3>
              <p className="text-[13px] text-[#5b6e7c] leading-relaxed">
                Connects wirelessly to central train management system. Automatically pushes coach numbers, 
                platform alignment, and train data to each display. High-brightness LEDs (5000+ nits) ensure 
                visibility. Refreshes every 500ms for real-time accuracy.
              </p>
            </div>

            {/* Technical Specs */}
            <div className="border border-[#e5e0d3] bg-[#faf9f6] p-5">
              <div className="text-2xl mb-3">🔧</div>
              <h3 className="font-black text-[#1a1e24] mb-2">Technical Specs</h3>
              <div className="space-y-1 text-[11px] font-mono text-[#5b6e7c]">
                <div>Display: 128x64 LED Matrix</div>
                <div>Brightness: 5000-8000 nits</div>
                <div>Power: 12V DC, 15W typical</div>
                <div>Communication: 4G/5G, WiFi 6</div>
                <div>Operating Temp: -20°C to 70°C</div>
                <div>IP Rating: IP65 (Weatherproof)</div>
                <div>MTBF: 50,000+ hours</div>
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="border border-[#e5e0d3] bg-[#faf9f6] p-5">
              <div className="text-2xl mb-3">📊</div>
              <h3 className="font-black text-[#1a1e24] mb-2">Impact Metrics</h3>
              <div className="space-y-1 text-[13px] text-[#5b6e7c]">
                <div>• Boarding time reduction: 35-45%</div>
                <div>• Passenger confusion: ↓ 78%</div>
                <div>• Wrong coach boarding: ↓ 92%</div>
                <div>• Staff workload: ↓ 60%</div>
                <div>• Passenger satisfaction: ↑ 85%</div>
                <div>• ROI period: 12-18 months</div>
              </div>
            </div>
          </div>

          {/* Real-World Case Study */}
          <div className="mt-8 border-l-3 border-l-[#0da89e] bg-[#faf9f6] border border-[#e5e0d3] p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 bg-[#0da89e]"></div>
              <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-[#5b6e7c]">Case Study</span>
            </div>
            <p className="text-[#4a5568] text-sm leading-relaxed">
              "At New Delhi Railway Station, CGDB units reduced average coach-finding time from 4.5 minutes 
              to just 1.8 minutes during peak hours. Platform congestion decreased by 65%, and missed train 
              incidents dropped by 89% within the first three months of deployment."
            </p>
          </div>
        </div>
      </div>

      {/* COMPLIANCE QUALITY FOOTER STRIP */}
      <div className="bg-[#1a1e24] border-t border-[#2d3748] py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="border border-[#2d3748] px-4 py-1.5">
              <span className="text-[9px] tracking-widest uppercase text-[#0da89e]">ISO 9001</span>
              <span className="text-white text-[9px] ml-2">Certified</span>
            </div>
            <div className="border border-[#2d3748] px-4 py-1.5">
              <span className="text-[9px] tracking-widest uppercase text-[#0da89e]">IP65 Rated</span>
              <span className="text-white text-[9px] ml-2">Weatherproof</span>
            </div>
            <div className="border border-[#2d3748] px-4 py-1.5">
              <span className="text-[9px] tracking-widest uppercase text-[#0da89e]">CE & RoHS</span>
              <span className="text-white text-[9px] ml-2">Compliant</span>
            </div>
            <div className="border border-[#2d3748] px-4 py-1.5">
              <span className="text-[9px] tracking-widest uppercase text-[#0da89e]">5 Year Warranty</span>
              <span className="text-white text-[9px] ml-2">Standard</span>
            </div>
          </div>
          <div className="text-center text-[9px] text-[#5b6e7c] tracking-wide mt-6">
            © 2024 CGDB Architecture — Coach Guidance Display Board — Engineering Reference
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default CoachGuidanceDisplayBoard;