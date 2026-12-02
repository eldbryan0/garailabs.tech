import { useEffect, useMemo, useRef } from 'react';

export interface StatementPart {
  text: string;
  strong?: boolean;
}

interface ScrollTypewriterStatementProps {
  parts: StatementPart[];
  projectKey: string;
}

interface IndexedChar {
  char: string;
  globalIndex: number;
}

interface WordToken {
  strong: boolean;
  isSpace: boolean;
  chars: IndexedChar[];
}

/**
 * Scroll-scrubbed reversible typewriter statement:
 * - Scrolling DOWN spells characters smoothly left-to-right with an active blinking cursor.
 * - Scrolling UP erases characters in exact reverse.
 * - Zero layout shift (CLS = 0): every character occupies its real typographic box while
 *   untyped characters remain invisible until scrubbed into view.
 */
export function ScrollTypewriterStatement({
  parts,
  projectKey,
}: ScrollTypewriterStatementProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const { tokens, totalChars, fullText } = useMemo(() => {
    const out: WordToken[] = [];
    let idx = 0;

    for (const part of parts) {
      // Split into alternating non-space words and whitespace runs so browser word wrapping never splits mid-word
      const chunks = part.text.split(/(\s+)/);
      for (const chunk of chunks) {
        if (!chunk) continue;
        const isSpace = /^\s+$/.test(chunk);
        const chars: IndexedChar[] = [];
        for (const ch of Array.from(chunk)) {
          chars.push({ char: ch, globalIndex: idx++ });
        }
        out.push({
          strong: Boolean(part.strong),
          isSpace,
          chars,
        });
      }
    }

    return {
      tokens: out,
      totalChars: idx,
      fullText: parts.map((p) => p.text).join(''),
    };
  }, [parts]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || totalChars === 0) return;

    const spans = charRefs.current;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      for (let i = 0; i < totalChars; i++) {
        const el = spans[i];
        if (el) {
          el.style.opacity = '1';
          el.removeAttribute('data-caret');
        }
      }
      return;
    }

    let lastVisible = -1;
    let lastCaretIdx = -1;

    const applyCount = (visibleCount: number) => {
      const clamped = Math.max(0, Math.min(totalChars, visibleCount));

      if (lastVisible === -1) {
        for (let i = 0; i < totalChars; i++) {
          const el = spans[i];
          if (el) {
            el.style.opacity = i < clamped ? '1' : '0';
            el.removeAttribute('data-caret');
          }
        }
      } else if (clamped > lastVisible) {
        for (let i = lastVisible; i < clamped; i++) {
          const el = spans[i];
          if (el) el.style.opacity = '1';
        }
      } else if (clamped < lastVisible) {
        for (let i = clamped; i < lastVisible; i++) {
          const el = spans[i];
          if (el) el.style.opacity = '0';
        }
      }

      const nextCaretIdx = clamped > 0 && clamped < totalChars ? clamped - 1 : -1;
      if (lastCaretIdx !== nextCaretIdx) {
        if (lastCaretIdx >= 0 && spans[lastCaretIdx]) {
          spans[lastCaretIdx]!.removeAttribute('data-caret');
        }
        if (nextCaretIdx >= 0 && spans[nextCaretIdx]) {
          spans[nextCaretIdx]!.setAttribute('data-caret', 'true');
        }
        lastCaretIdx = nextCaretIdx;
      }

      lastVisible = clamped;
      container.setAttribute('data-typed-count', String(clamped));
      container.setAttribute('data-total-chars', String(totalChars));
    };

    const updateFromScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 720;
      // Start typing as the block enters the lower viewport (90% vh)
      // Complete 100% of characters by the time it reaches the comfortable center reading zone (34% vh)
      const startY = vh * 0.9;
      const endY = vh * 0.34;
      const progress = Math.max(0, Math.min(1, (startY - rect.top) / Math.max(1, startY - endY)));
      const nextCount = Math.round(progress * totalChars);
      applyCount(nextCount);
    };

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateFromScroll();
        });
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [projectKey, totalChars]);

  return (
    <div
      ref={containerRef}
      data-typewriter-statement="true"
      className="relative z-10 mx-auto max-w-[1040px]"
    >
      <p
        aria-label={fullText}
        className="font-medium leading-[1.34] tracking-[-0.028em] text-[#737373]"
        style={{ fontSize: 'clamp(1.45rem, 2.55vw, 2.5rem)' }}
      >
        {tokens.map((token, tokenIdx) => (
          <span
            key={tokenIdx}
            aria-hidden="true"
            className={`${token.strong ? 'font-semibold text-[#0f0f0e]' : ''} ${
              token.isSpace ? '' : 'inline-block whitespace-nowrap'
            }`}
          >
            {token.chars.map((c) => (
              <span
                key={c.globalIndex}
                ref={(el) => {
                  charRefs.current[c.globalIndex] = el;
                }}
                className="tw-char"
              >
                {c.char}
              </span>
            ))}
          </span>
        ))}
      </p>
    </div>
  );
}
