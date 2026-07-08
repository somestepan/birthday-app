import { GIFTS, GIFT_REVEAL, type Gift } from "@/entities/gift";
import { usePrefersReducedMotion } from "@/shared/hooks/usePrefersReducedMotion";
import { celebrate } from "@/shared/lib/confetti";
import { Button } from "@/shared/ui";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export type GiftBoxProps = {
  onOpened?: () => void;
};

/**
 * Renders a gift's illustration, gracefully falling back to its emoji if the
 * image is missing or fails to load (e.g. offline / broken remote URL).
 */
function GiftIcon({ gift }: Readonly<{ gift: Gift }>) {
  const [failed, setFailed] = useState(false);

  if (gift.image && !failed) {
    return (
      <img
        src={gift.image}
        alt={gift.alt ?? gift.label}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
      />
    );
  }

  return (
    <span className="text-2xl" aria-hidden="true">
      {gift.emoji}
    </span>
  );
}

/**
 * Tappable gift box that, once opened, fires confetti (unless motion is
 * reduced) and reveals the personal "love coupons".
 */
export function GiftBox({ onOpened }: Readonly<GiftBoxProps>) {
  const [opened, setOpened] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  const open = () => {
    if (opened) return;
    setOpened(true);
    celebrate(reduceMotion);
    onOpened?.();
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      {!opened ? (
        <motion.button
          type="button"
          onClick={open}
          aria-label="Open your secret gift"
          className="flex h-44 w-44 items-center justify-center rounded-3xl bg-gradient-to-br from-blush-500 to-night-700 text-7xl shadow-2xl shadow-blush-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
          whileTap={{ scale: 0.95 }}
        >
          🎁
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            className="w-full"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
          >
            <h2 className="mb-2 text-center font-display text-2xl text-gold-300">
              {GIFT_REVEAL.headline}
            </h2>
            <p className="mb-5 text-center text-sm leading-relaxed text-white/80">
              {GIFT_REVEAL.message}
            </p>

            <ul className="flex flex-col gap-3">
              {GIFTS.map((gift, i) => (
                <motion.li
                  key={gift.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.15 + i * 0.1,
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className="flex items-center gap-3 rounded-2xl bg-night-800 p-4 ring-1 ring-white/10"
                >
                  <GiftIcon gift={gift} />
                  <span>
                    <span className="block font-medium text-white">
                      {gift.label}
                    </span>
                    <span className="block text-sm text-white/70">
                      {gift.detail}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      )}

      {!opened && (
        <Button onClick={open} fullWidth>
          Open the gift
        </Button>
      )}
    </div>
  );
}
