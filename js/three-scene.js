// js/three-scene.js
// Background 3D scene containing floating, rotating abstract geometries

export class ThreeBackground {
  constructor() {
    this.canvas = document.getElementById('bg-canvas');
    if (!this.canvas) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.shapes = [];
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.scrollProgress = 0;
    this.isMobile = false;

    this.init();
  }

  init() {
    // Check mobile state
    this.checkMobile();

    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    this.camera.position.z = 15;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x0e0c1f, 1.5);
    this.scene.add(ambientLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 4, 30);
    purpleLight.position.set(5, 5, 5);
    this.scene.add(purpleLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 3, 30);
    violetLight.position.set(-5, -5, 2);
    this.scene.add(violetLight);

    // Create Geometries
    this.createShapes();

    // Particles Dust Field
    this.createParticles();

    // Event Listeners
    window.addEventListener('resize', this.onWindowResize.bind(this));
    window.addEventListener('mousemove', this.onMouseMove.bind(this));

    // Start Loop
    this.animate();
  }

  checkMobile() {
    this.isMobile = window.innerWidth < 768;
  }

  createShapes() {
    // 1. Torus Knot (Hero area - top right)
    const torusKnotGeo = new THREE.TorusKnotGeometry(1.4, 0.45, 100, 16);
    const torusKnotMat = new THREE.MeshPhongMaterial({
      color: 0x0f0b25,
      emissive: 0x3b0764,
      specular: 0xa855f7,
      shininess: 40,
      flatShading: true
    });
    const torusKnot = new THREE.Mesh(torusKnotGeo, torusKnotMat);
    torusKnot.position.set(4, 3, -2);
    
    // Wireframe overlay for premium tech aesthetic
    const torusWireframeGeo = new THREE.WireframeGeometry(torusKnotGeo);
    const torusWireframeMat = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.18
    });
    const torusWireframe = new THREE.LineSegments(torusWireframeGeo, torusWireframeMat);
    torusKnot.add(torusWireframe);
    
    this.scene.add(torusKnot);
    this.shapes.push({
      mesh: torusKnot,
      baseX: 4,
      baseY: 3,
      baseZ: -2,
      rotSpeedX: 0.003,
      rotSpeedY: 0.005,
      scrollFactor: -4
    });

    // 2. Low-Poly Icosahedron (About area - mid left)
    const icosahedronGeo = new THREE.IcosahedronGeometry(1.8, 0);
    const icosahedronMat = new THREE.MeshPhongMaterial({
      color: 0x120c24,
      emissive: 0x1e1b4b,
      specular: 0x8b5cf6,
      shininess: 30,
      flatShading: true
    });
    const icosahedron = new THREE.Mesh(icosahedronGeo, icosahedronMat);
    icosahedron.position.set(-4.5, -4, -1);

    const icoWireGeo = new THREE.WireframeGeometry(icosahedronGeo);
    const icoWireMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.3
    });
    const icoWire = new THREE.LineSegments(icoWireGeo, icoWireMat);
    icosahedron.add(icoWire);

    this.scene.add(icosahedron);
    this.shapes.push({
      mesh: icosahedron,
      baseX: -4.5,
      baseY: -4,
      baseZ: -1,
      rotSpeedX: 0.006,
      rotSpeedY: 0.002,
      scrollFactor: 5
    });

    // 3. Large Wireframe Sphere (Projects/Skills area - mid right)
    const sphereGeo = new THREE.SphereGeometry(2.2, 16, 16);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(5, -12, -3);

    this.scene.add(sphere);
    this.shapes.push({
      mesh: sphere,
      baseX: 5,
      baseY: -12,
      baseZ: -3,
      rotSpeedX: 0.001,
      rotSpeedY: 0.003,
      scrollFactor: -6
    });

    // If mobile, reduce shape count and complexity
    if (this.isMobile) {
      // Hide the sphere and reduce detail of wireframes
      sphere.visible = false;
      torusWireframe.visible = false;
      icoWire.visible = false;
    }
  }

  createParticles() {
    const particleCount = this.isMobile ? 35 : 120;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Scatter in a large bounding box
      positions[i] = (Math.random() - 0.5) * 30; // X
      positions[i + 1] = (Math.random() - 0.5) * 40; // Y
      positions[i + 2] = (Math.random() - 0.5) * 15 - 5; // Z
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Glow points texture
    const material = new THREE.PointsMaterial({
      color: 0x8b5cf6,
      size: 0.08,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  onMouseMove(e) {
    // Normalized device coordinates (-1 to +1)
    this.mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  onWindowResize() {
    this.checkMobile();
    
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  // Exposed method to update scroll state from scroll.js
  updateScroll(progress) {
    this.scrollProgress = progress; // 0 to 1
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this));

    // Smooth cursor interpolation (lerp)
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // Apply cursor parallax tilt to camera
    this.camera.position.x = this.mouse.x * 1.5;
    this.camera.position.y = this.mouse.y * 1.5 + (this.scrollProgress * -25); // move camera down on scroll
    this.camera.lookAt(new THREE.Vector3(0, this.scrollProgress * -25, 0));

    // Rotate and reposition shapes based on scroll and time
    const time = Date.now() * 0.001;

    this.shapes.forEach((shape) => {
      // Rotation
      shape.mesh.rotation.x += shape.rotSpeedX;
      shape.mesh.rotation.y += shape.rotSpeedY;

      // Add a subtle wave float
      const floatOffset = Math.sin(time + shape.baseX) * 0.15;

      // Position changes slightly with scroll (parallax layers)
      // Moving in Y relative to scroll progress
      shape.mesh.position.y = shape.baseY + floatOffset + (this.scrollProgress * shape.scrollFactor);
      
      // Rotate shapes on mouse movements slightly
      shape.mesh.rotation.z = this.mouse.x * 0.25;
    });

    // Slowly rotate particles field
    if (this.particles) {
      this.particles.rotation.y = time * 0.015;
      this.particles.rotation.x = time * 0.005;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
