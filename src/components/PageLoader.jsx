import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function PageLoader({ onFinish }) {
  const loaderRef = useRef(null);
  const textRef = useRef(null);
  const [hidden, setHidden] = useState(false);

  useLayoutEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true); // remove loader from DOM
        if (onFinish) onFinish();
      },
    });

    tl.from(textRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power3.out",
    })
      .to(textRef.current, {
        opacity: 0,
        y: -20,
        delay: 0.6,
        duration: 0.6,
        ease: "power3.in",
      })
      .to(loaderRef.current, {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
      });
  }, [onFinish]);

  if (hidden) return null; // remove loader from DOM

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[10000] bg-slate-950 flex items-center justify-center"
    >
      <h1
        ref={textRef}
        className="text-3xl tracking-widest text-slate-300 font-semibold"
      >
        Loading...
      </h1>
    </div>
  );
}
