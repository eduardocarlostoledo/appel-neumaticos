import { useEffect, useRef } from "react";
import { observeReveal } from "../reveal.js";

// Fade-up on first scroll into view. Replaces framer-motion's whileInView.
const Reveal = ({ as = "div", delay = 0, style, children, ...rest }) => {
  const Tag = as;
  const ref = useRef(null);

  useEffect(() => observeReveal(ref.current), []);

  const mergedStyle = delay ? { ...style, transitionDelay: `${delay}s` } : style;

  return (
    <Tag ref={ref} data-reveal="" style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
