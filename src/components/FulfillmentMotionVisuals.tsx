"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

export interface FulfillmentMotionProps {
  /** Whether the parent section is currently visible in the viewport. */
  inView?: boolean;
  /** Workflow stagger delay (in ms) used on initial viewport playback. */
  staggerMs?: number;
}

function useMotionStage(inView = true, staggerMs = 0) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<number>(0);
  const [replayKey, setReplayKey] = useState(0);

  const replay = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const now = performance.now();
    if (now - lastTriggerRef.current < 450) return;
    lastTriggerRef.current = now;
    setReplayKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    const card = el?.closest(".group");
    if (!card) return;

    const onEnter = () => replay();
    const onClick = () => replay();
    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("click", onClick);
    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("click", onClick);
    };
  }, [replay]);

  const activeDelay = replayKey > 0 ? 0 : staggerMs;
  const playState = inView ? "running" : "paused";

  const stageStyle = {
    "--oc-delay": `${activeDelay}ms`,
  } as CSSProperties;

  return { hostRef, replay, replayKey, playState, stageStyle };
}

/**
 * Helper to build exact 2:1 isometric 3D box faces (Top, Left wall, Right wall)
 * Back-top corner at (bx, by), u along +X (+2,+1), v along +Y (-2,+1), extruded height h (+Y down).
 */
function isoBox(bx: number, by: number, u: number, v: number, h: number) {
  const top = {
    b: [bx, by],
    r: [bx + 2 * u, by + u],
    f: [bx + 2 * u - 2 * v, by + u + v],
    l: [bx - 2 * v, by + v],
  };
  const topPts = `${top.b[0]},${top.b[1]} ${top.r[0]},${top.r[1]} ${top.f[0]},${top.f[1]} ${top.l[0]},${top.l[1]}`;
  const leftPts = `${top.l[0]},${top.l[1]} ${top.f[0]},${top.f[1]} ${top.f[0]},${top.f[1] + h} ${top.l[0]},${top.l[1] + h}`;
  const rightPts = `${top.f[0]},${top.f[1]} ${top.r[0]},${top.r[1]} ${top.r[0]},${top.r[1] + h} ${top.f[0]},${top.f[1] + h}`;
  return { top, topPts, leftPts, rightPts };
}

