import { useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Keyboard, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import { MEMORIES, MemoryCard } from '@/entities/memory';
import { useBirthdayStore } from '@/store/birthdayStore';

/**
 * Swipeable, stories-style gallery. Each viewed card is recorded in the store
 * so progress (and the "opened all memories" hint) persists. Keyboard arrows
 * are enabled for accessibility on larger screens.
 */
export function MemorySlider() {
  const openMemory = useBirthdayStore((s) => s.openMemory);

  const markOpened = useCallback(
    (slideIndex: number) => {
      const memory = MEMORIES[slideIndex];
      if (memory) openMemory(memory.id);
    },
    [openMemory],
  );

  return (
    <Swiper
      effect="cards"
      grabCursor
      keyboard={{ enabled: true }}
      pagination={{ clickable: true }}
      modules={[EffectCards, Pagination, Keyboard]}
      onSwiper={(swiper) => markOpened(swiper.activeIndex)}
      onSlideChange={(swiper) => markOpened(swiper.activeIndex)}
      className="w-full max-w-[20rem]"
      a11y={{ enabled: true }}
    >
      {MEMORIES.map((memory) => (
        <SwiperSlide key={memory.id} className="rounded-3xl">
          <MemoryCard memory={memory} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
