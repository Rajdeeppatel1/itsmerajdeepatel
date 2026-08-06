import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const MatrixBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animationFrameId: number;

    // --- 1. Three.js Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060606, 0.05);

    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- 2. 3D Morphing Geodesic Dome (Outer Sculpture) ---
    const outerGeo = new THREE.IcosahedronGeometry(2.4, 2);
    const origPositions = outerGeo.attributes.position.clone();

    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    scene.add(outerMesh);

    // Inner Octahedron core
    const innerGeo = new THREE.OctahedronGeometry(1.0, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    // --- 3. Orbiting 3D Programming Languages Logos ---
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Reusable Materials
    const cyanWireMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true, transparent: true, opacity: 0.65 });
    const whiteWireMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.5 });

    // Arrays to collect geometries for cleanup
    const geometriesToDispose: THREE.BufferGeometry[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometriesToDispose.push(geo);
      return geo;
    };

    // A. HTML LOGO: Angle Brackets < >
    const htmlGroup = new THREE.Group();
    const lBracketGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.35, 0.08));
    const l1 = new THREE.Mesh(lBracketGeo, cyanWireMat);
    l1.position.set(-0.35, 0.12, 0);
    l1.rotation.z = Math.PI / 4;
    const l2 = new THREE.Mesh(lBracketGeo, cyanWireMat);
    l2.position.set(-0.35, -0.12, 0);
    l2.rotation.z = -Math.PI / 4;
    htmlGroup.add(l1, l2);

    const r1 = new THREE.Mesh(lBracketGeo, cyanWireMat);
    r1.position.set(0.35, 0.12, 0);
    r1.rotation.z = -Math.PI / 4;
    const r2 = new THREE.Mesh(lBracketGeo, cyanWireMat);
    r2.position.set(0.35, -0.12, 0);
    r2.rotation.z = Math.PI / 4;
    htmlGroup.add(r1, r2);

    // B. CSS LOGO: Curly Braces { }
    const cssGroup = new THREE.Group();
    const braceStemGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.44, 0.06));
    const braceHookGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.06, 0.06));
    const bracePointGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.06, 0.06));

    // Left Brace {
    const cl1 = new THREE.Mesh(braceStemGeo, cyanWireMat);
    cl1.position.set(-0.3, 0, 0);
    const cl2 = new THREE.Mesh(braceHookGeo, cyanWireMat);
    cl2.position.set(-0.21, 0.22, 0);
    const cl3 = new THREE.Mesh(braceHookGeo, cyanWireMat);
    cl3.position.set(-0.21, -0.22, 0);
    const cl4 = new THREE.Mesh(bracePointGeo, cyanWireMat);
    cl4.position.set(-0.36, 0, 0);
    cssGroup.add(cl1, cl2, cl3, cl4);

    // Right Brace }
    const cr1 = new THREE.Mesh(braceStemGeo, cyanWireMat);
    cr1.position.set(0.3, 0, 0);
    const cr2 = new THREE.Mesh(braceHookGeo, cyanWireMat);
    cr2.position.set(0.21, 0.22, 0);
    const cr3 = new THREE.Mesh(braceHookGeo, cyanWireMat);
    cr3.position.set(0.21, -0.22, 0);
    const cr4 = new THREE.Mesh(bracePointGeo, cyanWireMat);
    cr4.position.set(0.36, 0, 0);
    cssGroup.add(cr1, cr2, cr3, cr4);

    // C. C++ LOGO: C + +
    const cppGroup = new THREE.Group();
    const cStemGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.4, 0.06));
    const cBarGeo = trackGeo(new THREE.BoxGeometry(0.2, 0.06, 0.06));
    const plusHGeo = trackGeo(new THREE.BoxGeometry(0.15, 0.05, 0.05));
    const plusVGeo = trackGeo(new THREE.BoxGeometry(0.05, 0.15, 0.05));

    // Letter C
    const cc1 = new THREE.Mesh(cStemGeo, cyanWireMat);
    cc1.position.set(-0.35, 0, 0);
    const cc2 = new THREE.Mesh(cBarGeo, cyanWireMat);
    cc2.position.set(-0.25, 0.2, 0);
    const cc3 = new THREE.Mesh(cBarGeo, cyanWireMat);
    cc3.position.set(-0.25, -0.2, 0);
    cppGroup.add(cc1, cc2, cc3);

    // Plus 1
    const cp1h = new THREE.Mesh(plusHGeo, whiteWireMat);
    const cp1v = new THREE.Mesh(plusVGeo, whiteWireMat);
    const plus1 = new THREE.Group();
    plus1.add(cp1h, cp1v);
    plus1.position.set(0.05, 0.05, 0);
    cppGroup.add(plus1);

    // Plus 2
    const cp2h = new THREE.Mesh(plusHGeo, whiteWireMat);
    const cp2v = new THREE.Mesh(plusVGeo, whiteWireMat);
    const plus2 = new THREE.Group();
    plus2.add(cp2h, cp2v);
    plus2.position.set(0.26, -0.05, 0);
    cppGroup.add(plus2);

    // D. PYTHON LOGO: Interlocking Curves
    const pythonGroup = new THREE.Group();
    const pyTorusGeo = trackGeo(new THREE.TorusGeometry(0.24, 0.065, 5, 14, Math.PI * 1.5));
    const py1 = new THREE.Mesh(pyTorusGeo, cyanWireMat);
    py1.position.set(-0.08, 0.08, 0);
    py1.rotation.z = Math.PI / 4;
    const py2 = new THREE.Mesh(pyTorusGeo, whiteWireMat);
    py2.position.set(0.08, -0.08, 0);
    py2.rotation.z = -Math.PI * 0.75;
    pythonGroup.add(py1, py2);

    // E. JAVA LOGO: Coffee Cup & Steam
    const javaGroup = new THREE.Group();
    const cupGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 8, 1, true));
    const cupHandleGeo = trackGeo(new THREE.TorusGeometry(0.1, 0.035, 4, 10, Math.PI));
    const jCup = new THREE.Mesh(cupGeo, cyanWireMat);
    jCup.position.y = -0.05;
    const jHandle = new THREE.Mesh(cupHandleGeo, whiteWireMat);
    jHandle.position.set(0.2, -0.05, 0);
    jHandle.rotation.z = -Math.PI / 2;
    javaGroup.add(jCup, jHandle);

    // Wavy Steam lines (wavy cylinder geometry or Line curves)
    const steamMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 });
    const createSteam = (xOffset: number) => {
      const points = [];
      for (let y = 0.16; y <= 0.42; y += 0.04) {
        const x = xOffset + Math.sin(y * 18) * 0.025;
        points.push(new THREE.Vector3(x, y, 0));
      }
      const geo = trackGeo(new THREE.BufferGeometry().setFromPoints(points));
      return new THREE.Line(geo, steamMat);
    };
    javaGroup.add(createSteam(-0.05));
    javaGroup.add(createSteam(0.05));

    // Place groups in circular orbit around the central sphere
    const radius = 4.3;
    const languages = [htmlGroup, cssGroup, cppGroup, pythonGroup, javaGroup];
    languages.forEach((lang, index) => {
      const angle = (index / 5) * Math.PI * 2;
      lang.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
      orbitGroup.add(lang);
    });

    // --- 4. Drifting Data Nodes Particle Cloud ---
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 3.5 + (Math.random() * 2.2);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      velocities[i * 3] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x00f3ff,
      size: 0.06,
      transparent: true,
      opacity: 0.35,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- 5. Mouse Interaction Tracking ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) - 0.5;
      mouse.targetY = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- 6. Animation Loop ---
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();
      
      // Interpolate mouse movement
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // 1. Rotate main sphere & core
      outerMesh.rotation.y = time * 0.04 + mouse.x * 0.35;
      outerMesh.rotation.x = time * 0.03 + mouse.y * 0.35;

      innerMesh.rotation.y = -time * 0.08 - mouse.x * 0.15;
      innerMesh.rotation.x = -time * 0.06 - mouse.y * 0.15;

      // 2. Vertex Morphing (displacement wave)
      const posAttr = outerGeo.attributes.position as THREE.BufferAttribute;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        const ox = origPositions.getX(i);
        const oy = origPositions.getY(i);
        const oz = origPositions.getZ(i);

        const length = Math.sqrt(ox * ox + oy * oy + oz * oz);
        const wave = Math.sin(time * 1.8 + length * 3.8) * 0.11;

        posAttr.setX(i, ox + (ox / length) * wave);
        posAttr.setY(i, oy + (oy / length) * wave);
        posAttr.setZ(i, oz + (oz / length) * wave);
      }
      posAttr.needsUpdate = true;

      // 3. Orbiting Language Logos calculations
      orbitGroup.rotation.y = time * 0.09;
      languages.forEach((lang) => {
        lang.rotation.x = time * 0.25;
        lang.rotation.y = time * 0.35;
      });

      // 4. Update particle cloud drift
      const pPositions = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let px = pPositions.getX(i);
        let py = pPositions.getY(i);
        let pz = pPositions.getZ(i);

        px += velocities[i * 3];
        py += velocities[i * 3 + 1];
        pz += velocities[i * 3 + 2];

        const dist = Math.sqrt(px * px + py * py + pz * pz);
        if (dist > 6.5) {
          px = (Math.random() - 0.5) * 3;
          py = (Math.random() - 0.5) * 3;
          pz = (Math.random() - 0.5) * 3;
        }

        pPositions.setX(i, px);
        pPositions.setY(i, py);
        pPositions.setZ(i, pz);
      }
      pPositions.needsUpdate = true;

      // 5. Parallax camera drift
      camera.position.x += (mouse.x * 2.2 - camera.position.x) * 0.05;
      camera.position.y += (-mouse.y * 2.2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      // Clean up geometries
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      cyanWireMat.dispose();
      whiteWireMat.dispose();
      steamMat.dispose();
      
      geometriesToDispose.forEach((geo) => geo.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="matrix-canvas-container">
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
};
export default MatrixBackground;
