import { useSpring, animated } from "@react-spring/web";
import { useInView } from "react-intersection-observer";

import { TStep } from "./types";
import "./Step.scss";

export const Step = (props: TStep) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });

  const springProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView
      ? "translateX(0)"
      : `translateX(${props.reverse ? "-30px" : "30px"})`,
  });

  return (
    <aside className={`step ${props.reverse && "reverse"}`}>
      <div className={`stepIcon ${props.reverse && "reverse"}`}>
        <span>{props.icon}</span>
      </div>
      <div className="stepDescription">
        <animated.p ref={ref} style={springProps}>
          {props.description}
        </animated.p>
      </div>
    </aside>
  );
};
