import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initAnimations, destroyAnimations, scrollToTop } from '../animations.js';

export default function AnimationBridge() {
  const { pathname } = useLocation();

  // Reset scroll before paint so the new page never opens mid-scroll.
  useLayoutEffect(() => {
    scrollToTop();
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/') {
      destroyAnimations();
      // Ensure window is at top after loco teardown.
      scrollToTop();
      return undefined;
    }

    initAnimations().then(() => {
      scrollToTop();
    });
    return () => destroyAnimations();
  }, [pathname]);

  return null;
}
