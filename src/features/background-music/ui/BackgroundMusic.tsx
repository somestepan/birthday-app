import { useBirthdayStore } from "@/store/birthdayStore";
import { Howl } from "howler";
import { useEffect, useRef } from "react";
import { MUSIC_SRC, MUSIC_VOLUME } from "../config";

/**
 * Headless component that owns the looping background track. It mounts once
 * (in providers) and reacts to the `soundEnabled` preference. Nothing plays
 * until the user opts in, and the Howl instance is disposed on unmount.
 */
export function BackgroundMusic() {
  const soundEnabled = useBirthdayStore((s) => s.soundEnabled);
  const howlRef = useRef<Howl | null>(null);

  useEffect(() => {
    if (!MUSIC_SRC) {
      return;
    }
    const howl = new Howl({
      src: [MUSIC_SRC],
      loop: true,
      volume: MUSIC_VOLUME,
      html5: true,
    });
    howlRef.current = howl;
    return () => {
      howl.unload();
      howlRef.current = null;
    };
  }, []);

  useEffect(() => {
    const howl = howlRef.current;
    if (!howl) {
      return;
    }
    if (soundEnabled) {
      if (!howl.playing()) howl.play();
    } else {
      howl.pause();
    }
  }, [soundEnabled]);

  return null;
}
