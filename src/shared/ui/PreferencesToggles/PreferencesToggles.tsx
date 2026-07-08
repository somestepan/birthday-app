import { cn } from '@/shared/lib/cn';
import { useBirthdayStore } from '@/store/birthdayStore';

export type PreferencesTogglesProps = {
  className?: string;
};

type IconToggleProps = {
  pressed: boolean;
  onClick: () => void;
  label: string;
  children: string;
};

function IconToggle({ pressed, onClick, label, children }: Readonly<IconToggleProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-full text-lg',
        'ring-1 ring-white/15 transition-colors',
        pressed ? 'bg-blush-500/30 text-white' : 'bg-white/5 text-white/60',
      )}
    >
      {children}
    </button>
  );
}

/**
 * Lightweight, always-available controls to mute sound and to disable
 * animations — both required for an accessible, respectful experience.
 */
export function PreferencesToggles({ className }: Readonly<PreferencesTogglesProps>) {
  const soundEnabled = useBirthdayStore((s) => s.soundEnabled);
  const reduceMotion = useBirthdayStore((s) => s.reduceMotion);
  const toggleSound = useBirthdayStore((s) => s.toggleSound);
  const toggleReduceMotion = useBirthdayStore((s) => s.toggleReduceMotion);

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <IconToggle
        pressed={soundEnabled}
        onClick={toggleSound}
        label={soundEnabled ? 'Mute music' : 'Play music'}
      >
        {soundEnabled ? '🔊' : '🔈'}
      </IconToggle>
      <IconToggle
        pressed={!reduceMotion}
        onClick={toggleReduceMotion}
        label={reduceMotion ? 'Enable animations' : 'Reduce animations'}
      >
        {reduceMotion ? '🐢' : '✨'}
      </IconToggle>
    </div>
  );
}
