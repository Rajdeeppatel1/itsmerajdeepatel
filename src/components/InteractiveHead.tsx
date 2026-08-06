import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const InteractiveHead: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animationFrameId: number;
    let headGroup: THREE.Group | null = null;

    // --- 1. Scene & Camera Setup ---
    const scene = new THREE.Scene();
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 9); // Pull back camera to frame the head

    // --- 2. WebGL Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- 3. Dynamic Lighting ---
    // Ambient fill
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.05);
    scene.add(ambientLight);

    // Left Point Light: Neon Cyan
    const lightCyan = new THREE.PointLight(0x00f3ff, 5.0, 30);
    lightCyan.position.set(-5, 3, 5);
    scene.add(lightCyan);

    // Right Point Light: Neon Pink/Purple
    const lightPink = new THREE.PointLight(0xff007f, 5.0, 30);
    lightPink.position.set(5, -3, 5);
    scene.add(lightPink);

    // Add a soft white back light for rim highlights
    const backLight = new THREE.PointLight(0xffffff, 2.0, 20);
    backLight.position.set(0, 5, -5);
    scene.add(backLight);

    // --- 4. Mouse Tracking Variables ---
    const mouse = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize cursor positions relative to screen center (-1 to +1)
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- 5. Geometries & Materials Tracking for Clean Cleanup ---
    const materials: THREE.Material[] = [ambientLight, lightCyan, lightPink, backLight].map(x => x as unknown as THREE.Material).filter(Boolean);
    const geometries: THREE.BufferGeometry[] = [];

    const trackMaterial = (mat: THREE.Material) => {
      materials.push(mat);
      return mat;
    };
    const trackGeometry = (geo: THREE.BufferGeometry) => {
      geometries.push(geo);
      return geo;
    };

    // --- 6. Load GLTF 3D Model ---
    const loader = new GLTFLoader();
    
    loader.load(
      '/LeePerrySmith.glb',
      (gltf) => {
        headGroup = new THREE.Group();

        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const originalMesh = child as THREE.Mesh;
            const originalGeo = originalMesh.geometry;
            
            // Center the geometry relative to pivot
            originalGeo.computeBoundingBox();
            originalGeo.center();
            trackGeometry(originalGeo);

            // Layer 1: Solid Dark Interior Mask (blocks particles on the back of the head)
            const solidMat = trackMaterial(
              new THREE.MeshBasicMaterial({
                color: 0x060606, // Matches body background
                toneMapped: false,
              })
            );
            const solidMesh = new THREE.Mesh(originalGeo, solidMat);
            // Scale inside slightly so the wireframe/particles sit on top
            solidMesh.scale.set(0.985, 0.985, 0.985);
            headGroup?.add(solidMesh);

            // Layer 2: Glowing Wireframe Mesh
            const wireframeMat = trackMaterial(
              new THREE.MeshStandardMaterial({
                color: 0x00f3ff,
                wireframe: true,
                transparent: true,
                opacity: 0.15,
                roughness: 0.2,
                metalness: 0.8,
                emissive: 0x00f3ff,
                emissiveIntensity: 0.2,
              })
            );
            const wireframeMesh = new THREE.Mesh(originalGeo, wireframeMat);
            headGroup?.add(wireframeMesh);

            // Layer 3: High-Tech Vertex Points (Particle Cloud)
            const pointsMat = trackMaterial(
              new THREE.PointsMaterial({
                color: 0x00f3ff,
                size: 0.038,
                transparent: true,
                opacity: 0.7,
                sizeAttenuation: true,
              })
            );
            const pointsMesh = new THREE.Points(originalGeo, pointsMat);
            headGroup?.add(pointsMesh);
          }
        });

        // Scale and position the head group nicely in the frame
        // The default model is slightly rotated; face it forward
        headGroup.rotation.y = Math.PI; // Standard alignment
        headGroup.scale.set(4.8, 4.8, 4.8);
        headGroup.position.set(0, -0.2, 0);

        scene.add(headGroup);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.error('Error loading 3D head model:', err);
        setError(true);
        setLoading(false);
      }
    );

    // --- 7. Float Particles in Background ---
    const particleCount = 60;
    const particleGeo = trackGeometry(new THREE.BufferGeometry());
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      particleSpeeds.push(0.002 + Math.random() * 0.005);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = trackMaterial(
      new THREE.PointsMaterial({
        color: 0x00f3ff,
        size: 0.03,
        transparent: true,
        opacity: 0.3,
      })
    );
    const ambientParticles = new THREE.Points(particleGeo, particleMat);
    scene.add(ambientParticles);

    // --- 8. Resize Handler ---
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- 9. Animation Render Loop ---
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Lerp mouse positions for smooth tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.07;
      mouse.y += (mouse.targetY - mouse.y) * 0.07;

      // Rotate Head Group to look at cursor
      if (headGroup) {
        // base rotation is Math.PI (facing camera). Add offsets.
        // Yaw: look left/right (limit range)
        headGroup.rotation.y = Math.PI + mouse.x * 0.65;
        // Pitch: look up/down (limit range)
        headGroup.rotation.x = -mouse.y * 0.45;
        
        // Add subtle breathing/idle float animation
        headGroup.position.y = -0.2 + Math.sin(elapsedTime * 1.5) * 0.08;
      }

      // Drift background particles upward
      const positionsArr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = positionsArr.getY(i);
        py += particleSpeeds[i];
        if (py > 4) py = -4; // Reset to bottom when rising off top
        positionsArr.setY(i, py);
      }
      positionsArr.needsUpdate = true;

      // Move point lights slightly with cursor to make the specular highlights dynamic
      lightCyan.position.x = -5 + mouse.x * 2.5;
      lightCyan.position.y = 3 + mouse.y * 2.5;

      lightPink.position.x = 5 - mouse.x * 2.5;
      lightPink.position.y = -3 - mouse.y * 2.5;

      renderer.render(scene, camera);
    };

    animate();

    // --- 10. Clean Cleanup on Unmount ---
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      // Dispose geometries
      geometries.forEach((g) => g.dispose());
      // Dispose materials
      materials.forEach((m) => m.dispose());

      // Dispose renderer
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[320px] md:min-h-[450px] flex items-center justify-center select-none pointer-events-none">
      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} className="w-full h-full max-w-full block" />

      {/* Futuristic HUD Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#060606]/40 backdrop-blur-sm z-10 font-mono text-[9px] text-[#00f3ff] tracking-[0.25em]">
          <div className="w-6 h-6 border border-[#00f3ff]/30 border-t-[#00f3ff] rounded-full animate-spin"></div>
          <span>RESOLVING 3D HEAD MATRIX...</span>
        </div>
      )}

      {/* Error Fallback */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10 font-mono text-[10px] text-rose-500 tracking-wider">
          <span>COULD NOT COMPILE 3D GRAPHICS PIPELINE</span>
          <span className="text-white/40 mt-1">USING STATIC RENDER FALLBACK</span>
        </div>
      )}
    </div>
  );
};

export default InteractiveHead;
