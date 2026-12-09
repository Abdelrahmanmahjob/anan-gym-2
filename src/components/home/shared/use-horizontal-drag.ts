"use client";

import { useRef, type PointerEvent } from "react";
import type { Locale } from "@/components/providers/site-preferences";

export function useHorizontalDrag(locale: Locale) {
  const state = useRef<{ id: number; x: number; left: number; dragged: boolean } | null>(null);
  const suppressClick = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if ((event.pointerType === "mouse" && event.button !== 0) || event.currentTarget.scrollWidth <= event.currentTarget.clientWidth) return;
    state.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft, dragged: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const active = state.current;
    if (!active || active.id !== event.pointerId) return;
    const delta = event.clientX - active.x;
    if (Math.abs(delta) > 5) active.dragged = true;
    if (active.dragged) event.currentTarget.scrollLeft = active.left + (locale === "ar" ? delta : -delta);
  }
  function onPointerEnd(event: PointerEvent<HTMLElement>) {
    const active = state.current;
    if (!active || active.id !== event.pointerId) return;
    suppressClick.current = active.dragged;
    state.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }
  function onClickCapture(event: React.MouseEvent<HTMLElement>) {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  }
  return { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onLostPointerCapture: onPointerEnd, onClickCapture };
}
