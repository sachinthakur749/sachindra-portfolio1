"use client";

import { motion } from "framer-motion";

// --- Falling petal outside the tree ---
const petalColors = ["#ffb7c5", "#ffb3c1", "#ffc0cb", "#f4a7bb", "#f2c6d0", "#ffdae0"];

function FallingPetal({ delay, duration, startX, size, color, drift, sway }: {
  delay: number;
  duration: number;
  startX: number;
  size: number;
  color: string;
  drift: number;
  sway: number;
}) {
  return (
    <motion.div
      initial={{ x: startX, y: -20, opacity: 0, rotate: 0 }}
      animate={{
        x: [
          startX,
          startX + drift,
          startX + drift + sway,
          startX + drift * 1.2 + sway * 0.5,
        ],
        y: [0, 100, 220, 380],
        opacity: [0, 0.6, 0.35, 0],
        rotate: [0, 120, 280, 420],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        times: [0, 0.33, 0.66, 1],
      }}
      style={{
        position: "absolute",
        width: size,
        height: size * 0.65,
        borderRadius: "50% 0 50% 50%",
        background: color,
        boxShadow: `0 0 ${size}px ${color}40`,
        pointerEvents: "none",
      }}
    />
  );
}

// --- Static blossom inside SVG canopy ---
function Blossom({ cx, cy, size, delay, sway }: {
  cx: number;
  cy: number;
  size: number;
  delay: number;
  sway?: boolean;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: [0.8, 0.95, 0.8], scale: 1 }}
      transition={{
        delay,
        duration: sway ? 4 : 1.2,
        repeat: sway ? Number.POSITIVE_INFINITY : 0,
        ease: "easeInOut",
      }}
    >
      {[0, 72, 144, 216, 288].map((angle, i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy - size * 0.35}
          rx={size * 0.5}
          ry={size * 0.32}
          fill={i % 2 === 0 ? "#ffb7c5" : "#ffb3c1"}
          opacity={0.7}
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={size * 0.12} fill="#f0c0a0" opacity={0.6} />
    </motion.g>
  );
}

