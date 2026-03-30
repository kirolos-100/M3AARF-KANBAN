'use client';

import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache, { EmotionCache } from '@emotion/cache';
import { useServerInsertedHTML } from 'next/navigation';

// Extend EmotionCache to include our inserted array
interface CustomEmotionCache extends EmotionCache {
  _inserted: string[];
}

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  // Create cache only once
  const cache = React.useMemo<CustomEmotionCache>(() => {
    const cache = createCache({ key: 'mui', prepend: true }) as CustomEmotionCache;
    cache.compat = true;

    // Array to track inserted styles
    cache._inserted = [];

    // Save the original insert function
    const originalInsert = cache.insert;

    // Wrap insert to track new serialized styles
    cache.insert = (...args: Parameters<typeof originalInsert>) => {
      const serialized = args[1];
      if (!cache.inserted[serialized.name]) {
        cache._inserted.push(serialized.name);
      }
      return originalInsert(...args);
    };

    return cache;
  }, []);

  // Inject styles on server render
  useServerInsertedHTML(() => {
    return (
      <style
        data-emotion={`mui ${cache._inserted.join(' ')}`}
        dangerouslySetInnerHTML={{
          __html: Object.values(cache.inserted).join(' '),
        }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}