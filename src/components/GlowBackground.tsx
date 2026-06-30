/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function GlowBackground() {
  return (
    <div id="glow-background" className="fixed inset-0 -z-50 overflow-hidden bg-[#050505] select-none pointer-events-none">
      {/* Editorial Aesthetic Primary Atmosphere Layer */}
      <div 
        className="absolute inset-0 z-[-3]"
        style={{
          background: 'radial-gradient(circle at 10% 10%, rgba(212, 175, 55, 0.12) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(212, 175, 55, 0.08) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(17, 17, 17, 1) 0%, rgba(5, 5, 5, 1) 100%)'
        }}
      />

      {/* Volumetric Gold Light Source 1 - Elegant Champagne Float */}
      <div 
        id="bg-light-champagne"
        className="absolute w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full opacity-35 blur-[120px] md:blur-[160px] animate-float-1"
        style={{
          background: 'radial-gradient(circle, rgba(247, 231, 181, 0.18) 0%, rgba(212, 175, 55, 0.04) 50%, transparent 100%)',
          top: '-15%',
          left: '-20%',
        }}
      />

      {/* Volumetric Gold Light Source 2 - Rich Royal Gold Drift */}
      <div 
        id="bg-light-royal"
        className="absolute w-[90vw] h-[90vw] md:w-[70vw] md:h-[70vw] rounded-full opacity-40 blur-[140px] md:blur-[180px] animate-float-2"
        style={{
          background: 'radial-gradient(circle, rgba(201, 162, 39, 0.15) 0%, rgba(17, 17, 17, 0) 70%)',
          bottom: '-25%',
          right: '-15%',
        }}
      />

      {/* Volumetric Gold Light Source 3 - Core Atmospheric Accent */}
      <div 
        id="bg-light-core"
        className="absolute w-[65vw] h-[65vw] rounded-full opacity-20 blur-[100px] md:blur-[140px] animate-float-3"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, rgba(5, 5, 5, 0) 85%)',
          top: '30%',
          left: '25%',
        }}
      />

      {/* Subtle organic noise overlay for micro-texture detail (cinematic atmosphere grain) */}
      <div 
        id="bg-noise"
        className="absolute inset-0 opacity-[0.012] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