// --- Soft canopy circle (blurred bloom) ---
function CanopyBlob({ cx, cy, r, delay, opacity = 0.15 }: {
  cx: number;
  cy: number;
  r: number;
  delay: number;
  opacity?: number;
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="url(#canopyGrad)"
      opacity={opacity}
      initial={{ opacity: 0 }}
      animate={{ opacity: [opacity * 0.7, opacity, opacity * 0.7] }}
      transition={{ delay, duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
    />
  );
}

export function SakuraTree({ side = "right", className = "" }: {
  side?: "left" | "right";
  className?: string;
}) {
  const isRight = side === "right";

  // Stable petal configs
  const petals = [
    { delay: 0, duration: 9, startX: 50, size: 8, color: petalColors[0], drift: -20, sway: 15 },
    { delay: 2.5, duration: 11, startX: 100, size: 6, color: petalColors[1], drift: 15, sway: -10 },
    { delay: 5, duration: 10, startX: 70, size: 10, color: petalColors[2], drift: -30, sway: 20 },
    { delay: 8, duration: 12, startX: 160, size: 5, color: petalColors[3], drift: 25, sway: -15 },
    { delay: 3.5, duration: 8.5, startX: 130, size: 7, color: petalColors[4], drift: -15, sway: 10 },
    { delay: 7, duration: 10.5, startX: 200, size: 6, color: petalColors[5], drift: 20, sway: -12 },
    { delay: 1, duration: 11, startX: 220, size: 8, color: petalColors[0], drift: -25, sway: 18 },
    { delay: 10, duration: 9, startX: 90, size: 5, color: petalColors[2], drift: 30, sway: -8 },
  ];

  // Tree geometry (mirrored for left/right)
  const mirror = (x: number) => isRight ? 300 - x : x;

  return (
    <div className={`absolute ${isRight ? "right-0" : "left-0"} top-0 w-56 md:w-72 h-full pointer-events-none ${className}`}>
      {/* Falling petals */}
      <div className="absolute inset-0 overflow-hidden">
        {petals.map((p, i) => (
          <FallingPetal key={i} {...p} />
        ))}
      </div>

      {/* Tree SVG */}
      <svg
        viewBox="0 0 300 500"
        fill="none"
        className="absolute bottom-0 w-full h-full"
        opacity={0.5}
      >
        <defs>
          <radialGradient id="canopyGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffb7c5" stopOpacity={0.3} />
            <stop offset="60%" stopColor="#ffb7c5" stopOpacity={0.1} />
            <stop offset="100%" stopColor="#ffb7c5" stopOpacity={0} />
          </radialGradient>
          <filter id="glowSoft">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- TRUNK & BRANCHES --- */}
        <motion.path
          d={`M${mirror(150)} 480 Q${mirror(148)} 400 ${mirror(145)} 340`}
          stroke="#2a1f1a"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />

        {/* Main branch left */}
        <motion.path
          d={`M${mirror(145)} 370 Q${mirror(110)} 340 ${mirror(75)} 310`}
          stroke="#2a1f1a"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 1, ease: "easeInOut" }}
        />
        <motion.path
          d={`M${mirror(75)} 310 Q${mirror(58)} 290 ${mirror(45)} 275`}
          stroke="#2a1f1a"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.3, ease: "easeInOut" }}
        />

        {/* Main branch right */}
        <motion.path
          d={`M${mirror(146)} 350 Q${mirror(180)} 320 ${mirror(210)} 295`}
          stroke="#2a1f1a"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 1.1, ease: "easeInOut" }}
        />
        <motion.path
          d={`M${mirror(210)} 295 Q${mirror(228)} 275 ${mirror(240)} 260`}
          stroke="#2a1f1a"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeInOut" }}
        />

        {/* Upper branches */}
        <motion.path
          d={`M${mirror(145)} 340 Q${mirror(130)} 300 ${mirror(120)} 265`}
          stroke="#2a1f1a"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }}
        />
        <motion.path
          d={`M${mirror(120)} 265 Q${mirror(115)} 245 ${mirror(108)} 230`}
          stroke="#2a1f1a"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 1.8, ease: "easeInOut" }}
        />

        <motion.path
          d={`M${mirror(145)} 330 Q${mirror(160)} 295 ${mirror(168)} 265`}
          stroke="#2a1f1a"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.6, ease: "easeInOut" }}
        />
        <motion.path
          d={`M${mirror(168)} 265 Q${mirror(174)} 248 ${mirror(180)} 235`}
          stroke="#2a1f1a"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 1.9, ease: "easeInOut" }}
        />

        {/* Top center branch */}
        <motion.path
          d={`M${mirror(145)} 340 Q${mirror(142)} 310 ${mirror(140)} 285`}
          stroke="#2a1f1a"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 1.7, ease: "easeInOut" }}
        />

        {/* --- CANOPY (soft blurred pink blobs) --- */}
        <CanopyBlob cx={mirror(75)} cy={300} r={50} delay={2.2} opacity={0.18} />
        <CanopyBlob cx={mirror(210)} cy={285} r={48} delay={2.4} opacity={0.18} />
        <CanopyBlob cx={mirror(140)} cy={260} r={55} delay={2.0} opacity={0.22} />
        <CanopyBlob cx={mirror(45)} cy={265} r={40} delay={2.6} opacity={0.14} />
        <CanopyBlob cx={mirror(240)} cy={250} r={38} delay={2.8} opacity={0.14} />
        <CanopyBlob cx={mirror(115)} cy={240} r={45} delay={2.3} opacity={0.18} />
        <CanopyBlob cx={mirror(175)} cy={240} r={42} delay={2.5} opacity={0.16} />
        <CanopyBlob cx={mirror(150)} cy={225} r={38} delay={2.7} opacity={0.14} />

        {/* --- BLOSSOMS (detailed, on branch tips) --- */}
        <Blossom cx={mirror(75)} cy={310} size={16} delay={2.5} sway />
        <Blossom cx={mirror(45)} cy={275} size={12} delay={2.9} sway />
        <Blossom cx={mirror(210)} cy={295} size={15} delay={2.6} sway />
        <Blossom cx={mirror(240)} cy={260} size={11} delay={3.0} sway />
        <Blossom cx={mirror(120)} cy={265} size={14} delay={2.7} sway />
        <Blossom cx={mirror(108)} cy={230} size={10} delay={3.1} sway />
        <Blossom cx={mirror(168)} cy={265} size={13} delay={2.8} sway />
        <Blossom cx={mirror(180)} cy={235} size={10} delay={3.2} sway />
        <Blossom cx={mirror(140)} cy={285} size={12} delay={2.5} />
        <Blossom cx={mirror(150)} cy={225} size={11} delay={3.0} sway />

        {/* Tiny accent petals */}
        <motion.circle
          cx={mirror(90)}
          cy={295}
          r={2.5}
          fill="#ffb7c5"
          opacity={0.5}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 0.25, 0.5] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.circle
          cx={mirror(225)}
          cy={270}
          r={2}
          fill="#ffb3c1"
          opacity={0.4}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
        />
      </svg>
    </div>
  );
}
