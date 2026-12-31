import { useEffect, useRef } from "react";
import { createSkullScene } from "./three/skull_scene";

export default function SkullScene() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => createSkullScene(box.current!), []);
	return <div ref={box} role="img" aria-label="d3m0n rendered visual" className="skull_visual" />;
}
