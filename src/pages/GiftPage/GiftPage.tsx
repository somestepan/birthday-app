import { useNavigate } from 'react-router-dom';
import { GiftBox } from '@/features/gift-box';
import { Button, Screen } from '@/shared/ui';
import { ROUTES } from '@/shared/config/routes';
import { useBirthdayStore } from '@/store/birthdayStore';

export function GiftPage() {
  const navigate = useNavigate();
  const reset = useBirthdayStore((s) => s.reset);

  const replay = () => {
    reset();
    navigate(ROUTES.welcome);
  };

  return (
    <Screen center className="items-center text-center">
      <header className="pb-2">
        <h1 className="font-display text-3xl text-gold-300">The finale</h1>
        <p className="text-sm text-white/70">You made it to the end 💝</p>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center">
        <GiftBox />
      </div>

      <Button variant="ghost" className="mt-4" onClick={replay}>
        Replay the journey
      </Button>
    </Screen>
  );
}
