// js/cursor-cat.js
// Custom cursor ring & dot + 3D Cat Follower constructed from Three.js primitives

export class CursorCatCompanion {
  constructor() {
    this.canvas = document.getElementById('cat-canvas');
    if (!this.canvas) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    
    // Core references for the 3D Cat parts
    this.catGroup = null;
    this.head = null;
    this.body = null;
    this.leftEar = null;
    this.rightEar = null;
    this.tail = null;
    this.leftEye = null;
    this.rightEye = null;
    this.legs = [];

    // Screen and tracking positions
    this.mouse = { x: 0, y: 0 };
    this.targetPos = new THREE.Vector3(0, -2.5, 0);
    this.catPos = new THREE.Vector3(0, -2.5, 0);
    this.state = 'sitting'; // 'sitting' or 'walking'
    this.isHovering = false;
    this.isMobile = false;

    // Custom cursor DOM elements
    this.cursorDot = document.querySelector('.custom-cursor-dot');
    this.cursorRing = document.querySelector('.custom-cursor-ring');

    this.init();
  }

  init() {
    this.checkMobile();
    
    // Set up custom cursor events (mouse position track)
    this.setupCustomCursor();

    // If mobile, do not initialize the 3D Cat scene
    if (this.isMobile) {
      this.canvas.style.display = 'none';
      return;
    }

    // 3D Scene Setup
    this.scene = new THREE.Scene();

    // Camera - Orthographic is great for aligning directly to screen space
    const aspect = window.innerWidth / window.innerHeight;
    const viewSize = 10;
    this.camera = new THREE.OrthographicCamera(
      -viewSize * aspect / 2,
      viewSize * aspect / 2,
      viewSize / 2,
      -viewSize / 2,
      0.1,
      100
    );
    this.camera.position.set(0, 0, 15);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);

    const directLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directLight.position.set(2, 4, 5);
    this.scene.add(directLight);

    // Light purple fill light
    const fillLight = new THREE.DirectionalLight(0x8b5cf6, 0.6);
    fillLight.position.set(-5, -2, -2);
    this.scene.add(fillLight);

    // Construct Cat Model
    this.buildCatModel();

    // Resize listener
    window.addEventListener('resize', this.onResize.bind(this));

