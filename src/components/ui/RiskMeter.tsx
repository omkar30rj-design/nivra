import { riskColor, riskLabel } from "@/lib/utils";

interface RiskMeterProps {
  value: number;
}

export function RiskMeter({ value }: RiskMeterProps) {
  const color = riskColor(value);
  const label = riskLabel(value);
  const circumference = 2 * Math.PI * 68; // ≈ 427

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{ position: "relative", width: 160, height: 160, margin: "0 auto" }}
      >
        <svg
          width="160"
          height="160"
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx="80" cy="80" r="68"
            fill="none" stroke="#1E2D45" strokeWidth="12"
          />
          <circle
            cx="80" cy="80" r="68"
            fill="none" stroke={color} strokeWidth="12"
            strokeDasharray={`${(value / 100) * circumference} ${circumference}`}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
              transition: "stroke-dasharray 1.2s ease",
            }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              color,
              fontFamily: "Georgia, serif",
            }}
          >
            {value}%
          </div>
          <div style={{ fontSize: 12, color: "#94A3B8" }}>{label}</div>
        </div>
      </div>
    </div>
  );
}
