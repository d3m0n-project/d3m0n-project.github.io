import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export function createScene(el: HTMLElement) {
  let disposed = false;
  let pmremDisposed = false;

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

  el.append(renderer.domElement);

  // Scene
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 4);

  // Lighting
  // Keep direct lighting subtle.
  // Most of the appearance should come from environment reflections.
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
  // Provides reflections even before the HDRI finishes loading.
  const room = new RoomEnvironment();

  fallbackTarget = pmrem.fromScene(room, 0.04);

  scene.environment = fallbackTarget.texture;
  scene.environmentIntensity = 1.7;

  room.dispose();

  // Load high-quality studio HDRI
  const hdrLoader = new RGBELoader();

  hdrLoader.load(
    "/studio.hdr",
    (hdr) => {
      if (disposed) {
        hdr.dispose();
        return;
      }

      // Generate prefiltered environment reflections
      const newTarget = pmrem.fromEquirectangular(hdr);

      hdr.dispose();

      // Replace fallback environment
      fallbackTarget?.dispose();
      fallbackTarget = null;

      envTarget = newTarget;

      scene.environment = envTarget.texture;
      scene.environmentIntensity = 2;

      disposePMREM();

      draw();
    },
    undefined,
    (error) => {
      if (!disposed) {
        console.error(
          "Failed to load studio HDRI:",
          error
        );
      }
    }
  );

  // Post-processing
  const composer = new EffectComposer(renderer);

  composer.addPass(
    new RenderPass(scene, camera)
  );

  // Subtle highlight bloom
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(1, 1),
    0.012, // Strength
    0.15, // Radius
    0.7  // Threshold
  );

  composer.addPass(bloomPass);

  composer.addPass(new OutputPass());

  // Skull model
  let skull: THREE.Group | null = null;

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

      // Face the camera
      skull.rotation.set(0, Math.PI, 0);

      // Center the model
      const bounds = new THREE.Box3().setFromObject(skull);
      const center = bounds.getCenter(new THREE.Vector3());

      skull.position.sub(center);

      // Scale to fit
      const size = bounds.getSize(new THREE.Vector3());
      const maxDimension = Math.max(size.x, size.y, size.z);

      if (maxDimension > 0) {
        skull.scale.setScalar(2.5 / maxDimension);
      }

      // Liquid mercury / polished chrome
      skull.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => {
          if (material instanceof THREE.MeshStandardMaterial) {

            // Silver metallic base
            material.color.set("#696969");

            // Full metallic reflection
            material.metalness = 1.0;

            // Slightly softened mirror reflections
            material.roughness = 0.0;

            // Environment reflection intensity
            material.envMapIntensity = 3.0;

            // Physical clearcoat
            if (material instanceof THREE.MeshPhysicalMaterial) {
            	material.reflectivity = 1.0;
							material.clearcoat = 1.0;
              material.clearcoatRoughness = 0.0;
						}


            material.needsUpdate = true;
          }
        });
      });

      scene.add(skull);

      draw();
    },
    undefined,
    (error) => {
      if (!disposed) {
        console.error(
          "Failed to load chrome_skull.glb:",
          error
        );
      }
    }
  );

  // Render
  const draw = () => {
    if (disposed) return;

    composer.render();
  };

  // Resize
  const resize = new ResizeObserver(() => {
    const width = el.clientWidth;
    const height = el.clientHeight;

    if (!width || !height || disposed) return;

    renderer.setSize(width, height, false);
    composer.setSize(width, height);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    draw();
  });

  resize.observe(el);

  // Initial size
	if (el.clientWidth && el.clientHeight) {
		// Make canvas fill its parent container
		renderer.domElement.style.width = "100%";
		renderer.domElement.style.height = "100%";
		renderer.domElement.style.display = "block";
    composer.setSize(el.clientWidth, el.clientHeight);

    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();

    draw();
  }

  // Cleanup
  return () => {
    disposed = true;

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