    // Start rendering loop
    this.animate();
  }

  checkMobile() {
    // Check screen width and touch capability
    this.isMobile = window.innerWidth < 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  }

  setupCustomCursor() {
    if (this.isMobile) {
      if (this.cursorDot) this.cursorDot.style.display = 'none';
      if (this.cursorRing) this.cursorRing.style.display = 'none';
      return;
    }

    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      
      if (this.cursorDot) {
        this.cursorDot.style.left = `${e.clientX}px`;
        this.cursorDot.style.top = `${e.clientY}px`;
      }
    });

    // Handle window click to make cat walk to that position
    window.addEventListener('click', (e) => {
      if (e.target.closest('#spiderman-container') || e.target.closest('.nav-toggle')) return;
      
      const target3D = this.screenToWorld(e.clientX, e.clientY);
      this.targetPos.copy(target3D);
      this.state = 'walking';
    });

    // Handle mouse click scaling
    window.addEventListener('mousedown', () => {
      document.body.classList.add('cursor-clicking');
    });

    window.addEventListener('mouseup', () => {
      document.body.classList.remove('cursor-clicking');
    });

    // Custom ring follower with spring physics
    const updateRing = () => {
      if (this.isMobile) return;
      
      // Interpolate ring position towards mouse
      ringX += (this.mouse.x - ringX) * 0.15;
      ringY += (this.mouse.y - ringY) * 0.15;

      if (this.cursorRing) {
        this.cursorRing.style.left = `${ringX}px`;
        this.cursorRing.style.top = `${ringY}px`;
      }

      requestAnimationFrame(updateRing);
    };
    updateRing();

    // Global listener for interactive elements hover
    window.addEventListener('mouseover', (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('magnetic') ||
        target.closest('.magnetic') ||
        target.classList.contains('skill-tag') ||
        target.closest('.glass-card')
      ) {
        this.isHovering = true;
        document.body.classList.add('cursor-hover');
      } else {
        this.isHovering = false;
        document.body.classList.remove('cursor-hover');
      }
    });
  }

  buildCatModel() {
    this.catGroup = new THREE.Group();

    // Materials
    // Body material (sleek matte violet/dark indigo)
    const bodyMat = new THREE.MeshPhongMaterial({
      color: 0x1f1a3a,
      shininess: 15,
      flatShading: true
    });
    
    // Belly & ears highlight material (soft purple/violet pink)
    const highlightMat = new THREE.MeshPhongMaterial({
      color: 0x8b5cf6,
      shininess: 10,
      flatShading: true
    });

    // Glowing Eyes
    const eyeMat = new THREE.MeshBasicMaterial({
      color: 0xec4899 // Glowing Neon Pink
    });

    // Snout/Nose
    const noseMat = new THREE.MeshPhongMaterial({
      color: 0xf472b6,
      flatShading: true
    });

    // 1. Body (Rounded Box Style)
    // Construct main torso box
    const bodyGeo = new THREE.BoxGeometry(1.2, 0.85, 0.95);
    this.body = new THREE.Mesh(bodyGeo, bodyMat);
    this.catGroup.add(this.body);

    // Belly patch
    const bellyGeo = new THREE.BoxGeometry(0.8, 0.05, 0.7);
    const belly = new THREE.Mesh(bellyGeo, highlightMat);
    belly.position.set(0, -0.42, 0.1);
    this.body.add(belly);

    // 2. Head (Cube/Boxy Style)
    const headGeo = new THREE.BoxGeometry(0.85, 0.85, 0.85);
    this.head = new THREE.Mesh(headGeo, bodyMat);
    this.head.position.set(0.65, 0.6, 0);
    this.catGroup.add(this.head);

    // 3. Snout & Nose
    const snoutGeo = new THREE.BoxGeometry(0.15, 0.15, 0.3);
    const snout = new THREE.Mesh(snoutGeo, bodyMat);
    snout.position.set(0.45, -0.1, 0);
    this.head.add(snout);

    const noseGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.position.set(0.53, -0.06, 0);
    this.head.add(nose);

    // 4. Ears (Cones)
    const earGeo = new THREE.ConeGeometry(0.2, 0.38, 4);
    earGeo.rotateY(Math.PI / 4); // rotate to align cone flat face
    
    this.leftEar = new THREE.Mesh(earGeo, highlightMat);
    this.leftEar.position.set(0.1, 0.55, -0.28);
    this.leftEar.rotation.x = -0.15;
    this.leftEar.rotation.z = -0.1;
    this.head.add(this.leftEar);

    this.rightEar = new THREE.Mesh(earGeo, highlightMat);
    this.rightEar.position.set(0.1, 0.55, 0.28);
    this.rightEar.rotation.x = 0.15;
    this.rightEar.rotation.z = -0.1;
    this.head.add(this.rightEar);

    // 5. Glowing Eyes (Boxes)
    const eyeGeo = new THREE.BoxGeometry(0.06, 0.15, 0.15);
    this.leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    this.leftEye.position.set(0.43, 0.12, -0.22);
    this.head.add(this.leftEye);

    this.rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    this.rightEye.position.set(0.43, 0.12, 0.22);
    this.head.add(this.rightEye);

    // 6. Tail (Segmented)
    this.tail = new THREE.Group();
    this.tail.position.set(-0.6, 0.3, 0);
    this.catGroup.add(this.tail);

    const tailPartGeo = new THREE.CylinderGeometry(0.08, 0.06, 0.8, 5);
    tailPartGeo.rotateZ(Math.PI / 3); // slant out
    const tailPart = new THREE.Mesh(tailPartGeo, bodyMat);
    tailPart.position.set(-0.3, 0.2, 0);
    this.tail.add(tailPart);

    const tailTipGeo = new THREE.SphereGeometry(0.09, 5, 5);
    const tailTip = new THREE.Mesh(tailTipGeo, highlightMat);
    tailTip.position.set(-0.65, 0.4, 0);
    this.tail.add(tailTip);

    // 7. Legs (Four cylindrical segments)
    const legGeo = new THREE.BoxGeometry(0.2, 0.45, 0.2);
    
    // Front Left
    const legFL = new THREE.Mesh(legGeo, bodyMat);
    legFL.position.set(0.4, -0.55, -0.32);
    this.catGroup.add(legFL);
    this.legs.push(legFL);

    // Front Right
    const legFR = new THREE.Mesh(legGeo, bodyMat);
    legFR.position.set(0.4, -0.55, 0.32);
    this.catGroup.add(legFR);
    this.legs.push(legFR);

    // Back Left
    const legBL = new THREE.Mesh(legGeo, bodyMat);
    legBL.position.set(-0.4, -0.55, -0.32);
    this.catGroup.add(legBL);
    this.legs.push(legBL);

    // Back Right
    const legBR = new THREE.Mesh(legGeo, bodyMat);
    legBR.position.set(-0.4, -0.55, 0.32);
    this.catGroup.add(legBR);
    this.legs.push(legBR);

    // Scale up the entire model slightly and add to scene
    this.catGroup.scale.set(0.48, 0.48, 0.48);
    // Rotate to face towards the cursor (since front is +X, we orient default)
    this.catGroup.rotation.y = Math.PI / 2.5; 
    
    this.scene.add(this.catGroup);
  }

  // Convert 2D screen mouse to 3D world coordinates
  screenToWorld(screenX, screenY) {
    const vec = new THREE.Vector3();
    const pos = new THREE.Vector3();
    
    // Normalize coordinates -1 to 1
    vec.set(
      (screenX / window.innerWidth) * 2 - 1,
      -(screenY / window.innerHeight) * 2 + 1,
      0.5
    );
    
    vec.unproject(this.camera);
    vec.sub(this.camera.position).normalize();
    
    const distance = -this.camera.position.z / vec.z;
    pos.copy(this.camera.position).add(vec.multiplyScalar(distance));
    
    return pos;
  }

  onResize() {
    this.checkMobile();

    if (this.isMobile) {
      this.canvas.style.display = 'none';
      if (this.cursorDot) this.cursorDot.style.display = 'none';
      if (this.cursorRing) this.cursorRing.style.display = 'none';
      return;
    } else {
      this.canvas.style.display = 'block';
    }

    const aspect = window.innerWidth / window.innerHeight;
    const viewSize = 10;
    
    this.camera.left = -viewSize * aspect / 2;
    this.camera.right = viewSize * aspect / 2;
    this.camera.top = viewSize / 2;
    this.camera.bottom = -viewSize / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  animate() {
    if (this.isMobile) return;

    requestAnimationFrame(this.animate.bind(this));

    const time = Date.now() * 0.001;

    // Easing (lerp)
    // Speed increases if cursor is far (cat runs)
    const dist = this.catPos.distanceTo(this.targetPos);
    
    if (dist > 0.15) {
      this.state = 'walking';
    } else {
      if (this.state === 'walking') {
        this.state = 'sitting';
      }
    }

    let lerpFactor = this.state === 'walking' ? 0.05 : 0.08;
    if (this.isHovering) {
      lerpFactor = 0.09; // fast reaction
    }

    this.catPos.x += (this.targetPos.x - this.catPos.x) * lerpFactor;
    this.catPos.y += (this.targetPos.y - this.catPos.y) * lerpFactor;
    this.catPos.z += (this.targetPos.z - this.catPos.z) * lerpFactor;
    
    this.catGroup.position.copy(this.catPos);

    // ANIMATION LOGIC STATES
    
    // Idle breathing (sine wave scale)
    const breathing = Math.sin(time * 3.5) * 0.02 + 1.0;
    this.body.scale.set(breathing, breathing, breathing);
    this.head.scale.set(breathing, breathing, breathing);

    // Ear twitches
    if (Math.sin(time * 1.5) > 0.97) {
      this.leftEar.rotation.z = -0.1 - Math.sin(time * 15) * 0.15;
    } else {
      this.leftEar.rotation.z = -0.1;
    }
    
    if (Math.cos(time * 2.2) > 0.97) {
      this.rightEar.rotation.z = -0.1 + Math.sin(time * 15) * 0.15;
    } else {
      this.rightEar.rotation.z = -0.1;
    }

    // Walking vs Sitting Pose Animations
    if (this.state === 'walking') {
      // Body levels
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, 0, 0.15);
      this.body.rotation.z = THREE.MathUtils.lerp(this.body.rotation.z, 0, 0.15);
      this.head.position.set(0.65, 0.6, 0);
      this.head.rotation.z = THREE.MathUtils.lerp(this.head.rotation.z, 0, 0.15);

      // Legs in walk coordinates
      this.legs[0].position.set(0.4, -0.55, -0.32);
      this.legs[1].position.set(0.4, -0.55, 0.32);
      this.legs[2].position.set(-0.4, -0.55, -0.32);
      this.legs[3].position.set(-0.4, -0.55, 0.32);

      // Trotting leg movement
      const legCycle = Math.sin(time * 16) * 0.3;
      this.legs[0].rotation.z = legCycle;
      this.legs[1].rotation.z = -legCycle;
      this.legs[2].rotation.z = -legCycle;
      this.legs[3].rotation.z = legCycle;

      // Rotate body slightly in direction of travel
      const moveDirectionX = (this.targetPos.x - this.catPos.x);
      let angle = Math.atan2(-moveDirectionX, 1.0); // angle tilt
      this.catGroup.rotation.y = THREE.MathUtils.lerp(this.catGroup.rotation.y, (Math.PI / 2.5) + (angle * 0.5), 0.1);

      // Body bobs up and down while walking
      this.catGroup.position.y += Math.abs(Math.sin(time * 16)) * 0.08;

      // Tail wags moderately
      this.tail.rotation.z = Math.sin(time * 12) * 0.25;
      this.tail.rotation.x = Math.cos(time * 12) * 0.15;

      // Eyes glow cyan when walking
      this.leftEye.material.color.setHex(0x38bdf8);
      this.rightEye.material.color.setHex(0x38bdf8);
    } else {
      // SITTING STATE
      // Body sits back
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.18, 0.12);
      this.body.rotation.z = THREE.MathUtils.lerp(this.body.rotation.z, -Math.PI / 6, 0.12);
      
      // Head level
      this.head.position.x = THREE.MathUtils.lerp(this.head.position.x, 0.42, 0.12);
      this.head.position.y = THREE.MathUtils.lerp(this.head.position.y, 0.45, 0.12);
      this.head.rotation.z = THREE.MathUtils.lerp(this.head.rotation.z, Math.PI / 6, 0.12);

      // Front legs straight down
      this.legs[0].position.set(0.35, -0.4, -0.32);
      this.legs[1].position.set(0.35, -0.4, 0.32);
      this.legs[0].rotation.z = THREE.MathUtils.lerp(this.legs[0].rotation.z, Math.PI / 6, 0.12);
      this.legs[1].rotation.z = THREE.MathUtils.lerp(this.legs[1].rotation.z, Math.PI / 6, 0.12);

      // Back legs folded flat
      this.legs[2].position.set(-0.25, -0.45, -0.32);
      this.legs[3].position.set(-0.25, -0.45, 0.32);
      this.legs[2].rotation.z = THREE.MathUtils.lerp(this.legs[2].rotation.z, -Math.PI / 2.5, 0.12);
      this.legs[3].rotation.z = THREE.MathUtils.lerp(this.legs[3].rotation.z, -Math.PI / 2.5, 0.12);

      // Tail wags slowly (idle)
      this.tail.rotation.z = Math.sin(time * 3.5) * 0.15;
      this.tail.rotation.x = 0;

      // Face default forward angle
      this.catGroup.rotation.y = THREE.MathUtils.lerp(this.catGroup.rotation.y, Math.PI / 2.5, 0.05);

      // Eye color default neon pink
      this.leftEye.material.color.setHex(0xec4899);
      this.rightEye.material.color.setHex(0xec4899);
    }

    // Hover Over Link/Button (Excited State)
    if (this.isHovering) {
      // Rapid tail wagging
      this.tail.rotation.z = Math.sin(time * 22) * 0.5;
      
      // Head tilts inquisitively
      this.head.rotation.z = Math.sin(time * 10) * 0.15;
      
      // Cat jumps up and down / shakes slightly (excited bounce)
      this.catGroup.position.y += Math.sin(time * 18) * 0.08;
      
      // Scale up cat model (pounces/excited)
      const hoverScale = THREE.MathUtils.lerp(this.catGroup.scale.x, 0.65, 0.15);
      this.catGroup.scale.set(hoverScale, hoverScale, hoverScale);

      // Change eyes to glowing yellow (super excited!)
      this.leftEye.material.color.setHex(0xfacc15);
      this.rightEye.material.color.setHex(0xfacc15);
    } else {
      this.head.rotation.z = THREE.MathUtils.lerp(this.head.rotation.z, 0, 0.1);
      
      // Lerp scale back to normal
      const normalScale = THREE.MathUtils.lerp(this.catGroup.scale.x, 0.48, 0.1);
      this.catGroup.scale.set(normalScale, normalScale, normalScale);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
