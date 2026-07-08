import { MemorySlider } from '@/features/memory-slider';
import { Button, Screen } from '@/shared/ui';
import { useJourney } from '@/shared/hooks/useJourney';

export function MemoriesPage() {
  const { goNext } = useJourney();

  return (
    <Screen>
      <header className="pb-4">
        <h1 className="font-display text-3xl text-gold-300">Our stories</h1>
        <p className="text-sm text-white/70">Swipe through a few favourites.</p>
      </header>

      <div className="flex flex-1 items-center justify-center">
        <MemorySlider />
      </div>

      <Button className="mt-6" fullWidth onClick={goNext}>
        Continue
      </Button>
    </Screen>
  );
}