/** Extruded 3D Green Checkmark Coin / Puck */
function CheckCoin3D({ cx, cy, r = 9 }: { cx: number; cy: number; r?: number }) {
  const ry = r * 0.58;
  const depth = 3.6;
  return (
    <g>
      {/* Shadow */}
      <ellipse cx={cx} cy={cy + depth + 2.5} rx={r} ry={ry} fill="rgba(20,20,20,0.22)" />
      {/* 3D Cylinder Rim */}
      <path
        d={`M ${cx - r} ${cy} V ${cy + depth} A ${r} ${ry} 0 0 0 ${cx + r} ${cy + depth} V ${cy} Z`}
        fill="#4A8C00"
        stroke="#232323"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Top Lit Disc */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={r}
        ry={ry}
        fill="#6DC902"
        stroke="#232323"
        strokeWidth="1.3"
      />
      {/* Isometric Checkmark */}
      <path
        d={`M ${cx - r * 0.38} ${cy - 0.2} L ${cx - r * 0.08} ${cy + ry * 0.42} L ${cx + r * 0.44} ${cy - ry * 0.42}`}
        stroke="#232323"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* ========================================================================= */
/* 1. 3D ORDER CONFIRMATION                                                  */
/* 3D mechanical button press + 3 floating 3D isometric slabs lifting in Z   */
/* ========================================================================= */
export function OrderConfirmIllustration({
  inView = true,
  staggerMs = 0,
}: FulfillmentMotionProps) {
  const { hostRef, replay, replayKey, playState, stageStyle } = useMotionStage(
    inView,
    staggerMs
  );

  const slabs = [
    { bx: 88, by: 6, slabCls: "oc-3d-slab-1", coinCls: "oc-3d-coin-1" },
    { bx: 74, by: 26, slabCls: "oc-3d-slab-2", coinCls: "oc-3d-coin-2" },
    { bx: 60, by: 46, slabCls: "oc-3d-slab-3", coinCls: "oc-3d-coin-3" },
  ];

  const btnBase = isoBox(132, 74, 16, 12, 6);
  const btnCap = isoBox(132, 68, 13, 9.5, 6);

  return (
    <div
      ref={hostRef}
      onMouseEnter={replay}
      onClick={replay}
      data-play={playState}
      style={stageStyle}
      className="oc-motion-stage flex h-full w-full items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        key={replayKey}
        viewBox="0 0 196 128"
        className="oc-3d-tilt h-full w-full max-w-[204px] overflow-visible"
        fill="none"
      >
        {/* 3 Stepped 3D Isometric Order Slabs */}
        {slabs.map((s, idx) => {
          const box = isoBox(s.bx, s.by, 30, 9, 6.5);
          const shadow = isoBox(s.bx, s.by + 9, 30, 9, 0);
          const coinX = s.bx + 40;
          const coinY = s.by + 20;
          return (
            <g key={idx}>
              <polygon points={shadow.topPts} fill="rgba(20,20,20,0.12)" />
              <g className={s.slabCls}>
                <polygon
                  points={box.leftPts}
                  fill="#CFD7CC"
                  stroke="#232323"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <polygon
                  points={box.rightPts}
                  fill="#B2BDB0"
                  stroke="#232323"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <polygon
                  points={box.topPts}
                  fill="#F7F9F5"
                  stroke="#232323"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Isometric content bar on top face */}
                <line
                  x1={s.bx - 6}
                  y1={s.by + 8}
                  x2={s.bx + 22}
                  y2={s.by + 22}
                  stroke="#232323"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <line
                  x1={s.bx - 10}
                  y1={s.by + 11}
                  x2={s.bx + 6}
                  y2={s.by + 19}
                  stroke="#232323"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Popping 3D Green Check Coin */}
                <g className={s.coinCls}>
                  <CheckCoin3D cx={coinX} cy={coinY} r={7.5} />
                </g>
              </g>
            </g>
          );
        })}

        {/* 3D Tactile Mechanical Confirm Button */}
        <g>
          <ellipse
            cx="140"
            cy="92"
            rx="24"
            ry="12"
            stroke="#6DC902"
            strokeWidth="2"
            className="oc-3d-wave"
          />
          {/* Dark 3D Housing Socket */}
          <polygon points={btnBase.leftPts} fill="#171717" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points={btnBase.rightPts} fill="#0E0E0E" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points={btnBase.topPts} fill="#2C2F2A" stroke="#232323" strokeWidth="1.3" strokeLinejoin="round" />

          {/* Depressible 3D Green Keycap */}
          <g className="oc-3d-btn-cap">
            <polygon points={btnCap.leftPts} fill="#56A100" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
            <polygon points={btnCap.rightPts} fill="#3F7800" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
            <polygon points={btnCap.topPts} fill="#6DC902" stroke="#232323" strokeWidth="1.3" strokeLinejoin="round" />
            <path
              d="M 134 80 L 138 83.5 L 145 77.5"
              stroke="#232323"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Sculpted 3D Pointer Cursor */}
        <g className="oc-3d-cursor">
          <ellipse cx="144" cy="86" rx="6" ry="3" fill="rgba(20,20,20,0.22)" />
          {/* 3D Cursor Extrusion */}
          <path
            d="M 140 66 L 142 83 L 147 78.5 L 152 84 L 155.5 81 L 150.5 75.5 L 156 73 Z"
            fill="#141414"
            transform="translate(1.5, 2.5)"
          />
          <path
            d="M 140 66 L 142 83 L 147 78.5 L 152 84 L 155.5 81 L 150.5 75.5 L 156 73 Z"
            fill="#FFFFFF"
            stroke="#232323"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* 2. 3D COURIER BOOKING                                                     */
/* 3D isometric parcel cube hops into 3D isometric truck -> drives forward   */
/* ========================================================================= */
export function CourierBookingIllustration({
  inView = true,
  staggerMs = 0,
}: FulfillmentMotionProps) {
  const { hostRef, replay, replayKey, playState, stageStyle } = useMotionStage(
    inView,
    staggerMs
  );

  // Loading platform on back-left
  const dock = isoBox(34, 68, 12, 11, 5);
  // 3D Parcel Cube
  const parcel = isoBox(34, 53, 9, 8.5, 13);
  // 3D Truck Cargo Cube + Cab Cube (facing +X down-right along isometric road)
  const cargo = isoBox(86, 26, 24, 15, 28);
  const cab = isoBox(134, 52, 13, 13, 20);

  return (
    <div
      ref={hostRef}
      onMouseEnter={replay}
      onClick={replay}
      data-play={playState}
      style={stageStyle}
      className="oc-motion-stage flex h-full w-full items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        key={replayKey}
        viewBox="0 0 196 128"
        className="oc-3d-tilt h-full w-full max-w-[204px] overflow-visible"
        fill="none"
      >
        {/* Isometric Road Surface Strip */}
        <polygon
          points="42,58 184,129 148,144 6,73"
          fill="#232323"
          fillOpacity="0.06"
        />
        <line
          x1="46"
          y1="76"
          x2="164"
          y2="135"
          stroke="#232323"
          strokeOpacity="0.16"
          strokeWidth="1.6"
          strokeDasharray="6 6"
        />

        {/* 3D Loading Dock Pad */}
        <polygon points={dock.leftPts} fill="#CFD7CC" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={dock.rightPts} fill="#B2BDB0" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={dock.topPts} fill="#EEF2ED" stroke="#232323" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Isometric Green Speed Trails */}
        <line
          x1="48"
          y1="62"
          x2="68"
          y2="72"
          stroke="#6DC902"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="oc-3d-trail"
        />
        <line
          x1="40"
          y1="70"
          x2="62"
          y2="81"
          stroke="#6DC902"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="oc-3d-trail"
        />

        {/* Dynamic Parcel Shadow */}
        <ellipse
          cx="35"
          cy="78"
          rx="13"
          ry="6.5"
          fill="#141414"
          className="oc-3d-parcel-shadow"
        />

        {/* 3D Bouncing Cardboard Parcel Cube */}
        <g className="oc-3d-parcel">
          <polygon points={parcel.leftPts} fill="#D9D2C5" stroke="#232323" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points={parcel.rightPts} fill="#BFB6A6" stroke="#232323" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points={parcel.topPts} fill="#F2ECE1" stroke="#232323" strokeWidth="1.4" strokeLinejoin="round" />
          {/* 3D Green Packing Tape Strip Across Top & Down Side */}
          <polygon
            points="26,57 44,66 48,64 30,55"
            fill="#6DC902"
            stroke="#232323"
            strokeWidth="1"
          />
          <polygon
            points="44,66 48,64 48,71 44,73"
            fill="#529900"
            stroke="#232323"
            strokeWidth="1"
          />
        </g>

        {/* 3D Isometric Delivery Truck */}
        <g className="oc-3d-truck">
          {/* Ground Shadow Under Truck */}
          <polygon
            points="58,64 162,116 134,130 30,78"
            fill="rgba(20,20,20,0.18)"
          />

          {/* 3D Isometric Wheels (Left-Front Visible Side) */}
          <g>
            <ellipse cx="80" cy="83" rx="8.5" ry="9.5" fill="#141414" stroke="#232323" strokeWidth="1.4" />
            <ellipse cx="78.5" cy="83.5" rx="6.5" ry="7.5" fill="#232323" />
            <ellipse cx="78.5" cy="83.5" rx="2.8" ry="3.2" fill="#EEF2ED" />

            <ellipse cx="126" cy="106" rx="8" ry="9" fill="#141414" stroke="#232323" strokeWidth="1.4" />
            <ellipse cx="124.5" cy="106.5" rx="6" ry="7" fill="#232323" />
            <ellipse cx="124.5" cy="106.5" rx="2.6" ry="3" fill="#EEF2ED" />
          </g>

          {/* 3D Truck Cargo Box */}
          <polygon points={cargo.leftPts} fill="#E6ECE3" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points={cargo.rightPts} fill="#C5CEC1" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points={cargo.topPts} fill="#FFFFFF" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />

          {/* 3D Green Brand Stripe on Left Cargo Wall */}
          <polygon
            points="56,59 104,83 104,88 56,64"
            fill="#6DC902"
          />

          {/* 3D Truck Cab */}
          <polygon points={cab.leftPts} fill="#2C2F2B" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points={cab.rightPts} fill="#181A17" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points={cab.topPts} fill="#3B3F39" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Isometric Windshield & Side Window */}
          <polygon points="111,68 131,78 131,86 111,76" fill="#EEF2ED" fillOpacity="0.88" />
          <polygon points="136,78 157,67.5 157,75.5 136,86" fill="#EEF2ED" fillOpacity="0.7" />
          {/* Glowing Green Headlight */}
          <polygon points="136,90 143,86.5 143,90.5 136,94" fill="#6DC902" />

          {/* Floating 3D Confirmation Coin Above Roof */}
          <g className="oc-3d-truck-pin">
            <CheckCoin3D cx={96} cy={34} r={9} />
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* 3. 3D PACKING LIST                                                        */
/* Isometric 3D tilted clipboard slab + floating 3D stylus checking 3 wells  */
/* ========================================================================= */
export function PackingListIllustration({
  inView = true,
  staggerMs = 0,
}: FulfillmentMotionProps) {
  const { hostRef, replay, replayKey, playState, stageStyle } = useMotionStage(
    inView,
    staggerMs
  );

  const board = isoBox(98, 12, 34, 38, 8);
  const clip = isoBox(118, 14, 14, 7, 5);

  const checkPositions = [
    { cx: 92, cy: 38, barStart: [104, 44], barEnd: [134, 59], cls: "oc-3d-pcheck-1" },
    { cx: 78, cy: 51, barStart: [90, 57], barEnd: [118, 71], cls: "oc-3d-pcheck-2" },
    { cx: 64, cy: 64, barStart: [76, 70], barEnd: [108, 86], cls: "oc-3d-pcheck-3" },
  ];

  return (
    <div
      ref={hostRef}
      onMouseEnter={replay}
      onClick={replay}
      data-play={playState}
      style={stageStyle}
      className="oc-motion-stage flex h-full w-full items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        key={replayKey}
        viewBox="0 0 196 128"
        className="oc-3d-tilt h-full w-full max-w-[204px] overflow-visible"
        fill="none"
      >
        {/* Soft Floor Shadow Under 3D Clipboard */}
        <polygon
          points="98,24 166,58 90,96 22,62"
          fill="rgba(20,20,20,0.16)"
        />

        {/* 3D Extruded Clipboard Slab */}
        <polygon points={board.leftPts} fill="#2C2F2A" stroke="#232323" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={board.rightPts} fill="#171916" stroke="#232323" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={board.topPts} fill="#F8FAF6" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round" />

        {/* 3D Raised Metal/Charcoal Clip at Top */}
        <polygon points={clip.leftPts} fill="#232323" stroke="#141414" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={clip.rightPts} fill="#141414" stroke="#141414" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={clip.topPts} fill="#363A34" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
        <line x1="114" y1="20" x2="132" y2="29" stroke="#6DC902" strokeWidth="2.6" strokeLinecap="round" />

        {/* 3 Isometric Product Rows + Popping 3D Green Check Coins */}
        {checkPositions.map((row, idx) => (
          <g key={idx}>
            {/* Recessed Well Ring */}
            <ellipse
              cx={row.cx}
              cy={row.cy}
              rx="6.5"
              ry="3.8"
              fill="#E2E8DF"
              stroke="#232323"
              strokeOpacity="0.35"
              strokeWidth="1.3"
            />
            {/* Isometric Product Line */}
            <line
              x1={row.barStart[0]}
              y1={row.barStart[1]}
              x2={row.barEnd[0]}
              y2={row.barEnd[1]}
              stroke="#232323"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* 3D Green Qty Pill */}
            <ellipse
              cx={row.barEnd[0] + 9}
              cy={row.barEnd[1] + 4.5}
              rx="5"
              ry="2.8"
              fill="#6DC902"
              stroke="#232323"
              strokeWidth="1"
            />
            {/* Popping 3D Check Coin */}
            <g className={row.cls}>
              <CheckCoin3D cx={row.cx} cy={row.cy - 1.5} r={6.8} />
            </g>
          </g>
        ))}

        {/* 3D Sculpted Cylindrical Stylus Pen */}
        <g className="oc-3d-stylus">
          <g transform="translate(92, 35)">
            {/* Cast shadow on board */}
            <ellipse cx="4" cy="4" rx="5" ry="2.5" fill="rgba(20,20,20,0.2)" />
            <g transform="rotate(-32)">
              {/* Cone Nib */}
              <polygon points="0,0 8,-3.8 8,3.8" fill="#D5DDD1" stroke="#232323" strokeWidth="1.2" strokeLinejoin="round" />
              <polygon points="0,0 3.2,-1.5 3.2,1.5" fill="#232323" />
              {/* 3D Shaded Cylindrical Barrel (Lit Top Half + Shaded Bottom Half) */}
              <rect x="8" y="-4" width="30" height="4" fill="#3B3F39" />
              <rect x="8" y="0" width="30" height="4" fill="#1B1D1A" />
              <rect x="8" y="-4" width="30" height="8" rx="1.5" stroke="#232323" strokeWidth="1.3" />
              {/* 3D Green End Cap */}
              <rect x="33" y="-4" width="7" height="8" rx="2" fill="#6DC902" stroke="#232323" strokeWidth="1.2" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* 4. 3D LABEL PRINTING                                                      */
/* 3D isometric thermal printer extruding 3 layered 3D shipping labels       */
/* ========================================================================= */
export function LabelPrintingIllustration({
  inView = true,
  staggerMs = 0,
}: FulfillmentMotionProps) {
  const { hostRef, replay, replayKey, playState, stageStyle } = useMotionStage(
    inView,
    staggerMs
  );

  // Printer back-right so front-left slot extrudes labels toward (-X/+Y -> down-left)
  const printerBase = isoBox(112, 10, 28, 22, 22);
  const printerHood = isoBox(112, 6, 25, 18, 8);

  const renderIsoLabel = (cls: string) => {
    const lbl = isoBox(96, 54, 20, 15, 3);
    return (
      <g className={cls}>
        {/* Drop shadow between stacked 3D labels */}
        <polygon
          points={isoBox(96, 58, 20, 15, 0).topPts}
          fill="rgba(20,20,20,0.16)"
        />
        {/* Paper Thickness Edges */}
        <polygon points={lbl.leftPts} fill="#CFD7CC" stroke="#232323" strokeWidth="1" strokeLinejoin="round" />
        <polygon points={lbl.rightPts} fill="#B2BDB0" stroke="#232323" strokeWidth="1" strokeLinejoin="round" />
        {/* Crisp White Thermal Label Face */}
        <polygon points={lbl.topPts} fill="#FFFFFF" stroke="#232323" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Green COD Tag */}
        <polygon points="94,58 106,64 101,66.5 89,60.5" fill="#6DC902" />
        {/* Isometric Barcode Lines */}
        {[0, 4, 7, 11, 15, 18, 22].map((step, i) => (
          <line
            key={i}
            x1={80 + step}
            y1={63 + step * 0.5}
            x2={72 + step}
            y2={67 + step * 0.5}
            stroke="#232323"
            strokeWidth={i % 2 === 0 ? "2.1" : "1.3"}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  };

  return (
    <div
      ref={hostRef}
      onMouseEnter={replay}
      onClick={replay}
      data-play={playState}
      style={stageStyle}
      className="oc-motion-stage flex h-full w-full items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        key={replayKey}
        viewBox="0 0 196 128"
        className="oc-3d-tilt h-full w-full max-w-[204px] overflow-visible"
        fill="none"
      >
        <defs>
          <clipPath id={`oc-3d-slot-${replayKey}`}>
            <polygon points="72,38 116,60 196,100 196,145 -20,145 -20,38" />
          </clipPath>
        </defs>

        {/* Printer Ground Shadow */}
        <polygon
          points="112,36 170,65 124,88 66,59"
          fill="rgba(20,20,20,0.2)"
        />

        {/* 3D Thermal Printer Main Chassis */}
        <polygon points={printerBase.leftPts} fill="#2B2E29" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={printerBase.rightPts} fill="#181A17" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={printerBase.topPts} fill="#363A34" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />

        {/* 3D Printer Top Lid */}
        <polygon points={printerHood.leftPts} fill="#3E423B" stroke="#141414" strokeWidth="1.3" strokeLinejoin="round" />
        <polygon points={printerHood.rightPts} fill="#232622" stroke="#141414" strokeWidth="1.3" strokeLinejoin="round" />
        <polygon points={printerHood.topPts} fill="#4A4F47" stroke="#141414" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Glowing 3D Green Status Dome LED */}
        <g className="oc-3d-led">
          <ellipse cx="138" cy="24" rx="5.5" ry="3.2" fill="#6DC902" fillOpacity="0.35" />
          <ellipse cx="138" cy="23.5" rx="3.8" ry="2.2" fill="#6DC902" stroke="#141414" strokeWidth="1" />
        </g>

        {/* Recessed Front-Left Paper Exit Slot */}
        <polygon
          points="72,36 116,58 116,63 72,41"
          fill="#0F100E"
        />

        {/* 3 Stepped 3D Labels Extruding Physically Out of the Isometric Slot */}
        <g clipPath={`url(#oc-3d-slot-${replayKey})`}>
          {renderIsoLabel("oc-3d-lbl-1")}
          {renderIsoLabel("oc-3d-lbl-2")}
          {renderIsoLabel("oc-3d-lbl-3")}
        </g>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* 5. 3D TRACKING LINKS                                                      */
/* 3D broadcast cube pulses -> 3D conduits light up -> 3D customer pucks pop */
/* ========================================================================= */
export function TrackingLinksIllustration({
  inView = true,
  staggerMs = 0,
}: FulfillmentMotionProps) {
  const { hostRef, replay, replayKey, playState, stageStyle } = useMotionStage(
    inView,
    staggerMs
  );

  const hub = isoBox(40, 44, 15, 15, 14);

  const pucks = [
    {
      cx: 138,
      cy: 30,
      path: "M 56 62 C 88 52, 102 30, 132 30",
      beamCls: "oc-3d-beam-1",
      puckCls: "oc-3d-puck-1",
      tickCls: "oc-3d-ptick-1",
    },
    {
      cx: 152,
      cy: 64,
      path: "M 56 64 L 144 64",
      beamCls: "oc-3d-beam-2",
      puckCls: "oc-3d-puck-2",
      tickCls: "oc-3d-ptick-2",
    },
    {
      cx: 132,
      cy: 98,
      path: "M 56 66 C 86 76, 98 98, 124 98",
      beamCls: "oc-3d-beam-3",
      puckCls: "oc-3d-puck-3",
      tickCls: "oc-3d-ptick-3",
    },
  ];

  return (
    <div
      ref={hostRef}
      onMouseEnter={replay}
      onClick={replay}
      data-play={playState}
      style={stageStyle}
      className="oc-motion-stage flex h-full w-full items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        key={replayKey}
        viewBox="0 0 196 128"
        className="oc-3d-tilt h-full w-full max-w-[204px] overflow-visible"
        fill="none"
      >
        {/* 3D Isometric Floor Conduits (Base Groove + Glowing Green Pulse) */}
        {pucks.map((p, idx) => (
          <g key={idx}>
            <path
              d={p.path}
              stroke="#232323"
              strokeOpacity="0.16"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d={p.path}
              pathLength={100}
              stroke="#6DC902"
              strokeWidth="3.2"
              strokeLinecap="round"
              className={p.beamCls}
            />
          </g>
        ))}

        {/* Central 3D Outgoing Broadcast Cube */}
        <polygon
          points={isoBox(40, 61, 15, 15, 0).topPts}
          fill="rgba(20,20,20,0.2)"
        />
        <g className="oc-3d-hub">
          <polygon points={hub.leftPts} fill="#2B2E29" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points={hub.rightPts} fill="#161815" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points={hub.topPts} fill="#383C36" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />
          {/* 3D Green Paper-Plane / Arrow Emblem on Top Face */}
          <polygon
            points="31,59 51,55 42,67 39,61"
            fill="#6DC902"
            stroke="#141414"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>

        {/* 3 Customer 3D Pedestal Pucks + Sculpted Busts + Floating 3D Check Coins */}
        {pucks.map((p, idx) => (
          <g key={idx}>
            {/* Pedestal Shadow */}
            <ellipse
              cx={p.cx}
              cy={p.cy + 8}
              rx="16"
              ry="9"
              fill="rgba(20,20,20,0.16)"
            />
            <g className={p.puckCls}>
              {/* 3D Puck Cylinder Side */}
              <path
                d={`M ${p.cx - 15} ${p.cy} V ${p.cy + 5.5} A 15 8.5 0 0 0 ${p.cx + 15} ${p.cy + 5.5} V ${p.cy} Z`}
                fill="#C8D1C4"
                stroke="#232323"
                strokeWidth="1.3"
              />
              {/* 3D Puck Top Disc */}
              <ellipse
                cx={p.cx}
                cy={p.cy}
                rx="15"
                ry="8.5"
                fill="#FFFFFF"
                stroke="#232323"
                strokeWidth="1.4"
              />
              {/* 3D Sculpted Customer Bust (Shoulders + Sphere Head) */}
              <path
                d={`M ${p.cx - 7} ${p.cy + 1} C ${p.cx - 6} ${p.cy - 4.5}, ${p.cx + 6} ${p.cy - 4.5}, ${p.cx + 7} ${p.cy + 1} Z`}
                fill="#232323"
              />
              <circle
                cx={p.cx}
                cy={p.cy - 7}
                r="4.2"
                fill="#3A3E38"
                stroke="#232323"
                strokeWidth="1.2"
              />
              <circle cx={p.cx - 1.2} cy={p.cy - 8.2} r="1.1" fill="#EEF2ED" fillOpacity="0.45" />

              {/* Floating 3D Green Delivery Check Coin */}
              <g className={p.tickCls}>
                <CheckCoin3D cx={p.cx + 13} cy={p.cy - 10} r={6.5} />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
