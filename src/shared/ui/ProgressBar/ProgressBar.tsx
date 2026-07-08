import { usePrefersReducedMotion } from "@/shared/hooks/usePrefersReducedMotion";
import { cn } from "@/shared/lib/cn";
import { motion } from "framer-motion";

export type ProgressBarProps = {
  /** Current step (1-based) of `total`. */
  value: number;
  total: number;
  className?: string;
};

export function ProgressBar({
  value,
  total,
  className,
}: Readonly<ProgressBarProps>) {
  const reduceMotion = usePrefersReducedMotion();
  const clamped = Math.min(Math.max(value, 0), total);
  const percent = total > 0 ? (clamped / total) * 100 : 0;

  return (
    <div
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-white/10",
        className,
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={clamped}
      aria-label={`Step ${clamped} of ${total}`}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-blush-400 to-gold-400"
        initial={false}
        animate={{ width: `${percent}%` }}
        transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
      />
    </div>
  );
}
