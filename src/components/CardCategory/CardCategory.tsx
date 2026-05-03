import { useSpring, animated } from "@react-spring/web";
import { useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";

import { GoArrowRight } from "react-icons/go";

import { TCardCategory } from "./types";
import "./CardCategory.scss";

export const CardCategory = (props: TCardCategory) => {
  const navigate = useNavigate();

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });

  const springProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateX(0)" : "translateX(-30px)",
  });

  return (
    <animated.aside ref={ref} style={springProps} className="category">
      <img src={props.image} alt={props.name} />
      <div onClick={() => navigate(`/products#${props.navigation}`)}>
        <h2>{props.name}</h2>
        <GoArrowRight />
      </div>
    </animated.aside>
  );
};
