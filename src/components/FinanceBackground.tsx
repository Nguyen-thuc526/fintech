'use client'; // nếu dùng Next.js App Router

import { useEffect, useRef } from 'react';

export default function SnakeTrendBackground() {
   const bodyRef = useRef<SVGPathElement>(null);
   const glowRef = useRef<SVGPathElement>(null);
   const arrowRef = useRef<SVGGElement>(null);
   const boardRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const svgW = 1280,
         svgH = 720;
      const SEG_LEN = 130;
      const TAIL = 18;
      const BASE_SPEED = 900;
      let dist = 0;
      let lastT: number | null = null;
      let camX = 0,
         camY = 0,
         camInit = false;
      let rafId: number;

      const segDelta: Record<number, number> = {};
      const yCache: Record<number, number> = {};

      const pseudoRandom = (n: number) => {
         const x = Math.sin(n * 127.1 + 43.7) * 43758.5453;
         return x - Math.floor(x);
      };
      const getSegDelta = (idx: number): number => {
         if (segDelta[idx] !== undefined) return segDelta[idx];
         const rnd = pseudoRandom(idx);
         const delta = rnd < 0.68 ? -(40 + rnd * 90) : 20 + (rnd - 0.68) * 120;
         segDelta[idx] = delta;
         return delta;
      };
      const sumY = (idx: number): number => {
         if (yCache[idx] !== undefined) return yCache[idx];
         let acc = 0;
         for (let i = 0; i < idx; i++) acc += getSegDelta(i);
         yCache[idx] = acc;
         return acc;
      };
      const railPoint = (s: number) => {
         const segIndex = Math.floor(s / SEG_LEN);
         const frac = (s % SEG_LEN) / SEG_LEN;
         const baseUp = s * 0.14;
         const yStart = sumY(segIndex);
         const yEnd = sumY(segIndex + 1);
         return { x: s, y: yStart + (yEnd - yStart) * frac - baseUp };
      };
      const snakeSpeed = (s: number) => {
         const ph = s / 200;
         const surge = Math.max(0, Math.sin(ph * 0.6)) ** 3 * 1800;
         const wobble = Math.sin(ph * 1.7 + 1.0) * 360;
         return BASE_SPEED + surge + wobble;
      };

      const frame = (t: number) => {
         if (lastT === null) lastT = t;
         const dt = Math.min((t - lastT) / 1000, 0.05);
         lastT = t;
         dist += snakeSpeed(dist) * dt;

         const headPt = railPoint(dist);
         if (!camInit) {
            camX = headPt.x;
            camY = headPt.y;
            camInit = true;
         }
         const FOLLOW = 1 - 0.0009 ** dt;
         camX += (headPt.x - camX) * FOLLOW;
         camY += (headPt.y - camY) * FOLLOW;

         const ox = svgW * 0.5 - camX;
         const oy = svgH * 0.5 - camY;

         let d = '';
         const steps = TAIL * 6;
         let hx = 0,
            hy = 0,
            hx2 = 0,
            hy2 = 0;
         for (let i = 0; i <= steps; i++) {
            const s = dist - (i / steps) * (TAIL * SEG_LEN);
            if (s < 0) break;
            const p = railPoint(s);
            const sx = p.x + ox,
               sy = p.y + oy;
            if (i === 0) {
               hx = sx;
               hy = sy;
               d += 'M ';
            } else {
               if (i === 1) {
                  hx2 = sx;
                  hy2 = sy;
               }
               d += 'L ';
            }
            d += `${sx.toFixed(1)} ${sy.toFixed(1)} `;
         }
         bodyRef.current?.setAttribute('d', d);
         glowRef.current?.setAttribute('d', d);

         const ang = (Math.atan2(hy - hy2, hx - hx2) * 180) / Math.PI;
         arrowRef.current?.setAttribute(
            'transform',
            `translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${ang.toFixed(1)})`,
         );

         rafId = requestAnimationFrame(frame);
      };
      rafId = requestAnimationFrame(frame);

      // ===== Tạo bảng điện mờ =====
      const codes = [
         'VNM',
         'VIC',
         'HPG',
         'FPT',
         'VCB',
         'MWG',
         'SSI',
         'GAS',
         'MSN',
         'VHM',
         'CTG',
         'TCB',
         'BID',
         'VPB',
         'MBB',
         'ACB',
         'STB',
         'VRE',
         'PLX',
         'POW',
      ];
      const makeRow = (): HTMLDivElement => {
         const code = codes[Math.floor(Math.random() * codes.length)];
         const price = Math.random() * 180 + 10;
         const r = Math.random();
         let sign: string, pct: string, color: string;
         if (r > 0.55) {
            sign = '+';
            pct = (Math.random() * 6.9).toFixed(2);
            color = '#25e08a';
         } else if (r > 0.15) {
            sign = '-';
            pct = (Math.random() * 6.9).toFixed(2);
            color = '#ff4d6d';
         } else {
            sign = '';
            pct = '0.00';
            color = '#f2c94c';
         }
         const row = document.createElement('div');
         row.style.cssText =
            'display:flex;justify-content:space-between;align-items:center;padding:9px 14px;border-bottom:1px solid rgba(255,255,255,0.05);font-size:14px;white-space:nowrap;';
         row.innerHTML = `<span style="font-weight:700;color:#b8c4d0;min-width:48px">${code}</span><span style="font-weight:700;flex:1;text-align:right;padding:0 10px;color:${color}">${price.toFixed(2)}</span><span style="font-weight:700;min-width:58px;text-align:right;color:${color}">${sign}${pct}%</span>`;
         return row;
      };

      const board = boardRef.current;
      if (board) {
         board.innerHTML = '';
         for (let c = 0; c < 6; c++) {
            const col = document.createElement('div');
            col.style.cssText = 'display:flex;flex-direction:column;overflow:hidden;position:relative;';
            const inner = document.createElement('div');
            inner.style.cssText = 'display:flex;flex-direction:column;';
            inner.style.animation = `snakeScrollUp ${(20 + Math.random() * 14).toFixed(1)}s linear infinite`;
            const set: HTMLDivElement[] = [];
            for (let i = 0; i < 18; i++) set.push(makeRow());
            for (const r of set) inner.appendChild(r);
            for (const r of set) inner.appendChild(r.cloneNode(true));
            col.appendChild(inner);
            board.appendChild(col);
         }
      }

      return () => cancelAnimationFrame(rafId); // cleanup khi unmount
   }, []);

   return (
      <div
         style={{
            position: 'fixed',
            inset: 0,
            overflow: 'hidden',
            fontFamily: "'Courier New', monospace",
            background:
               'radial-gradient(ellipse at 50% 50%, rgba(10,60,40,0.30) 0%, transparent 65%), linear-gradient(160deg,#061008 0%,#020806 100%)',
            zIndex: -1, // để nằm sau nội dung
         }}
      >
         <style>{`
        @keyframes snakeScrollUp {
          from { transform: translateY(0); }
          to { transform: translateY(-50%); }
        }
      `}</style>

         <div
            ref={boardRef}
            style={{
               position: 'absolute',
               inset: 0,
               display: 'grid',
               gridTemplateColumns: 'repeat(6, 1fr)',
               gap: 2,
               opacity: 0.16,
               pointerEvents: 'none',
            }}
         />

         <svg
            aria-hidden='true'
            viewBox='0 0 1280 720'
            preserveAspectRatio='xMidYMid slice'
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
         >
            <defs>
               <linearGradient id='snakeFade' x1='0%' y1='0%' x2='100%' y2='0%'>
                  <stop offset='0%' stopColor='#0a4a22' stopOpacity='0' />
                  <stop offset='45%' stopColor='#1fc257' stopOpacity='0.55' />
                  <stop offset='85%' stopColor='#3dff7a' stopOpacity='1' />
                  <stop offset='100%' stopColor='#c8ffd8' stopOpacity='1' />
               </linearGradient>
            </defs>
            <path
               ref={glowRef}
               fill='none'
               stroke='#22d65f'
               strokeWidth='16'
               strokeLinecap='round'
               strokeLinejoin='round'
               opacity='0.25'
               style={{ filter: 'blur(8px)' }}
            />
            <path
               ref={bodyRef}
               fill='none'
               stroke='url(#snakeFade)'
               strokeWidth='7'
               strokeLinecap='round'
               strokeLinejoin='round'
               style={{ filter: 'drop-shadow(0 0 6px #2bf06a) drop-shadow(0 0 14px rgba(43,240,106,0.7))' }}
            />
            <g ref={arrowRef} style={{ filter: 'drop-shadow(0 0 8px #3dff7a) drop-shadow(0 0 18px #3dff7a)' }}>
               <path d='M 0 0 L -22 -11 L -15 0 L -22 11 Z' fill='#dfffe8' />
            </g>
         </svg>
      </div>
   );
}
