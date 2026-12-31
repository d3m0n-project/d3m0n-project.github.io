import * as THREE from "three";

import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export function createD3m0nC1Scene(el: HTMLElement) {
  let disposed = false;
  let animationFrame = 0;

  // --------------------------------------------------
  // Renderer
  // --------------------------------------------------

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "none";

  el.appendChild(renderer.domElement);

  // --------------------------------------------------
  // Scene
  // --------------------------------------------------

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 10000);
  camera.position.set(150, 150, 150);
	camera.lookAt(0, 0, 0);

  // --------------------------------------------------
  // Lighting
  // --------------------------------------------------

  const ambient = new THREE.HemisphereLight("#ffffff", "#343943", 2);

  const keyLight = new THREE.DirectionalLight("#ffffff", 3);
  keyLight.position.set(4, 6, 5);

  const fillLight = new THREE.DirectionalLight("#b9d5ff", 1.5);
  fillLight.position.set(-5, 2, -3);

  const rimLight = new THREE.DirectionalLight("#ffffff", 2);
  rimLight.position.set(0, 4, -5);

  scene.add(ambient, keyLight, fillLight, rimLight);

  // --------------------------------------------------
  // Orbit controls
  // --------------------------------------------------

  const controls = new OrbitControls(camera, renderer.domElement);

  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableRotate = false;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.rotateSpeed = 0.7;

  controls.target.set(0, 0, 0);

  // --------------------------------------------------
  // Assembly
  // --------------------------------------------------

  const assembly = new THREE.Group();
  scene.add(assembly);

  const objLoader = new OBJLoader();
  const gltfLoader = new GLTFLoader();

  const parts: Record<string, THREE.Group> = {};

  // --------------------------------------------------
  // Blender transforms
  // --------------------------------------------------

  const blenderToThree = new THREE.Matrix4().makeRotationX(-Math.PI / 2);

  const threeToBlender = blenderToThree.clone().invert();

  type Vector3Tuple = [number, number, number];

  type BlenderTransform = {
    position: Vector3Tuple;
    rotation: Vector3Tuple;
    scale: Vector3Tuple;

    start_anim_state?: {
      position: Vector3Tuple;
      rotation: Vector3Tuple;
      scale: Vector3Tuple;
      time?: number;
    };
  };

  const blenderTransforms: Record<string, BlenderTransform> = {
    battery: {
      start_anim_state: {
        position: [100, 0, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [57.839748, -50.538101, 4.562113],
      rotation: [90, -90, 0],
      scale: [1, 0.8, 1],
    },

    case: {
      start_anim_state: {
        position: [0, 0, -100],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [0, 0, 0],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    pwr_btn: {
      start_anim_state: {
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        time: 200,
      },
      position: [70, -27, 5],
      rotation: [90, 90, 0],
      scale: [1, 1, 1],
    },

    screen: {
      start_anim_state: {
        position: [0, 0, 150],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [20.700001, -55, 11],
      rotation: [-90, 180, 0],
      scale: [1, 1, 1],
    },

    top_case: {
      start_anim_state: {
        position: [0, 0, 100],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [0, 0, 9],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    screw1: {
      start_anim_state: {
        position: [0, 0, 50],
        rotation: [0, 360, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [65, -115, 5],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    screw2: {
      start_anim_state: {
        position: [0, 0, 50],
        rotation: [0, 360, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [5, -5, 5],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    screw3: {
      start_anim_state: {
        position: [0, 0, 50],
        rotation: [0, 360, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [60, -11, 5],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    screw4: {
      start_anim_state: {
        position: [0, 0, 50],
        rotation: [0, 360, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [67, -44.540001, 5],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    screw5: {
      start_anim_state: {
        position: [0, 0, 50],
        rotation: [0, 360, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [10, -117, 5],
      rotation: [90, 0, 0],
      scale: [1, 1, 1],
    },

    glb_reference: {
      start_anim_state: {
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        time: 1000,
      },
      position: [0, 0, 5],
      rotation: [-90, 0, 0],
      scale: [1, 1, 1],
    },
  };

  // --------------------------------------------------
  // Apply Blender transforms
  // --------------------------------------------------

  const applyBlenderValues = (
    object: THREE.Group,
    position: Vector3Tuple,
    rotation: Vector3Tuple,
    scale: Vector3Tuple
  ) => {
    object.position.set(
      position[0],
      position[2],
      -position[1]
    );

    const blenderEuler = new THREE.Euler(
      THREE.MathUtils.degToRad(rotation[0]),
      THREE.MathUtils.degToRad(rotation[1]),
      THREE.MathUtils.degToRad(rotation[2]),
      "XYZ"
    );

    const blenderRotation = new THREE.Matrix4().makeRotationFromEuler(blenderEuler);
    const threeRotation = blenderToThree.clone().multiply(blenderRotation).multiply(threeToBlender);
    object.quaternion.setFromRotationMatrix(threeRotation);

    object.scale.set(
      scale[0],
      scale[2],
      scale[1]
    );

    object.updateMatrix();
    object.updateMatrixWorld(true);
  };

  const applyBlenderTransform = (
    object: THREE.Group,
    id: string
  ) => {
    const transform = blenderTransforms[id];

    if (!transform) {
      console.warn(`No Blender transform found for ${id}`);
      return;
    }

    applyBlenderValues(
      object,
      transform.position,
      transform.rotation,
      transform.scale
    );
  };

  // --------------------------------------------------
  // Wheel-controlled animation system
  // --------------------------------------------------

  type PartAnimation = {
    object: THREE.Group;

    startPosition: THREE.Vector3;
    endPosition: THREE.Vector3;

    startRotation: THREE.Vector3;
    endRotation: THREE.Vector3;

    startScale: THREE.Vector3;
    endScale: THREE.Vector3;

    duration: number;
  };

  const partAnimations: Record<string, PartAnimation> = {};

  // Actual animation position.
  let scrollProgress = 0;

  // Desired animation position from wheel input.
  let targetProgress = 0;

  // Adjust this to change wheel sensitivity.
  const wheelSensitivity = 0.0015;

  // Smoothness of animation response.
  const progressSmoothing = 0.12;

  // --------------------------------------------------
  // Animation duration
  // --------------------------------------------------

  const getTotalAnimationTime = () => {
    const durations = Object.values(blenderTransforms)
      .filter((transform) => !!transform.start_anim_state)
      .map((transform) =>
        Math.max(1, transform.start_anim_state!.time ?? 1000)
      );

    return Math.max(1, ...durations);
  };

  // --------------------------------------------------
  // Helpers
  // --------------------------------------------------

  const clamp01 = (value: number) => {
    return Math.max(0, Math.min(1, value));
  };

  const smoothStep = (value: number) => {
    return value * value * (3 - 2 * value);
  };

  // --------------------------------------------------
  // Update animation
  // --------------------------------------------------

  const updateScrollAnimation = () => {
		const totalTime = getTotalAnimationTime();

    Object.values(partAnimations).forEach((animation) => {
      const localProgress = clamp01(
        scrollProgress * (totalTime / animation.duration)
      );

      const progress = smoothStep(localProgress);

      const position = animation.startPosition.clone().lerp(
        animation.endPosition,
        progress
      );

      const rotation = animation.startRotation.clone().lerp(
        animation.endRotation,
        progress
      );

      const scale = animation.startScale.clone().lerp(
        animation.endScale,
        progress
      );

      applyBlenderValues(
        animation.object,
        [
          position.x,
          position.y,
          position.z,
        ],
        [
          rotation.x,
          rotation.y,
          rotation.z,
        ],
        [
          scale.x,
          scale.y,
          scale.z,
        ]
      );
    });
  };

  // --------------------------------------------------
  // Register object animation
  // --------------------------------------------------

  const registerPartAnimation = (
    id: string,
    object: THREE.Group
  ) => {
    const transform = blenderTransforms[id];

    if (!transform?.start_anim_state) {
      return;
    }

    const start = transform.start_anim_state;

    const finalPosition = new THREE.Vector3(
      ...transform.position
    );

    const finalRotation = new THREE.Vector3(
      ...transform.rotation
    );

    const finalScale = new THREE.Vector3(
      ...transform.scale
    );

    const startPosition = finalPosition.clone().add(
      new THREE.Vector3(...start.position)
    );

    const startRotation = finalRotation.clone().add(
      new THREE.Vector3(...start.rotation)
    );

    const startScale = finalScale.clone().multiply(
      new THREE.Vector3(...start.scale)
    );

    partAnimations[id] = {
      object,

      startPosition,
      endPosition: finalPosition,

      startRotation,
      endRotation: finalRotation,

      startScale,
      endScale: finalScale,

      duration: Math.max(1, start.time ?? 1000),
    };

    updateScrollAnimation();
  };

  // --------------------------------------------------
  // Wheel event
  // --------------------------------------------------

  const handleWheel = (event: WheelEvent) => {
    if (disposed) return;

    // Prevent page scrolling and camera zoom.
    event.preventDefault();

    // Wheel up = forward.
    // Wheel down = backward.
    targetProgress = clamp01(
      targetProgress - event.deltaY * wheelSensitivity
    );
  };

  renderer.domElement.addEventListener(
    "wheel",
    handleWheel,
    { passive: false }
  );

  // --------------------------------------------------
  // Materials
  // --------------------------------------------------

  const defaultMaterial = new THREE.MeshStandardMaterial({
    color: "#aeb5bd",
    metalness: 0.75,
    roughness: 0.28,
  });

  // --------------------------------------------------
  // Prepare OBJ
  // --------------------------------------------------

  const prepareOBJ = (object: THREE.Group) => {
    object.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.applyMatrix4(blenderToThree);

        child.material = defaultMaterial.clone();

        child.castShadow = true;
        child.receiveShadow = true;

        child.geometry.computeBoundingBox();
        child.geometry.computeBoundingSphere();
      }
    });
  };

  // --------------------------------------------------
  // Register component
  // --------------------------------------------------

  const registerPart = (
    id: string,
    object: THREE.Group,
    visible = true
  ) => {
    object.name = id;
    object.userData.partId = id;
    object.visible = visible;

    object.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.userData.partId = id;
      }
    });

    parts[id] = object;

    assembly.add(object);

    registerPartAnimation(id, object);
  };

  // --------------------------------------------------
  // Model loading
  // --------------------------------------------------

  const modelPath = "/devices/d3m0n_c1/";

  const loadOBJ = async (
    id: string,
    filename: string
  ) => {
    try {
      const object = await objLoader.loadAsync(
        modelPath + filename
      );

      if (disposed) {
        object.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();

            const materials = Array.isArray(child.material)
              ? child.material
              : [child.material];

            materials.forEach((material) => material.dispose());
          }
        });

        return;
      }

      prepareOBJ(object);

      applyBlenderTransform(object, id);

      registerPart(id, object);
    } catch (error) {
      console.error(
        `Failed to load ${filename} for ${id}:`,
        error
      );
    }
  };

  // --------------------------------------------------
  // GLB reference model
  // --------------------------------------------------

  const loadGLB = async () => {
    try {
      const gltf = await gltfLoader.loadAsync(
        modelPath + "d3m0n_c1_v3.0.glb"
      );

      if (disposed) {
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();

            const materials = Array.isArray(child.material)
              ? child.material
							: [child.material];

            materials.forEach((material) => material.dispose());
          }
        });

        return;
      }

      applyBlenderTransform(
        gltf.scene,
        "glb_reference"
      );

      registerPart(
        "glb_reference",
        gltf.scene,
        true
      );
    } catch (error) {
      console.error(
        "Failed to load GLB reference model:",
        error
      );
    }
  };

  // --------------------------------------------------
  // Load all components
  // --------------------------------------------------

  const loadModels = async () => {
    await Promise.all([
      loadOBJ("battery", "battery.obj"),
      loadOBJ("case", "case.obj"),
      loadOBJ("pwr_btn", "pwr_btn.obj"),
      loadOBJ("screen", "screen.obj"),
      loadOBJ("top_case", "top_case.obj"),

      loadOBJ("screw1", "spacer_bolt.obj"),
      loadOBJ("screw2", "spacer_bolt.obj"),
      loadOBJ("screw3", "spacer_bolt.obj"),
      loadOBJ("screw4", "spacer_bolt.obj"),
      loadOBJ("screw5", "spacer_bolt.obj"),

      loadGLB(),
    ]);

    if (disposed) return;

    // Calculate assembly bounds.
    // Exclude the GLB reference.

    const bounds = new THREE.Box3();

    Object.entries(parts).forEach(([id, part]) => {
      if (id === "glb_reference") return;

      if (part.visible) {
        bounds.expandByObject(part);
      }
    });

    if (!bounds.isEmpty()) {
      const center = bounds.getCenter(new THREE.Vector3());

      const size = bounds.getSize(new THREE.Vector3());

      const maxDimension = Math.max(
        size.x,
        size.y,
        size.z
      );

      const distance =
        (maxDimension / 2) /
        Math.tan(
          THREE.MathUtils.degToRad(camera.fov / 2)
        );

      camera.near = Math.max(
        0.001,
        maxDimension / 1000
      );

      camera.far = Math.max(
        1000,
        distance * 10
      );

      camera.updateProjectionMatrix();

      controls.target.copy(center);

      controls.update();
    }

    // Apply the current animation position.
    // This also handles wheel input before loading finishes.

    updateScrollAnimation();
  };

  // --------------------------------------------------
  // Select parts by clicking the model
  // --------------------------------------------------

  const raycaster = new THREE.Raycaster();

  const pointer = new THREE.Vector2();

  let pointerDownX = 0;
  let pointerDownY = 0;

  renderer.domElement.addEventListener(
    "pointerdown",
    (event) => {
      pointerDownX = event.clientX;
      pointerDownY = event.clientY;
    }
  );

  renderer.domElement.addEventListener(
    "pointerup",
    (event) => {
      const movement = Math.hypot(
        event.clientX - pointerDownX,
        event.clientY - pointerDownY
      );

      // Ignore camera rotations.
      if (movement > 5 || disposed) return;

      const rect = renderer.domElement.getBoundingClientRect();

      pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      const intersections = raycaster.intersectObjects(
        assembly.children,
        true
      );

      if (!intersections.length) return;

      const id = intersections[0].object.userData.partId;

      if (!id || !parts[id]) return;

      parts[id].visible = !parts[id].visible;
    }
  );

  // --------------------------------------------------
  // Render loop
  // --------------------------------------------------

  const animate = () => {
    if (disposed) return;

    animationFrame = requestAnimationFrame(animate);

    // Smoothly approach the wheel-selected position.
    scrollProgress +=
      (targetProgress - scrollProgress) * progressSmoothing;

    // Snap very small differences to avoid endless settling.
    if (Math.abs(targetProgress - scrollProgress) < 0.00001) {
      scrollProgress = targetProgress;
    }

    // Update assembly transforms.
    updateScrollAnimation();

    // Update orbit controls.
    controls.update();

    renderer.render(scene, camera);
  };

  // --------------------------------------------------
  // Resize
  // --------------------------------------------------

  const resize = new ResizeObserver(() => {
    const width = el.clientWidth;
    const height = el.clientHeight;

    if (!width || !height || disposed) return;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;

    camera.updateProjectionMatrix();
  });

  resize.observe(el);

  if (el.clientWidth && el.clientHeight) {
    renderer.setSize(
      el.clientWidth,
      el.clientHeight,
      false
    );

    camera.aspect = el.clientWidth / el.clientHeight;

    camera.updateProjectionMatrix();
  }

  // --------------------------------------------------
  // Start
  // --------------------------------------------------

  animate();

  void loadModels();

  // --------------------------------------------------
  // Cleanup
  // --------------------------------------------------

  return () => {
    disposed = true;

    cancelAnimationFrame(animationFrame);

    renderer.domElement.removeEventListener(
      "wheel",
      handleWheel
    );

    resize.disconnect();

    controls.dispose();

    assembly.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => material.dispose());
      }
    });

    assembly.clear();

    Object.keys(parts).forEach((id) => {
      delete parts[id];
    });

    Object.keys(partAnimations).forEach((id) => {
      delete partAnimations[id];
    });

    defaultMaterial.dispose();

    renderer.dispose();

    renderer.domElement.remove();
  };
}
