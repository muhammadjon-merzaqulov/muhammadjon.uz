"use client";

import React, { useCallback, useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "article" | "section";
  children: React.ReactNode;
}

export function SpotlightCard({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    },
    []
  );

  return (
    <Tag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`bento-card bento-spotlight ${className}`.trim()}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
