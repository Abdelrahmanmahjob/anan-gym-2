"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type DragHandlers = Readonly<{
  onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onLostPointerCapture: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onClickCapture: (event: ReactMouseEvent<HTMLDivElement>) => void;
}>;

type RtlScrollType = "negative" | "reverse" | "default";
let cachedRtlScrollType: RtlScrollType | undefined;

function getRtlScrollType(): RtlScrollType {
  if (cachedRtlScrollType) return cachedRtlScrollType;

  const outer = document.createElement("div");
  const inner = document.createElement("div");
  outer.dir = "rtl";
  outer.style.cssText =
    "position:absolute;inset:-9999px auto auto -9999px;width:4px;height:1px;overflow:scroll;";
  inner.style.width = "8px";
  inner.style.height = "1px";
  outer.append(inner);
  document.body.append(outer);

  if (outer.scrollLeft > 0) {
    cachedRtlScrollType = "default";
  } else {
    outer.scrollLeft = 1;
    cachedRtlScrollType = outer.scrollLeft === 0 ? "negative" : "reverse";
  }
  outer.remove();
  return cachedRtlScrollType;
}

function getInlineScrollPosition(element: HTMLDivElement, isRtl: boolean) {
  if (!isRtl) return element.scrollLeft;
  const maxScroll = element.scrollWidth - element.clientWidth;
  switch (getRtlScrollType()) {
    case "negative":
      return -element.scrollLeft;
    case "default":
      return maxScroll - element.scrollLeft;
    case "reverse":
      return element.scrollLeft;
  }
}

function setInlineScrollPosition(
  element: HTMLDivElement,
  position: number,
  isRtl: boolean,
  behavior: ScrollBehavior = "auto",
) {
  const maxScroll = element.scrollWidth - element.clientWidth;
  const clamped = Math.max(0, Math.min(maxScroll, position));
  let rawScrollLeft = clamped;
  if (!isRtl) {
    rawScrollLeft = clamped;
  } else {
    switch (getRtlScrollType()) {
      case "negative":
        rawScrollLeft = -clamped;
        break;
      case "default":
        rawScrollLeft = maxScroll - clamped;
        break;
      case "reverse":
        rawScrollLeft = clamped;
        break;
    }
  }

  if (behavior === "smooth")
    element.scrollTo({ left: rawScrollLeft, behavior });
  else element.scrollLeft = rawScrollLeft;
}

export function scrollToInlineStart(
  viewport: HTMLDivElement,
  target: HTMLElement,
  isRtl: boolean,
  behavior: ScrollBehavior = "auto",
) {
  const viewportRect = viewport.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const padding =
    Number.parseFloat(getComputedStyle(viewport).scrollPaddingInlineStart) || 0;
  const offset = isRtl
    ? viewportRect.right - targetRect.right - padding
    : targetRect.left - viewportRect.left - padding;

  setInlineScrollPosition(
    viewport,
    getInlineScrollPosition(viewport, isRtl) + offset,
    isRtl,
    behavior,
  );
}

export function useHorizontalDrag(
  isRtl: boolean,
  options: { allowLinkDrag?: boolean; allowButtonDrag?: boolean } = {},
) {
  const activePointer = useRef<{
    id: number;
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);
  const cancelNextClick = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const stopDragging = useCallback((pointerId?: number) => {
    if (pointerId !== undefined && activePointer.current?.id !== pointerId)
      return;
    if (!activePointer.current) return;
    activePointer.current = null;
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const stopOnWindowBlur = () => stopDragging();
    window.addEventListener("blur", stopOnWindowBlur);
    return () => window.removeEventListener("blur", stopOnWindowBlur);
  }, [stopDragging]);

  const dragHandlers: DragHandlers = {
    onPointerDown(event) {
      if (
        !event.isPrimary ||
        (event.pointerType === "mouse" && event.button !== 0)
      )
        return;
      cancelNextClick.current = false;
      const targetElement =
        event.target instanceof Element ? event.target : null;
      const isDraggableLink = Boolean(
        options.allowLinkDrag && targetElement?.closest("a[data-drag-link]"),
      );
      const draggableButton = options.allowButtonDrag
        ? targetElement?.closest("button")
        : null;
      if (targetElement) {
        const interactive = targetElement.closest(
          "button, a, input, textarea, select, [data-no-drag]",
        );
        if (interactive && !isDraggableLink && !draggableButton) return;
      }

      activePointer.current = {
        id: event.pointerId,
        startX: event.clientX,
        startScroll: getInlineScrollPosition(event.currentTarget, isRtl),
        moved: false,
      };
      if (event.pointerType === "mouse" && !isDraggableLink && !draggableButton)
        event.preventDefault();
      const captureTarget =
        draggableButton ??
        (isDraggableLink && targetElement
          ? targetElement
          : event.currentTarget);
      captureTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    },
    onPointerMove(event) {
      const pointer = activePointer.current;
      if (!pointer || pointer.id !== event.pointerId) return;

      const totalDeltaX = event.clientX - pointer.startX;
      if (!pointer.moved && Math.abs(totalDeltaX) < 8) return;
      pointer.moved = true;
      // Inline progression follows the reading direction: moving right advances
      // an RTL carousel, while moving left advances an LTR carousel. Browser
      // scrollLeft differences are handled by the normalization helpers below.
      const inlineScroll =
        pointer.startScroll + (isRtl ? totalDeltaX : -totalDeltaX);
      event.preventDefault();

      // The browser-specific scrollLeft model is normalized only at this boundary.
      setInlineScrollPosition(event.currentTarget, inlineScroll, isRtl);
    },
    onPointerUp(event) {
      if (
        activePointer.current?.id === event.pointerId &&
        activePointer.current.moved
      )
        cancelNextClick.current = true;
      stopDragging(event.pointerId);
    },
    onPointerCancel(event) {
      stopDragging(event.pointerId);
    },
    onLostPointerCapture(event) {
      stopDragging(event.pointerId);
    },
    onClickCapture(event) {
      if (!cancelNextClick.current) return;
      cancelNextClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };

  return { dragHandlers, isDragging } as const;
}
