import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// Scroll animation
const maxScrollAnimRotation = THREE.MathUtils.degToRad(30);
const initialRotationY = Math.PI;

export function createScene(el: HTMLElement) {
  let disposed = false;
  let pmremDisposed = false;

  let skull: THREE.Group | null = null;
  let targetRotation = initialRotationY;
  let animationFrameId = 0;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";

  el.append(renderer.domElement);

  // Scene
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 4);

  // Lighting
  const sun = new THREE.DirectionalLight("#ffffff", 0.5);
  sun.position.set(2, 3, 4);

  const fill = new THREE.HemisphereLight(
    "#ffffff",
    "#181820",
    0.15
  );

  scene.add(sun, fill);

  // Environment / PMREM
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  let envTarget: THREE.WebGLRenderTarget | null = null;
  let fallbackTarget: THREE.WebGLRenderTarget | null = null;

  const disposePMREM = () => {
    if (!pmremDisposed) {
      pmrem.dispose();
      pmremDisposed = true;
    }
  };

  // Procedural studio fallback
  const room = new RoomEnvironment();

  fallbackTarget = pmrem.fromScene(room, 0.04);
  scene.environment = fallbackTarget.texture;
  scene.environmentIntensity = 1.7;

  room.dispose();

  // HDR environment
  const hdrLoader = new RGBELoader();

  hdrLoader.load(
    "/studio.hdr",
    (hdr) => {
      if (disposed) {
        hdr.dispose();
        return;
      }

      const newTarget = pmrem.fromEquirectangular(hdr);
      hdr.dispose();

      fallbackTarget?.dispose();
      fallbackTarget = null;

      envTarget = newTarget;
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 2;

      disposePMREM();
    },
    undefined,
    (error) => {
      if (!disposed) {
        console.error("Failed to load studio HDRI:", error);
      }
    }
  );

  // Post-processing
  const composer = new EffectComposer(renderer);

  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(1, 1),
    0.012,
    0.15,
    0.7
  );

  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // Scroll progress
  const updateScrollRotation = () => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollableHeight > 0
        ? THREE.MathUtils.clamp(
            window.scrollY / scrollableHeight,
            0,
            1
          )
        : 0;

    targetRotation =
      initialRotationY - progress * maxScrollAnimRotation;
  };

  window.addEventListener("scroll", updateScrollRotation, {
    passive: true,
  });

  updateScrollRotation();

  // Render loop
  const animate = () => {
    if (disposed) return;

    animationFrameId = requestAnimationFrame(animate);

    if (skull) {
      // Smoothly interpolate towards scroll target
      skull.rotation.y +=
        (targetRotation - skull.rotation.y) * 0.08;

      // Avoid unnecessary floating-point drift
      if (Math.abs(targetRotation - skull.rotation.y) < 0.00001) {
        skull.rotation.y = targetRotation;
      }
    }

    composer.render();
  };

  animate();

  // Load skull
  const loader = new GLTFLoader();

  loader.load(
    "/chrome_skull.glb",
    (gltf) => {
      if (disposed) {
        gltf.scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();

            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];

            materials.forEach((material) => material.dispose());
          }
        });

        return;
      }

      skull = gltf.scene;

      // Initial orientation
      skull.rotation.set(0, initialRotationY, 0);

      // Center model
      const bounds = new THREE.Box3().setFromObject(skull);
      const center = bounds.getCenter(new THREE.Vector3());

      skull.position.sub(center);

      // Scale model
      const size = bounds.getSize(new THREE.Vector3());
      const maxDimension = Math.max(size.x, size.y, size.z);

      if (maxDimension > 0) {
        skull.scale.setScalar(2.5 / maxDimension);
      }

      // Chrome / liquid mercury material
      skull.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => {
          if (material instanceof THREE.MeshStandardMaterial) {
            material.color.set("#696969");
            material.metalness = 1.0;
            material.roughness = 0.0;
            material.envMapIntensity = 3.0;

            if (material instanceof THREE.MeshPhysicalMaterial) {
              material.clearcoat = 1.0;
              material.clearcoatRoughness = 0.0;
            }

            material.needsUpdate = true;
          }
        });
      });

      scene.add(skull);
    },
    undefined,
    (error) => {
      if (!disposed) {
        console.error("Failed to load chrome_skull.glb:", error);
      }
    }
  );

  // Resize
  const resize = new ResizeObserver(() => {
    const width = el.clientWidth;
    const height = el.clientHeight;

    if (!width || !height || disposed) return;

    renderer.setSize(width, height, false);
    composer.setSize(width, height);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });

  resize.observe(el);

  if (el.clientWidth && el.clientHeight) {
    renderer.setSize(el.clientWidth, el.clientHeight, false);
    composer.setSize(el.clientWidth, el.clientHeight);

    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  }

  // Cleanup
  return () => {
    disposed = true;

    cancelAnimationFrame(animationFrameId);

    window.removeEventListener("scroll", updateScrollRotation);

    resize.disconnect();

    if (skull) {
      scene.remove(skull);

      skull.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      skull = null;
    }

    scene.environment = null;

    envTarget?.dispose();
    fallbackTarget?.dispose();

    envTarget = null;
    fallbackTarget = null;

    disposePMREM();

    composer.dispose();
    renderer.dispose();

    renderer.domElement.remove();
  };
}
