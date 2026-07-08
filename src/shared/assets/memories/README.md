# Memory photos

Drop the gallery photos here (WebP or AVIF recommended for size + quality).

Then wire them up in `src/entities/memory/model/memories.ts`:

```ts
import firstMeeting from '@/shared/assets/memories/first-meeting.webp';

// ...
{
  id: 'first-meeting',
  title: 'How it started',
  caption: '…',
  image: firstMeeting,
  alt: 'Us on the day we met',
}
```

Until a photo is added, each card shows a themed gradient + emoji placeholder.
Keep private photos in the project (or a private JSON) — never pass them through
the URL/query params.
