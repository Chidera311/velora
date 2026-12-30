"use client";

interface Props {
  sizes?: string[];
  selectedSize: string | null;
  onSizeChange: (size: string) => void;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  sizeError?: boolean;
}

export default function ProductOptions({
  sizes,
  selectedSize,
  onSizeChange,
  quantity,
  onQuantityChange,
  sizeError,
}: Props) {
  return (
    <div className="flex flex-col gap-6">
      {sizes && sizes.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">
              {sizes[0].includes("mm") ||
              sizes[0].includes("ml") ||
              sizes[0].includes("2")
                ? "Size / Variant"
                : "Select Size"}
            </p>
            {sizeError && (
              <p className="text-[10px] uppercase tracking-wider text-red-400">
                Please select an option
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => {
              const isActive = s === selectedSize;
              return (
                <button
                  key={s}
                  onClick={() => onSizeChange(s)}
                  className={`min-w-[3rem] rounded-full border px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-all ${
                    isActive
                      ? "border-violet-400 bg-violet-500/20 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                      : sizeError
                      ? "border-red-500/40 text-white/70 hover:border-violet-400"
                      : "border-white/15 text-white/70 hover:border-violet-400 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/60">
          Quantity
        </p>
        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            aria-label="Decrease quantity"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-semibold text-white">
            {quantity}
          </span>
          <button
            onClick={() => onQuantityChange(Math.min(10, quantity + 1))}
            aria-label="Increase quantity"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}