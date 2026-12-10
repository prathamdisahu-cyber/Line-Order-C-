/**
 * Line Order – C++ Coding Challenge
 * 3D Coding Laboratory, Stylized Characters, Floating Symbols & Camera System
 * Built with Three.js (optimized for smooth 60fps on standard student laptops)
 */
(function (global) {
  'use strict';

  class LabScene3D {
    constructor(canvas) {
      this.canvas = canvas;
      this.clock = new THREE.Clock();
      this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
      this.currentScreen = 'home';
      this.teacherMood = 'idle';
      this.teacherMoodTimer = 0;
      this.modeAccent = 'normal';

      this.cameraTargetPos = new THREE.Vector3(0.4, 2.35, 6.2);
      this.cameraTargetLook = new THREE.Vector3(0, 1.35, 0);
      this.currentLookAt = new THREE.Vector3(0, 1.35, 0);
      this._desiredCamPos = new THREE.Vector3();

      this.floatingSymbols = [];
      this.confettiParticles = [];
      this.monitorUpdateTimer = 0;
      this.monitorScrollOffset = 0;
      this.blinkTimer = 0;
      this.isBlinking = false;
      this.isPaused = false;
      this.webGLReady = false;
      this.animFrameId = null;

      this.initRenderer();
      if (!this.webGLReady) return;
      this.initScene();
      this.initLights();
      this.buildLabEnvironment();
      this.buildWorkstation();
      this.buildStudentCharacter();
      this.buildTeacherCharacter();
      this.buildFloatingSymbols();
      this.buildAmbientParticles();
      this.buildConfettiSystem();
      this.bindEvents();

      this.animate();
    }

    initRenderer() {
      try {
        this.renderer = new THREE.WebGLRenderer({
          canvas: this.canvas,
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.12;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.webGLReady = true;
      } catch (err) {
        this.webGLReady = false;
      }
    }

    initScene() {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x060a18);
      this.scene.fog = new THREE.FogExp2(0x060a18, 0.036);

      this.camera = new THREE.PerspectiveCamera(
        46,
        window.innerWidth / window.innerHeight,
        0.1,
        60
      );
      this.camera.position.copy(this.cameraTargetPos);
      this.camera.lookAt(this.cameraTargetLook);
    }

    initLights() {
      const hemi = new THREE.HemisphereLight(0x7be0ff, 0x101733, 0.85);
      this.scene.add(hemi);

      // Soft warm-white key light casting clean shadows
      const keyLight = new THREE.DirectionalLight(0xeef6ff, 1.25);
      keyLight.position.set(4.5, 7.5, 5.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      this.scene.add(keyLight);

      // Cyan monitor glow near student workstation
      this.monitorLight = new THREE.PointLight(0x00e5ff, 1.5, 8);
      this.monitorLight.position.set(0.4, 1.75, 0.3);
      this.scene.add(this.monitorLight);

      // Violet/magenta depth light behind lab
      this.accentLight = new THREE.PointLight(0x8b5cf6, 2.0, 14);
      this.accentLight.position.set(-2.5, 3.2, -3.5);
      this.scene.add(this.accentLight);

      // Dedicated soft light for the teacher on the left
      this.teacherLight = new THREE.PointLight(0x38bdf8, 1.3, 7);
      this.teacherLight.position.set(-3.1, 2.4, 2.2);
      this.scene.add(this.teacherLight);
    }

    createFloorTexture() {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');

      ctx.fillStyle = '#090f24';
      ctx.fillRect(0, 0, 512, 512);

      // Subtle circuit grid
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.16)';
      ctx.lineWidth = 2;
      const step = 64;
      for (let i = 0; i <= 512; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 512);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
        ctx.stroke();
      }

      // Glowing intersection dots
      ctx.fillStyle = 'rgba(56, 189, 248, 0.38)';
      for (let x = 0; x <= 512; x += step) {
        for (let y = 0; y <= 512; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(8, 8);
      return tex;
    }

    buildLabEnvironment() {
      // Floor
      const floorGeo = new THREE.PlaneGeometry(34, 34);
      const floorMat = new THREE.MeshStandardMaterial({
        map: this.createFloorTexture(),
        roughness: 0.35,
        metalness: 0.55
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      this.scene.add(floor);

      // Glowing circular platform under workstation
      const padGeo = new THREE.CylinderGeometry(2.3, 2.45, 0.08, 48);
      const padMat = new THREE.MeshStandardMaterial({
        color: 0x0f1b3d,
        roughness: 0.3,
        metalness: 0.7
      });
      const pad = new THREE.Mesh(padGeo, padMat);
      pad.position.set(0.35, 0.04, 0.15);
      pad.receiveShadow = true;
      this.scene.add(pad);

      const ringGeo = new THREE.RingGeometry(2.28, 2.38, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      });
      this.deskRing = new THREE.Mesh(ringGeo, ringMat);
      this.deskRing.rotation.x = -Math.PI / 2;
      this.deskRing.position.set(0.35, 0.09, 0.15);
      this.scene.add(this.deskRing);

      // Teacher holographic podium on the left
      const tPad = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.25, 0.08, 40),
        padMat
      );
      tPad.position.set(-3.35, 0.04, 0.85);
      tPad.receiveShadow = true;
      this.scene.add(tPad);

      this.teacherRing = new THREE.Mesh(
        new THREE.RingGeometry(1.14, 1.22, 48),
        new THREE.MeshBasicMaterial({
          color: 0x34d399,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8
        })
      );
      this.teacherRing.rotation.x = -Math.PI / 2;
      this.teacherRing.position.set(-3.35, 0.09, 0.85);
      this.scene.add(this.teacherRing);

      // Curved futuristic architectural lab backdrop panels
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0x0c142c,
        roughness: 0.5,
        metalness: 0.6
      });
      const stripMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.65
      });

      for (let i = -3; i <= 3; i++) {
        const angle = i * 0.24;
        const radius = 8.5;
        const px = Math.sin(angle) * radius;
        const pz = -Math.cos(angle) * radius + 1.5;

        const panelGroup = new THREE.Group();
        const panel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 5.2, 0.22), wallMat);
        panel.position.y = 2.6;
        panel.receiveShadow = true;
        panelGroup.add(panel);

        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.4, 0.24), stripMat);
        strip.position.set(0.75, 2.6, 0.01);
        panelGroup.add(strip);

        // Glowing tech window accent
        if (i % 2 === 0) {
          const holoScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(1.15, 0.72),
            new THREE.MeshBasicMaterial({
              color: 0x1e3a8a,
              transparent: true,
              opacity: 0.45
            })
          );
          holoScreen.position.set(-0.08, 3.1, 0.13);
          panelGroup.add(holoScreen);
        }

        panelGroup.position.set(px, 0, pz);
        panelGroup.rotation.y = -angle;
        this.scene.add(panelGroup);
      }

      // Futuristic glowing data pillars
      const pillarPositions = [
        [-5.2, -2.8],
        [5.4, -2.5],
        [-5.8, 2.2],
        [5.9, 2.0]
      ];
      this.pillarRings = [];
      const pillarMat = new THREE.MeshStandardMaterial({
        color: 0x111c3d,
        roughness: 0.25,
        metalness: 0.8
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
        roughness: 0.1,
        metalness: 0.1
      });

      pillarPositions.forEach(([x, z], idx) => {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.48, 0.5, 20), pillarMat);
        base.position.set(x, 0.25, z);
        this.scene.add(base);

        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 4.2, 20), glassMat);
        tube.position.set(x, 2.5, z);
        this.scene.add(tube);

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.35, 20), pillarMat);
        cap.position.set(x, 4.7, z);
        this.scene.add(cap);

        const energyRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.32, 0.025, 10, 28),
          new THREE.MeshBasicMaterial({
            color: idx % 2 === 0 ? 0x00e5ff : 0xa855f7
          })
        );
        energyRing.rotation.x = Math.PI / 2;
        energyRing.position.set(x, 1.2 + idx * 0.5, z);
        this.scene.add(energyRing);
        this.pillarRings.push({ mesh: energyRing, offset: idx * 1.4 });
      });
    }

    createMonitorCanvas() {
      this.monitorCanvas = document.createElement('canvas');
      this.monitorCanvas.width = 512;
      this.monitorCanvas.height = 320;
      this.monitorCtx = this.monitorCanvas.getContext('2d');
      this.monitorTexture = new THREE.CanvasTexture(this.monitorCanvas);
      this.updateMonitorTexture();
      return this.monitorTexture;
    }

    updateMonitorTexture() {
      const ctx = this.monitorCtx;
      if (!ctx) return;

      ctx.fillStyle = '#070e21';
      ctx.fillRect(0, 0, 512, 320);

      // Window bar
      ctx.fillStyle = '#111d3a';
      ctx.fillRect(0, 0, 512, 32);
      const dots = ['#ef4444', '#f59e0b', '#22c55e'];
      dots.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(20 + i * 18, 16, 5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('main.cpp — Line Order Lab', 82, 20);

      const lines = [
        { text: '#include <iostream>', color: '#c084fc' },
        { text: 'using namespace std;', color: '#38bdf8' },
        { text: '', color: '#fff' },
        { text: 'int main() {', color: '#60a5fa' },
        { text: '  int level = 15;', color: '#34d399' },
        { text: '  cout << "Hello C++!" << endl;', color: '#fbbf24' },
        { text: '  for (int i = 1; i <= 3; i++) {', color: '#f472b6' },
        { text: '    cout << "Step " << i << endl;', color: '#fbbf24' },
        { text: '  }', color: '#f472b6' },
        { text: '  return 0;', color: '#38bdf8' },
        { text: '}', color: '#60a5fa' }
      ];

      ctx.font = '15px monospace';
      const total = lines.length;
      for (let r = 0; r < 10; r++) {
        const lineObj = lines[(r + this.monitorScrollOffset) % total];
        const y = 62 + r * 25;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.fillText(String(r + 1).padStart(2, '0'), 14, y);
        ctx.fillStyle = lineObj.color;
        ctx.fillText(lineObj.text, 48, y);
      }

      // Glowing terminal bar at bottom
      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.fillRect(14, 286, 484, 24);
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('> READY: C++ LAB ENGINE ONLINE _', 24, 302);

      this.monitorTexture.needsUpdate = true;
    }

    buildWorkstation() {
      const deskGroup = new THREE.Group();
      deskGroup.position.set(0.35, 0, -0.15);

      const deskTopMat = new THREE.MeshStandardMaterial({
        color: 0x16203c,
        roughness: 0.28,
        metalness: 0.65
      });
      const metalMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.35,
        metalness: 0.85
      });
      const neonMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });

      // Desk tabletop
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.09, 1.3), deskTopMat);
      top.position.set(0, 0.92, 0);
      top.castShadow = true;
      top.receiveShadow = true;
      deskGroup.add(top);

      // Neon edge trim
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.87, 0.025, 1.32), neonMat);
      trim.position.set(0, 0.92, 0);
      deskGroup.add(trim);

      // Desk legs
      [-1.22, 1.22].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.9, 0.85), metalMat);
        leg.position.set(lx, 0.45, 0);
        leg.castShadow = true;
        deskGroup.add(leg);
      });

      // Dual monitors
      const monTex = this.createMonitorCanvas();
      const screenMat = new THREE.MeshBasicMaterial({ map: monTex });
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0x0a0f1f,
        roughness: 0.3,
        metalness: 0.8
      });

      // Stand pole & base
      const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.3), metalMat);
      standBase.position.set(0, 0.98, -0.35);
      deskGroup.add(standBase);

      const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 12), metalMat);
      standPole.position.set(0, 1.24, -0.38);
      deskGroup.add(standPole);

      // Left main monitor
      const mon1Group = new THREE.Group();
      mon1Group.position.set(-0.56, 1.48, -0.25);
      mon1Group.rotation.y = 0.22;
      const mon1Frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.72, 0.05), bezelMat);
      mon1Frame.castShadow = true;
      mon1Group.add(mon1Frame);
      const mon1Screen = new THREE.Mesh(new THREE.PlaneGeometry(1.11, 0.65), screenMat);
      mon1Screen.position.z = 0.027;
      mon1Group.add(mon1Screen);
      deskGroup.add(mon1Group);

      // Right angled monitor
      const mon2Group = new THREE.Group();
      mon2Group.position.set(0.62, 1.48, -0.22);
      mon2Group.rotation.y = -0.26;
      const mon2Frame = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.7, 0.05), bezelMat);
      mon2Frame.castShadow = true;
      mon2Group.add(mon2Frame);
      const mon2Screen = new THREE.Mesh(new THREE.PlaneGeometry(1.01, 0.63), screenMat);
      mon2Screen.position.z = 0.027;
      mon2Group.add(mon2Screen);
      deskGroup.add(mon2Group);

      // RGB Desk Mat + Keyboard + Mouse
      const matMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 0.012, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x0b1228, roughness: 0.7 })
      );
      matMesh.position.set(0, 0.97, 0.25);
      deskGroup.add(matMesh);

      const kbMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.03, 0.23),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.6 })
      );
      kbMesh.position.set(-0.08, 0.99, 0.24);
      kbMesh.castShadow = true;
      deskGroup.add(kbMesh);

      const kbGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.62, 0.16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
      );
      kbGlow.rotation.x = -Math.PI / 2;
      kbGlow.position.set(-0.08, 1.007, 0.24);
      deskGroup.add(kbGlow);

      const mouseMesh = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.04, 0.05, 6, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3 })
      );
      mouseMesh.rotation.x = Math.PI / 2;
      mouseMesh.position.set(0.44, 0.99, 0.25);
      deskGroup.add(mouseMesh);

      // Glowing Holographic Mug on desk corner
      const mug = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.055, 0.13, 16),
        new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.25 })
      );
      mug.position.set(-1.05, 1.03, 0.22);
      deskGroup.add(mug);

      // Futuristic Ergonomic Gaming Chair
      const chair = new THREE.Group();
      chair.position.set(0, 0, 0.92);
      const chairMat = new THREE.MeshStandardMaterial({ color: 0x141d38, roughness: 0.45 });
      const chairAccent = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.3 });

      const chairBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.06, 18), metalMat);
      chairBase.position.y = 0.06;
      chair.add(chairBase);

      const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.48, 12), metalMat);
      chairStem.position.y = 0.3;
      chair.add(chairStem);

      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.58), chairMat);
      seat.position.y = 0.54;
      seat.castShadow = true;
      chair.add(seat);

      const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.78, 0.1), chairMat);
      backrest.position.set(0, 0.96, 0.24);
      backrest.rotation.x = 0.1;
      backrest.castShadow = true;
      chair.add(backrest);

      const backStripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.62, 0.115), chairAccent);
      backStripe.position.set(0, 0.96, 0.24);
      backStripe.rotation.x = 0.1;
      chair.add(backStripe);

      deskGroup.add(chair);
      this.scene.add(deskGroup);
    }

    createStylizedCharacter(opts) {
      const group = new THREE.Group();

      const skinMat = new THREE.MeshStandardMaterial({
        color: opts.skinColor,
        roughness: 0.55,
        metalness: 0.05
      });
      const outfitMat = new THREE.MeshStandardMaterial({
        color: opts.outfitColor,
        roughness: 0.45,
        metalness: 0.15
      });
      const pantsMat = new THREE.MeshStandardMaterial({
        color: opts.pantsColor,
        roughness: 0.55
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: opts.hairColor,
        roughness: 0.5
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: opts.accentColor,
        emissive: opts.accentColor,
        emissiveIntensity: 0.35,
        roughness: 0.25
      });

      // Torso (smooth capsule)
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.34, 10, 20), outfitMat);
      torso.position.y = 0.98;
      torso.castShadow = true;
      group.add(torso);

      // Glowing chest emblem
      const emblem = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.03), accentMat);
      emblem.position.set(0.09, 1.08, 0.23);
      group.add(emblem);

      // Neck & Head group
      const headGroup = new THREE.Group();
      headGroup.position.y = 1.45;

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.12, 14), skinMat);
      neck.position.y = -0.1;
      headGroup.add(neck);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 24, 24), skinMat);
      head.scale.set(1, 1.04, 0.96);
      head.castShadow = true;
      headGroup.add(head);

      // Friendly stylized hair cap + front tuft
      const hairTop = new THREE.Mesh(
        new THREE.SphereGeometry(0.245, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
        hairMat
      );
      hairTop.rotation.x = -0.22;
      hairTop.position.y = 0.02;
      headGroup.add(hairTop);

      const tuft = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.14, 6, 12), hairMat);
      tuft.rotation.z = 1.15;
      tuft.rotation.y = 0.3;
      tuft.position.set(-0.04, 0.2, 0.14);
      headGroup.add(tuft);

      // Expressive eyes (white sclera + dark iris + catchlight)
      const eyes = [];
      [-0.08, 0.08].forEach((ex) => {
        const eyeGroup = new THREE.Group();
        eyeGroup.position.set(ex, 0.02, 0.205);

        const iris = new THREE.Mesh(
          new THREE.SphereGeometry(0.032, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2 })
        );
        iris.scale.set(1, 1.15, 0.6);
        eyeGroup.add(iris);

        const glint = new THREE.Mesh(
          new THREE.SphereGeometry(0.011, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        glint.position.set(0.011, 0.014, 0.018);
        eyeGroup.add(glint);

        headGroup.add(eyeGroup);
        eyes.push(eyeGroup);
      });

      // Warm smile arc
      const smile = new THREE.Mesh(
        new THREE.TorusGeometry(0.05, 0.01, 8, 16, Math.PI * 0.8),
        new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.4 })
      );
      smile.rotation.z = Math.PI * 1.1;
      smile.position.set(0, -0.065, 0.208);
      headGroup.add(smile);

      // Optional headphones (Student) or glasses (Teacher)
      if (opts.hasHeadphones) {
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(0.255, 0.022, 10, 28, Math.PI),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 })
        );
        band.position.y = 0.04;
        headGroup.add(band);

        [-0.25, 0.25].forEach((hx) => {
          const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 16), accentMat);
          cup.rotation.z = Math.PI / 2;
          cup.position.set(hx, 0.02, 0);
          headGroup.add(cup);
        });
      }

      if (opts.hasGlasses) {
        const frameMat = new THREE.MeshStandardMaterial({
          color: 0xe2e8f0,
          metalness: 0.85,
          roughness: 0.2
        });
        [-0.08, 0.08].forEach((gx) => {
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 8, 20), frameMat);
          rim.position.set(gx, 0.02, 0.22);
          headGroup.add(rim);
        });
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.009, 0.009), frameMat);
        bridge.position.set(0, 0.025, 0.22);
        headGroup.add(bridge);
      }

      group.add(headGroup);

      // Articulated Left & Right Arms
      const leftArm = new THREE.Group();
      leftArm.position.set(-0.29, 1.15, 0);
      const lUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.32, 8, 12), outfitMat);
      lUpper.position.y = -0.18;
      lUpper.castShadow = true;
      leftArm.add(lUpper);
      const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), skinMat);
      lHand.position.y = -0.39;
      leftArm.add(lHand);
      group.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(0.29, 1.15, 0);
      const rUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.32, 8, 12), outfitMat);
      rUpper.position.y = -0.18;
      rUpper.castShadow = true;
      rightArm.add(rUpper);
      const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), skinMat);
      rHand.position.y = -0.39;
      rightArm.add(rHand);
      group.add(rightArm);

      // Legs (for standing teacher or seated student)
      const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.45, 8, 12), pantsMat);
      leftLeg.position.set(-0.11, 0.38, 0);
      leftLeg.castShadow = true;
      group.add(leftLeg);

      const rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.45, 8, 12), pantsMat);
      rightLeg.position.set(0.11, 0.38, 0);
      rightLeg.castShadow = true;
      group.add(rightLeg);

      return { group, headGroup, leftArm, rightArm, leftLeg, rightLeg, eyes };
    }

    buildStudentCharacter() {
      this.student = this.createStylizedCharacter({
        skinColor: 0xf6c39e,
        outfitColor: 0x2563eb,
        pantsColor: 0x1e293b,
        hairColor: 0x1e1b2e,
        accentColor: 0x00e5ff,
        hasHeadphones: true,
        hasGlasses: false
      });

      // Seat student on the chair facing the dual monitors (-Z)
      const sg = this.student.group;
      sg.position.set(0.35, 0.25, 0.74);
      sg.rotation.y = Math.PI; // facing monitors

      // Bend legs forward for sitting pose
      this.student.leftLeg.rotation.x = -Math.PI / 2.2;
      this.student.leftLeg.position.set(-0.11, 0.46, 0.24);
      this.student.rightLeg.rotation.x = -Math.PI / 2.2;
      this.student.rightLeg.position.set(0.11, 0.46, 0.24);

      // Arms reaching forward toward keyboard
      this.student.leftArm.rotation.x = -1.05;
      this.student.rightArm.rotation.x = -1.05;

      this.scene.add(sg);
    }

    buildTeacherCharacter() {
      this.teacher = this.createStylizedCharacter({
        skinColor: 0xf1b890,
        outfitColor: 0x0f766e,
        pantsColor: 0x1e293b,
        hairColor: 0x3b271c,
        accentColor: 0x34d399,
        hasHeadphones: false,
        hasGlasses: true
      });

      const tg = this.teacher.group;
      tg.position.set(-3.35, 0.08, 0.85);
      tg.rotation.y = 0.42; // angled warmly toward student & camera

      // Holographic tablet attached near teacher's left hand
      const tablet = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.2, 0.02),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.78
        })
      );
      tablet.position.set(0, -0.4, 0.14);
      tablet.rotation.x = -0.6;
      this.teacher.leftArm.add(tablet);
      this.teacher.tablet = tablet;

      this.scene.add(tg);
    }

    createSymbolBadgeTexture(symbol, color) {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');

      // Rounded glowing badge
      ctx.fillStyle = 'rgba(13, 23, 52, 0.85)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 8;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(18, 18, 220, 220, 38);
      } else {
        ctx.rect(18, 18, 220, 220);
      }
      ctx.fill();
      ctx.stroke();

      ctx.shadowColor = color;
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = symbol.length > 3 ? 'bold 58px monospace' : 'bold 88px monospace';
      ctx.fillText(symbol, 128, 132);

      return new THREE.CanvasTexture(c);
    }

    buildFloatingSymbols() {
      const items = [
        { text: 'C++', color: '#00e5ff', pos: [-2.8, 3.0, -1.8] },
        { text: '{ }', color: '#a855f7', pos: [2.8, 2.7, -1.6] },
        { text: '<<', color: '#34d399', pos: [3.6, 1.85, 0.9] },
        { text: ';', color: '#fbbf24', pos: [-1.4, 3.35, -2.5] },
        { text: 'int', color: '#38bdf8', pos: [1.6, 3.45, -2.4] },
        { text: '( )', color: '#f472b6', pos: [-4.2, 2.35, -0.6] },
        { text: '#inc', color: '#22d3ee', pos: [4.3, 3.1, -0.8] },
        { text: '0;', color: '#818cf8', pos: [-0.2, 3.7, -2.9] }
      ];

      items.forEach((item, idx) => {
        const tex = this.createSymbolBadgeTexture(item.text, item.color);
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), mat);
        mesh.position.set(item.pos[0], item.pos[1], item.pos[2]);
        this.scene.add(mesh);
        this.floatingSymbols.push({
          mesh,
          baseY: item.pos[1],
          phase: idx * 0.9,
          rotSpeed: (idx % 2 === 0 ? 1 : -1) * 0.35
        });
      });
    }

    buildAmbientParticles() {
      const count = 160;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const palette = [
        new THREE.Color(0x00e5ff),
        new THREE.Color(0x8b5cf6),
        new THREE.Color(0x34d399)
      ];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = Math.random() * 5.2 + 0.2;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 1;

        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const mat = new THREE.PointsMaterial({
        size: 0.065,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      this.ambientPoints = new THREE.Points(geo, mat);
      this.scene.add(this.ambientPoints);
    }

    buildConfettiSystem() {
      const geo = new THREE.BoxGeometry(0.07, 0.07, 0.02);
      const colors = [0x00e5ff, 0x34d399, 0xfbbf24, 0xf472b6, 0xa855f7];
      for (let i = 0; i < 65; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: colors[i % colors.length],
          transparent: true,
          opacity: 0
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.visible = false;
        this.scene.add(mesh);
        this.confettiParticles.push({
          mesh,
          vel: new THREE.Vector3(),
          life: 0,
          maxLife: 1
        });
      }
    }

    triggerCelebration() {
      this.setTeacherMood('celebrate', 2.8);
      this.confettiParticles.forEach((p) => {
        p.mesh.visible = true;
        p.mesh.position.set(
          -1.8 + (Math.random() - 0.5) * 3.5,
          1.4 + Math.random() * 1.1,
          0.6 + (Math.random() - 0.5) * 1.5
        );
        p.vel.set(
          (Math.random() - 0.5) * 3.8,
          2.2 + Math.random() * 3.2,
          (Math.random() - 0.5) * 2.5
        );
        p.life = 0;
        p.maxLife = 1.6 + Math.random() * 0.9;
        p.mesh.material.opacity = 1;
      });
    }

    setScreen(screenName) {
      this.currentScreen = screenName;
      if (screenName === 'home') {
        this.cameraTargetPos.set(0.55, 2.25, 5.75);
        this.cameraTargetLook.set(0.15, 1.35, -0.25);
      } else if (screenName === 'play') {
        // Frames the friendly 3D Teacher on the left while lab glows in background
        this.cameraTargetPos.set(-1.35, 1.95, 5.45);
        this.cameraTargetLook.set(-0.95, 1.32, 0.25);
      } else {
        // Panoramic lab view for levels / modes / progress / howto
        this.cameraTargetPos.set(-0.2, 2.7, 6.85);
        this.cameraTargetLook.set(0, 1.35, -0.5);
      }
    }

    setTeacherMood(mood, duration = 2.0) {
      this.teacherMood = mood;
      this.teacherMoodTimer = duration;
    }

    setModeAccent(mode) {
      this.modeAccent = mode;
      if (!this.accentLight || !this.deskRing) return;
      if (mode === 'time') {
        this.accentLight.color.setHex(0xf97316);
        this.deskRing.material.color.setHex(0xfb923c);
      } else if (mode === 'broken') {
        this.accentLight.color.setHex(0xeab308);
        this.deskRing.material.color.setHex(0xfacc15);
      } else if (mode === 'boss') {
        this.accentLight.color.setHex(0xef4444);
        this.deskRing.material.color.setHex(0xf43f5e);
      } else {
        this.accentLight.color.setHex(0x8b5cf6);
        this.deskRing.material.color.setHex(0x00e5ff);
      }
    }

    bindEvents() {
      this._onResize = () => {
        if (!this.renderer || !this.camera) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
      };
      this._onPointerMove = (e) => {
        this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      this._onVisibility = () => {
        this.isPaused = document.hidden;
        if (!this.isPaused) {
          this.clock.getDelta(); // reset delta spike after tab switch
        }
      };
      this._onContextLost = (e) => {
        e.preventDefault();
        this.isPaused = true;
      };
      this._onContextRestored = () => {
        this.isPaused = false;
      };

      window.addEventListener('resize', this._onResize);
      window.addEventListener('pointermove', this._onPointerMove);
      document.addEventListener('visibilitychange', this._onVisibility);
      this.canvas.addEventListener('webglcontextlost', this._onContextLost);
      this.canvas.addEventListener('webglcontextrestored', this._onContextRestored);
    }

    dispose() {
      if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
      if (this._onResize) window.removeEventListener('resize', this._onResize);
      if (this._onPointerMove) window.removeEventListener('pointermove', this._onPointerMove);
      if (this._onVisibility) document.removeEventListener('visibilitychange', this._onVisibility);
      if (this._onContextLost) this.canvas.removeEventListener('webglcontextlost', this._onContextLost);
      if (this._onContextRestored) this.canvas.removeEventListener('webglcontextrestored', this._onContextRestored);
      if (this.renderer) this.renderer.dispose();
    }

    animate() {
      this.animFrameId = requestAnimationFrame(() => this.animate());
      if (!this.webGLReady || this.isPaused) return;

      const dt = Math.min(this.clock.getDelta(), 0.05);
      const t = this.clock.elapsedTime;

      // Smooth mouse parallax
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

      const parallaxX = this.mouse.x * 0.28;
      const parallaxY = -this.mouse.y * 0.14;

      // Smooth camera interpolation (reusing cached Vector3 to avoid GC churn)
      this._desiredCamPos.set(
        this.cameraTargetPos.x + parallaxX,
        this.cameraTargetPos.y + parallaxY,
        this.cameraTargetPos.z
      );
      this.camera.position.lerp(this._desiredCamPos, 0.055);
      this.currentLookAt.lerp(this.cameraTargetLook, 0.065);
      this.camera.lookAt(this.currentLookAt);

      // Update monitor code scroll periodically
      this.monitorUpdateTimer += dt;
      if (this.monitorUpdateTimer > 0.55) {
        this.monitorUpdateTimer = 0;
        this.monitorScrollOffset = (this.monitorScrollOffset + 1) % 11;
        this.updateMonitorTexture();
      }

      // Natural blinking for both characters
      this.blinkTimer += dt;
      if (this.blinkTimer > 3.6) {
        this.isBlinking = true;
        if (this.blinkTimer > 3.74) {
          this.isBlinking = false;
          this.blinkTimer = 0;
        }
      }
      const eyeScaleY = this.isBlinking ? 0.12 : 1;
      [this.student, this.teacher].forEach((char) => {
        if (char && char.eyes) {
          char.eyes.forEach((e) => {
            e.scale.y = eyeScaleY;
          });
        }
      });

      // Student typing & breathing animation
      if (this.student) {
        this.student.group.position.y = 0.25 + Math.sin(t * 2.2) * 0.012;
        this.student.headGroup.rotation.y = Math.sin(t * 0.9) * 0.12;
        this.student.headGroup.rotation.x = Math.sin(t * 1.5) * 0.04;
        this.student.leftArm.rotation.x = -1.05 + Math.sin(t * 9.0) * 0.07;
        this.student.rightArm.rotation.x = -1.05 + Math.cos(t * 9.5) * 0.07;
      }

      // Teacher animation states
      if (this.teacher) {
        if (this.teacherMoodTimer > 0) {
          this.teacherMoodTimer -= dt;
          if (this.teacherMoodTimer <= 0) {
            this.teacherMood = 'idle';
          }
        }

        const tg = this.teacher.group;
        if (this.teacherMood === 'celebrate') {
          tg.position.y = 0.08 + Math.abs(Math.sin(t * 7.5)) * 0.28;
          this.teacher.leftArm.rotation.x = -2.4 + Math.sin(t * 10) * 0.2;
          this.teacher.rightArm.rotation.x = -2.4 + Math.cos(t * 10) * 0.2;
          this.teacher.rightArm.rotation.z = -0.35;
          this.teacher.headGroup.rotation.z = Math.sin(t * 8) * 0.1;
        } else if (this.teacherMood === 'hint' || this.teacherMood === 'explain') {
          tg.position.y = 0.08 + Math.sin(t * 2.4) * 0.015;
          this.teacher.rightArm.rotation.x = -1.15 + Math.sin(t * 4) * 0.12;
          this.teacher.rightArm.rotation.z = -0.35;
          this.teacher.leftArm.rotation.x = -0.55;
          this.teacher.headGroup.rotation.y = 0.25;
        } else if (this.teacherMood === 'encourage') {
          tg.position.y = 0.08 + Math.sin(t * 2.0) * 0.012;
          this.teacher.headGroup.rotation.z = Math.sin(t * 3.2) * 0.1;
          this.teacher.rightArm.rotation.x = -0.65;
          this.teacher.leftArm.rotation.x = -0.5;
        } else {
          // Calm encouraging idle
          tg.position.y = 0.08 + Math.sin(t * 2.1) * 0.015;
          this.teacher.leftArm.rotation.x = -0.55 + Math.sin(t * 1.8) * 0.06;
          this.teacher.rightArm.rotation.x = -0.15 + Math.cos(t * 1.6) * 0.08;
          this.teacher.rightArm.rotation.z = -0.12;
          this.teacher.headGroup.rotation.y = Math.sin(t * 0.8) * 0.14;
          this.teacher.headGroup.rotation.z = Math.sin(t * 1.1) * 0.03;
        }
      }

      // Floating C++ symbol badges
      this.floatingSymbols.forEach((item) => {
        item.mesh.position.y = item.baseY + Math.sin(t * 1.3 + item.phase) * 0.18;
        item.mesh.rotation.y = Math.sin(t * 0.6 + item.phase) * 0.35;
      });

      // Pillar energy rings
      if (this.pillarRings) {
        this.pillarRings.forEach((r) => {
          r.mesh.position.y = 1.1 + ((t * 0.65 + r.offset) % 3.2);
        });
      }

      // Ambient drifting particles
      if (this.ambientPoints) {
        const pos = this.ambientPoints.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) + dt * 0.22;
          if (y > 5.4) y = 0.2;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      }

      // Confetti burst update
      this.confettiParticles.forEach((p) => {
        if (!p.mesh.visible) return;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.mesh.visible = false;
          return;
        }
        p.vel.y -= 6.5 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.rotation.x += dt * 7;
        p.mesh.rotation.y += dt * 5;
        p.mesh.material.opacity = Math.max(0, 1 - p.life / p.maxLife);
      });

      this.renderer.render(this.scene, this.camera);
    }
  }

  global.LabScene3D = LabScene3D;
})(window);

