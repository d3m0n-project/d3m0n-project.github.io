import { useEffect, useRef } from "react";
import { createScene } from "./three/skull_scene";

export default function ThreeScene() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => createScene(box.current!), []);
	return <div ref={box} role="img" aria-label="d3m0n rendered visual" className="skull_visual" />;
}
