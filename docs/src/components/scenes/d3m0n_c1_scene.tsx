import { useEffect, useRef } from "react";
import { createD3m0nC1Scene } from "./three/d3m0n_c1_scene";

export default function D3m0nC1Scene() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => createD3m0nC1Scene(box.current!), []);
	return <div ref={box} role="img" aria-label="d3m0n rendered visual" className="device_visual d3m0n_c1" />;
}
