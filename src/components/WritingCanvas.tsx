import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Eraser, Eye, EyeOff, Play, RotateCcw, Sparkles, Volume2, CheckCircle2 } from 'lucide-react';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

interface Point {
  x: number;
  y: number;
}

interface WritingCanvasProps {
  char: string;
  audioText?: string;
  romaji?: string;
  strokes?: string[];
  strokeCount?: number;
  onScored?: (score: number) => void;
  size?: number;
}

function getPathStartPoint(d: string): { x: number; y: number } {
  const m = d.match(/M\s*([\d.]+)[,\s]+([\d.]+)/);
  if (!m) return { x: 50, y: 50 };
  return { x: parseFloat(m[1]), y: parseFloat(m[2]) };
}

export const WritingCanvas: React.FC<WritingCanvasProps> = ({
  char,
  audioText,
  romaji,
  strokes,
  strokeCount,
  onScored,
  size = 256,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [strokeList, setStrokeList] = useState<Point[][]>([]);
  const currentStrokeRef = useRef<Point[]>([]);
  const [showGhost, setShowGhost] = useState(true);
  const [animKey, setAnimKey] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [result, setResult] = useState<{ score: number; verdict: string; good: boolean } | null>(null);

  const redraw = useCallback((allStrokes: Point[][]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1B2A4A';
    ctx.lineWidth = Math.max(9, Math.round(size * 0.048));

    allStrokes.forEach((pts) => {
      if (pts.length === 0) return;
      ctx.beginPath();
      if (pts.length === 1) {
        ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fillStyle = '#1B2A4A';
        ctx.fill();
        return;
      }
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    });
    ctx.restore();
  }, [size]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    redraw(strokeList);
  }, [size, strokeList, redraw]);

  // Reset when target char changes
  useEffect(() => {
    setStrokeList([]);
    setResult(null);
    setIsAnimating(false);
  }, [char]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * size,
      y: ((e.clientY - rect.top) / rect.height) * size,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    setResult(null);
    const pt = getLocalPoint(e);
    currentStrokeRef.current = [pt];
    redraw([...strokeList, currentStrokeRef.current]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const pt = getLocalPoint(e);
    currentStrokeRef.current = [...currentStrokeRef.current, pt];
    redraw([...strokeList, currentStrokeRef.current]);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (currentStrokeRef.current.length > 0) {
      const next = [...strokeList, currentStrokeRef.current];
      setStrokeList(next);
      currentStrokeRef.current = [];
      playSfx('tap');
    }
  };

  const handleUndo = () => {
    if (!strokeList.length) return;
    setStrokeList((prev) => prev.slice(0, -1));
    setResult(null);
    playSfx('tap');
  };

  const handleClear = () => {
    setStrokeList([]);
    currentStrokeRef.current = [];
    setResult(null);
    playSfx('tap');
  };

  const handleAnimateStrokes = () => {
    setAnimKey((k) => k + 1);
    setIsAnimating(true);
    speakJapanese(audioText || char, { rate: 0.78 });
    const duration = Math.max(1200, (strokes?.length || 2) * 800 + 400);
    window.setTimeout(() => setIsAnimating(false), duration);
  };

  const evaluateWriting = () => {
    if (strokeList.length === 0) {
      setResult({ score: 0, verdict: 'Tulis dulu karakter di kotak dengan jarimu atau mouse ya!', good: false });
      playSfx('wrong');
      return;
    }

    const N = 96;
    const refCanvas = document.createElement('canvas');
    refCanvas.width = N;
    refCanvas.height = N;
    const refCtx = refCanvas.getContext('2d');

    const userCanvas = document.createElement('canvas');
    userCanvas.width = N;
    userCanvas.height = N;
    const userCtx = userCanvas.getContext('2d');

    if (!refCtx || !userCtx) return;

    // Render target character
    refCtx.clearRect(0, 0, N, N);
    refCtx.fillStyle = '#000';
    refCtx.textAlign = 'center';
    refCtx.textBaseline = 'middle';
    const fontScale = char.length > 1 ? 0.56 : 0.78;
    refCtx.font = `600 ${Math.round(N * fontScale)}px "Klee One", "M PLUS Rounded 1c", "Yu Gothic", sans-serif`;
    refCtx.fillText(char, N / 2, N / 2 + 2);

    // Render user strokes
    userCtx.clearRect(0, 0, N, N);
    userCtx.strokeStyle = '#000';
    userCtx.fillStyle = '#000';
    userCtx.lineCap = 'round';
    userCtx.lineJoin = 'round';
    userCtx.lineWidth = Math.max(6, Math.round(N * 0.085));
    const scale = N / size;
    strokeList.forEach((pts) => {
      if (pts.length === 0) return;
      userCtx.beginPath();
      if (pts.length === 1) {
        userCtx.arc(pts[0].x * scale, pts[0].y * scale, userCtx.lineWidth / 2, 0, Math.PI * 2);
        userCtx.fill();
        return;
      }
      userCtx.moveTo(pts[0].x * scale, pts[0].y * scale);
      for (let i = 1; i < pts.length; i++) {
        userCtx.lineTo(pts[i].x * scale, pts[i].y * scale);
      }
      userCtx.stroke();
    });

    const refData = refCtx.getImageData(0, 0, N, N).data;
    const userData = userCtx.getImageData(0, 0, N, N).data;

    const isFilled = (data: Uint8ClampedArray, x: number, y: number) => {
      if (x < 0 || y < 0 || x >= N || y >= N) return false;
      return data[(y * N + x) * 4 + 3] > 60;
    };

    const hasNeighbor = (data: Uint8ClampedArray, x: number, y: number, r: number) => {
      for (let dy = -r; dy <= r; dy += 2) {
        for (let dx = -r; dx <= r; dx += 2) {
          if (isFilled(data, x + dx, y + dy)) return true;
        }
      }
      return false;
    };

    let refTotal = 0;
    let refHit = 0;
    let userTotal = 0;
    let userHit = 0;

    for (let y = 0; y < N; y += 2) {
      for (let x = 0; x < N; x += 2) {
        const rOn = isFilled(refData, x, y);
        const uOn = isFilled(userData, x, y);
        if (rOn) {
          refTotal++;
          if (hasNeighbor(userData, x, y, 6)) refHit++;
        }
        if (uOn) {
          userTotal++;
          if (hasNeighbor(refData, x, y, 6)) userHit++;
        }
      }
    }

    const coverage = refTotal > 0 ? refHit / refTotal : 0;
    const precision = userTotal > 0 ? userHit / userTotal : 0;
    const raw = (coverage * 0.62 + precision * 0.38) * 100;
    const score = Math.min(99, Math.max(15, Math.round(raw * 1.12)));

    let verdict = 'Terus coba ya! Ikuti bayangan huruf di belakang.';
    let good = false;
    if (score >= 82) {
      verdict = '素晴らしい！(Subarashii!) Goresanmu rapi sekali!';
      good = true;
      playSfx('correct');
    } else if (score >= 60) {
      verdict = '上手！(Jouzu!) Sudah sangat bagus, makin mantap!';
      good = true;
      playSfx('correct');
    } else {
      verdict = 'もう少し！(Mou sukoshi!) Sedikit lagi, coba perbesar tarikanmu.';
      playSfx('wrong');
    }

    setResult({ score, verdict, good });
    onScored?.(score);
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Writing Grid Box */}
      <div
        className="relative rounded-2xl border-2 border-[#D9CDBE] genkoyoshi-bg shadow-inner overflow-hidden select-none"
        style={{ width: size, height: size }}
      >
        {/* Dashed cross guide */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
          <line x1="50" y1="0" x2="50" y2="100" stroke="#E03E52" strokeOpacity="0.22" strokeDasharray="3 3" strokeWidth="0.6" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#E03E52" strokeOpacity="0.22" strokeDasharray="3 3" strokeWidth="0.6" />
        </svg>

        {/* Ghost Character Underlay */}
        {showGhost && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none font-brush text-[#1B2A4A]/16 leading-none"
            style={{ fontSize: char.length > 1 ? size * 0.56 : size * 0.76 }}
          >
            {char}
          </div>
        )}

        {/* Animated Stroke Order Overlay */}
        {strokes && strokes.length > 0 && (isAnimating || (showGhost && strokeList.length === 0)) && (
          <svg
            key={animKey}
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
          >
            {strokes.map((d, i) => {
              const start = getPathStartPoint(d);
              return (
                <g key={i}>
                  {isAnimating && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#E03E52"
                      strokeWidth="5.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="stroke-anim"
                      style={{ animationDelay: `${i * 0.75}s`, animationDuration: '0.8s' }}
                    />
                  )}
                  <circle cx={start.x} cy={start.y} r="4.8" fill="#E03E52" opacity={isAnimating ? 1 : 0.78} />
                  <text
                    x={start.x}
                    y={start.y + 1.8}
                    fontSize="5.4"
                    fontWeight="800"
                    fill="#FFFFFF"
                    textAnchor="middle"
                  >
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {/* Fallback stroke count badge when SVG path not detailed */}
        {strokeCount && (!strokes || strokes.length === 0) && (
          <div className="absolute top-2 right-2 bg-[#FCE7EA] text-[#E03E52] text-[11px] font-bold px-2 py-0.5 rounded-full pointer-events-none">
            {strokeCount} goresan
          </div>
        )}

        {/* Interactive Drawing Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
          style={{ width: size, height: size }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={`Kanvas latihan menulis ${char}`}
        />
      </div>

      {/* Canvas Tools Row */}
      <div className="flex flex-wrap items-center justify-center gap-2 w-full">
        <button
          type="button"
          onClick={() => speakJapanese(audioText || char, { rate: 0.75 })}
          className="btn-washi px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
        >
          <Volume2 className="w-3.5 h-3.5 text-[#E03E52]" />
          Dengar {romaji ? `(${romaji})` : ''}
        </button>

        {strokes && strokes.length > 0 && (
          <button
            type="button"
            onClick={handleAnimateStrokes}
            className="btn-washi px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 text-[#2E6FBF]" />
            Urutan
          </button>
        )}

        <button
          type="button"
          onClick={() => setShowGhost((g) => !g)}
          className="btn-washi px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
          title="Tampilkan/sembunyikan panduan"
        >
          {showGhost ? <Eye className="w-3.5 h-3.5 text-[#28966A]" /> : <EyeOff className="w-3.5 h-3.5 text-[#5A6478]" />}
          Panduan
        </button>

        <button
          type="button"
          onClick={handleUndo}
          className="btn-washi p-1.5 rounded-xl"
          title="Batalkan goresan terakhir"
        >
          <RotateCcw className="w-4 h-4 text-[#5A6478]" />
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="btn-washi p-1.5 rounded-xl"
          title="Hapus semua"
        >
          <Eraser className="w-4 h-4 text-[#E03E52]" />
        </button>
      </div>

      {/* Primary Check Button */}
      <button
        type="button"
        onClick={evaluateWriting}
        className="btn-beni w-full max-w-[260px] py-2.5 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4" />
        Cek Tulisan
      </button>

      {/* Score Result */}
      {result && (
        <div
          className={`w-full rounded-2xl p-3 border text-center transition-all ${
            result.good
              ? 'bg-[#EAF8F1] border-[#28966A]/40 text-[#1E7150]'
              : 'bg-[#FFF3E0] border-[#F2A52C]/50 text-[#8A5600]'
          }`}
        >
          <div className="flex items-center justify-center gap-2 font-extrabold text-base">
            {result.good && <CheckCircle2 className="w-5 h-5 text-[#28966A]" />}
            <span>Skor: {result.score}%</span>
          </div>
          <p className="text-xs font-medium mt-1">{result.verdict}</p>
        </div>
      )}
    </div>
  );
};
