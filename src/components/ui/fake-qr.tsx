interface FakeQRProps {
  size?: number;
  seed?: string;
}

export function FakeQR({ size = 160, seed = "qvk" }: FakeQRProps) {
  const N = 21;
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const rand = () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return h / 0xffffffff;
  };

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);

  const cells: { r: number; c: number }[] = [];
  const cs = size / N;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (isFinder(r, c)) continue;
      if (rand() > 0.52) cells.push({ r, c });
    }
  }

  const finder = (r: number, c: number) => (
    <g key={`f-${r}-${c}`}>
      <rect x={c * cs} y={r * cs} width={7 * cs} height={7 * cs} fill="#fafafa" />
      <rect
        x={(c + 1) * cs}
        y={(r + 1) * cs}
        width={5 * cs}
        height={5 * cs}
        fill="#0a0a0a"
      />
      <rect
        x={(c + 2) * cs}
        y={(r + 2) * cs}
        width={3 * cs}
        height={3 * cs}
        fill="#fafafa"
      />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="rounded-md bg-background border border-border p-2"
    >
      <rect width={size} height={size} fill="#0a0a0a" />
      {finder(0, 0)}
      {finder(0, N - 7)}
      {finder(N - 7, 0)}
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c * cs}
          y={r * cs}
          width={cs}
          height={cs}
          fill="#fafafa"
        />
      ))}
    </svg>
  );
}
