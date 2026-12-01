import React, { useState } from 'react';
import { MilesCrouchingSilhouette, SpideyMaskIcon } from './SpideyGraphics';
import { soundFx } from '../utils/audio';

export const GithubHeatmap: React.FC = () => {
  const [hoveredCell, setHoveredCell] = useState<{ date: string; count: number } | null>(null);

  // Generate 52 weeks x 7 days grid with realistic commit distribution
  // Colors: 0 = #0e2b5c, 1 = #38bdf8, 2 = #f59e0b, 3 = #e52521, 4 = #991b1b
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  const dayLabels = [
    { label: '', row: 0 },
    { label: 'Mon', row: 1 },
    { label: '', row: 2 },
    { label: 'Wed', row: 3 },
    { label: '', row: 4 },
    { label: 'Fri', row: 5 },
    { label: '', row: 6 },
  ];

  // Deterministic seed pattern to replicate the exact look from the video
  const weeks = Array.from({ length: 48 }, (_, w) => {
    return Array.from({ length: 7 }, (_, d) => {
      // Deterministic pseudo-random based on coordinates
      const hash = Math.sin(w * 13 + d * 37) * 10000;
      const rand = hash - Math.floor(hash);
      
      let level = 0;
      let count = 0;
      if (rand > 0.45) {
        if (rand > 0.88) {
          level = 4; // Dark red
          count = Math.floor(rand * 15) + 6;
        } else if (rand > 0.72) {
          level = 3; // Red
          count = Math.floor(rand * 8) + 4;
        } else if (rand > 0.58) {
          level = 2; // Amber
          count = Math.floor(rand * 5) + 2;
        } else {
          level = 1; // Light blue
          count = 1;
        }
      }

      // Format date
      const dateStr = `Week ${w + 1}, Day ${d + 1}`;
      return { level, count, date: dateStr };
    });
  });

  const getCellColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-[#38bdf8]'; // Cyan/light blue
      case 2: return 'bg-[#f59e0b]'; // Amber
      case 3: return 'bg-[#e52521]'; // Vibrant Spider Red
      case 4: return 'bg-[#991b1b]'; // Dark Crimson
      default: return 'bg-[#0d2a5a] border border-black/20'; // Base dark
    }
  };

  return (
    <section className="relative w-full bg-[#12429e] py-10 halftone-bg overflow-hidden border-b-4 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-6">
          <h3 className="font-russo text-xl sm:text-2xl text-white uppercase tracking-wider inline-block bg-[#09224d] px-6 py-2 border-2 border-black rounded comic-shadow">
            GITHUB CONTRIBUTIONS
          </h3>
        </div>

        {/* Heatmap Container Box */}
        <div className="relative bg-[#0b2149] border-4 border-black rounded-xl p-5 sm:p-7 comic-shadow-xl overflow-hidden">
          
          {/* Spider web background inside box */}
          <div className="absolute inset-0 spider-web-grid opacity-35 pointer-events-none"></div>

          {/* Top Row: Total stats & Miles Morales Crouched Silhouette */}
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div>
              <h4 className="font-russo text-lg sm:text-xl text-white tracking-wide">
                279 contributions in the last year
              </h4>
              <p className="text-xs font-mono-code text-cyan-300">
                Aktivitas commit konsisten • Full Stack PHP/Laravel, Node.js & React
              </p>
            </div>

            {/* Crouching Miles Morales graphic */}
            <div className="relative">
              <MilesCrouchingSilhouette className="w-16 h-14 sm:w-20 sm:h-16" />
            </div>
          </div>

          {/* Heatmap Grid Wrapper (Scrollable on small screens) */}
          <div className="overflow-x-auto pb-3 pt-1">
            <div className="min-w-[680px]">
              {/* Months row */}
              <div className="flex pl-8 mb-1.5 text-[11px] font-mono-code text-white/70 justify-between">
                {months.map((m, i) => (
                  <span key={i} className="w-8">{m}</span>
                ))}
              </div>

              {/* Grid with Day Labels on Left */}
              <div className="flex gap-2">
                {/* Day Labels column */}
                <div className="flex flex-col justify-between py-0.5 text-[10px] font-mono-code text-white/70 w-6">
                  {dayLabels.map((d, i) => (
                    <span key={i} className="h-3 leading-3">{d.label}</span>
                  ))}
                </div>

                {/* 52 Columns Grid */}
                <div className="flex gap-1 flex-1">
                  {weeks.map((week, wIndex) => (
                    <div key={wIndex} className="flex flex-col gap-1">
                      {week.map((day, dIndex) => (
                        <div
                          key={dIndex}
                          onMouseEnter={() => {
                            if (day.count > 0) {
                              soundFx.playComicPop();
                              setHoveredCell({ date: `Aktivitas Commit`, count: day.count });
                            }
                          }}
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] transition-transform hover:scale-150 cursor-pointer ${getCellColor(day.level)}`}
                          title={day.count > 0 ? `${day.count} kontribusi` : 'Tidak ada kontribusi'}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Active Hover Tooltip Display */}
          {hoveredCell && (
            <div className="my-2 p-2 bg-[#06142e] border border-cyan-400 rounded text-xs font-mono-code text-cyan-200 inline-block">
              ⚡ {hoveredCell.count} kontribusi pada catatan aktivitas
            </div>
          )}

          {/* Bottom Bar: Links and Legend */}
          <div className="mt-4 pt-3 border-t border-black/40 flex flex-wrap items-center justify-between text-xs text-white/80 font-mono-code relative z-10">
            <a
              href="https://github.com/wafyputra"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 hover:underline flex items-center gap-1"
            >
              <span>Learn how we count contributions</span>
            </a>

            {/* Legend: Less -> More with Spiderman mask */}
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <span className="text-white/70">Less</span>
              <div className="flex gap-1 items-center">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#0d2a5a] border border-black/30"></span>
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#38bdf8]"></span>
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#f59e0b]"></span>
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#e52521]"></span>
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#991b1b]"></span>
              </div>
              <span className="text-white/70">More</span>
              <SpideyMaskIcon size={18} className="ml-1" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
