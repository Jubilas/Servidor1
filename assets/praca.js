// Praça Conecta: código do totem e do site (saiu do <script> embutido do index.html em 30/11/2026, MW-32).
    // ==========================================
    // BIBLIOTECA CENTRAL DE ÍCONES VETORIAIS E SÍMBOLOS GEOMÉTRICOS (TOTEM_ICONS)
    // ==========================================
    const TOTEM_ICONS = {
      sun: `<svg class="w-5 h-5 text-amber-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14l-1.41 1.41"></path></svg>`,
      rain: `<svg class="w-5 h-5 text-cyan-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M16 14v6m-4-4v6m-4-2v6"></path></svg>`,
      wind: `<svg class="w-5 h-5 text-emerald-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path><path d="M9.6 4.6A2 2 0 1 1 11 8H2"></path><path d="M12.6 19.4A2 2 0 1 0 14 16H2"></path></svg>`,
      night: `<svg class="w-5 h-5 text-indigo-400 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
      timer: `<svg class="w-5 h-5 animate-spin inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
      bell: `<svg class="w-5 h-5 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
      zen: `<svg class="w-5 h-5 text-sakura-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"></circle><path d="M12 9v4m-5 4 5-2 5 2m-8-2-2-4 5-2 5 2-2 4"></path></svg>`,
      organico: `<svg class="w-5 h-5 text-emerald-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.5 10-10 10Z"></path></svg>`,
      esporte: `<svg class="w-5 h-5 text-cyan-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 3a14 14 0 0 0 0 18M3 12h18"></path></svg>`,
      arte: `<svg class="w-5 h-5 text-amber-600 inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 2 6.5 5 8 1 .5 1.5-.5 1.5-1.5v-1c0-1.5 1-2.5 2.5-2.5h2c4 0 7-3 7-7 0-4.5-3.5-6-8-6Z"></path></svg>`,
      actGeneral: `<svg class="w-5 h-5 text-figma-textSecondary inline-block align-middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 17h14v-2l-3-3V5h1V3H7v2h1v7l-3 3v2z"></path></svg>`
    };
    window.TOTEM_ICONS = TOTEM_ICONS;

    function getActivityKind(iconKey) {
      if (!iconKey) return 'geral';
      const k = String(iconKey).toLowerCase();
      if (k.includes('zen') || k.includes('yoga') || iconKey === '\u{1F9D8}') return 'zen';
      if (k.includes('organico') || k.includes('feira') || k.includes('agro') || iconKey === '\u{1F955}') return 'organico';
      if (k.includes('esporte') || k.includes('basquete') || k.includes('volei') || k.includes('futsal') || iconKey === '\u{1F3C0}') return 'esporte';
      if (k.includes('arte') || k.includes('desenho') || k.includes('kids') || iconKey === '\u{1F3A8}') return 'arte';
      return 'geral';
    }

    function getTotemActivityIcon(iconKey) {
      const kind = getActivityKind(iconKey);
      return kind === 'geral' ? TOTEM_ICONS.actGeneral : TOTEM_ICONS[kind];
    }
    window.getTotemActivityIcon = getTotemActivityIcon;

    /**
     * TextScramble Engine
     * Reinvents text decoding animation on hover and load
     */
    class TextScramble {
      constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#_░▒▓◈◇桜0123456789CONECTA';
        this.update = this.update.bind(this);
      }
      
      setText(newText) {
        const oldText = this.el.innerText || '';
        const length = Math.max(oldText.length, newText.length);
        const { promise, resolve } = Promise.withResolvers(); // MW-35
        this.resolve = resolve;
        this.queue = [];
        
        for (let i = 0; i < length; i++) {
          const from = oldText[i] || '';
          const to = newText[i] || '';
          const start = Math.floor(Math.random() * 15);
          const end = start + Math.floor(Math.random() * 18);
          this.queue.push({ from, to, start, end });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
      }
      
      update() {
        let output = '';
        let complete = 0;
        
        for (let i = 0, n = this.queue.length; i < n; i++) {
          let { from, to, start, end, char } = this.queue[i];
          if (this.frame >= end) {
            complete++;
            output += to;
          } else if (this.frame >= start) {
            if (!char || Math.random() < 0.28) {
              char = this.randomChar();
              this.queue[i].char = char;
            }
            output += `<span class="scramble-char">${char}</span>`;
          } else {
            output += from;
          }
        }
        
        this.el.innerHTML = output;
        
        if (complete === this.queue.length) {
          this.resolve();
        } else {
          this.frameRequest = requestAnimationFrame(this.update);
          this.frame++;
        }
      }
      
      randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
      }
    }

    function triggerAllScrambles() {
      document.querySelectorAll('[data-scramble]').forEach((el) => {
        const target = el.getAttribute('data-scramble') || el.innerText;
        const fx = new TextScramble(el);
        fx.setText(target);
      });
    }

    // Global Toast Notification Helper
    function showToast(msg) {
      const toast = document.getElementById('toast');
      const text = document.getElementById('toast-message');
      if (toast && text) {
        text.innerText = msg;
        toast.classList.remove('opacity-0', '-translate-y-8');
        setTimeout(() => {
          toast.classList.add('opacity-0', '-translate-y-8');
        }, 3200);
      }
    }

    /**
     * Web Audio API Synthesizer for Zen bells and subtle clicks
     */
    class SoundEngine {
      constructor() {
        this.enabled = true;
        this.ctx = null;
      }

      init() {
        if (!this.ctx) {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (AudioContext) {
            this.ctx = new AudioContext();
          }
        }
      }

      unlock() {
        this.enabled = true;
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      toggle() {
        this.enabled = !this.enabled;
        if (this.enabled) {
          this.unlock();
          this.playBell(587.33); // D5
        }
        return this.enabled;
      }

      playClick() {
        if (!this.enabled || !this.ctx) return;
        try {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(640, this.ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.04);
          gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start();
          osc.stop(this.ctx.currentTime + 0.05);
        } catch(e) {}
      }

      playBell(freq = 659.25) {
        if (!this.enabled || !this.ctx) return;
        try {
          const now = this.ctx.currentTime;
          const osc1 = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(freq, now);
          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(freq * 1.5, now);

          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(this.ctx.destination);

          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 1.2);
          osc2.stop(now + 1.2);
        } catch(e) {}
      }

      playFurin() {
        if (!this.enabled || !this.ctx) return;
        const freqs = [1046.50, 1318.51, 1567.98, 1760.00, 2093.00];
        for (let i = 0; i < 3; i++) {
          const delay = i * 160 + (Math.random() * 60);
          const f = freqs[Math.floor(Math.random() * freqs.length)];
          setTimeout(() => this.playBell(f), delay);
        }
      }

      playRainDrops() {
        if (!this.enabled || !this.ctx) return;
        try {
          const now = this.ctx.currentTime;
          for (let i = 0; i < 4; i++) {
            const delay = i * 0.08;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800 + Math.random() * 600, now + delay);
            osc.frequency.exponentialRampToValueAtTime(320, now + delay + 0.05);
            gain.gain.setValueAtTime(0.04, now + delay);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.05);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + delay);
            osc.stop(now + delay + 0.06);
          }
        } catch(e) {}
      }

      playSuccess() {
        if (!this.enabled || !this.ctx) return;
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          setTimeout(() => this.playBell(freq), idx * 110);
        });
      }
    }

    const sound = new SoundEngine();

    /**
     * THREE.JS 3D SAKURA TREE ENGINE & REAL-TIME ASCII RASTERIZER PIPELINE
     */
    class Sakura3DEngine {
      constructor(webglCanvas, asciiCanvas) {
        this.webglCanvas = webglCanvas;
        this.asciiCanvas = asciiCanvas;
        this.asciiCtx = asciiCanvas.getContext('2d');

        // Engine State
        this.viewMode = 'ascii'; // 'ascii', 'hybrid', 'raw3d'
        this.autoRotate = true;
        this.rotationSpeed = 0.0008; // 0.2x por padrão
        this.windStrength = 1.0;
        this.targetWindStrength = 1.0;
        this.windGust = 0;
        this.glyphSize = 10; // 10 px por padrão
        this.contrast = 1.0; // 1.0x por padrão
        this.charsetKey = 'classic'; // ASCII clássico por padrão
        this.inkDarkness = 0.80; // 0.80x por padrão
        this.weatherMode = 'sun'; // 'sun', 'rain', 'wind', 'night'
        this.sakuraPhase = 3; // 1: Inverno/Dormência, 2: Tsubomi/Botões, 3: Mankai, 4: Hazakura/Folhas
        this.activePetalsCount = 380;
        this.canopyBlossoms = [];
        this.isRaining = false;
        this.rainCount = 260;
        this.rainData = [];

        // Charset glyph maps sorted from subtle stipple to dense ink luminance
        this.charsets = {
          sakura: ['·', '°', 'o', 'x', '桜', '枝', '木', '花', '咲', '◈', '◇', '●'],
          classic: ['.', ':', '-', '=', '+', '*', '%', '@', '#', 'W', '$', '8', '&'],
          cyber: ['·', '0', '1', 'x', '/', '\\', '[', ']', '{', '}', '<', '>', '#', '%'],
          architectural: ['·', '─', '│', '┼', '┌', '┐', '└', '┘', '▒', '░', '▓', '█']
        };

        // Camera user drag controls
        this.targetRotY = 0;
        this.targetRotX = 0;
        this.currentRotY = 0;
        this.currentRotX = 0;

        this.initThree();
        this.buildSakuraTree();
        this.buildFallingPetals();
        this.buildRain();
        this.resize();
      }

      initThree() {
        // Scene & WebGL Renderer with Transparent Alpha for warm washi paper background
        this.scene = new THREE.Scene();
        this.scene.background = null;

        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 16, window.innerWidth < 768 ? 52 : 42);

        // Cinematic Tab Navigation & Smooth Camera Targets
        this.targetCamPos = new THREE.Vector3(0, 16, window.innerWidth < 768 ? 52 : 42);
        this.targetLookAt = new THREE.Vector3(0, 10, 0);
        this.currentLookAt = new THREE.Vector3(0, 10, 0);
        this.defaultRotY = 0;
        this.defaultRotX = 0;
        this.targetBloomIntensity = 2.0;
        this.targetPetalDensity = 380;
        this.scrollScaleFactor = 1.0;
        this.targetTreeScale = new THREE.Vector3(1, 1, 1);
        this.targetContrast = 1.0;

        // Cinematic ASCII Boot Sequence State
        this.bootStartTime = performance.now();
        this.bootDuration = 1400; // 1.4s
        this.isBooting = true;
        this.bootProgress = 0;
        this.bootCompleted = false;

        this.renderer = new THREE.WebGLRenderer({
          canvas: this.webglCanvas,
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: true
        });
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.1;

        // Tree Root Pivot Group
        this.treeRoot = new THREE.Group();
        this.scene.add(this.treeRoot);

        // Warm Paper Ambient Lighting
        this.ambientLight = new THREE.AmbientLight(0xe5dac6, 1.4);
        this.scene.add(this.ambientLight);

        // Warm Sunlight
        this.sunLight = new THREE.DirectionalLight(0xfff6ea, 2.2);
        this.sunLight.position.set(25, 40, 20);
        this.scene.add(this.sunLight);

        // Deep Carmine / Crimson Rim Light for crisp edge definition
        this.rimLight = new THREE.PointLight(0xbe123c, 2.8, 60);
        this.rimLight.position.set(-25, 20, -15);
        this.scene.add(this.rimLight);

        // Warm Rose Ground Glow
        this.bloomLight = new THREE.PointLight(0xe11d48, 2.0, 50);
        this.bloomLight.position.set(0, 5, 10);
        this.scene.add(this.bloomLight);

        // Low-resolution Offscreen RenderTarget for fast ASCII pixel sampling
        this.renderTargetWidth = Math.floor(window.innerWidth / this.glyphSize);
        this.renderTargetHeight = Math.floor(window.innerHeight / this.glyphSize);
        this.renderTarget = new THREE.WebGLRenderTarget(this.renderTargetWidth, this.renderTargetHeight, {
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          format: THREE.RGBAFormat
        });
        this.pixelBuffer = new Uint8Array(this.renderTargetWidth * this.renderTargetHeight * 4);
      }

      buildSakuraTree() {
        this.canopyBlossoms = [];

        // Bark Materials with deep Japanese cedar tone (sumi wood)
        const barkMaterial = new THREE.MeshStandardMaterial({
          color: 0x3d2318,
          roughness: 0.85,
          metalness: 0.1
        });

        // Blossom Materials with varied shades of deep sakura crimson, rose & carmine ink (Phase 3: Mankai)
        const blossomColors = [0x9f1239, 0xbe123c, 0xe11d48, 0x881337, 0x4c0519];
        const blossomMaterials = blossomColors.map(c => new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.45,
          metalness: 0.05,
          emissive: c,
          emissiveIntensity: 0.15
        }));

        // Bud Materials (Phase 2: Tsubomi / Brotos Jovens)
        const budColors = [0x881337, 0x9f1239, 0x701a31];
        const budMaterials = budColors.map(c => new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.55,
          metalness: 0.05,
          emissive: c,
          emissiveIntensity: 0.1
        }));

        // Foliage Green Leaf Materials (Phase 4: Hazakura / Folhagem de Verão)
        const leafColors = [0x15803d, 0x16a34a, 0x22c55e, 0x14532d, 0x0f766e];
        const leafMaterials = leafColors.map(c => new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.42,
          metalness: 0.08,
          emissive: c,
          emissiveIntensity: 0.12
        }));

        // Shared blossom geometry for performance
        const blossomGeo = new THREE.DodecahedronGeometry(0.7, 0);

        // Recursive 3D Branch Builder
        const createBranch = (parentGroup, length, radius, angleZ, angleY, depth) => {
          const branchGroup = new THREE.Group();

          const cylinderGeo = new THREE.CylinderGeometry(radius * 0.7, radius, length, 7);
          cylinderGeo.translate(0, length / 2, 0);
          const branchMesh = new THREE.Mesh(cylinderGeo, barkMaterial);
          branchGroup.add(branchMesh);

          branchGroup.rotation.z = angleZ;
          branchGroup.rotation.y = angleY;
          parentGroup.add(branchGroup);

          const tipPosition = new THREE.Vector3(0, length, 0);

          if (depth > 0) {
            const nextGroup = new THREE.Group();
            nextGroup.position.copy(tipPosition);
            branchGroup.add(nextGroup);

            const numForks = depth === 4 ? 4 : (Math.random() > 0.4 ? 3 : 2);
            for (let i = 0; i < numForks; i++) {
              const spreadZ = (0.35 + Math.random() * 0.25) * (i % 2 === 0 ? 1 : -1);
              const spreadY = (Math.PI * 2 / numForks) * i + (Math.random() - 0.5) * 0.4;
              const nextLength = length * (0.68 + Math.random() * 0.15);
              const nextRadius = radius * 0.65;
              createBranch(nextGroup, nextLength, nextRadius, spreadZ, spreadY, depth - 1);
            }
          } else {
            // Canopy Blossom Clouds at branch tips
            const clusterSize = 7 + Math.floor(Math.random() * 6);
            for (let b = 0; b < clusterSize; b++) {
              const mat = blossomMaterials[Math.floor(Math.random() * blossomMaterials.length)];
              const blossom = new THREE.Mesh(blossomGeo, mat);
              blossom.position.set(
                (Math.random() - 0.5) * 3.5,
                length + (Math.random() - 0.5) * 3.2,
                (Math.random() - 0.5) * 3.5
              );
              const origScale = 0.7 + Math.random() * 0.6;
              blossom.scale.setScalar(origScale);
              blossom.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
              
              // Store biological phase variants on userData
              blossom.userData = {
                originalMat: mat,
                originalScale: origScale,
                budMat: budMaterials[b % budMaterials.length],
                leafMat: leafMaterials[b % leafMaterials.length]
              };
              this.canopyBlossoms.push(blossom);
              branchGroup.add(blossom);
            }
          }
        };

        // Main Trunk
        createBranch(this.treeRoot, 10, 1.8, 0, 0, 4);

        // Circular Minimalist Architectural Plinth (Base disk in charcoal sumi tone)
        const plinthGeo = new THREE.CylinderGeometry(14, 15, 0.8, 32);
        const plinthMat = new THREE.MeshStandardMaterial({
          color: 0x292524,
          roughness: 0.7,
          metalness: 0.2
        });
        const plinth = new THREE.Mesh(plinthGeo, plinthMat);
        plinth.position.y = -0.4;
        this.treeRoot.add(plinth);

        // Glowing Core Accent Ring on plinth
        const ringGeo = new THREE.RingGeometry(11.5, 12.2, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xbe123c,
          side: THREE.DoubleSide
        });
        this.plinthRing = new THREE.Mesh(ringGeo, ringMat);
        this.plinthRing.rotation.x = -Math.PI / 2;
        this.plinthRing.position.y = 0.02;
        this.treeRoot.add(this.plinthRing);
      }

      // Faixa horizontal onde as pétalas nascem. Com o painel translúcido, 1 em cada 3
      // pétalas também cai por trás dele; as demais continuam em volta da árvore.
      randomPetalX(i) {
        const wideMax = this.petalWideMaxX || 18;
        if (i % 3 === 0 && wideMax > 18) {
          return -18 + Math.random() * (wideMax + 18);
        }
        return (Math.random() - 0.5) * 36;
      }

      buildFallingPetals() {
        // Individual 3D falling petals with natural aerodynamic simulation
        this.petalCount = 380;
        this.petalsData = [];

        // Realistic curved petal geometry (cupped like an authentic sakura blossom petal)
        const petalGeo = new THREE.PlaneGeometry(0.85, 0.62, 3, 3);
        const posAttr = petalGeo.attributes.position;
        for (let vi = 0; vi < posAttr.count; vi++) {
          const vx = posAttr.getX(vi);
          const vy = posAttr.getY(vi);
          // Curve petal along Z axis so it catches light from any 3D angle
          const dist = Math.sqrt(vx * vx + vy * vy);
          posAttr.setZ(vi, Math.sin((1 - Math.min(1, dist / 0.5)) * Math.PI * 0.5) * 0.12);
          // Taper lower half like a real petal stem
          if (vy < 0) {
            posAttr.setX(vi, vx * (0.65 + 0.35 * (vy + 0.31) / 0.31));
          }
        }
        petalGeo.computeVertexNormals();

        // 3 tonal shades of Japanese cherry blossom
        const petalMaterials = [
          new THREE.MeshStandardMaterial({
            color: 0xe11d48, // Rose blossom
            roughness: 0.35,
            side: THREE.DoubleSide,
            emissive: 0x9f1239,
            emissiveIntensity: 0.22
          }),
          new THREE.MeshStandardMaterial({
            color: 0xbe123c, // Deep carmine
            roughness: 0.4,
            side: THREE.DoubleSide,
            emissive: 0x881337,
            emissiveIntensity: 0.18
          }),
          new THREE.MeshStandardMaterial({
            color: 0xf43f5e, // Bright pink
            roughness: 0.3,
            side: THREE.DoubleSide,
            emissive: 0xbe123c,
            emissiveIntensity: 0.28
          })
        ];

        // 4 tonal shades of fresh summer foliage leaves (Phase 4: Hazakura)
        const leafMaterials = [
          new THREE.MeshStandardMaterial({
            color: 0x16a34a, // Fresh emerald green
            roughness: 0.38,
            side: THREE.DoubleSide,
            emissive: 0x14532d,
            emissiveIntensity: 0.20
          }),
          new THREE.MeshStandardMaterial({
            color: 0x22c55e, // Bright young leaf
            roughness: 0.34,
            side: THREE.DoubleSide,
            emissive: 0x15803d,
            emissiveIntensity: 0.22
          }),
          new THREE.MeshStandardMaterial({
            color: 0x15803d, // Lush forest green
            roughness: 0.42,
            side: THREE.DoubleSide,
            emissive: 0x0f4024,
            emissiveIntensity: 0.16
          }),
          new THREE.MeshStandardMaterial({
            color: 0x4ade80, // Tender spring leaf
            roughness: 0.32,
            side: THREE.DoubleSide,
            emissive: 0x16a34a,
            emissiveIntensity: 0.25
          })
        ];

        this.fallingPetalMaterials = petalMaterials;
        this.fallingLeafMaterials = leafMaterials;

        this.petalsGroup = new THREE.Group();
        this.scene.add(this.petalsGroup);

        for (let i = 0; i < this.petalCount; i++) {
          const mat = petalMaterials[i % petalMaterials.length];
          const mesh = new THREE.Mesh(petalGeo, mat);
          const baseX = (Math.random() - 0.5) * 38;
          const baseY = Math.random() * 32 + 2;
          const baseZ = (Math.random() - 0.5) * 38;

          mesh.position.set(baseX, baseY, baseZ);
          this.petalsGroup.add(mesh);

          this.petalsData.push({
            mesh: mesh,
            baseX: baseX,
            baseZ: baseZ,
            windDriftX: 0,
            // Continuous downward fall speed (clearly descends from top to bottom)
            fallSpeed: 0.042 + Math.random() * 0.028,
            swayRadiusX: 1.2 + Math.random() * 1.5,
            swayRadiusZ: 0.8 + Math.random() * 1.1,
            swaySpeed: 0.02 + Math.random() * 0.02,
            phase: Math.random() * Math.PI * 2,
            flutterPhase: Math.random() * Math.PI * 2,
            flutterFreq: 0.04 + Math.random() * 0.03,
            tumbleSpeedY: (Math.random() - 0.5) * 0.025,
            baseTiltX: (Math.random() - 0.5) * 0.4,
            baseTiltZ: (Math.random() - 0.5) * 0.4
          });
        }
      }

      buildRain() {
        this.rainGroup = new THREE.Group();
        this.rainGroup.visible = false;
        this.scene.add(this.rainGroup);

        const dropGeo = new THREE.PlaneGeometry(0.12, 1.4);
        const dropMat = new THREE.MeshBasicMaterial({
          color: 0x1e3a5f,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85
        });

        for (let i = 0; i < this.rainCount; i++) {
          const mesh = new THREE.Mesh(dropGeo, dropMat);
          const x = (Math.random() - 0.5) * 55;
          const y = Math.random() * 45;
          const z = (Math.random() - 0.5) * 55;
          mesh.position.set(x, y, z);
          this.rainGroup.add(mesh);

          this.rainData.push({
            mesh: mesh,
            speedY: 0.9 + Math.random() * 0.45
          });
        }
      }

      burstPetals() {
        sound.playBell(784); // G5 chime
        this.windGust = 2.8;
        this.petalsData.forEach(p => {
          p.mesh.position.y += Math.random() * 3.5 + 1.0;
          p.windDriftX += (Math.random() - 0.2) * 5.0;
          p.flutterPhase += Math.random() * 3.0;
        });
      }

      resize() {
        // A árvore vive no palco do split view (não mais na janela inteira)
        const host = this.webglCanvas.parentElement;
        const w = Math.max(1, Math.round(host ? host.clientWidth : window.innerWidth));
        const h = Math.max(1, Math.round(host ? host.clientHeight : window.innerHeight));

        // A arte se estende por trás do painel translúcido, mas a árvore fica
        // centralizada na parte visível do palco (frustum deslocado via setViewOffset)
        let visibleW = w;
        let centerX = w / 2;
        const stageEl = document.getElementById('stage');
        if (host && stageEl) {
          const hostRect = host.getBoundingClientRect();
          const stageRect = stageEl.getBoundingClientRect();
          const left = Math.max(0, Math.min(w, stageRect.left - hostRect.left));
          visibleW = Math.max(1, Math.min(w - left, stageRect.width));
          centerX = left + visibleW / 2;
        }
        const fullW = 2 * Math.max(centerX, w - centerX);
        this.camera.aspect = fullW / h;
        if (fullW - w > 1) {
          this.camera.setViewOffset(fullW, h, fullW / 2 - centerX, 0, w, h);
        } else {
          this.camera.clearViewOffset();
        }
        const aspect = visibleW / h;

        // Enquadramento: a copa ocupa bem o palco visível, com folga embaixo
        // para a barra de controles. Palcos estreitos afastam a câmera.
        const halfFov = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
        const fitWidth = 18 / (halfFov * Math.max(0.4, aspect));
        const fitHeight = 26 / halfFov; // faixas baixas (celular/alcance): copa e base inteiras
        this.targetCamPos.set(0, 17, Math.round(Math.max(fitWidth, fitHeight)));

        // Largura do mundo visível à direita da árvore (atrás do painel), na
        // profundidade da árvore: é até onde as pétalas podem cair
        const worldPerPx = (2 * this.targetCamPos.z * halfFov) / h;
        const prevWide = this.petalWideMaxX || 18;
        this.petalWideMaxX = Math.max(18, (w - centerX) * worldPerPx - 2);
        if (this.petalsData && Math.abs(this.petalWideMaxX - prevWide) > 1) {
          this.petalsData.forEach((pd, i) => { if (i % 3 === 0) pd.baseX = this.randomPetalX(i); });
        }
        this.targetLookAt.set(0, 14, 0);
        this.glyphSize = w < 480 ? 8 : (w < 640 ? 9 : 10);
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(w, h);

        this.asciiCanvas.width = w;
        this.asciiCanvas.height = h;

        // Recalculate Offscreen RenderTarget resolution for ASCII sampling
        this.renderTargetWidth = Math.max(10, Math.floor(w / this.glyphSize));
        this.renderTargetHeight = Math.max(10, Math.floor(h / this.glyphSize));
        this.renderTarget.setSize(this.renderTargetWidth, this.renderTargetHeight);
        this.pixelBuffer = new Uint8Array(this.renderTargetWidth * this.renderTargetHeight * 4);

        const statGrid = document.getElementById('stat-grid');
        if (statGrid) statGrid.innerText = `${this.renderTargetWidth}x${this.renderTargetHeight}`;
      }

      rasterizeAscii() {
        const w = this.renderTargetWidth;
        const h = this.renderTargetHeight;
        const ctx = this.asciiCtx;
        const glyphSize = this.glyphSize;
        const charset = this.charsets[this.charsetKey] || this.charsets.sakura;
        const numChars = charset.length;
        const contrast = this.contrast;
        const inkFactor = this.inkDarkness || 0.48;

        // Render scene to low-res WebGL render target with clean transparent buffer
        this.renderer.setRenderTarget(this.renderTarget);
        this.renderer.clear();
        this.renderer.render(this.scene, this.camera);
        this.renderer.readRenderTargetPixels(this.renderTarget, 0, 0, w, h, this.pixelBuffer);
        this.renderer.setRenderTarget(null);

        // Clear ASCII 2D Canvas
        ctx.clearRect(0, 0, this.asciiCanvas.width, this.asciiCanvas.height);
        ctx.font = `bold ${glyphSize}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const buffer = this.pixelBuffer;
        const halfGlyph = glyphSize / 2;

        // Rasterize pixels to Monospace ASCII characters with Boot Unpack Scanline & Progressive Dispersion
        const isBoot = this.isBooting && this.bootProgress < 1;
        const visibleHeightRows = isBoot ? Math.floor(h * Math.min(1, this.bootProgress * 1.18)) : h;
        const activeRowCutoff = isBoot ? Math.max(0, h - visibleHeightRows) : 0;

        for (let y = 0; y < h; y++) {
          // WebGL buffers are inverted vertically (Y=0 at bottom)
          const targetY = (h - 1 - y);
          if (isBoot && targetY < activeRowCutoff) {
            continue; // Scanline unpack: rows emerge from base upwards
          }

          const isGlitchEdge = isBoot && (targetY >= activeRowCutoff && targetY < activeRowCutoff + 5);
          const posY = targetY * glyphSize + halfGlyph;

          for (let x = 0; x < w; x++) {
            const index = (y * w + x) * 4;
            const r = buffer[index];
            const g = buffer[index + 1];
            const b = buffer[index + 2];
            const a = buffer[index + 3];

            // Only render glyphs where 3D geometry exists
            if (a > 20) {
              let char;
              let darkR, darkG, darkB;

              if (isGlitchEdge && Math.random() > 0.25) {
                // Subtle matrix dispersion glitch at unpack frontier
                const glitchChars = ['·', '0', '1', 'x', '▒', '░', '█', '/', '\\', '+', '◈', '◇'];
                char = glitchChars[Math.floor(Math.random() * glitchChars.length)];
                darkR = Math.min(255, r + 80);
                darkG = Math.min(255, g + 85);
                darkB = Math.min(255, b + 140);
              } else {
                // Luminance formula
                let lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                lum = Math.pow(Math.min(1, Math.max(0, lum)), contrast);

                if (isBoot) {
                  // Progressive matrix dispersion resolving into solid character density
                  const resolveDist = targetY - activeRowCutoff;
                  const resolveChance = Math.min(1.0, (resolveDist + 1) / Math.max(1, visibleHeightRows * 0.45));
                  if (Math.random() > resolveChance) {
                    const matrixScatter = ['·', ':', '·', 'x', ' '];
                    char = matrixScatter[(x + y) % matrixScatter.length];
                  }
                }

                if (!char) {
                  if (this.isRaining && b > r + 10 && lum < 0.5) {
                    const rainGlyphs = ['│', '|', '/', '!', '·'];
                    char = rainGlyphs[(x + y) % rainGlyphs.length];
                  } else {
                    const charIndex = Math.min(numChars - 1, Math.max(0, Math.floor(lum * numChars)));
                    char = charset[charIndex];
                  }
                }

                // Authentic sumi-e calligraphy ink for warm day paper, and cool lunar highlights for night
                if (this.weatherMode === 'night') {
                  darkR = Math.max(30, Math.min(240, Math.round(r * 0.85 + 40)));
                  darkG = Math.max(35, Math.min(245, Math.round(g * 0.90 + 50)));
                  darkB = Math.max(60, Math.min(255, Math.round(b * 1.15 + 85)));
                } else {
                  const inkFactor = this.inkDarkness || 0.55;
                  darkR = Math.max(12, Math.min(220, Math.round(r * inkFactor)));
                  darkG = Math.max(10, Math.min(200, Math.round(g * inkFactor)));
                  darkB = Math.max(10, Math.min(200, Math.round(b * inkFactor)));
                }
              }

              const posX = x * glyphSize + halfGlyph;
              ctx.fillStyle = `rgb(${darkR}, ${darkG}, ${darkB})`;
              ctx.fillText(char, posX, posY);
            }
          }
        }
      }

      render(time) {
        // Boot progress tracking & staggered reveal
        if (this.isBooting) {
          const elapsed = performance.now() - this.bootStartTime;
          this.bootProgress = Math.min(1, elapsed / this.bootDuration);

          const pBar = document.getElementById('boot-progress-bar');
          if (pBar) pBar.style.width = `${Math.round(this.bootProgress * 100)}%`;

          const pText = document.getElementById('boot-status-text');
          if (pText) {
            if (this.bootProgress < 0.25) pText.innerText = 'INITIALIZING MATRIX VOXELS...';
            else if (this.bootProgress < 0.6) pText.innerText = 'UNPACKING BRANCH HIERARCHY...';
            else if (this.bootProgress < 0.95) pText.innerText = 'STABILIZING ASCII FIELD...';
            else pText.innerText = 'ASCII FIELD STABILIZED';
          }

          if (this.bootProgress >= 1 && !this.bootCompleted) {
            this.bootCompleted = true;
            this.isBooting = false;
            if (typeof triggerStaggeredUIReveal === 'function') {
              triggerStaggeredUIReveal();
            }
          }
        }

        // Auto-rotation & Magnetic Return (Spring-Back)
        const timeSinceDrag = Date.now() - (window.lastDragInteractionTime || 0);
        const shouldSpringBack = !window.isTreeDragging && (window.lastDragInteractionTime || 0) > 0 && timeSinceDrag >= 1500;

        if (shouldSpringBack) {
          // Retorno magnético só da inclinação (eixo X); o giro dado pela pessoa é mantido
          const dx = this.defaultRotX - this.targetRotX;
          this.targetRotX += dx * 0.05;

          // When close enough, snap to default tilt
          if (Math.abs(dx) < 0.002) {
            this.targetRotX = this.defaultRotX;
            window.lastDragInteractionTime = 0; // Settled back to rest
          }
        }
        if (this.autoRotate && !window.isTreeDragging) {
          // Auto-rotation continues from wherever the user left the tree
          this.targetRotY += this.rotationSpeed;
        }

        this.currentRotY += (this.targetRotY - this.currentRotY) * 0.08;
        this.currentRotX += (this.targetRotX - this.currentRotX) * 0.08;

        this.treeRoot.rotation.y = this.currentRotY;
        this.treeRoot.rotation.x = this.currentRotX;

        // Smooth tree morphological scaling & contrast interpolation
        if (this.targetTreeScale) {
          this.treeRoot.scale.lerp(this.targetTreeScale, 0.05);
        }
        if (this.targetContrast !== undefined) {
          this.contrast += (this.targetContrast - this.contrast) * 0.06;
        }

        // Smooth camera lerp for tab transitions & dynamic scroll scale
        const finalCamPos = this.targetCamPos.clone();
        if (this.scrollScaleFactor && this.scrollScaleFactor !== 1.0) {
          finalCamPos.z += (1 - this.scrollScaleFactor) * 16;
        }
        this.camera.position.lerp(finalCamPos, 0.06);
        this.currentLookAt.lerp(this.targetLookAt, 0.06);
        this.camera.lookAt(this.currentLookAt);

        // Smooth bloom lighting & petal density lerp
        if (this.bloomLight && this.targetBloomIntensity) {
          this.bloomLight.intensity += (this.targetBloomIntensity - this.bloomLight.intensity) * 0.05;
        }
        if (typeof this.targetPetalDensity === 'number' && this.activePetalsCount !== this.targetPetalDensity) {
          this.activePetalsCount += Math.round((this.targetPetalDensity - this.activePetalsCount) * 0.08);
        }

        // Update Cam readout in UI
        const camDegY = Math.round(((this.currentRotY * 180 / Math.PI) % 360 + 360) % 360);
        const camDegX = Math.round(this.currentRotX * 180 / Math.PI);
        const readout = document.getElementById('hero-cam-readout');
        if (readout) readout.innerText = `X: ${camDegX}° | Y: ${camDegY}°`;

        // Smooth wind interpolation & gust decay
        this.windStrength += (this.targetWindStrength - this.windStrength) * 0.05;
        if (this.windGust > 0.01) {
          this.windGust *= 0.95;
        } else {
          this.windGust = 0;
        }
        const activeWind = this.windStrength + this.windGust;

        // Natural Sakura Petal Aerodynamics (Direct Downward Fall from Canopy to Ground, NO Orbiting)
        for (let i = 0; i < this.petalCount; i++) {
          const p = this.petalsData[i];
          const mesh = p.mesh;

          // Only render petals active in the current biological phase
          if (i >= this.activePetalsCount) {
            mesh.visible = false;
            continue;
          }
          mesh.visible = true;

          p.phase += p.swaySpeed * (1 + activeWind * 0.2);
          p.flutterPhase += p.flutterFreq * (1 + activeWind * 0.25);

          // Direct, steady downward descent
          const drag = 0.85 + 0.15 * Math.abs(Math.sin(p.phase));
          mesh.position.y -= p.fallSpeed * drag;

          // Gentle horizontal left-right sway around anchored baseX / baseZ (eliminates circular orbit!)
          p.windDriftX += (activeWind - 1.0) * 0.02;
          mesh.position.x = p.baseX + Math.sin(p.phase) * p.swayRadiusX + p.windDriftX;
          mesh.position.z = p.baseZ + Math.cos(p.phase * 0.85) * p.swayRadiusZ;

          // Organic leaf rocking rotations (roll and pitch)
          mesh.rotation.z = Math.sin(p.phase) * 0.6 + Math.sin(p.flutterPhase) * 0.25 + p.baseTiltZ;
          mesh.rotation.x = Math.cos(p.phase * 0.7) * 0.4 + Math.cos(p.flutterPhase * 0.7) * 0.2 + p.baseTiltX;
          mesh.rotation.y += p.tumbleSpeedY;

          // Recycle petals reaching ground level back up to canopy height
          if (mesh.position.y < 0.2) {
            mesh.position.y = 28 + Math.random() * 8;
            p.baseX = this.randomPetalX(i);
            p.baseZ = (Math.random() - 0.5) * 36;
            p.windDriftX = activeWind > 2 ? -10 : 0;
            p.phase = Math.random() * Math.PI * 2;
          }
        }

        // Rain physics animation
        if (this.isRaining && this.rainGroup) {
          for (let i = 0; i < this.rainCount; i++) {
            const r = this.rainData[i];
            r.mesh.position.y -= r.speedY;
            r.mesh.position.x += (activeWind - 1.0) * 0.05;
            if (r.mesh.position.y < -0.5) {
              r.mesh.position.y = 35 + Math.random() * 8;
              r.mesh.position.x = (Math.random() - 0.5) * 55;
              r.mesh.position.z = (Math.random() - 0.5) * 55;
            }
          }
        }

        // Execution per Viewport Mode
        if (this.viewMode === 'raw3d') {
          // Render full resolution 3D WebGL directly
          this.renderer.setRenderTarget(null);
          this.renderer.render(this.scene, this.camera);
        } else if (this.viewMode === 'ascii') {
          // Pure ASCII Rasterizer Canvas
          this.rasterizeAscii();
        } else if (this.viewMode === 'hybrid') {
          // Render 3D with glow blur + ASCII on top
          this.renderer.setRenderTarget(null);
          this.renderer.render(this.scene, this.camera);
          this.rasterizeAscii();
        }
      }

      setTabState(tabKey) {
        this.currentTab = tabKey;
        if (typeof sound !== 'undefined' && sound.playClick) sound.playClick();
      }

      setWeather(mode) {
        this.weatherMode = mode;
        if (typeof window.renderWeatherDetails === 'function') window.renderWeatherDetails(mode);
        const iconHero = document.getElementById('hero-weather-icon-box');
        const tempHero = document.getElementById('hero-weather-temp');
        const condHero = document.getElementById('hero-weather-condition');
        const iconHeader = document.getElementById('header-weather-icon');
        const tempHeader = document.getElementById('header-weather-temp');

        // Reset weather buttons styling
        document.querySelectorAll('.weather-btn, .btn-weather-select').forEach(b => {
          if (b.getAttribute('data-weather') === mode || b.id === `btn-weather-${mode}`) {
            b.classList.add('active', 'bg-sakura-500', 'text-white');
            b.classList.remove('text-figma-textSecondary');
          } else {
            b.classList.remove('active', 'bg-sakura-500', 'text-white');
            b.classList.add('text-figma-textSecondary');
          }
        });

        if (mode === 'sun') {
          document.body.classList.remove('mode-night');
          if (this.plinthRing) this.plinthRing.material.color.setHex(0xbe123c);
          this.isRaining = false;
          if (this.rainGroup) this.rainGroup.visible = false;
          this.targetWindStrength = 1.0;
          this.windGust = 0;
          this.ambientLight.color.setHex(0xe5dac6);
          this.ambientLight.intensity = 1.4;
          this.sunLight.intensity = 2.2;
          this.sunLight.color.setHex(0xfff6ea);
          this.bloomLight.color.setHex(0xe11d48);
          this.bloomLight.intensity = 2.0;
          this.rimLight.color.setHex(0xbe123c);
          this.rimLight.intensity = 2.8;

          if (iconHero) iconHero.innerHTML = TOTEM_ICONS.sun;
          if (tempHero) tempHero.innerText = '24.2°C';
          if (condHero) condHero.innerText = 'Céu Claro com Brisa Leve';
          if (iconHeader) iconHeader.innerHTML = TOTEM_ICONS.sun;
          if (tempHeader) tempHeader.innerText = '24°C';
          sound.playClick();
          showToast('Clima da Praça: Ensolarado (24°C)');
        } else if (mode === 'rain') {
          document.body.classList.remove('mode-night');
          if (this.plinthRing) this.plinthRing.material.color.setHex(0xbe123c);
          this.isRaining = true;
          if (this.rainGroup) this.rainGroup.visible = true;
          this.targetWindStrength = 1.3;
          this.windGust = 0;
          this.ambientLight.color.setHex(0xb0bec5);
          this.ambientLight.intensity = 1.1;
          this.sunLight.intensity = 0.9;
          this.sunLight.color.setHex(0xd5e1ea);
          this.bloomLight.color.setHex(0xe11d48);
          this.bloomLight.intensity = 1.2;
          this.rimLight.color.setHex(0xbe123c);
          this.rimLight.intensity = 2.0;

          if (iconHero) iconHero.innerHTML = TOTEM_ICONS.rain;
          if (tempHero) tempHero.innerText = '20.5°C';
          if (condHero) condHero.innerText = 'Chuva Convectiva com Gotas ASCII';
          if (iconHeader) iconHeader.innerHTML = TOTEM_ICONS.rain;
          if (tempHeader) tempHeader.innerText = '20°C';
          sound.playRainDrops();
          showToast('Clima da Praça: Chuva Ativa em ASCII (20°C)');
        } else if (mode === 'wind') {
          document.body.classList.remove('mode-night');
          if (this.plinthRing) this.plinthRing.material.color.setHex(0xbe123c);
          this.isRaining = false;
          if (this.rainGroup) this.rainGroup.visible = false;
          this.targetWindStrength = 3.2;
          this.ambientLight.color.setHex(0xe5dac6);
          this.ambientLight.intensity = 1.4;
          this.sunLight.intensity = 2.2;
          this.sunLight.color.setHex(0xfff6ea);
          this.bloomLight.color.setHex(0xe11d48);
          this.bloomLight.intensity = 2.0;
          this.rimLight.color.setHex(0xbe123c);
          this.rimLight.intensity = 2.8;
          this.burstPetals();
          if (iconHero) iconHero.innerHTML = TOTEM_ICONS.wind;
          if (tempHero) tempHero.innerText = '22.0°C';
          if (condHero) condHero.innerText = 'Rajadas Fortes de Vento';
          if (iconHeader) iconHeader.innerHTML = TOTEM_ICONS.wind;
          if (tempHeader) tempHeader.innerText = '22°C';
          sound.playFurin();
          showToast('Clima da Praça: Ventania e Dança de Pétalas');
        } else if (mode === 'night') {
          document.body.classList.add('mode-night');
          if (this.plinthRing) this.plinthRing.material.color.setHex(0x38bdf8);
          this.isRaining = false;
          if (this.rainGroup) this.rainGroup.visible = false;
          this.targetWindStrength = 0.6;
          this.windGust = 0;
          // Cool lunar night lighting (ZERO orange)
          this.ambientLight.color.setHex(0x1a2333);
          this.ambientLight.intensity = 0.75;
          this.sunLight.intensity = 1.4;
          this.sunLight.color.setHex(0xb0c4de); // Silvery moonlight
          this.sunLight.position.set(-15, 40, 15);
          this.rimLight.color.setHex(0x38bdf8); // Ice blue rim
          this.rimLight.intensity = 2.2;
          this.bloomLight.color.setHex(0x818cf8); // Subtle mystical violet glow (NO ORANGE!)
          this.bloomLight.intensity = 0.9;

          if (iconHero) iconHero.innerHTML = TOTEM_ICONS.night;
          if (tempHero) tempHero.innerText = '18.4°C';
          if (condHero) condHero.innerText = 'Noite Enluarada Serena (Yozakura)';
          if (iconHeader) iconHeader.innerHTML = TOTEM_ICONS.night;
          if (tempHeader) tempHeader.innerText = '18°C';
          sound.playFurin();
          showToast('Clima da Praça: Noite Enluarada Serena');
        }
      }

      setSakuraPhase(phaseNum) {
        this.sakuraPhase = parseInt(phaseNum);

        // Update 3D Canopy and Falling Petals / Leaves
        if (this.sakuraPhase === 1) {
          // Fase 1: Dormência de Inverno (Galhos Nus / Fuyu-gomori)
          this.canopyBlossoms.forEach(m => m.visible = false);
          this.petalsGroup.visible = false;
          this.targetPetalDensity = 0;
          this.activePetalsCount = 0;
        } else if (this.sakuraPhase === 2) {
          // Fase 2: Botões Florais (Tsubomi / Brotos Jovens)
          this.canopyBlossoms.forEach(m => {
            m.visible = true;
            m.material = m.userData.budMat;
            m.scale.setScalar(m.userData.originalScale * 0.35);
          });
          if (this.petalsData && this.fallingPetalMaterials) {
            this.petalsData.forEach((pd, i) => {
              pd.mesh.material = this.fallingPetalMaterials[i % this.fallingPetalMaterials.length];
              pd.mesh.scale.set(0.75, 0.75, 0.75);
            });
          }
          this.petalsGroup.visible = true;
          this.targetPetalDensity = 35;
          this.activePetalsCount = 35;
        } else if (this.sakuraPhase === 3) {
          // Fase 3: Mankai (Plena Floração / Ápice)
          this.canopyBlossoms.forEach(m => {
            m.visible = true;
            m.material = m.userData.originalMat;
            m.scale.setScalar(m.userData.originalScale);
          });
          if (this.petalsData && this.fallingPetalMaterials) {
            this.petalsData.forEach((pd, i) => {
              pd.mesh.material = this.fallingPetalMaterials[i % this.fallingPetalMaterials.length];
              pd.mesh.scale.set(1.0, 1.0, 1.0);
            });
          }
          this.petalsGroup.visible = true;
          this.targetPetalDensity = 380;
          this.activePetalsCount = 380;
        } else if (this.sakuraPhase === 4) {
          // Fase 4: Hazakura (Folhas Verdes / Folhagem de Verão)
          this.canopyBlossoms.forEach(m => {
            m.visible = true;
            m.material = m.userData.leafMat;
            m.scale.setScalar(m.userData.originalScale * 0.95);
          });
          // Aplica materiais de folhas verdes e formato ovalado para as partículas caindo
          if (this.petalsData && this.fallingLeafMaterials) {
            this.petalsData.forEach((pd, i) => {
              pd.mesh.material = this.fallingLeafMaterials[i % this.fallingLeafMaterials.length];
              pd.mesh.scale.set(0.8, 1.45, 0.85);
            });
          }
          this.petalsGroup.visible = true;
          this.targetPetalDensity = 20; // Poucas folhas verdes caindo suavemente
          this.activePetalsCount = 20;
        }

        this.updatePhaseUI(this.sakuraPhase);
      }

      updatePhaseUI(phaseNum) {
        const pctEl = document.getElementById('radar-phase-pct');
        const pctLabel = document.getElementById('radar-phase-pct-label');
        const tagEl = document.getElementById('radar-phase-tag');
        const nameEl = document.getElementById('radar-phase-name');
        const descEl = document.getElementById('radar-phase-desc');
        const ssPhase = document.getElementById('screensaver-sakura-phase');
        const heroPetals = document.getElementById('hero-petals-readout');
        const inspectorPhase = document.getElementById('label-inspector-phase');

        const phaseData = {
          1: { pct: '0%', label: 'DORMINDO', tag: 'ESTÁGIO ATUAL: DORMANCY (冬籠り)', name: 'Dormência de Inverno (Galhos Nus)', desc: 'Galhos esculturais e poda preventiva de inverno.', ss: 'Cerejeira: Dormência de Inverno', petals: '0 ATIVAS (INVERNO)', insp: 'Fase 1: Inverno' },
          2: { pct: '25%', label: 'BROTOS', tag: 'ESTÁGIO ATUAL: TSUBOMI (蕾)', name: 'Botões Florais em Expansão', desc: 'Brotos rosados surgindo nos ramos com o vento.', ss: 'Cerejeira: Primeiros Botões (25%)', petals: '35 ATIVAS (BROTOS)', insp: 'Fase 2: Botões' },
          3: { pct: '88%', label: 'ABERTA', tag: 'ESTÁGIO ATUAL: MANKAI (満開)', name: 'Plena Floração Ativa', desc: 'Previsão do ápice: 08 de Outubro (3 dias)', ss: 'Cerejeiras em Flor (88%)', petals: '380 ATIVAS (MANKAI)', insp: 'Fase 3: Mankai' },
          4: { pct: '100%', label: 'VERDE', tag: 'ESTÁGIO ATUAL: HAZAKURA (葉桜)', name: 'Folhagem Verdejante de Verão', desc: 'Flores cederam lugar às folhas verdes frescas.', ss: 'Cerejeira: Folhas Verdes (Hazakura)', petals: '20 ATIVAS (FOLHAS)', insp: 'Fase 4: Hazakura' }
        };

        const cur = phaseData[phaseNum] || phaseData[3];
        if (pctEl) pctEl.innerText = cur.pct;
        if (pctLabel) pctLabel.innerText = cur.label;
        if (tagEl) tagEl.innerText = cur.tag;
        if (nameEl) nameEl.innerText = cur.name;
        if (descEl) descEl.innerHTML = cur.desc;
        if (ssPhase) ssPhase.innerText = cur.ss;
        if (heroPetals) heroPetals.innerText = cur.petals;
        if (inspectorPhase) inspectorPhase.innerText = cur.insp;

        const ringEl = document.getElementById('radar-phase-ring');
        if (ringEl) {
          const pctVal = parseInt(cur.pct) || 0;
          const offset = 251.2 * (1 - pctVal / 100);
          ringEl.style.strokeDashoffset = offset.toFixed(1);
        }

        // Update active classes on cards
        document.querySelectorAll('.phase-card').forEach(card => {
          card.classList.toggle('is-active', parseInt(card.getAttribute('data-phase')) === phaseNum);
        });

        // Chip da fase no palco da árvore
        const stagePhase = document.getElementById('stage-phase-label');
        if (stagePhase) {
          const shortNames = { 1: 'Dormência', 2: 'Botões · 25%', 3: 'Mankai · 88%', 4: 'Folhas verdes' };
          stagePhase.innerText = shortNames[phaseNum] || shortNames[3];
        }
        const stagePhaseTitle = document.getElementById('stage-phase-title');
        if (stagePhaseTitle) {
          stagePhaseTitle.innerText = phaseNum === 4 ? 'Folhas' : 'Pétalas';
        }

        // Update inspector buttons
        document.querySelectorAll('.btn-inspector-phase').forEach(b => {
          if (parseInt(b.getAttribute('data-phase')) === phaseNum) {
            b.classList.add('bg-sakura-500', 'text-white', 'font-bold', 'border-sakura-500');
            b.classList.remove('bg-[#D8CEB8]');
          } else {
            b.classList.remove('bg-sakura-500', 'text-white', 'font-bold', 'border-sakura-500');
            b.classList.add('bg-[#D8CEB8]');
          }
        });
      }

      setMode(mode) {
        this.viewMode = mode;
        const webgl = this.webglCanvas;
        const ascii = this.asciiCanvas;

        if (mode === 'ascii') {
          webgl.style.opacity = '0';
          ascii.style.opacity = '1';
          ascii.classList.remove('mode-hybrid-blend');
        } else if (mode === 'hybrid') {
          webgl.style.opacity = '0.55';
          webgl.style.filter = 'blur(4px) brightness(1.2)';
          ascii.style.opacity = '1';
          ascii.classList.add('mode-hybrid-blend');
        } else if (mode === 'raw3d') {
          webgl.style.opacity = '1';
          webgl.style.filter = 'none';
          ascii.style.opacity = '0';
          ascii.classList.remove('mode-hybrid-blend');
        }
      }

      exportAsciiSnapshot(cols = 70, rows = 35) {
        const charset = this.charsets[this.charsetKey] || this.charsets.sakura;
        const w = cols;
        const h = rows;
        const tempRT = new THREE.WebGLRenderTarget(w, h);
        const buf = new Uint8Array(w * h * 4);

        this.renderer.setRenderTarget(tempRT);
        this.renderer.clear();
        this.renderer.render(this.scene, this.camera);
        this.renderer.readRenderTargetPixels(tempRT, 0, 0, w, h, buf);
        this.renderer.setRenderTarget(null);
        tempRT.dispose();

        let out = "/* CONECTA — SAKURA 3D ASCII RASTER SNAPSHOT */\n";
        for (let y = h - 1; y >= 0; y--) {
          let line = '';
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const a = buf[idx + 3];
            if (a > 20) {
              const lum = (0.299 * buf[idx] + 0.587 * buf[idx + 1] + 0.114 * buf[idx + 2]) / 255;
              const cIdx = Math.min(charset.length - 1, Math.floor(lum * charset.length));
              line += charset[cIdx];
            } else {
              line += ' ';
            }
          }
          out += line + '\n';
        }
        return out;
      }
    }

    /**
     * THREE.JS 3D INTERACTIVE MAQUETTE STUDIO FOR PRAÇA CONECTA
     */
    class Park3DStudio {
      constructor(canvas) {
        this.canvas = canvas;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        this.camera.position.set(0, 32, 46);
        this.targetCamPos = new THREE.Vector3(0, 32, 46);
        this.targetLookAt = new THREE.Vector3(0, 0, 0);
        this.currentLookAt = new THREE.Vector3(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({
          canvas: canvas,
          antialias: true,
          alpha: true
        });
        this.renderer.setClearColor(0xDDD4BF, 1);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);

        this.orbitGroup = new THREE.Group();
        this.scene.add(this.orbitGroup);

        this.isDragging = false;
        this.prevMouseX = 0;
        this.prevMouseY = 0;
        this.rotY = -0.3;
        this.rotX = 0.2;
        this.targetRotY = -0.3;
        this.targetRotX = 0.2;

        this.poiData = {
          all: {
            title: "Visão Aérea da Praça Conecta",
            desc: "Área total de 14.500 m² integrando o traçado histórico em bloquetes, canteiros orgânicos, quadra poliesportiva, memorial das cerejeiras e convivência.",
            coord: "Uberlândia - Setor Central",
            status: "ABERTO 24H",
            camOffset: new THREE.Vector3(0, 36, 48),
            look: new THREE.Vector3(0, 0, 0)
          },
          bancos: {
            title: "Canteiro Central & Bancos Tradicionais",
            desc: "Espaço preservado com os clássicos bancos de concreto, mureta circular de tijolinho e frondosa árvore nativa de sombra inspirada no traçado original da praça.",
            coord: "Centro da Praça (Área de Convivência)",
            status: "SOMBRA FRESCA",
            camOffset: new THREE.Vector3(2, 9, 14),
            look: new THREE.Vector3(0, 1.2, 0)
          },
          quadra: {
            title: "Quadra Poliesportiva Conecta",
            desc: "Piso esportivo amortecido com pintura epóxi, marcações oficiais de basquete e futsal, alambrado de proteção e iluminação inteligente.",
            coord: "Setor Noroeste (Ao lado da Alameda)",
            status: "EM USO (22m)",
            camOffset: new THREE.Vector3(-15, 16, 20),
            look: new THREE.Vector3(-13, 1, -2)
          },
          sakura: {
            title: "Bosque das Cerejeiras (Memorial Sakura)",
            desc: "Alameda arborizada com cerejeiras japonesas floridas, bancos sombreados, caminho de pedras e pétalas sobre o calçamento.",
            coord: "Setor Leste (Bosque Botânico)",
            status: "88% FLORADA",
            camOffset: new THREE.Vector3(15, 15, 15),
            look: new THREE.Vector3(11, 2, -4)
          },
          lago: {
            title: "Espelho d'Água Bioclimático & Fonte",
            desc: "Pequeno lago ornamental com circulação contínua e fonte d'água refrescante que reduz a temperatura do ar e atrai pássaros nativos.",
            coord: "Setor Central-Norte",
            status: "FONTE ATIVA",
            camOffset: new THREE.Vector3(0, 14, 16),
            look: new THREE.Vector3(0, 0.5, -7)
          },
          play: {
            title: "Playground & Espaço da Criança",
            desc: "Parquinho com balanços de madeira tratada, gangorra clássica, caixa de areia limpa e brinquedos inclusivos para as famílias do bairro.",
            coord: "Setor Sudoeste",
            status: "LIBERADO",
            camOffset: new THREE.Vector3(-12, 12, 18),
            look: new THREE.Vector3(-10, 1, 10)
          },
          totem: {
            title: "Totem Digital Interativo Conecta",
            desc: "Ponto de autoatendimento municipal inteligente com consulta de clima, agendamento de quadra, informações botânicas e acervo histórico.",
            coord: "Entrada Principal Sul",
            status: "ONLINE",
            camOffset: new THREE.Vector3(0, 10, 22),
            look: new THREE.Vector3(0, 1.2, 14)
          }
        };

        this.buildMaquette();
        this.initEvents();
        this.animate();
        this.setPoi('all');
      }

      buildMaquette() {
        // Shadow configuration on renderer
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Lighting
        const amb = new THREE.AmbientLight(0xfff6ea, 1.25);
        this.scene.add(amb);

        const sun = new THREE.DirectionalLight(0xffedd5, 1.85);
        sun.position.set(24, 40, 22);
        sun.castShadow = true;
        sun.shadow.mapSize.width = 1024;
        sun.shadow.mapSize.height = 1024;
        sun.shadow.camera.near = 10;
        sun.shadow.camera.far = 100;
        const d = 30;
        sun.shadow.camera.left = -d;
        sun.shadow.camera.right = d;
        sun.shadow.camera.top = d;
        sun.shadow.camera.bottom = -d;
        sun.shadow.bias = -0.001;
        this.scene.add(sun);

        // Fill Light for soft realistic ambient occlusion
        const fillLight = new THREE.DirectionalLight(0xc5dff8, 0.55);
        fillLight.position.set(-20, 25, -20);
        this.scene.add(fillLight);

        // 1. BASE PLINTH & GENERAL COBBLESTONE GROUND
        const baseGeo = new THREE.BoxGeometry(50, 1.2, 44);
        const baseMat = new THREE.MeshStandardMaterial({ color: 0xDDD4BF, roughness: 0.85 });
        const base = new THREE.Mesh(baseGeo, baseMat);
        base.position.y = -0.6;
        base.receiveShadow = true;
        this.orbitGroup.add(base);

        // Main Ground Walkways - Interlocking terracotta/brick cobblestone (paralelepípedo / bloquete)
        // Like the authentic plaza paving in the photo!
        const paveGeo = new THREE.PlaneGeometry(48, 42);
        const paveMat = new THREE.MeshStandardMaterial({
          color: 0xA77457, // warm terracotta brick pavement
          roughness: 0.82,
          metalness: 0.05
        });
        const pavement = new THREE.Mesh(paveGeo, paveMat);
        pavement.rotation.x = -Math.PI / 2;
        pavement.position.y = 0.02;
        pavement.receiveShadow = true;
        this.orbitGroup.add(pavement);

        // Materials cache
        const grassMat1 = new THREE.MeshStandardMaterial({ color: 0x5D8C3E, roughness: 0.9 }); // lush lawn
        const grassMat2 = new THREE.MeshStandardMaterial({ color: 0x4D7A32, roughness: 0.92 }); // dense lawn
        const curbMat = new THREE.MeshStandardMaterial({ color: 0xDCD5C6, roughness: 0.7 }); // concrete curb (meio-fio)
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4A3324, roughness: 0.85 }); // natural bark
        const leavesMat1 = new THREE.MeshStandardMaterial({ color: 0x366527, roughness: 0.65 }); // leafy green canopy
        const leavesMat2 = new THREE.MeshStandardMaterial({ color: 0x4B7E35, roughness: 0.65 }); // medium green canopy
        const leavesMat3 = new THREE.MeshStandardMaterial({ color: 0x2A521E, roughness: 0.7 }); // dark emerald canopy
        const sakuraMat = new THREE.MeshStandardMaterial({ color: 0xBE123C, roughness: 0.45, emissive: 0x9F1239, emissiveIntensity: 0.15 }); // sakura pink
        const concreteBenchMat = new THREE.MeshStandardMaterial({ color: 0xD6D3D1, roughness: 0.65 }); // concrete bench slab
        const concreteLegMat = new THREE.MeshStandardMaterial({ color: 0xA8A29E, roughness: 0.75 }); // bench legs
        const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.4, metalness: 0.5 }); // steel hardware

        // Helper: Create an organic grass island with raised concrete curb (meio-fio)
        const createGrassBed = (shapeType, w, d, x, z, r = 0, mat = grassMat1) => {
          const bedGroup = new THREE.Group();
          bedGroup.position.set(x, 0, z);
          bedGroup.rotation.y = r;

          if (shapeType === 'rect') {
            const curb = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, d), curbMat);
            curb.position.y = 0.11;
            curb.castShadow = true;
            curb.receiveShadow = true;
            bedGroup.add(curb);

            const grass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.4, 0.26, d - 0.4), mat);
            grass.position.y = 0.13;
            grass.receiveShadow = true;
            bedGroup.add(grass);
          }
          this.orbitGroup.add(bedGroup);
          return bedGroup;
        };

        // 2. REALISTIC LAWN ISLANDS (CANTEIROS COM MEIO-FIO)
        createGrassBed('rect', 15, 14, 14, -12, 0.1, grassMat1);
        createGrassBed('rect', 16, 12, 13, 9, -0.05, grassMat2);
        createGrassBed('rect', 6, 22, -20, -3, 0, grassMat1);
        createGrassBed('rect', 12, 11, -12, 12, 0.08, grassMat2);

        // 3. CANTEIRO CENTRAL CIRCULAR COM MURETA E ÁRVORE (IDÊNTICO À FOTO DO USUÁRIO!)
        const centralPlanter = new THREE.Group();
        centralPlanter.position.set(0, 0, 0);

        // Mureta circular de tijolo/concreto aparente
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x9A684D, roughness: 0.8 });
        const wallCurb = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.45, 32), wallMat);
        wallCurb.position.y = 0.225;
        wallCurb.castShadow = true;
        wallCurb.receiveShadow = true;
        centralPlanter.add(wallCurb);

        // Tampa de acabamento em pedra/concreto na mureta
        const wallCap = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.7, 0.08, 32), curbMat);
        wallCap.position.y = 0.46;
        wallCap.castShadow = true;
        centralPlanter.add(wallCap);

        // Terra / grama interna no canteiro elevado
        const innerSoil = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.45, 32), grassMat1);
        innerSoil.position.y = 0.25;
        innerSoil.receiveShadow = true;
        centralPlanter.add(innerSoil);

        // Árvore jovem no centro da mureta (como na foto!)
        const cTreeTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 2.8, 8), trunkMat);
        cTreeTrunk.position.set(0, 1.6, 0);
        cTreeTrunk.castShadow = true;
        centralPlanter.add(cTreeTrunk);

        const cTreeCanopy = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5, 1), leavesMat2);
        cTreeCanopy.position.set(0, 3.4, 0);
        cTreeCanopy.scale.set(1.1, 0.9, 1.1);
        cTreeCanopy.castShadow = true;
        centralPlanter.add(cTreeCanopy);

        this.orbitGroup.add(centralPlanter);

        // 4. BANCOS TRADICIONAIS DE CONCRETO (FIÉIS AOS BANCOS DA FOTO!)
        const createConcreteBench = (x, z, rotY) => {
          const bench = new THREE.Group();
          bench.position.set(x, 0, z);
          bench.rotation.y = rotY;

          // 2 Pés de concreto chanfrado
          [-0.75, 0.75].forEach(lx => {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.44, 0.48), concreteLegMat);
            leg.position.set(lx, 0.22, 0);
            leg.castShadow = true;
            bench.add(leg);
          });

          // Assento de concreto cinza claro
          const seat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.09, 0.52), concreteBenchMat);
          seat.position.set(0, 0.46, 0);
          seat.castShadow = true;
          seat.receiveShadow = true;
          bench.add(seat);

          // Encosto de concreto inclinado
          const backrest = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 0.08), concreteBenchMat);
          backrest.position.set(0, 0.72, -0.22);
          backrest.rotation.x = -0.18;
          backrest.castShadow = true;
          bench.add(backrest);

          this.orbitGroup.add(bench);
          return bench;
        };

        // Disposição dos bancos:
        // Par de bancos no caminho principal em primeiro plano (como na foto do usuário):
        createConcreteBench(-2.2, 5.5, 0.15);
        createConcreteBench(1.2, 5.8, -0.1);

        // Bancos ao redor do canteiro central:
        createConcreteBench(4.8, 0, -Math.PI / 2);
        createConcreteBench(-4.8, 0, Math.PI / 2);
        createConcreteBench(0, -4.8, 0);

        // Bancos de apoio perto da quadra e no bosque:
        createConcreteBench(-6.5, -4.5, Math.PI / 2);
        createConcreteBench(8.5, -7.5, -0.3);
        createConcreteBench(8.5, 8.5, 0.2);

        // 5. ÁRVORES FRONDOSAS E NATIVAS (COPAS ORGÂNICAS EM MÚLTIPLOS CLUSTERS)
        const createRealisticTree = (x, z, scale = 1, isSakura = false) => {
          const tree = new THREE.Group();
          tree.position.set(x, 0, z);

          // Tronco com base mais grossa
          const trunkGeo = new THREE.CylinderGeometry(0.18 * scale, 0.32 * scale, 3.4 * scale, 8);
          const trunk = new THREE.Mesh(trunkGeo, trunkMat);
          trunk.position.y = (3.4 * scale) / 2;
          trunk.castShadow = true;
          trunk.receiveShadow = true;
          tree.add(trunk);

          // Copa com múltiplos volumes sobrepostos
          const foliageMat = isSakura ? sakuraMat : (Math.random() > 0.5 ? leavesMat1 : leavesMat3);
          const canopyGroup = new THREE.Group();
          canopyGroup.position.y = 3.2 * scale;

          // Cluster central principal
          const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8 * scale, 1), foliageMat);
          c1.scale.set(1.1, 0.95, 1.1);
          c1.castShadow = true;
          canopyGroup.add(c1);

          // Clusters periféricos para dar formato orgânico frondoso
          const clusterOffsets = [
            [-0.7, 0.4, 0.5, 1.1],
            [0.8, 0.2, -0.6, 1.0],
            [0.2, 0.6, 0.7, 0.9],
            [-0.5, -0.2, -0.6, 1.05]
          ];
          clusterOffsets.forEach(([cx, cy, cz, cs]) => {
            const subMat = isSakura ? sakuraMat : (Math.random() > 0.5 ? leavesMat2 : foliageMat);
            const sub = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2 * scale * cs, 1), subMat);
            sub.position.set(cx * scale, cy * scale, cz * scale);
            sub.castShadow = true;
            canopyGroup.add(sub);
          });

          tree.add(canopyGroup);
          this.orbitGroup.add(tree);
          return tree;
        };

        // Árvores Frondosas Nativas (como na foto):
        createRealisticTree(13, -13, 1.25);
        createRealisticTree(17, -9, 1.1);
        createRealisticTree(11, -8, 1.3);
        createRealisticTree(7, -14, 0.95);
        createRealisticTree(-18, -13, 1.2);
        createRealisticTree(-18, 5, 1.15);
        createRealisticTree(-7, 14, 1.0);
        createRealisticTree(-14, 15, 1.2);

        // Bosque das Cerejeiras (Sakura) no Setor Leste:
        createRealisticTree(9, 7, 1.05, true);
        createRealisticTree(14, 6, 1.15, true);
        createRealisticTree(12, 11, 1.1, true);
        createRealisticTree(16, 10, 0.95, true);
        createRealisticTree(8, 11, 0.85, true);

        // 6. POSTES DE ILUMINAÇÃO PÚBLICA (COMO NA FOTO!)
        const createStreetLamp = (x, z) => {
          const lamp = new THREE.Group();
          lamp.position.set(x, 0, z);

          // Haste tubular
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 5.4, 8), steelMat);
          pole.position.y = 2.7;
          pole.castShadow = true;
          lamp.add(pole);

          // Braço curvado no topo
          const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), steelMat);
          arm.position.set(0.4, 5.3, 0);
          arm.rotation.z = -0.1;
          lamp.add(arm);

          // Luminária retangular LED apontada para baixo
          const headMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
          const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.22), headMat);
          head.position.set(0.8, 5.25, 0);
          lamp.add(head);

          // Ponto de luz emissivo
          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.02, 0.16), new THREE.MeshBasicMaterial({ color: 0xFFFBEB }));
          bulb.position.set(0.8, 5.2, 0);
          lamp.add(bulb);

          this.orbitGroup.add(lamp);
        };

        createStreetLamp(-4, 4.5);
        createStreetLamp(4, -4.5);
        createStreetLamp(-15, -1);
        createStreetLamp(12, 1);

        // 7. LIXEIRA PÚBLICA DE PRAÇA (AZUL/POSTE - FIEL À FOTO!)
        const createTrashBin = (x, z) => {
          const bin = new THREE.Group();
          bin.position.set(x, 0, z);

          // Haste fina de fixação
          const binPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), steelMat);
          binPole.position.y = 0.7;
          binPole.castShadow = true;
          bin.add(binPole);

          // Tambor azul clássico de praça
          const drumMat = new THREE.MeshStandardMaterial({ color: 0x0284C7, roughness: 0.4 });
          const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.48, 16), drumMat);
          drum.position.set(0.12, 0.72, 0);
          drum.castShadow = true;
          bin.add(drum);

          this.orbitGroup.add(bin);
        };

        // Lixeira ao lado dos bancos da frente (como na foto!)
        createTrashBin(-0.8, 5.7);
        createTrashBin(6.5, -0.5);

        // 8. QUADRA POLIESPORTIVA REALISTA
        const courtGroup = new THREE.Group();
        courtGroup.position.set(-13, 0.05, -3);

        // Moldura verde externa da quadra
        const apronMat = new THREE.MeshStandardMaterial({ color: 0x15803D, roughness: 0.5 });
        const apron = new THREE.Mesh(new THREE.BoxGeometry(13, 0.12, 20), apronMat);
        apron.position.y = 0.06;
        apron.receiveShadow = true;
        courtGroup.add(apron);

        // Piso azul esportivo oficial
        const courtFloorMat = new THREE.MeshStandardMaterial({ color: 0x1E40AF, roughness: 0.42 });
        const courtFloor = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.14, 17), courtFloorMat);
        courtFloor.position.y = 0.07;
        courtFloor.receiveShadow = true;
        courtGroup.add(courtFloor);

        // Linhas de demarcação branca na quadra
        const lineMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
        const centerLine = new THREE.Mesh(new THREE.BoxGeometry(10.3, 0.15, 0.1), lineMat);
        centerLine.position.y = 0.08;
        courtGroup.add(centerLine);

        const centerCircle = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.3, 24), lineMat);
        centerCircle.rotation.x = -Math.PI / 2;
        centerCircle.position.y = 0.15;
        courtGroup.add(centerCircle);

        // Garrafões de basquete pintados (Terracota/Vermelho)
        const keyMat = new THREE.MeshStandardMaterial({ color: 0xBE123C, roughness: 0.4 });
        [-7, 7].forEach(kz => {
          const keyBox = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.145, 3.2), keyMat);
          keyBox.position.set(0, 0.075, kz < 0 ? -6.8 : 6.8);
          courtGroup.add(keyBox);
        });

        // Tabelas de Basquete profissionais
        [-8.4, 8.4].forEach(bz => {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.6, 8), steelMat);
          pole.position.set(0, 1.8, bz);
          pole.castShadow = true;
          courtGroup.add(pole);

          const boardMat = new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 0.2 });
          const board = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.08), boardMat);
          board.position.set(0, 3.0, bz < 0 ? bz + 0.5 : bz - 0.5);
          board.castShadow = true;
          courtGroup.add(board);

          const rimMat = new THREE.MeshBasicMaterial({ color: 0xEA580C });
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 8, 16), rimMat);
          rim.rotation.x = Math.PI / 2;
          rim.position.set(0, 2.7, bz < 0 ? bz + 0.8 : bz - 0.8);
          courtGroup.add(rim);

          const goalMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF });
          const goalH = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.08), goalMat);
          goalH.position.set(0, 1.4, bz < 0 ? bz + 0.3 : bz - 0.3);
          courtGroup.add(goalH);
          [-1.2, 1.2].forEach(gx => {
            const goalV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.08), goalMat);
            goalV.position.set(gx, 0.7, bz < 0 ? bz + 0.3 : bz - 0.3);
            courtGroup.add(goalV);
          });
        });

        // Alambrado (Postes e rede semitransparente)
        const fenceNetMat = new THREE.MeshStandardMaterial({
          color: 0x94A3B8,
          wireframe: true,
          transparent: true,
          opacity: 0.25
        });
        const fenceNet = new THREE.Mesh(new THREE.BoxGeometry(12.8, 3.2, 19.8), fenceNetMat);
        fenceNet.position.set(0, 1.6, 0);
        courtGroup.add(fenceNet);

        this.orbitGroup.add(courtGroup);

        // 9. PLAYGROUND INFANTIL (PARQUINHO DE MADEIRA & GANGORRA)
        const playGroup = new THREE.Group();
        playGroup.position.set(-11, 0, 11);

        const sandBox = new THREE.Mesh(new THREE.BoxGeometry(7, 0.16, 6), new THREE.MeshStandardMaterial({ color: 0xD8C49D, roughness: 0.95 }));
        sandBox.position.y = 0.08;
        sandBox.receiveShadow = true;
        playGroup.add(sandBox);

        // Balanço de Madeira (Estrutura em A)
        const swingMat = new THREE.MeshStandardMaterial({ color: 0x854D0E, roughness: 0.8 });
        const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.8), swingMat);
        topBar.rotation.z = Math.PI / 2;
        topBar.position.set(0, 2.6, -1.2);
        playGroup.add(topBar);

        [-1.8, 1.8].forEach(sx => {
          [-0.6, 0.6].forEach(sz => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.8), swingMat);
            leg.position.set(sx, 1.3, -1.2 + sz * 0.8);
            leg.rotation.z = sx < 0 ? -0.2 : 0.2;
            leg.rotation.x = sz < 0 ? -0.25 : 0.25;
            leg.castShadow = true;
            playGroup.add(leg);
          });
        });

        const ropeMat = new THREE.MeshBasicMaterial({ color: 0x78716C });
        const seatMat = new THREE.MeshStandardMaterial({ color: 0xEA580C });
        [-0.8, 0.8].forEach(bx => {
          const ropeL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.8), ropeMat);
          ropeL.position.set(bx - 0.2, 1.6, -1.2);
          const ropeR = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.8), ropeMat);
          ropeR.position.set(bx + 0.2, 1.6, -1.2);
          const bSeat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.25), seatMat);
          bSeat.position.set(bx, 0.7, -1.2);
          playGroup.add(ropeL);
          playGroup.add(ropeR);
          playGroup.add(bSeat);
        });

        // Gangorra (Seesaw)
        const seeSawBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.6, 8), steelMat);
        seeSawBase.position.set(1.5, 0.3, 1.2);
        playGroup.add(seeSawBase);

        const seeSawPlank = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 0.25), new THREE.MeshStandardMaterial({ color: 0x059669 }));
        seeSawPlank.position.set(1.5, 0.6, 1.2);
        seeSawPlank.rotation.z = 0.15;
        playGroup.add(seeSawPlank);

        this.orbitGroup.add(playGroup);

        // 10. ESPELHO D'ÁGUA BIOCLIMÁTICO COM CHAFARIZ
        const pondGroup = new THREE.Group();
        pondGroup.position.set(0, 0, -8);

        const pondRim = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.28, 32), curbMat);
        pondRim.position.y = 0.14;
        pondRim.castShadow = true;
        pondGroup.add(pondRim);

        const waterMat = new THREE.MeshStandardMaterial({
          color: 0x0284C7,
          roughness: 0.1,
          metalness: 0.6,
          transparent: true,
          opacity: 0.88
        });
        const pondWater = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.9, 0.26, 32), waterMat);
        pondWater.position.y = 0.15;
        pondGroup.add(pondWater);

        const fountainGeo = new THREE.CylinderGeometry(0.12, 0.32, 1.9, 8);
        const fountainMat = new THREE.MeshBasicMaterial({ color: 0xBAE6FD });
        this.fountainJet = new THREE.Mesh(fountainGeo, fountainMat);
        this.fountainJet.position.set(0, 1.1, 0);
        pondGroup.add(this.fountainJet);

        this.orbitGroup.add(pondGroup);

        // 11. ESCALA HUMANA (SILHUETAS ARQUITETÔNICAS DE MORADORES)
        const figureMat = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, roughness: 0.5 });
        const createHumanFigure = (x, z, rotY, isSitting = false) => {
          const person = new THREE.Group();
          person.position.set(x, isSitting ? 0.46 : 0, z);
          person.rotation.y = rotY;

          const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), figureMat);
          head.position.y = isSitting ? 0.78 : 1.55;
          person.add(head);

          const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.55, 8), figureMat);
          body.position.y = isSitting ? 0.42 : 1.15;
          person.add(body);

          if (!isSitting) {
            [-0.08, 0.08].forEach(lx => {
              const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.85, 6), figureMat);
              leg.position.set(lx, 0.45, 0);
              person.add(leg);
            });
          }

          this.orbitGroup.add(person);
        };

        // Moradores conversando no banco da frente (como na foto!):
        createHumanFigure(-1.8, 5.5, 0.15, true);
        createHumanFigure(-2.5, 5.5, 0.15, true);

        // Morador caminhando pelo calçamento de paralelepípedo:
        createHumanFigure(3.2, 2.5, -0.6);
        createHumanFigure(-6.0, 1.0, 1.2);

        // 12. TOTEM DIGITAL INTERATIVO MUNICIPAL
        const totemMat = new THREE.MeshStandardMaterial({ color: 0x1C1917, roughness: 0.3 });
        const totem = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.9, 0.4), totemMat);
        totem.position.set(0, 1.45, 14);
        totem.castShadow = true;
        this.orbitGroup.add(totem);

        const screenMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8 });
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 1.2), screenMat);
        screen.position.set(0, 1.8, 14.21);
        this.orbitGroup.add(screen);

        const beaconGeo = new THREE.SphereGeometry(0.32, 16, 16);
        const beaconMat = new THREE.MeshBasicMaterial({ color: 0xBE123C });
        this.totemBeacon = new THREE.Mesh(beaconGeo, beaconMat);
        this.totemBeacon.position.set(0, 3.25, 14);
        this.orbitGroup.add(this.totemBeacon);

        const beaconRingGeo = new THREE.RingGeometry(0.5, 1.1, 24);
        const beaconRingMat = new THREE.MeshBasicMaterial({ color: 0xBE123C, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
        this.beaconRing = new THREE.Mesh(beaconRingGeo, beaconRingMat);
        this.beaconRing.rotation.x = -Math.PI / 2;
        this.beaconRing.position.set(0, 0.08, 14);
        this.orbitGroup.add(this.beaconRing);
      }

      setPoi(poiKey) {
        const poi = this.poiData[poiKey];
        if (!poi) return;
        this.targetCamPos.copy(poi.camOffset);
        this.targetLookAt.copy(poi.look);

        // Update UI Info Card
        const title = document.getElementById('poi-card-title');
        const desc = document.getElementById('poi-card-desc');
        const coord = document.getElementById('poi-card-coord');
        const status = document.getElementById('poi-card-status');
        const tag = document.getElementById('poi-card-tag');

        if (title) title.innerText = poi.title;
        if (desc) desc.innerText = poi.desc;
        if (coord) coord.innerText = poi.coord;
        if (status) status.innerText = poi.status;
        if (tag) tag.innerText = 'Ponto de interesse';

        // Update POI buttons active state
        document.querySelectorAll('.btn-park-poi').forEach(b => {
          b.classList.toggle('is-active', b.getAttribute('data-poi') === poiKey);
        });
      }

      initEvents() {
        const c = this.canvas;
        c.addEventListener('mousedown', (e) => {
          this.isDragging = true;
          this.prevMouseX = e.clientX;
          this.prevMouseY = e.clientY;
        });

        window.addEventListener('mousemove', (e) => {
          if (!this.isDragging) return;
          const dx = e.clientX - this.prevMouseX;
          const dy = e.clientY - this.prevMouseY;
          this.prevMouseX = e.clientX;
          this.prevMouseY = e.clientY;
          this.targetRotY += dx * 0.008;
          this.targetRotX += dy * 0.006;
          this.targetRotX = Math.max(0.05, Math.min(0.7, this.targetRotX));
        });

        window.addEventListener('mouseup', () => {
          this.isDragging = false;
        });

        c.addEventListener('touchstart', (e) => {
          if (e.touches.length === 1) {
            this.isDragging = true;
            this.prevMouseX = e.touches[0].clientX;
            this.prevMouseY = e.touches[0].clientY;
          }
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
          if (!this.isDragging || e.touches.length !== 1) return;
          const dx = e.touches[0].clientX - this.prevMouseX;
          const dy = e.touches[0].clientY - this.prevMouseY;
          this.prevMouseX = e.touches[0].clientX;
          this.prevMouseY = e.touches[0].clientY;
          this.targetRotY += dx * 0.01;
          this.targetRotX += dy * 0.008;
          this.targetRotX = Math.max(0.05, Math.min(0.7, this.targetRotX));
        }, { passive: true });

        window.addEventListener('touchend', () => {
          this.isDragging = false;
        });
      }

      animate() {
        requestAnimationFrame(() => this.animate());

        // Camera interpolation
        this.camera.position.lerp(this.targetCamPos, 0.06);
        this.currentLookAt.lerp(this.targetLookAt, 0.06);
        this.camera.lookAt(this.currentLookAt);

        // Orbit rotation interpolation
        this.rotY += (this.targetRotY - this.rotY) * 0.08;
        this.rotX += (this.targetRotX - this.rotX) * 0.08;
        this.orbitGroup.rotation.y = this.rotY;
        this.orbitGroup.rotation.x = this.rotX;

        // Fountain jet animation
        if (this.fountainJet) {
          const s = 1.0 + Math.sin(Date.now() * 0.008) * 0.3;
          this.fountainJet.scale.set(1, s, 1);
        }

        // Totem beacon pulse
        if (this.totemBeacon) {
          const p = 1.0 + Math.sin(Date.now() * 0.006) * 0.25;
          this.totemBeacon.scale.set(p, p, p);
        }
        if (this.beaconRing) {
          const r = 1.0 + (Date.now() % 1500) / 1500 * 1.5;
          this.beaconRing.scale.set(r, r, 1);
        }

        this.renderer.render(this.scene, this.camera);
      }
    }
    /**
     * Finalmente acabou a porra da maquete. (Isso é
     * temporario e pretendo colocar o arquivo .obj da praça, Mas,
     * preciso pensar em como otimizar)
     */

    window.addEventListener('DOMContentLoaded', () => {
      const webglCanvas = document.getElementById('webgl-canvas');
      const asciiCanvas = document.getElementById('ascii-canvas');
      const engine = new Sakura3DEngine(webglCanvas, asciiCanvas);
      window.engine = engine;

      // Initialize 3D Interactive Park Model (Maquete 3D)
      // Desligado temporariamente enquanto o modelo novo da praça não fica pronto:
      // com false a maquete nem é montada (não gasta processamento no totem).
      const PARK_3D_ENABLED = false;
      const parkCanvas = document.getElementById('park-3d-canvas');
      let parkStudio = null;
      if (parkCanvas && PARK_3D_ENABLED) {
        parkStudio = new Park3DStudio(parkCanvas);

        // POI Buttons Binding
        document.querySelectorAll('.btn-park-poi').forEach(btn => {
          btn.addEventListener('click', () => {
            sound.playClick();
            const poi = btn.getAttribute('data-poi');
            parkStudio.setPoi(poi);
          });
        });

        // Zoom & Reset buttons for 3D Park
        document.getElementById('btn-park-zoom-in')?.addEventListener('click', () => {
          sound.playClick();
          parkStudio.targetCamPos.multiplyScalar(0.85);
        });
        document.getElementById('btn-park-zoom-out')?.addEventListener('click', () => {
          sound.playClick();
          parkStudio.targetCamPos.multiplyScalar(1.18);
        });
        document.getElementById('btn-park-reset')?.addEventListener('click', () => {
          sound.playClick();
          parkStudio.setPoi('all');
        });

        document.getElementById('btn-poi-action')?.addEventListener('click', () => {
          sound.playClick();
          const target = document.getElementById('section-quadra');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
      }

      // Trigger initial Text Scramble effect
      triggerAllScrambles();

      // FPS Telemetry Tracking
      let lastTime = performance.now();
      let frames = 0;
      let fpsClock = 0;
      const fpsEl = document.getElementById('stat-fps');

      function mainLoop(now) {
        const delta = now - lastTime;
        lastTime = now;

        frames++;
        fpsClock += delta;
        if (fpsClock >= 1000) {
          if (fpsEl) fpsEl.innerText = Math.round((frames * 1000) / fpsClock);
          frames = 0;
          fpsClock = 0;
        }

        engine.render(now);
        requestAnimationFrame(mainLoop);
      }
      requestAnimationFrame(mainLoop);

      // ==========================================
      // SPLIT VIEW: A ENGINE ACOMPANHA O TAMANHO DO PALCO DA ARTE
      // ==========================================
      const stageEl = document.getElementById('stage');
      let engineResizeQueued = false;
      const queueEngineResize = () => {
        if (engineResizeQueued) return;
        engineResizeQueued = true;
        requestAnimationFrame(() => {
          engineResizeQueued = false;
          engine.resize();
        });
      };
      if (stageEl && 'ResizeObserver' in window) {
        const engineObserver = new ResizeObserver(queueEngineResize);
        engineObserver.observe(stageEl);
        engineObserver.observe(document.getElementById('engine-background-container'));
      }
      window.addEventListener('resize', queueEngineResize);

      // Maquete 3D acompanha o contêiner (sem largura fixa em px)
      const parkWrap = document.getElementById('park-wrap');
      const resizePark = () => {
        if (!parkStudio || !parkWrap) return;
        const w = Math.max(1, parkWrap.clientWidth);
        const h = Math.max(1, parkWrap.clientHeight);
        parkStudio.camera.aspect = w / h;
        parkStudio.camera.updateProjectionMatrix();
        parkStudio.renderer.setSize(w, h, false);
      };
      if (parkWrap && 'ResizeObserver' in window) {
        new ResizeObserver(resizePark).observe(parkWrap);
      }
      resizePark();

      // ==========================================
      // NAVEGAÇÃO ÚNICA: SIDEBAR ROTULADA + SCROLL SPY
      // ==========================================
      const scrollerEl = document.getElementById('content-scroller');
      const navItems = document.querySelectorAll('.nav-item');
      let navLockUntil = 0;

      function setActiveNavTab(targetId) {
        navItems.forEach(item => {
          const isActive = item.getAttribute('data-scroll-to') === targetId;
          item.classList.toggle('active', isActive);
          if (isActive) item.setAttribute('aria-current', 'true');
          else item.removeAttribute('aria-current');
        });
      }

      function scrollPanelTo(targetId) {
        const targetEl = document.getElementById(targetId);
        if (!targetEl || !scrollerEl) return;
        if (document.body.classList.contains('zen-mode')) setZen(false);
        const offset = targetEl.getBoundingClientRect().top - scrollerEl.getBoundingClientRect().top;
        const top = targetId === 'section-hero' ? 0 : scrollerEl.scrollTop + offset - 16;
        navLockUntil = Date.now() + 900;
        scrollerEl.scrollTo({ top, behavior: 'smooth' });
        setActiveNavTab(targetId);
      }
      window.scrollPanelTo = scrollPanelTo;

      document.querySelectorAll('[data-scroll-to]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault(); // MW-34: os itens são links (#seção); a rolagem suave do painel continua aqui
          e.stopPropagation();
          sound.playClick();
          scrollPanelTo(btn.getAttribute('data-scroll-to'));
        });
      });

      const watchedSections = ['section-hero', 'section-quadra', 'section-agenda', 'section-zeladoria', 'section-praca3d', 'section-projeto', 'section-historia'];
      if (scrollerEl && 'IntersectionObserver' in window) {
        const spyObserver = new IntersectionObserver((entries) => {
          if (Date.now() < navLockUntil) return;
          entries.forEach(entry => {
            if (entry.isIntersecting) setActiveNavTab(entry.target.id);
          });
        }, { root: scrollerEl, rootMargin: '-15% 0px -70% 0px', threshold: 0 });
        watchedSections.forEach(id => {
          const el = document.getElementById(id);
          if (el) spyObserver.observe(el);
        });
      }

      // STAGGERED UI REVEAL (chamado pela engine ao fim do boot ASCII)
      function triggerStaggeredUIReveal() {
        if (document.body.classList.contains('boot-ready')) return;
        document.body.classList.remove('boot-active');
        document.body.classList.add('boot-ready');
        const hud = document.getElementById('ascii-boot-hud');
        if (hud) {
          hud.style.opacity = '0';
          setTimeout(() => { try { hud.remove(); } catch(e) {} }, 600);
        }
      }
      window.triggerStaggeredUIReveal = triggerStaggeredUIReveal;
      setTimeout(triggerStaggeredUIReveal, 1500);
      ['click', 'keydown', 'touchstart'].forEach(evt => {
        window.addEventListener(evt, triggerStaggeredUIReveal, { once: true, passive: true });
      });

      // ==========================================
      // MODOS DO TOTEM: ZEN, ALCANCE E SIDEBAR RECOLHIDA
      // ==========================================
      let zenActive = false;
      const prefs = {
        get(k) { try { return localStorage.getItem(k); } catch(e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch(e) {} }
      };

      function syncPressed(action, on) {
        document.querySelectorAll(`[data-action="${action}"]`).forEach(b => b.setAttribute('aria-pressed', on ? 'true' : 'false'));
      }

      function setZen(on) {
        zenActive = on;
        document.body.classList.toggle('zen-mode', on);
        syncPressed('zen', on);
        document.getElementById('zen-overlay')?.setAttribute('aria-hidden', on ? 'false' : 'true');
        document.getElementById('zen-overlay')?.toggleAttribute('inert', !on); // MW-34
      }

      function toggleZen() {
        sound.playClick();
        setZen(!zenActive);
        showToast(zenActive ? 'Modo Zen: só a árvore. Toque em "Voltar ao painel" para sair.' : 'Painel restaurado.');
      }

      // Alcance não é persistido: cada visitante do totem começa no modo padrão
      function setReach(on) {
        document.body.classList.toggle('reach-mode', on);
        syncPressed('reach', on);
      }
      window.setReach = setReach;

      function setCollapsed(on) {
        document.body.classList.toggle('sidebar-collapsed', on);
        syncPressed('collapse', on);
        const label = document.querySelector('#btn-sidebar-collapse span');
        if (label) label.innerText = on ? 'Expandir' : 'Recolher';
        prefs.set('praca_sidebar_collapsed', on ? '1' : '0');
      }
      setCollapsed(prefs.get('praca_sidebar_collapsed') === '1');

      document.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = btn.getAttribute('data-action');
          if (action === 'zen') {
            toggleZen();
          } else if (action === 'reach') {
            sound.playClick();
            const on = !document.body.classList.contains('reach-mode');
            setReach(on);
            showToast(on ? 'Modo Alcance: controles na metade inferior da tela.' : 'Modo Alcance desativado.');
          } else if (action === 'collapse') {
            sound.playClick();
            setCollapsed(!document.body.classList.contains('sidebar-collapsed'));
          } else if (action === 'sound' && btn.id !== 'btn-audio') {
            document.getElementById('btn-audio')?.click();
          } else if (action === 'story') {
            sound.playClick();
            window.openStory?.(0);
          }
        });
      });

      // ==========================================
      // RELÓGIO, DATA E SAUDAÇÃO
      // ==========================================
      function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const shortTime = `${hours}:${minutes}`;

        const set = (id, val) => { const el = document.getElementById(id); if (el && el.innerText !== val) el.innerText = val; };
        set('kiosk-clock', shortTime);
        set('zen-clock', shortTime);
        set('screensaver-clock', `${shortTime}:${seconds}`);

        const weekday = now.toLocaleDateString('pt-BR', { weekday: 'long' });
        const dayMonth = now.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' });
        set('kiosk-date', now.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }).replace(/\./g, ''));
        set('zen-sub', `${weekday}, ${dayMonth}`);
        set('screensaver-date', now.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }));

        const h = now.getHours();
        set('panel-greeting', `${h < 12 ? 'Bom dia' : (h < 18 ? 'Boa tarde' : 'Boa noite')} · Praça Conecta`);
      }
      setInterval(updateClock, 1000);
      updateClock();

      // ==========================================
      // CLIMA: TELEMETRIA DETALHADA + RECOMENDAÇÃO DE USO
      // ==========================================
      const WEATHER_DETAILS = {
        sun:   { feels: '26°', hum: '58%', wind: 8,  uv: [7, 'alto'],     walk: ['good', 'Ideal'],       sport: ['ok', 'Use protetor'] },
        rain:  { feels: '19°', hum: '91%', wind: 14, uv: [1, 'baixo'],    walk: ['bad', 'Evite agora'],   sport: ['bad', 'Piso molhado'] },
        wind:  { feels: '19°', hum: '52%', wind: 34, uv: [4, 'moderado'], walk: ['ok', 'Com cuidado'],    sport: ['ok', 'Vento forte'] },
        night: { feels: '17°', hum: '72%', wind: 6,  uv: [0, 'nulo'],     walk: ['good', 'Iluminado'],    sport: ['good', 'Luz até 22h'] }
      };
      window.renderWeatherDetails = function(mode) {
        const d = WEATHER_DETAILS[mode] || WEATHER_DETAILS.sun;
        const byId = (id) => document.getElementById(id);
        if (byId('wx-feels')) byId('wx-feels').innerText = d.feels;
        if (byId('sensor-humidity')) byId('sensor-humidity').innerText = d.hum;
        if (byId('wx-wind')) byId('wx-wind').innerHTML = `${d.wind}<small>km/h</small>`;
        if (byId('sensor-uv')) byId('sensor-uv').innerHTML = `${d.uv[0]}<small>${d.uv[1]}</small>`;
        const wxCard = document.querySelector('.weather-card');
        if (wxCard) wxCard.dataset.wx = WEATHER_DETAILS[mode] ? mode : 'sun';
        [['wx-walk', d.walk], ['wx-sport', d.sport]].forEach(([id, [level, text]]) => {
          const el = byId(id);
          if (!el) return;
          el.dataset.level = level;
          const badge = el.querySelector('b');
          if (badge) badge.innerText = text;
        });
      };
      // Estado inicial (antes do primeiro evento SSE)
      ['header-weather-icon', 'hero-weather-icon-box', 'screensaver-weather-icon'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.innerHTML.trim()) el.innerHTML = TOTEM_ICONS.sun;
      });
      window.renderWeatherDetails(engine.weatherMode || 'sun');

      // Unlock Web Audio API on first user interaction
      ['click', 'touchstart', 'keydown'].forEach(evt => {
        window.addEventListener(evt, () => sound.unlock(), { once: true, passive: true });
      });

      // ==========================================
      // TOTEM SYNC CLIENT (SSE TEMPO REAL)
      // ==========================================
      class TotemSyncClient {
        constructor(engine, sound) {
          this.engine = engine;
          this.sound = sound;
          this.eventSource = null;
          this.bellCooldownSeconds = 40;
          this.bellRemaining = 0;
          this.bellInterval = null;
          this.bellEnabled = true;
          this.courtIsBusy = true;
          this.courtSeconds = 22 * 60;
        }

        start() {
          this.setupSSE();
          this.bindBell();
        }

        setupSSE() {
          if (this.eventSource) this.eventSource.close();
          let screenId = localStorage.getItem('praca_totem_id');
          if (!screenId) {
            screenId = 'Totem #' + Math.floor(1000 + Math.random() * 9000);
            localStorage.setItem('praca_totem_id', screenId);
          }
          this.screenId = screenId;
          const sseUrl = `/api/events?screenId=${encodeURIComponent(screenId)}&screenType=totem&screenName=${encodeURIComponent(screenId)}`;
          this.eventSource = new EventSource(sseUrl);

          this.eventSource.addEventListener('init', (e) => {
            try {
              const state = JSON.parse(e.data);
              if (state.weather) {
                this.engine.setWeather(state.weather);
                this.updateWeatherHeader(state.weather);
              }
              if (state.sakuraPhase) this.engine.setSakuraPhase(state.sakuraPhase);
              if (state.court) this.updateCourt(state.court);
              if (state.bell) this.updateBellConfig(state.bell);
              if (state.courtBookings) {
                this.courtBookings = state.courtBookings;
                renderCourtScheduleGrid(this.courtBookings, state.court);
              }
              if (state.weeklyActivities) {
                renderWeeklyActivities(state.weeklyActivities);
              }
            } catch(err) {
              console.error("[SYNC] Erro no init:", err);
            }
          });

          this.eventSource.addEventListener('weather_change', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.weather) {
                this.engine.setWeather(data.weather);
                this.updateWeatherHeader(data.weather);
              }
            } catch(err) {}
          });

          this.eventSource.addEventListener('phase_change', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.sakuraPhase) this.engine.setSakuraPhase(data.sakuraPhase);
            } catch(err) {}
          });

          this.eventSource.addEventListener('wind_gust', () => {
            this.engine.burstPetals();
            this.sound.playFurin();
            showToast("Rajada de vento viva na praça!");
          });

          this.eventSource.addEventListener('court_change', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.court) this.updateCourt(data.court);
            } catch(err) {}
          });

          this.eventSource.addEventListener('court_booking_update', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.bookings) {
                this.courtBookings = data.bookings;
                renderCourtScheduleGrid(this.courtBookings, data.court || this.currentCourt);
              }
              if (data.court) this.updateCourt(data.court);
            } catch(err) {}
          });

          this.eventSource.addEventListener('activities_change', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.activities) {
                renderWeeklyActivities(data.activities);
                showToast("Atividades da semana sincronizadas!");
              }
            } catch(err) {}
          });

          this.eventSource.addEventListener('bell_config', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.bell) this.updateBellConfig(data.bell);
            } catch(err) {}
          });

          this.eventSource.addEventListener('bell_ring', (e) => {
            try {
              const data = JSON.parse(e.data);
              this.ringBell(data);
            } catch(err) {}
          });

          this.eventSource.addEventListener('toast_broadcast', (e) => {
            try {
              const data = JSON.parse(e.data);
              displayGlobalBroadcast(data.title, data.message, data.duration);
            } catch(err) {}
          });

          this.eventSource.onerror = () => {
            console.warn("[SYNC] Conexão SSE perdida. Tentando reconectar...");
          };
        }

        updateWeatherHeader(weather) {
          const map = {
            sun: { icon: TOTEM_ICONS.sun, temp: "24°C", text: "Ensolarado", condLong: "Céu Aberto" },
            rain: { icon: TOTEM_ICONS.rain, temp: "20°C", text: "Chuva ASCII", condLong: "Chuva no Parque" },
            wind: { icon: TOTEM_ICONS.wind, temp: "22°C", text: "Ventania", condLong: "Brisa Intensa" },
            night: { icon: TOTEM_ICONS.night, temp: "18°C", text: "Noite Yozakura", condLong: "Noite Estrelada" }
          };
          const cur = map[weather] || map.sun;
          const iconEl = document.getElementById('header-weather-icon');
          const heroIconEl = document.getElementById('hero-weather-icon-box');
          const ssIconEl = document.getElementById('screensaver-weather-icon');
          const tempEl = document.getElementById('header-weather-temp');
          const condEl = document.getElementById('header-weather-condition-short');
          const ssTempEl = document.getElementById('screensaver-weather-temp');
          const ssCondEl = document.getElementById('screensaver-weather-condition');
          if (iconEl) iconEl.innerHTML = cur.icon;
          if (heroIconEl) heroIconEl.innerHTML = cur.icon;
          if (ssIconEl) ssIconEl.innerHTML = cur.icon;
          if (tempEl) tempEl.innerText = cur.temp;
          if (condEl) condEl.innerText = cur.text;
          if (ssTempEl) ssTempEl.innerText = cur.temp;
          if (ssCondEl) ssCondEl.innerText = cur.condLong;
        }

        updateCourt(court) {
          this.currentCourt = court;
          const courtStatusTitle = document.getElementById('court-status-title');
          const courtStatusDesc = document.getElementById('court-status-desc');
          const courtStatusCard = document.getElementById('court-status-card');
          const badgeCourtQuick = document.getElementById('badge-court-quick');
          const courtCountdown = document.getElementById('court-countdown');
          const quickCourtTimer = document.getElementById('quick-court-timer');
          const quickSport = document.getElementById('quick-court-sport');
          const quickProgress = document.getElementById('quick-court-progress');
          const ssCourtBadge = document.getElementById('screensaver-court-badge');
          const ssCourtDot = document.getElementById('screensaver-court-dot');
          const ssCourtContainer = document.getElementById('screensaver-court-badge-container');
          const courtNext = document.getElementById('court-next-info');

          if (court.nextSlot && courtNext) {
            courtNext.innerText = `Próxima vaga: ${court.nextSlot}`;
          }
          if (quickSport && court.activity) {
            quickSport.innerText = court.activity;
          }

          if (court.status === "em_uso") {
            this.courtIsBusy = true;
            this.courtSeconds = (court.remainingMinutes || 22) * 60;
            if (courtStatusTitle) {
              courtStatusTitle.innerHTML = '<span class="w-3 h-3 rounded-full bg-rose-600 inline-block mr-2 animate-pulse"></span><span>EM USO AGORA</span>';
              courtStatusTitle.className = "text-2xl sm:text-3xl font-extrabold text-rose-900 mb-1 flex items-center";
            }
            if (courtStatusDesc) {
              // Monta pelo DOM: o nome da atividade nunca é interpretado como HTML
              const strongEl = document.createElement('strong');
              strongEl.textContent = court.activity || 'Basquete 3x3';
              courtStatusDesc.replaceChildren('Partida amistosa de ', strongEl, '.');
            }
            if (courtStatusCard) {
              courtStatusCard.className = "glass-card p-6 rounded-lg border border-rose-500 bg-rose-500/10 flex flex-col justify-between";
            }
            if (badgeCourtQuick) {
              badgeCourtQuick.className = "px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-rose-500/15 text-rose-700 flex items-center gap-1.5 animate-pulse border border-rose-500/30";
              badgeCourtQuick.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-rose-600"></span> EM USO';
            }
            if (quickCourtTimer) quickCourtTimer.innerText = `${court.remainingMinutes || 22} min restantes`;
            if (quickProgress) {
              const rem = court.remainingMinutes || 20;
              const pct = Math.max(15, Math.min(100, Math.round(((60 - rem) / 60) * 100)));
              quickProgress.style.width = `${pct}%`;
              quickProgress.className = "bg-gradient-to-r from-rose-500 to-sakura-600 h-full rounded-full transition-all duration-500";
            }

            // Status da Quadra na tela AFK: Vermelho (EM USO)
            if (ssCourtDot) ssCourtDot.className = "w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping";
            if (ssCourtContainer) ssCourtContainer.className = "glass-panel px-4 py-2 rounded-lg border border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300 font-mono text-xs flex items-center gap-2 font-bold";
            if (ssCourtBadge) ssCourtBadge.innerText = `QUADRA: ● EM USO (${court.remainingMinutes || 22}m rest.)`;
          } else if (court.status === "livre") {
            this.courtIsBusy = false;
            if (courtStatusTitle) {
              courtStatusTitle.innerHTML = '<span class="w-3 h-3 rounded-full bg-emerald-600 inline-block mr-2"></span><span>LIVRE PARA JOGAR</span>';
              courtStatusTitle.className = "text-2xl sm:text-3xl font-extrabold text-emerald-900 mb-1 flex items-center";
            }
            if (courtStatusDesc) {
              courtStatusDesc.innerText = "Nenhuma partida agendada para o momento. Entre e aproveite!";
            }
            if (courtStatusCard) {
              courtStatusCard.className = "glass-card p-6 rounded-lg border border-emerald-500 bg-emerald-500/10 flex flex-col justify-between";
            }
            if (badgeCourtQuick) {
              badgeCourtQuick.className = "px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 flex items-center gap-1.5 border border-emerald-500/30";
              badgeCourtQuick.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> LIVRE AGORA';
            }
            if (courtCountdown) courtCountdown.innerText = "LIBERADA";
            if (quickCourtTimer) quickCourtTimer.innerText = "Livre para jogar";
            if (quickProgress) {
              quickProgress.style.width = "100%";
              quickProgress.className = "bg-emerald-500 h-full rounded-full transition-all duration-500";
            }

            // Status da Quadra na tela AFK: Verde (LIVRE)
            if (ssCourtDot) ssCourtDot.className = "w-2.5 h-2.5 rounded-full bg-emerald-500";
            if (ssCourtContainer) ssCourtContainer.className = "glass-panel px-4 py-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-xs flex items-center gap-2 font-bold";
            if (ssCourtBadge) ssCourtBadge.innerText = "QUADRA: ● LIVRE PARA JOGAR";
          } else {
            this.courtIsBusy = false;
            if (courtStatusTitle) {
              courtStatusTitle.innerHTML = '<span class="w-3 h-3 rounded-full bg-amber-600 inline-block mr-2"></span><span>MANUTENÇÃO TÉCNICA</span>';
              courtStatusTitle.className = "text-2xl sm:text-3xl font-extrabold text-amber-900 mb-1 flex items-center";
            }
            if (courtStatusDesc) {
              courtStatusDesc.innerText = "Pintura e manutenção de tabelas pela prefeitura.";
            }
            if (courtStatusCard) {
              courtStatusCard.className = "glass-card p-6 rounded-lg border border-amber-500 bg-amber-500/10 flex flex-col justify-between";
            }
            if (badgeCourtQuick) {
              badgeCourtQuick.className = "px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-amber-500/15 text-amber-800 flex items-center gap-1.5 border border-amber-500/30";
              badgeCourtQuick.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-600"></span> MANUTENÇÃO';
            }
            if (courtCountdown) courtCountdown.innerText = "MANUTENÇÃO";
            if (quickCourtTimer) quickCourtTimer.innerText = "Em manutenção";
            if (quickProgress) {
              quickProgress.style.width = "100%";
              quickProgress.className = "bg-amber-500 h-full rounded-full transition-all duration-500";
            }

            // Status da Quadra na tela AFK: Amarelo (MANUTENÇÃO)
            if (ssCourtDot) ssCourtDot.className = "w-2.5 h-2.5 rounded-full bg-amber-500";
            if (ssCourtContainer) ssCourtContainer.className = "glass-panel px-4 py-2 rounded-xl border border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-300 font-mono text-xs flex items-center gap-2 font-bold";
            if (ssCourtBadge) ssCourtBadge.innerText = "QUADRA: ● MANUTENÇÃO TÉCNICA";
          }

          renderCourtScheduleGrid(this.courtBookings || [], court);
          if (typeof window.renderCourtHero === 'function') window.renderCourtHero(court);
        }

        updateBellConfig(bell) {
          this.bellEnabled = bell.enabled;
          this.bellCooldownSeconds = bell.cooldownSeconds || 40;
          const btn = document.getElementById('btn-community-bell');
          const sub = document.getElementById('bell-btn-sub');
          const tag = document.getElementById('bell-badge-tag');

          if (!this.bellEnabled) {
            if (btn) btn.classList.add('opacity-50', 'cursor-not-allowed');
            if (sub) sub.innerText = "Desativado temporariamente pela zeladoria";
            if (tag) {
              tag.innerText = "PAUSA";
              tag.className = "text-[9px] bg-amber-500/30 text-amber-200 px-1.5 py-0.2 rounded font-mono font-bold uppercase";
            }
          } else if (this.bellRemaining <= 0) {
            if (btn) btn.classList.remove('opacity-50', 'cursor-not-allowed');
            if (sub) sub.innerText = "Toca em todas as telas";
            if (tag) {
              tag.innerText = "GLOBAL";
              tag.className = "text-[9px] bg-white/20 text-white px-1.5 py-0.2 rounded font-mono font-bold uppercase";
            }
          }

          if (bell.lastRung) {
            const elapsed = (Date.now() - bell.lastRung) / 1000;
            if (elapsed < this.bellCooldownSeconds) {
              this.startCooldown(Math.ceil(this.bellCooldownSeconds - elapsed));
            }
          }
        }

        ringBell(data) {
          this.sound.unlock();
          this.sound.playFurin();

          const ripple = document.getElementById('bell-ripple-overlay');
          if (ripple) {
            ripple.classList.remove('opacity-0');
            setTimeout(() => ripple.classList.add('opacity-0'), 1400);
          }

          showToast("O Sino da Praça foi tocado! Harmônicos de Furin na praça.");
          const cd = data.cooldownSeconds || 40;
          this.startCooldown(cd);
        }

        startCooldown(seconds) {
          if (this.bellInterval) clearInterval(this.bellInterval);
          this.bellRemaining = seconds;
          const btn = document.getElementById('btn-community-bell');
          const text = document.getElementById('bell-btn-text');
          const sub = document.getElementById('bell-btn-sub');
          const icon = document.getElementById('bell-icon');

          const update = () => {
            if (this.bellRemaining > 0) {
              if (btn) btn.classList.add('opacity-60', 'cursor-wait');
              if (text) text.innerText = `Aguarde (${this.bellRemaining}s)`;
              if (sub) sub.innerText = `Próximo toque liberado em ${this.bellRemaining}s`;
              if (icon) icon.innerHTML = TOTEM_ICONS.timer;
              this.bellRemaining--;
            } else {
              clearInterval(this.bellInterval);
              this.bellInterval = null;
              if (btn) btn.classList.remove('opacity-60', 'cursor-wait');
              if (text) text.innerText = "Tocar Sino da Praça";
              if (sub) sub.innerText = "Toca em todas as telas";
              if (icon) icon.innerHTML = TOTEM_ICONS.bell;
            }
          };

          update();
          this.bellInterval = setInterval(update, 1000);
        }

        bindBell() {
          const triggerRing = async () => {
            this.sound.unlock();

            if (!this.bellEnabled) {
              showToast("Sino desativado no momento pela moderação.");
              return;
            }

            if (this.bellRemaining > 0) {
              showToast(`Aguarde ${this.bellRemaining}s para tocar o sino novamente.`);
              return;
            }

            try {
              const res = await fetch('/api/bell', { method: 'POST' });
              const json = await res.json();
              if (res.status === 429) {
                showToast(`Aguarde o cooldown (${json.remainingSeconds}s)...`);
                this.startCooldown(json.remainingSeconds || 40);
              } else if (res.status === 403) {
                showToast(json.error || "Sino temporariamente desativado.");
              }
            } catch(err) {
              showToast("Erro ao conectar com o sino.");
            }
          };

          document.getElementById('btn-community-bell')?.addEventListener('click', triggerRing);
          document.getElementById('btn-sakura-chime')?.addEventListener('click', triggerRing);
        }
      }

      const totemSync = new TotemSyncClient(engine, sound);
      window.totemSync = totemSync;
      totemSync.start();

      // ==========================================
      // GLOBAL BROADCAST NOTICE (POPUP EM TELA CHEIA E AFK)
      // ==========================================
      let broadcastTimer = null;
      let broadcastProgressInterval = null;

      function displayGlobalBroadcast(title, message, duration) {
        const modal = document.getElementById('global-broadcast-modal');
        const card = document.getElementById('global-broadcast-card');
        const titleEl = document.getElementById('global-broadcast-title');
        const msgEl = document.getElementById('global-broadcast-message');
        const timerText = document.getElementById('global-broadcast-timer-text');
        const progressContainer = document.getElementById('global-broadcast-progress-container');
        const progressBar = document.getElementById('global-broadcast-progress-bar');

        if (!modal) return;

        if (titleEl) titleEl.innerText = title || "Aviso da Zeladoria Municipal";
        if (msgEl) msgEl.innerText = message || "";
        if (typeof window.pushNotice === 'function') window.pushNotice(title || "Aviso da Zeladoria Municipal", message || "");

        if (broadcastTimer) clearTimeout(broadcastTimer);
        if (broadcastProgressInterval) clearInterval(broadcastProgressInterval);

        sound.unlock();
        sound.playBell(784);

        modal.classList.remove('opacity-0', 'pointer-events-none');
        if (card) {
          card.classList.remove('scale-95');
          card.classList.add('scale-100');
        }

        const isFixo = (duration === 'fixo' || duration === 0 || !duration);

        if (isFixo) {
          if (timerText) timerText.innerText = "Aviso Fixo // Zeladoria";
          if (progressContainer) progressContainer.style.display = 'none';
        } else {
          const totalSecs = parseInt(duration) || 10;
          if (progressContainer) {
            progressContainer.style.display = 'block';
            if (progressBar) progressBar.style.width = '100%';
          }
          if (timerText) timerText.innerText = `Fechando em ${totalSecs}s`;

          const startTime = Date.now();
          const totalMs = totalSecs * 1000;

          broadcastProgressInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const pct = Math.max(0, 100 - (elapsed / totalMs) * 100);
            if (progressBar) progressBar.style.width = `${pct}%`;

            const curRemaining = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));
            if (timerText) timerText.innerText = `Fechando em ${curRemaining}s`;

            if (elapsed >= totalMs) {
              clearInterval(broadcastProgressInterval);
              closeGlobalBroadcast();
            }
          }, 100);
        }
      }

      function closeGlobalBroadcast() {
        const modal = document.getElementById('global-broadcast-modal');
        const card = document.getElementById('global-broadcast-card');
        if (broadcastTimer) clearTimeout(broadcastTimer);
        if (broadcastProgressInterval) clearInterval(broadcastProgressInterval);
        broadcastTimer = null;
        broadcastProgressInterval = null;

        if (modal) {
          modal.classList.add('opacity-0', 'pointer-events-none');
        }
        if (card) {
          card.classList.remove('scale-100');
          card.classList.add('scale-95');
        }
      }

      document.getElementById('btn-close-broadcast')?.addEventListener('click', () => {
        sound.playClick();
        closeGlobalBroadcast();
      });
      document.getElementById('btn-dismiss-broadcast')?.addEventListener('click', () => {
        sound.playClick();
        closeGlobalBroadcast();
      });

      // Dismiss broadcast on backdrop click or ESC key
      document.getElementById('global-broadcast-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'global-broadcast-modal') {
          sound.playClick();
          closeGlobalBroadcast();
        }
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeGlobalBroadcast();
        }
      });

      // ==========================================
      // AGENDA: FEED HORIZONTAL DE EVENTOS (SINCRONIZADO VIA SSE)
      // ==========================================
      const escapeHtml = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const pad2 = (n) => String(n).padStart(2, '0');
      const PIN_ICON = '<svg aria-hidden="true" class="i i-sm" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
      const MEGAPHONE_ICON = '<svg aria-hidden="true" class="i i-sm" viewBox="0 0 24 24"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>';
      const SPORT_ICONS = {
        basquete: '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6a12.7 12.7 0 0 1 0 12.8M18.4 5.6a12.7 12.7 0 0 0 0 12.8"/></svg>',
        volei: '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 12a8 8 0 0 0 7.8 4.5M12 12a8 8 0 0 0-8.6 2.8M12 12V3M12 3a12 12 0 0 1 5 8M7 4.5A12 12 0 0 0 12 12"/></svg>',
        futsal: '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m12 7.5 4 2.9-1.5 4.6h-5L8 10.4z"/><path d="M12 7.5V3M16 10.4l4.3-1.4M14.5 15l2.6 3.6M9.5 15l-2.6 3.6M8 10.4 3.7 9"/></svg>',
        tenis: '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><ellipse cx="10" cy="9.5" rx="6" ry="6.5"/><path d="m14.4 14 6.1 6.1M6 7l8 5M7.5 13.5l5-8"/></svg>'
      };
      const sportIcon = (sport) => {
        const k = String(sport || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (k.includes('volei')) return SPORT_ICONS.volei;
        if (k.includes('futsal') || k.includes('futebol')) return SPORT_ICONS.futsal;
        if (k.includes('tenis')) return SPORT_ICONS.tenis;
        return SPORT_ICONS.basquete;
      };
      const QR_ICON = '<svg aria-hidden="true" class="i i-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4z"/></svg>';

      function renderWeeklyActivities(activities) {
        const container = document.getElementById('weekly-activities-container');
        if (!container || !Array.isArray(activities)) return;

        container.replaceChildren();
        if (!activities.length) {
          container.innerHTML = '<div class="grid-notice">Nenhum evento programado para esta semana.</div>';
          return;
        }
        activities.forEach(act => {
          const card = document.createElement('article');
          card.className = 'event-card';
          card.dataset.kind = getActivityKind(act.icon);
          const timeLabel = act.dayTime || (act.day && act.time ? `${act.day} • ${act.time}` : (act.day || act.time || 'Data a definir'));
          const [day, time] = timeLabel.split('•').map(part => part.trim());
          card.innerHTML = `
            <span class="ev-when">${escapeHtml(day)}${time ? ` · <b>${escapeHtml(time)}</b>` : ''}</span>
            <span class="ev-art" aria-hidden="true">${getTotemActivityIcon(act.icon)}</span>
            <div>
              <h3>${escapeHtml(act.title)}</h3>
              ${act.desc ? `<p>${PIN_ICON}${escapeHtml(act.desc)}</p>` : ''}
            </div>
          `;
          container.appendChild(card);
        });
      }

      // Conteúdo inicial até o primeiro evento SSE chegar
      renderWeeklyActivities([
        { icon: 'zen', dayTime: 'Sábado • 08:00', title: 'Yoga & meditação matinal', desc: 'Deck dos Mestres' },
        { icon: 'organico', dayTime: 'Sábado • 09:30', title: 'Feirinha agroecológica', desc: 'Alameda das Cerejeiras' },
        { icon: 'esporte', dayTime: 'Domingo • 15:30', title: 'Clínica aberta de basquete', desc: 'Quadra poliesportiva' }
      ]);

      // Avisos recebidos ao vivo entram no topo da lista de avisos
      function pushNotice(title, message) {
        const list = document.getElementById('notice-list');
        if (!list) return;
        const now = new Date();
        const li = document.createElement('li');
        li.className = 'notice broadcast';
        li.innerHTML = `
          <span class="n-icon">${MEGAPHONE_ICON}</span>
          <div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span></div>
          <time>Hoje · ${pad2(now.getHours())}:${pad2(now.getMinutes())}</time>
        `;
        list.prepend(li);
        while (list.children.length > 5) list.lastElementChild.remove();
      }
      window.pushNotice = pushNotice;

      // ==========================================
      // GRADE DE HORÁRIOS DA QUADRA (SINCRONIZADA E PERSISTENTE)
      // ==========================================
      const heroCourtGrid = document.getElementById('hero-court-schedule-grid');
      const OPEN_HOUR = 7;
      const LAST_SLOT_HOUR = 21;
      const PERIOD_RANGES = { all: [7, 21], morning: [7, 11], afternoon: [12, 17], night: [18, 21] };
      let currentCourtBookings = [];
      let currentCourtData = { status: "em_uso", remainingMinutes: 22 };
      let currentCourtPeriod = 'all'; // 'all' | 'morning' | 'afternoon' | 'night'
      let selectedSlotTime = "16:00 às 17:00";

      const slotLabel = (h) => `${pad2(h)}:00 às ${pad2(h + 1)}:00`;

      function findBooking(h) {
        const start = `${pad2(h)}:00`;
        const full = slotLabel(h);
        return currentCourtBookings.find(b =>
          b.slot === start || b.timeSlot === full || b.timeLabel === full || (b.timeSlot && b.timeSlot.startsWith(start))
        );
      }

      function slotState(h, nowH) {
        if (h < nowH) return 'past';
        if (h === nowH && currentCourtData) {
          if (currentCourtData.status === 'em_uso') return 'live';
          if (currentCourtData.status === 'manutencao') return 'blocked';
        }
        if (findBooking(h)) return 'booked';
        return 'free';
      }

      // Quanto da hora atual já passou (enche o fundo da linha "agora")
      const hourElapsedPct = () => {
        const now = new Date();
        return `${Math.round(((now.getMinutes() * 60 + now.getSeconds()) / 3600) * 100)}%`;
      };

      function buildSlot(h, state, nowH) {
        const el = document.createElement(state === 'free' ? 'button' : 'div');
        el.className = `court-slot ${state}`;
        if (h === nowH) {
          el.classList.add('is-now');
          el.style.setProperty('--elapsed', hourElapsedPct());
        }
        const nowTag = h === nowH ? '<em class="now-tag">Agora</em>' : '';
        const clock = `<span class="slot-clock"><b>${pad2(h)}:00</b><span class="slot-line"></span><small>${pad2(h + 1)}:00</small></span>`;

        if (state === 'free') {
          el.type = 'button';
          el.setAttribute('aria-label', `Reservar ${slotLabel(h)}`);
          el.innerHTML = `
            ${clock}
            <span class="slot-state"><i></i>Livre${nowTag}</span>
            <span class="slot-info"><strong>Quadra disponível</strong><span>1 hora · qualquer modalidade</span></span>
            <span class="slot-cta"><span class="go">Reservar</span><span class="qr" title="Também pelo celular">${QR_ICON}</span></span>
          `;
          el.addEventListener('click', () => {
            sound.playClick();
            openBookingModal(slotLabel(h));
          });
        } else if (state === 'live') {
          const rem = currentCourtData.remainingMinutes || 20;
          el.innerHTML = `
            ${clock}
            <span class="slot-state"><i></i>Em jogo${nowTag}</span>
            <span class="slot-info"><strong>${escapeHtml(currentCourtData.activity || 'Partida em andamento')}</strong><span>Partida em andamento</span></span>
            <span class="slot-cta"><span class="slot-count"><b>${rem}</b>min restantes</span></span>
          `;
        } else if (state === 'booked') {
          const booking = findBooking(h) || {};
          el.innerHTML = `
            ${clock}
            <span class="slot-state"><i></i>Reservado${nowTag}</span>
            <span class="slot-info"><strong>${escapeHtml(booking.bookedBy || booking.name || 'Comunidade')}</strong><span>Reserva confirmada</span></span>
            <span class="slot-cta"><span class="slot-sport">${sportIcon(booking.sport)}${escapeHtml(booking.sport || 'Partida')}</span></span>
          `;
        } else if (state === 'blocked') {
          el.innerHTML = `
            ${clock}
            <span class="slot-state"><i></i>Manutenção${nowTag}</span>
            <span class="slot-info"><strong>Quadra indisponível agora</strong><span>Manutenção técnica pela prefeitura</span></span>
          `;
        } else {
          el.innerHTML = `${clock}<span class="slot-state"><i></i>Encerrado</span>`;
        }
        return el;
      }

      // Faixa do dia no placar: uma barra por hora (07h–21h) e a linha do "agora"
      function renderDayTrack(nowH) {
        const track = document.getElementById('court-day-track');
        if (!track) return;
        const span = LAST_SLOT_HOUR + 1 - OPEN_HOUR;
        let bars = '';
        for (let h = OPEN_HOUR; h <= LAST_SLOT_HOUR; h++) bars += `<i class="${slotState(h, nowH)}"></i>`;
        const labels = [7, 10, 13, 16, 19, 22]
          .map(h => `<span style="left:${((h - OPEN_HOUR) / span) * 100}%">${pad2(h)}h</span>`).join('');
        track.innerHTML = `
          <div class="dt-bars">${bars}<span class="dt-now" hidden><em></em></span></div>
          <div class="dt-foot">
            <div class="dt-labels">${labels}</div>
            <div class="dt-legend">
              <span><i style="background:rgba(74,222,128,.55)"></i>Livre</span>
              <span><i style="background:#38BDF8"></i>Reservado</span>
              <span><i style="background:#FB7185"></i>Em jogo</span>
            </div>
          </div>
        `;
        positionNowMarkers();
      }

      // Move a linha do "agora" e o preenchimento da hora atual (chamado a cada segundo)
      function positionNowMarkers() {
        const now = new Date();
        const hours = now.getHours() + now.getMinutes() / 60;
        const span = LAST_SLOT_HOUR + 1 - OPEN_HOUR;
        const marker = document.querySelector('#court-day-track .dt-now');
        if (marker) {
          const inside = hours >= OPEN_HOUR && hours <= LAST_SLOT_HOUR + 1;
          marker.hidden = !inside;
          if (inside) {
            marker.style.left = `${((hours - OPEN_HOUR) / span) * 100}%`;
            marker.querySelector('em').innerText = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
          }
        }
        document.querySelectorAll('.court-slot.is-now').forEach(el => el.style.setProperty('--elapsed', hourElapsedPct()));
      }

      function renderNextSlots(nowH) {
        const wrap = document.getElementById('court-next-slots');
        if (!wrap) return;
        wrap.replaceChildren();
        const labels = { free: 'Livre · tocar', live: 'Em jogo', booked: 'Reservado', blocked: 'Manutenção' };
        let count = 0;
        for (let h = Math.max(OPEN_HOUR, nowH); h <= LAST_SLOT_HOUR && count < 4; h++) {
          const state = slotState(h, nowH);
          const item = document.createElement(state === 'free' ? 'button' : 'div');
          item.className = `mini-slot ${state}`;
          item.innerHTML = `<b>${pad2(h)}:00</b><span>${labels[state] || ''}</span>`;
          if (state === 'free') {
            item.type = 'button';
            item.addEventListener('click', () => {
              sound.playClick();
              openBookingModal(slotLabel(h));
            });
          }
          wrap.appendChild(item);
          count++;
        }
        if (!count) {
          wrap.innerHTML = '<div class="grid-notice">Quadra encerrada por hoje. Reservas reabrem às 07h.</div>';
        }
      }

      function renderCourtScheduleGrid(bookings, court, period = null) {
        if (Array.isArray(bookings)) currentCourtBookings = bookings;
        if (court) currentCourtData = court;
        if (period) currentCourtPeriod = period;

        const nowH = new Date().getHours();

        const pill = document.getElementById('court-status-chip');
        if (pill && currentCourtData) {
          const st = currentCourtData.status;
          const color = st === 'livre' ? 'var(--ok)' : (st === 'em_uso' ? 'var(--busy)' : 'var(--warn)');
          const text = st === 'livre' ? 'Livre agora' : (st === 'em_uso' ? `Em uso · ${currentCourtData.remainingMinutes || 20} min` : 'Em manutenção');
          pill.innerHTML = `<span class="status-dot" style="color:${color}"></span><strong>${text}</strong>`;
        }

        document.querySelectorAll('.court-period-tab').forEach(tab => {
          const on = tab.getAttribute('data-period') === currentCourtPeriod;
          tab.classList.toggle('active', on);
          tab.setAttribute('aria-pressed', on ? 'true' : 'false'); // MW-36: filtro, não aba
        });

        if (heroCourtGrid) {
          const [startH, endH] = PERIOD_RANGES[currentCourtPeriod] || PERIOD_RANGES.all;
          heroCourtGrid.replaceChildren();
          const upcoming = [];
          const past = [];
          const counts = { free: 0, booked: 0, live: 0 };
          for (let h = startH; h <= endH; h++) {
            const state = slotState(h, nowH);
            if (state in counts) counts[state]++;
            (state === 'past' ? past : upcoming).push(buildSlot(h, state, nowH));
          }

          // Legenda com a contagem do período escolhido
          const legend = document.getElementById('court-legend');
          if (legend) {
            const plural = (n, one, many) => `<b>${n}</b>${n === 1 ? one : many}`;
            legend.innerHTML = `
              <span><i style="background:var(--ok)"></i>${plural(counts.free, 'livre', 'livres')}</span>
              <span><i style="background:var(--booked)"></i>${plural(counts.booked, 'reservado', 'reservados')}</span>
              <span><i style="background:var(--busy)"></i>${plural(counts.live, 'em jogo', 'em jogo')}</span>
            `;
          }

          if (!upcoming.length) {
            const notice = document.createElement('div');
            notice.className = 'grid-notice';
            notice.innerText = 'Os horários deste período já encerraram. A quadra funciona das 07h às 22h e a reserva reabre amanhã às 07h.';
            heroCourtGrid.appendChild(notice);
          }
          upcoming.forEach(el => heroCourtGrid.appendChild(el));

          // Horários passados ficam recolhidos para não poluir a leitura
          if (past.length) {
            const details = document.createElement('details');
            details.className = 'past-group';
            details.innerHTML = `
              <summary><span>${past.length} horário${past.length > 1 ? 's' : ''} já encerrado${past.length > 1 ? 's' : ''}</span>
              <span class="when-closed">Mostrar ▾</span><span class="when-open">Ocultar ▴</span></summary>
            `;
            const pastGrid = document.createElement('div');
            pastGrid.className = 'slot-board';
            past.forEach(el => pastGrid.appendChild(el));
            details.appendChild(pastGrid);
            heroCourtGrid.appendChild(details);
          }
        }

        renderNextSlots(nowH);
        renderDayTrack(nowH);
      }

      document.querySelectorAll('.court-period-tab').forEach(tabBtn => {
        tabBtn.addEventListener('click', () => {
          sound.playClick();
          renderCourtScheduleGrid(null, null, tabBtn.getAttribute('data-period'));
        });
      });

      function findNextFreeSlot() {
        const nowH = new Date().getHours();
        for (let h = Math.max(OPEN_HOUR, nowH); h <= LAST_SLOT_HOUR; h++) {
          if (slotState(h, nowH) === 'free') return slotLabel(h);
        }
        return null;
      }

      document.getElementById('btn-hero-quick-book')?.addEventListener('click', () => {
        sound.playClick();
        const targetSlot = findNextFreeSlot();
        if (targetSlot) {
          openBookingModal(targetSlot);
        } else {
          showToast("Grade de hoje encerrada. O agendamento reabre amanhã às 07:00.");
        }
      });

      // ==========================================
      // CARD "QUADRA AGORA": LIVRE / EM USO GIGANTE + BARRA DE TEMPO
      // ==========================================
      function updateCourtTimer() {
        const court = currentCourtData || {};
        const bar = document.getElementById('court-hero-bar');
        const remEl = document.getElementById('court-hero-remaining');
        const label = document.getElementById('court-hero-remaining-label');
        positionNowMarkers();
        if (!bar || !remEl || !label) return;

        if (court.status === 'em_uso') {
          const sync = window.totemSync;
          const secs = Math.max(0, sync ? sync.courtSeconds : (court.remainingMinutes || 0) * 60);
          label.innerText = 'Tempo restante';
          remEl.innerText = `${pad2(Math.floor(secs / 60))}:${pad2(secs % 60)}`;
          bar.style.width = `${Math.max(3, Math.min(100, (secs / 3600) * 100))}%`;
        } else if (court.status === 'livre') {
          const nowH = new Date().getHours();
          let until = LAST_SLOT_HOUR + 1;
          for (let h = nowH + 1; h <= LAST_SLOT_HOUR; h++) {
            if (slotState(h, nowH) !== 'free') { until = h; break; }
          }
          label.innerText = 'Livre até';
          remEl.innerText = `${pad2(until)}:00`;
          bar.style.width = '100%';
        } else {
          label.innerText = 'Situação';
          remEl.innerText = 'Indisponível';
          bar.style.width = '100%';
        }
      }

      function renderCourtHero(court) {
        if (court) currentCourtData = court;
        const c = currentCourtData || {};
        const card = document.getElementById('court-hero');
        const statusEl = document.getElementById('court-hero-status');
        const activityEl = document.getElementById('court-hero-activity');
        if (!card) return;

        const state = c.status === 'livre' ? 'livre' : (c.status === 'em_uso' ? 'em_uso' : 'manutencao');
        card.dataset.state = state;
        card.querySelector('.status-dot')?.classList.toggle('pulse', state === 'em_uso');
        if (statusEl) statusEl.innerText = state === 'livre' ? 'LIVRE' : (state === 'em_uso' ? 'EM USO' : 'MANUTENÇÃO');
        if (activityEl) {
          if (state === 'em_uso') activityEl.innerHTML = `Partida de <strong>${escapeHtml(c.activity || 'Basquete 3x3')}</strong>`;
          else if (state === 'livre') activityEl.innerText = 'Ninguém jogando agora. Pode entrar ou reservar o próximo horário.';
          else activityEl.innerText = 'Manutenção técnica pela prefeitura. Volte mais tarde.';
        }
        updateCourtTimer();
      }
      window.renderCourtHero = renderCourtHero;

      // Contagem regressiva sincronizada da partida em andamento
      setInterval(() => {
        const sync = window.totemSync;
        if (sync && sync.courtIsBusy && sync.courtSeconds > 0) sync.courtSeconds--;
        updateCourtTimer();
      }, 1000);

      // Re-renderiza a grade na virada da hora (passado/agora mudam sozinhos)
      let lastRenderedHour = new Date().getHours();
      setInterval(() => {
        const h = new Date().getHours();
        if (h !== lastRenderedHour) {
          lastRenderedHour = h;
          renderCourtScheduleGrid();
          renderCourtHero();
        }
      }, 30000);

      renderCourtScheduleGrid([], currentCourtData);
      renderCourtHero(currentCourtData);

      // ==========================================
      // FOLHA DE RESERVA: CONFIRMAR NO TOTEM OU LEVAR VIA QR CODE
      // ==========================================
      const modalBooking = document.getElementById('modal-booking');
      const modalBookingCard = document.getElementById('modal-booking-card');
      const modalBookingTime = document.getElementById('modal-booking-time');
      let selectedSport = "Basquete";

      function updateBookingQR() {
        const box = document.getElementById('booking-qr');
        const link = document.getElementById('kiosk-mobile-link');
        const slot = selectedSlotTime.split(' ')[0];
        const url = `${window.location.origin}/agendar?slot=${encodeURIComponent(slot)}&sport=${encodeURIComponent(selectedSport)}`;
        if (link) {
          link.href = url;
          link.innerText = `ou abra ${window.location.host}/agendar`;
        }
        if (!box) return;
        if (typeof qrcode === 'function') {
          try {
            const qr = qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            let svg = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
            if (!svg || svg.indexOf('<svg') === -1) svg = qr.createSvgTag(4, 0);
            box.innerHTML = svg;
            return;
          } catch (err) {
            console.warn('[QR] Falha ao gerar QR Code:', err);
          }
        }
        box.innerHTML = `<span class="qr-fallback">${escapeHtml(url)}</span>`;
      }

      function openBookingModal(slotTime) {
        selectedSlotTime = slotTime;
        if (modalBookingTime) modalBookingTime.innerText = slotTime;
        updateBookingQR();
        if (modalBooking) modalBooking.classList.remove('opacity-0', 'pointer-events-none');
        if (modalBookingCard) {
          modalBookingCard.classList.remove('scale-95');
          modalBookingCard.classList.add('scale-100');
        }
        sound.playClick();
      }

      function closeBookingModal() {
        if (modalBooking) modalBooking.classList.add('opacity-0', 'pointer-events-none');
        if (modalBookingCard) {
          modalBookingCard.classList.remove('scale-100');
          modalBookingCard.classList.add('scale-95');
        }
      }

      document.getElementById('btn-close-booking')?.addEventListener('click', closeBookingModal);
      document.getElementById('btn-cancel-booking')?.addEventListener('click', closeBookingModal);
      modalBooking?.addEventListener('click', (e) => {
        if (e.target === modalBooking) closeBookingModal();
      });

      document.querySelectorAll('.btn-sport-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          sound.playClick();
          document.querySelectorAll('.btn-sport-opt').forEach(b => b.classList.toggle('is-active', b === btn));
          selectedSport = btn.getAttribute('data-sport');
          updateBookingQR();
        });
      });

      // Validar reserva direta no totem via POST /api/court/book
      const btnConfirmBooking = document.getElementById('btn-confirm-kiosk-booking');
      btnConfirmBooking?.addEventListener('click', async () => {
        const nameInput = document.getElementById('kiosk-booking-name');
        const bookedBy = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : "Totem Presencial";
        btnConfirmBooking.disabled = true;
        btnConfirmBooking.style.opacity = '.6';

        try {
          const res = await fetch('/api/court/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              timeSlot: selectedSlotTime,
              sport: selectedSport,
              bookedBy: bookedBy
            })
          });
          const data = await res.json();
          if (res.ok && data.success) {
            sound.playSuccess();
            closeBookingModal();
            if (nameInput) nameInput.value = '';
            showToast(`Reservado: ${selectedSport}, ${selectedSlotTime}. Bom jogo!`);
          } else {
            showToast(data.error || "Não foi possível confirmar a reserva.");
          }
        } catch(err) {
          showToast("Sem conexão com o servidor para agendar.");
        } finally {
          btnConfirmBooking.disabled = false;
          btnConfirmBooking.style.opacity = '';
        }
      });

      // ==========================================
      // HISTÓRIA DA PRAÇA: TELA CHEIA EM CAPÍTULOS
      // Texto e fotos da pesquisa histórica do grupo (2026): documentos
      // oficiais e acervos públicos.
      // ==========================================
      const STORY_IMG = {
        americo1939: './assets/historia-americo-1939-102fe44d.jpg',
        aereo70: './assets/historia-aereo-anos-70-6a2895e6.jpg',
        quadrasArquivo: './assets/historia-quadras-arquivo-1cfcbb4c.jpg',
        praca1994: './assets/historia-praca-1994-a7c7b628.jpg',
        praca1996: './assets/historia-praca-1996-84327c0a.jpg',
        quadra2007: './assets/historia-praca-2007-quadra-944f426d.jpg',
        bancos2007: './assets/historia-praca-2007-bancos-a172fae3.jpg',
        praca2016: './assets/historia-praca-2016-0e6d9c7f.jpg',
        praca2017: './assets/historia-praca-2017-4cb655c6.jpg',
        canteiro2026: './assets/historia-praca-2026-canteiro-2b507a34.jpg',
        quadra2026: './assets/historia-praca-2026-quadra-fbf5ea03.jpg',
        porDoSol2026: './assets/historia-praca-2026-por-do-sol-36969215.jpg',
        pista2026: './assets/historia-praca-2026-quadra-pista-1c10c348.jpg',
        bancos2026: './assets/historia-praca-2026-bancos-8b951ba0.jpg',
        ponto2026: './assets/historia-praca-2026-ponto-65f8b3a8.jpg'
      };
      const CREDIT = {
        correio: 'Acervo Jornal Correio · Arquivo Público de Uberlândia',
        ariza: 'Ariza, C., 2007 · publicado em Ariza; Santos (2008)',
        grupo: 'Acervo do grupo de pesquisa, 2026'
      };

      const STORY_CHAPTERS = [
        {
          kind: 'cover', chip: 'Início', era: '',
          kicker: 'Memorial · Bairro Santa Mônica · Uberlândia–MG',
          title: 'Praça Américo Ferreira de Abreu',
          paras: ['Do campo de futebol de terra ao ponto de encontro do bairro: a história da praça contada por documentos oficiais e fotografias, de 1933 até hoje.']
        },
        {
          chip: 'Quem foi Américo', era: '1933 – 1954',
          title: 'Quem foi Américo Ferreira de Abreu',
          paras: ['A praça homenageia um pioneiro do serviço público de Uberlândia, lembrado como braço direito do prefeito Tubal Vilela. Os registros da Prefeitura contam a carreira dele:'],
          facts: [
            ['1933', 'Designado para exercer, em comissão, a função de Secretário da Prefeitura (Decreto nº 165)'],
            ['1934', 'Nomeado datilógrafo e protocolista (Decreto nº 219)'],
            ['1939', 'Aparece como Diretor da Secretaria'],
            ['1949 – 1950', 'Chefe do Serviço do Patrimônio da Prefeitura'],
            ['1954', 'Último registro da sua função pública no Correio de Uberlândia']
          ],
          media: { layout: 'doc', figs: [{ src: STORY_IMG.americo1939, alt: 'Recorte de jornal de 1939 com o nome de Américo Ferreira de Abreu destacado', cap: 'O nome de Américo Ferreira de Abreu como Diretor da Secretaria, em 1939.', credit: 'Correio de Uberlândia, ed. 309 · Hemeroteca Digital (Biblioteca Nacional)' }] }
        },
        {
          chip: 'Um bairro nasce', era: 'Anos 70',
          title: 'Um bairro nasce no Setor Leste',
          paras: [
            'Nos anos 1970, o Santa Mônica vivia uma grande expansão residencial, e a lei exigia áreas verdes nos novos loteamentos. A praça surgiu nesse contexto, quando o Setor Leste ainda tinha poucos equipamentos públicos.',
            'A data exata de criação não foi encontrada. O nome veio com a <strong>Lei nº 2.278, de 7 de novembro de 1973</strong>, na gestão do prefeito Renato de Freitas (1973–1977).'
          ],
          media: { figs: [{ src: STORY_IMG.aereo70, alt: 'Fotografia aérea em preto e branco do bairro Santa Mônica nos anos 1970', cap: 'Fotografia aérea da área de estudo, década de 1970. Mostra o território do entorno, não a praça isolada.', credit: 'Instituto de Geografia/UFU · org. Silva (2006)' }] }
        },
        {
          chip: 'Campo e fé', era: 'Anos 80',
          title: 'Campo de terra, bola e fé',
          paras: [
            'Os primeiros usos eram simples: um campo de futebol de terra e um ponto de encontro da comunidade. O grande espaço aberto também recebia celebrações religiosas.',
            'Delas nasceu a <strong>Paróquia Santa Mônica e Santa Elena Guerra</strong>, fundada em 18 de maio de 1980 e localizada na praça até hoje.'
          ],
          media: { figs: [{ src: STORY_IMG.quadrasArquivo, alt: 'Foto antiga e desbotada das quadras esportivas da praça, com piso de terra', cap: 'Quadras esportivas da praça. Ano desconhecido.', credit: 'Arquivo Público de Uberlândia' }] }
        },
        {
          chip: 'Nas lentes do jornal', era: '1994 – 1996',
          title: 'Os anos 90 nas lentes do jornal',
          paras: [
            'Fotografias do Jornal Correio, guardadas no Arquivo Público, mostram a praça em 1994 e 1996: piso de bloquetes, bancos de concreto e uma grande estrutura de concreto em arcos.',
            'Comparadas às fotos de hoje, revelam áreas mais abertas e equipamentos que não existem mais.'
          ],
          media: { layout: 'pair', figs: [
            { src: STORY_IMG.praca1994, alt: 'Estrutura de concreto em arcos com pichações, em 1994', cap: '6 de outubro de 1994', credit: CREDIT.correio },
            { src: STORY_IMG.praca1996, alt: 'Vista da praça com bancos de concreto e piso de bloquetes, em 1996', cap: '15 de dezembro de 1996', credit: CREDIT.correio }
          ] }
        },
        {
          chip: 'A mais estruturada', era: '2007',
          title: 'A praça mais bem estruturada do bairro',
          paras: [
            'Em 2007, a pesquisadora Camila Guedes Ariza fotografou a praça para um estudo sobre qualidade ambiental, publicado em 2008. Entre as praças observadas no Santa Mônica, esta foi descrita como a mais bem estruturada.'
          ],
          media: { layout: 'pair', figs: [
            { src: STORY_IMG.quadra2007, alt: 'Quadra cercada por alambrado, em 2007', cap: 'A quadra em 2007', credit: CREDIT.ariza },
            { src: STORY_IMG.bancos2007, alt: 'Bancos de concreto sob as árvores, em 2007', cap: 'Bancos e árvores em 2007', credit: CREDIT.ariza }
          ] }
        },
        {
          chip: 'Festa, fé e palco', era: 'Tradição',
          title: 'Festa, fé e palco',
          paras: ['A praça é o quintal da comunidade. O <strong>Julinhão do Santa Mônica</strong>, quermesse organizada todo ano pela paróquia, acontece ali. Em 2026, foi de 3 a 13 de julho.'],
          facts: [
            ['Corpus Christi', 'Tapetes e caminhadas da fé'],
            ['Teatro', 'Nas peças da igreja, o palco da praça vira cenário da crucificação de Jesus; em 2025, recebeu teatro de rua da UFU'],
            ['Feiras', 'Exposições gastronômicas e artesanais e campanhas de adoção do Centro de Zoonoses'],
            ['Serviços', 'Busão Social, Procon Móvel e o ponto de táxi T-027, oficial desde 2011']
          ],
          media: { figs: [{ src: STORY_IMG.praca2016, alt: 'Praça sombreada por árvores, com bancos e brinquedos ao fundo, em 2016', cap: 'A praça em 2016.', credit: 'Rossana · UFU, 2016' }] }
        },
        {
          kind: 'compare', chip: 'Então e agora', era: 'Então e agora',
          title: 'O que mudou, o que ficou',
          paras: ['A vegetação cresceu e amadureceu, equipamentos de lazer e esporte foram trocados e os caminhos foram reorganizados. A quadra, os bancos e a convivência continuam lá.'],
          pairs: [
            [{ src: STORY_IMG.quadra2007, label: '2007', alt: 'Quadra em 2007' }, { src: STORY_IMG.quadra2026, label: '2026', alt: 'Quadra em 2026' }],
            [{ src: STORY_IMG.praca2017, label: '2017', alt: 'Canteiro circular em 2017' }, { src: STORY_IMG.canteiro2026, label: '2026', alt: 'Canteiro circular em 2026' }]
          ]
        },
        {
          chip: 'A praça hoje', era: '2021 – 2026',
          title: 'A praça hoje',
          paras: [
            'Nos últimos anos vieram a iluminação LED (a partir de julho de 2021), as manutenções da Prefeitura em 2023 e 2024 e, em 2025, playgrounds acessíveis.',
            'A pesquisa aponta o que ainda falta: manutenção constante, cuidado com as árvores e segurança. E conclui que a revitalização deve preservar o que sempre marcou o lugar, a convivência, para que <strong>novas memórias</strong> continuem nascendo aqui.'
          ],
          media: { layout: 'grid4', figs: [
            { src: STORY_IMG.porDoSol2026, alt: 'Pôr do sol na praça', cap: '', credit: '' },
            { src: STORY_IMG.pista2026, alt: 'Pista e área de exercícios', cap: '', credit: '' },
            { src: STORY_IMG.bancos2026, alt: 'Bancos no fim da tarde', cap: '', credit: '' },
            { src: STORY_IMG.ponto2026, alt: 'Calçada e ponto de ônibus ao lado da praça', cap: '', credit: '' }
          ], note: 'Fotos de 2026 · ' + CREDIT.grupo }
        },
        {
          kind: 'sources', chip: 'Fontes', era: 'Fontes',
          title: 'De onde vem esta história',
          paras: ['Pesquisa histórica feita por estudantes de Arquitetura, Sistemas de Informação, Engenharia Mecânica e Engenharia de Computação, em 2026. A equipe está no último capítulo.'],
          sources: [
            ['Ariza; Santos (2008)', 'Qualidade ambiental e planejamento urbano. Caminhos de Geografia. Fotos de 2007.'],
            ['Silva (2006)', 'Mapeamento de vazios urbanos em Uberlândia: o caso do bairro Santa Mônica. Dissertação, UFU.'],
            ['Arquivo Público de Uberlândia', 'Acervo do Jornal Correio (1994 e 1996) e fotos das quadras.'],
            ['Hemeroteca Digital (BN)', 'Correio de Uberlândia, 1939 a 1954.'],
            ['Prefeitura de Uberlândia', 'Decretos nº 165/1933 e nº 219/1934; Lei nº 2.278/1973; Diário Oficial (2011); manutenções de 2023 e 2024.'],
            ['Câmara Municipal', 'Jornal Legislativo, 2013: pedido de revitalização da praça.'],
            ['Diocese de Uberlândia', 'Fundação da Paróquia Santa Mônica e Santa Elena Guerra (1980).'],
            ['Turismo Minas Gerais e UFU', 'Palco e atividades culturais; teatro de rua em 2025.'],
            ['Outras imagens', 'Rossana (UFU), 2016; Foursquare, 2017; acervo do grupo, 2026.']
          ],
          note: 'Lacunas: a planta original do loteamento, o ato de criação da praça e o projeto original com seu responsável técnico não foram localizados nas fontes consultadas.'
        },
        {
          kind: 'team', chip: 'Equipe', era: 'Créditos',
          title: 'Quem fez esta pesquisa',
          paras: ['Levantamento histórico, fotografias e textos feitos pelos grupos abaixo, em 2026.'],
          groups: [
            { name: 'Grupo 06', people: [
              ['Marcela Vieira Araújo', 'Arquitetura', '126217'],
              ['Julia De Macedo Freitas', 'Arquitetura', '226041'],
              ['Eduardo Rodrigues Oliveira Saraiva', 'Arquitetura', '226305'],
              ['Dimas Batista dos Anjos', 'Arquitetura', '226227'],
              ['João Pedro Alves da Silva', 'Arquitetura', '226134'],
              ['Franco Petraglia Ribeiro', 'Sistemas de Informação', '126505'],
              ['Victor Hugo Franco de Melo', 'Sistemas de Informação', '126593'],
              ['Arthur Pires Satel Araújo', 'Sistemas de Informação', '126702'],
              ['Davi Marques Miranda', 'Sistemas de Informação', '126341'],
              ['Cauã de Araújo Ferreira', 'Sistemas de Informação', '126461'],
              ['Caio Franco Petraglia Ribeiro', 'Sistemas de Informação', '126505'],
              ['Eduardo Alves Santos', 'Eng. Mecânica', '126811'],
              ['Reginaldo Alves Dias Júnior', 'Eng. Mecânica', '126687'],
              ['Khayo Silva Faria', 'Eng. Mecânica', '126712'],
              ['Heitor Rabelo Vilas Boas Botelho', 'Eng. Mecânica', '126365'],
              ['Luis Felipe de Oliveira Santos', 'Eng. de Computação', '126218'],
              ['Lucas Garcia Fernandes', 'Eng. de Computação', '126462'],
              ['Kennedy Agapto de Souza', 'Eng. de Computação', '126393']
            ] },
            { name: 'Grupo 3', people: [
              ['Rafael Alves Borges', 'Arquitetura'],
              ['Gabriela Braga Tavares', 'Arquitetura'],
              ['Joao Pedro Miranda Ribeiro', 'Arquitetura'],
              ['Matheus Silva Marques', 'Arquitetura'],
              ['Clara Da Cunha Tozzi', 'Arquitetura'],
              ['Gilson Machado Silva', 'Eng. Mecânica'],
              ['Murilo De Lima V. Moreira', 'Eng. Mecânica'],
              ['Guilherme Gomes Silva', 'Eng. Mecânica'],
              ['Vitor De Sousa Camargo Marsal', 'Eng. Mecânica'],
              ['Marco Tulio Medeiros Gouveia', 'Eng. de Computação'],
              ['Otavio Cartolano Bitencourt', 'Eng. de Computação'],
              ['Matheus Ferreira B. De Brito', 'Eng. de Computação'],
              ['Ana Carolina Soares Rocha', 'Sistemas de Informação'],
              ['Felipe Pereira Martins', 'Sistemas de Informação'],
              ['Pietro Rodrigues Gomes', 'Sistemas de Informação'],
              ['Murilo Alves Garcia', 'Sistemas de Informação'],
              ['Kaique Silva', 'Sistemas de Informação']
            ] }
          ]
        }
      ];

      const storyEl = document.getElementById('story');
      const storyStage = document.getElementById('story-stage');
      const storyChipsEl = document.getElementById('story-chapters');
      const storyPrevBtn = document.getElementById('story-prev');
      const storyNextBtn = document.getElementById('story-next');
      const storyNextLabel = document.getElementById('story-next-label');
      const storyCount = document.getElementById('story-count');
      let storyIndex = 0;
      let storyBuilt = false;

      function storyFigure(f) {
        const cap = f.cap || f.credit
          ? `<figcaption>${escapeHtml(f.cap)}${f.credit ? `<small>${escapeHtml(f.credit)}</small>` : ''}</figcaption>`
          : '';
        return `<figure class="story-fig"><img src="${f.src}" alt="${escapeHtml(f.alt)}" decoding="async" />${cap}</figure>`;
      }

      // Os textos são fixos e escritos aqui; só <strong> é usado como marcação
      function storyChapterHtml(ch) {
        const paras = (ch.paras || []).map(p => `<p>${p}</p>`).join('');
        const era = ch.era ? `<span class="story-era">${escapeHtml(ch.era)}</span>` : '';
        const facts = ch.facts
          ? `<ul class="story-facts">${ch.facts.map(([b, t]) => `<li><b>${escapeHtml(b)}</b>${escapeHtml(t)}</li>`).join('')}</ul>`
          : '';

        if (ch.kind === 'cover') {
          return `
            <div class="story-text">
              <p class="story-kicker">${escapeHtml(ch.kicker)}</p>
              <h2>${escapeHtml(ch.title)}</h2>
              ${paras}
              <button class="btn btn-primary story-start" data-story-go="1">
                Começar a história
                <svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </button>
            </div>
            <div class="story-collage big" aria-hidden="true">
              <img src="${STORY_IMG.praca1996}" alt="" />
              <img src="${STORY_IMG.quadra2007}" alt="" />
              <img src="${STORY_IMG.porDoSol2026}" alt="" />
            </div>`;
        }
        if (ch.kind === 'team') {
          const groups = ch.groups.map(g => `
            <section><h3>${escapeHtml(g.name)}</h3><ul class="team-list">${g.people.map(([name, course, id]) =>
              `<li><strong>${escapeHtml(name)}</strong><span>${escapeHtml(course)}${id ? ` · matrícula <b>${escapeHtml(id)}</b>` : ''}</span></li>`
            ).join('')}</ul></section>`).join('');
          return `<div class="story-text">${era}<h2>${escapeHtml(ch.title)}</h2>${paras}</div><div class="story-team">${groups}</div>`;
        }
        if (ch.kind === 'compare') {
          const rows = ch.pairs.map(pair => `
            <div class="compare-row">${pair.map(f => `<figure><img src="${f.src}" alt="${escapeHtml(f.alt)}" decoding="async" /><figcaption>${escapeHtml(f.label)}</figcaption></figure>`).join('')}</div>`).join('');
          return `<div class="story-compare">${rows}</div><div class="story-text">${era}<h2>${escapeHtml(ch.title)}</h2>${paras}</div>`;
        }
        if (ch.kind === 'sources') {
          const list = ch.sources.map(([b, t]) => `<li><b>${escapeHtml(b)}</b> · ${escapeHtml(t)}</li>`).join('');
          return `<div class="story-text">${era}<h2>${escapeHtml(ch.title)}</h2>${paras}<ul class="story-sources">${list}</ul><p class="story-note">${escapeHtml(ch.note)}</p></div>`;
        }

        const m = ch.media || { figs: [] };
        const note = m.note ? `<p class="story-media-note">${escapeHtml(m.note)}</p>` : '';
        return `
          <div class="story-media ${m.layout || ''}">${m.figs.map(storyFigure).join('')}${note}</div>
          <div class="story-text">${era}<h2>${escapeHtml(ch.title)}</h2>${paras}${facts}</div>`;
      }

      function buildStory() {
        if (storyBuilt || !storyStage) return;
        storyStage.innerHTML = STORY_CHAPTERS.map((ch, i) => {
          const kind = ch.kind === 'cover' ? 'cover' : (ch.kind === 'team' || ch.kind === 'sources' ? 'wide' : '');
          const extra = ch.kind === 'team' ? ' team-ch' : '';
          return `<section class="story-ch ${kind}${extra}" data-index="${i}" aria-label="${escapeHtml(ch.title)}">${storyChapterHtml(ch)}</section>`;
        }).join('');
        storyChipsEl.innerHTML = STORY_CHAPTERS.map((ch, i) =>
          `<button class="story-chip" data-story-go="${i}"><b>${escapeHtml(ch.era && ch.era !== ch.chip ? ch.era : '•')}</b><span>${escapeHtml(ch.chip)}</span></button>`
        ).join('');
        storyEl.querySelectorAll('[data-story-go]').forEach(btn => {
          btn.addEventListener('click', () => {
            sound.playClick();
            goToChapter(Number(btn.getAttribute('data-story-go')));
          });
        });
        storyBuilt = true;
      }

      function goToChapter(i) {
        const total = STORY_CHAPTERS.length;
        storyIndex = Math.max(0, Math.min(total - 1, i));
        storyStage.querySelectorAll('.story-ch').forEach((sec, idx) => {
          sec.classList.toggle('is-active', idx === storyIndex);
          sec.classList.toggle('is-past', idx < storyIndex);
          sec.setAttribute('aria-hidden', idx === storyIndex ? 'false' : 'true');
          if (idx === storyIndex) sec.scrollTop = 0;
        });
        storyChipsEl.querySelectorAll('.story-chip').forEach((chip, idx) => {
          const on = idx === storyIndex;
          chip.classList.toggle('is-active', on);
          if (on) {
            chip.setAttribute('aria-current', 'step');
            chip.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
          } else {
            chip.removeAttribute('aria-current');
          }
        });
        storyPrevBtn.disabled = storyIndex === 0;
        storyNextLabel.innerText = storyIndex === total - 1 ? 'Concluir' : 'Próximo';
        storyCount.innerText = `${storyIndex + 1} / ${total}`;
        storyEl.querySelector('.story-bar').style.setProperty('--progress', `${((storyIndex + 1) / total) * 100}%`);
      }

      function openStory(i = 0) {
        if (!storyEl) return;
        buildStory();
        goToChapter(i);
        storyEl.inert = false;
        storyEl.classList.add('is-open');
        storyEl.setAttribute('aria-hidden', 'false');
        storyEl.focus({ preventScroll: true });
        if (typeof resetIdleTimer === 'function') resetIdleTimer(); // já conta o tempo maior de leitura
      }

      // Fecha e volta ao começo: o próximo visitante sempre abre pela capa
      function closeStory() {
        if (!storyEl || !storyEl.classList.contains('is-open')) return;
        storyEl.classList.remove('is-open');
        storyEl.inert = true;
        storyEl.setAttribute('aria-hidden', 'true');
        setTimeout(() => { if (!storyEl.classList.contains('is-open')) goToChapter(0); }, 400);
      }
      window.openStory = openStory;
      window.closeStory = closeStory;

      document.getElementById('story-close')?.addEventListener('click', () => {
        sound.playClick();
        closeStory();
      });
      storyPrevBtn?.addEventListener('click', () => {
        sound.playClick();
        goToChapter(storyIndex - 1);
      });
      storyNextBtn?.addEventListener('click', () => {
        sound.playClick();
        if (storyIndex === STORY_CHAPTERS.length - 1) closeStory();
        else goToChapter(storyIndex + 1);
      });

      // Deslizar o dedo para os lados troca de capítulo
      let storySwipe = null;
      storyStage?.addEventListener('pointerdown', (e) => { storySwipe = { x: e.clientX, y: e.clientY }; });
      storyStage?.addEventListener('pointerup', (e) => {
        if (!storySwipe) return;
        const dx = e.clientX - storySwipe.x;
        const dy = e.clientY - storySwipe.y;
        storySwipe = null;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          goToChapter(storyIndex + (dx < 0 ? 1 : -1));
        }
      });
      storyStage?.addEventListener('pointercancel', () => { storySwipe = null; });

      window.addEventListener('keydown', (e) => {
        if (!storyEl?.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeStory();
        else if (e.key === 'ArrowRight') goToChapter(storyIndex + 1);
        else if (e.key === 'ArrowLeft') goToChapter(storyIndex - 1);
      });

      // ==========================================
      // A NOVA PRAÇA: ANTES/DEPOIS E GALERIA DE RENDERS
      // ==========================================
      const baSlider = document.getElementById('ba-slider');
      const baAfter = document.getElementById('ba-after');
      const baDivider = document.getElementById('ba-divider');
      let baPct = 50;

      function setBaPosition(pct) {
        if (!baSlider || !baAfter || !baDivider) return;
        baPct = Math.max(0, Math.min(100, pct));
        baAfter.style.clipPath = `inset(0 0 0 ${baPct}%)`;
        baDivider.style.left = `${baPct}%`;
        baSlider.setAttribute('aria-valuenow', String(Math.round(baPct)));
        baSlider.setAttribute('aria-valuetext', `${Math.round(100 - baPct)}% do projeto visível`);
      }

      function setBaFromPointer(clientX) {
        const rect = baSlider.getBoundingClientRect();
        if (rect.width > 0) setBaPosition(((clientX - rect.left) / rect.width) * 100);
      }

      if (baSlider) {
        // touch-action: pan-y deixa rolar a página na vertical; o arraste lateral move o divisor
        baSlider.addEventListener('pointerdown', (e) => {
          baSlider.setPointerCapture(e.pointerId);
          setBaFromPointer(e.clientX);
        });
        baSlider.addEventListener('pointermove', (e) => {
          if (baSlider.hasPointerCapture(e.pointerId)) setBaFromPointer(e.clientX);
        });
        baSlider.addEventListener('keydown', (e) => {
          const step = e.shiftKey ? 20 : 5;
          if (e.key === 'ArrowLeft') setBaPosition(baPct - step);
          else if (e.key === 'ArrowRight') setBaPosition(baPct + step);
          else if (e.key === 'Home') setBaPosition(0);
          else if (e.key === 'End') setBaPosition(100);
          else return;
          e.preventDefault();
        });
      }

      const renderCards = Array.from(document.querySelectorAll('#render-grid .render-card'));
      const renderViewer = document.getElementById('render-viewer');
      const rvImg = document.getElementById('rv-img');
      const rvCap = document.getElementById('rv-cap');
      const rvCount = document.getElementById('rv-count');
      let rvIndex = 0;
      let rvReturnFocus = null;

      function showRender(i) {
        if (!renderCards.length) return;
        rvIndex = (i + renderCards.length) % renderCards.length;
        const card = renderCards[rvIndex];
        const img = card.querySelector('img');
        rvImg.src = img.getAttribute('src');
        rvImg.alt = img.alt;
        rvCap.textContent = card.dataset.caption || '';
        rvCount.textContent = `Render do projeto · ${rvIndex + 1} de ${renderCards.length}`;
      }

      function openRenderViewer(i) {
        if (!renderViewer) return;
        rvReturnFocus = document.activeElement;
        showRender(i);
        renderViewer.hidden = false;
        document.getElementById('rv-close')?.focus({ preventScroll: true });
        if (typeof resetIdleTimer === 'function') resetIdleTimer(); // tempo maior de leitura
      }

      function closeRenderViewer() {
        if (!renderViewer || renderViewer.hidden) return;
        renderViewer.hidden = true;
        rvImg.removeAttribute('src');
        if (rvReturnFocus && document.contains(rvReturnFocus)) rvReturnFocus.focus({ preventScroll: true });
        rvReturnFocus = null;
      }
      window.closeRenderViewer = closeRenderViewer;

      renderCards.forEach((card, i) => {
        card.addEventListener('click', () => {
          sound.playClick();
          openRenderViewer(i);
        });
      });
      document.getElementById('rv-close')?.addEventListener('click', () => { sound.playClick(); closeRenderViewer(); });
      document.getElementById('rv-prev')?.addEventListener('click', () => { sound.playClick(); showRender(rvIndex - 1); });
      document.getElementById('rv-next')?.addEventListener('click', () => { sound.playClick(); showRender(rvIndex + 1); });

      // Tocar no fundo escuro fecha; deslizar para os lados troca de imagem
      let rvSwipe = null;
      renderViewer?.addEventListener('pointerdown', (e) => { rvSwipe = { x: e.clientX, y: e.clientY, onBackdrop: e.target === renderViewer }; });
      renderViewer?.addEventListener('pointerup', (e) => {
        if (!rvSwipe) return;
        const dx = e.clientX - rvSwipe.x;
        const dy = e.clientY - rvSwipe.y;
        const onBackdrop = rvSwipe.onBackdrop && e.target === renderViewer;
        rvSwipe = null;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) showRender(rvIndex + (dx < 0 ? 1 : -1));
        else if (onBackdrop && Math.abs(dx) < 10 && Math.abs(dy) < 10) closeRenderViewer();
      });
      renderViewer?.addEventListener('pointercancel', () => { rvSwipe = null; });

      window.addEventListener('keydown', (e) => {
        if (!renderViewer || renderViewer.hidden) return;
        if (e.key === 'Escape') closeRenderViewer();
        else if (e.key === 'ArrowRight') showRender(rvIndex + 1);
        else if (e.key === 'ArrowLeft') showRender(rvIndex - 1);
      });

      // ZELADORIA 1-TOUCH REPORTING BUTTONS
      const modalZeladoria = document.getElementById('modal-zeladoria');
      const zeladoriaProtocolo = document.getElementById('zeladoria-protocolo');
      const zeladoriaTipo = document.getElementById('zeladoria-tipo');

      document.querySelectorAll('.btn-report-issue').forEach(btn => {
        btn.addEventListener('click', () => {
          const issue = btn.getAttribute('data-issue');
          const randomNum = Math.floor(1000 + Math.random() * 9000);
          if (zeladoriaProtocolo) zeladoriaProtocolo.innerText = `#ZEL-${randomNum}-PRACA`;
          if (zeladoriaTipo) zeladoriaTipo.innerText = issue;
          modalZeladoria.classList.remove('opacity-0', 'pointer-events-none');
          sound.playSuccess();
        });
      });

      document.getElementById('btn-close-zeladoria')?.addEventListener('click', () => {
        modalZeladoria.classList.add('opacity-0', 'pointer-events-none');
      });

      // KIOSK SCREENSAVER INACTIVITY TIMER (45 SECONDS)
      const totemScreensaver = document.getElementById('totem-screensaver');
      let idleTimer = null;

      function resetIdleTimer() {
        if (idleTimer) {
          clearTimeout(idleTimer);
          idleTimer = null;
        }
        // Se já está no modo screensaver/AFK, NÃO agenda nenhum novo timer nem trigger
        if (totemScreensaver && totemScreensaver.classList.contains('active')) {
          return;
        }
        // Lendo a história (ou vendo um render) a pessoa fica mais tempo sem tocar: espera 3 min em vez de 90 s
        const reading = document.getElementById('story')?.classList.contains('is-open')
          || document.getElementById('render-viewer')?.hidden === false;
        idleTimer = setTimeout(() => {
          activateScreensaver();
        }, reading ? 180000 : 90000);
      }

      function activateScreensaver() {
        if (!totemScreensaver || totemScreensaver.classList.contains('active')) return;
        if (idleTimer) {
          clearTimeout(idleTimer);
          idleTimer = null;
        }
        totemScreensaver.classList.add('active');
        document.body.classList.add('screensaver-active');
        // Próximo visitante começa do zero: sai do Zen/Alcance e volta ao topo
        if (typeof setZen === 'function') setZen(false);
        if (typeof setReach === 'function') setReach(false);
        window.closeStory?.();
        window.closeRenderViewer?.();
        document.getElementById('content-scroller')?.scrollTo({ top: 0 });
        // Toca o som Furin estritamente uma única vez na transição de entrada
        sound.playFurin();
      }

      function deactivateScreensaver() {
        if (totemScreensaver && totemScreensaver.classList.contains('active')) {
          totemScreensaver.classList.remove('active');
          document.body.classList.remove('screensaver-active');
          sound.playBell(784);
          showToast("Bem-vindo de volta à Praça Conecta!");
        }
        resetIdleTimer();
      }

      window.activateScreensaver = activateScreensaver;
      window.deactivateScreensaver = deactivateScreensaver;

      document.getElementById('btn-screensaver-trigger')?.addEventListener('click', () => {
        activateScreensaver();
      });

      if (totemScreensaver) {
        totemScreensaver.addEventListener('click', deactivateScreensaver);
        totemScreensaver.addEventListener('touchstart', deactivateScreensaver, { passive: true });
        totemScreensaver.addEventListener('pointerdown', deactivateScreensaver);
      }

      window.addEventListener('keydown', () => {
        if (totemScreensaver && totemScreensaver.classList.contains('active')) {
          deactivateScreensaver();
        }
      });

      ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'].forEach(evt => {
        window.addEventListener(evt, resetIdleTimer, { passive: true });
      });
      resetIdleTimer();

      // Suporte a inicialização imediata via parâmetros de URL (para testes e totens configurados em AFK)
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('afk') || urlParams.has('screensaver')) {
        setTimeout(() => activateScreensaver(), 300);
      }
      if (urlParams.has('broadcast')) {
        displayGlobalBroadcast(
          urlParams.get('title') || "COMUNICADO GERAL DA ZELADORIA",
          urlParams.get('msg') || "Aviso Oficial em tela cheia transmitido em tempo real para todos os totens.",
          urlParams.get('duration') || "fixo"
        );
      }

      // Mode Switchers: ASCII vs Hybrid Glow vs Raw 3D
      const modeAscii = document.getElementById('mode-ascii');
      const modeHybrid = document.getElementById('mode-hybrid');
      const modeRaw3d = document.getElementById('mode-raw3d');
      const modeBtns = [modeAscii, modeHybrid, modeRaw3d].filter(Boolean);

      const activateMode = (btn, modeName) => {
        sound.playClick();
        modeBtns.forEach(b => b.classList.toggle('active', b === btn));
        engine.setMode(modeName);
        showToast(`Modo Gráfico: ${modeName.toUpperCase()}`);
      };

      modeAscii?.addEventListener('click', () => activateMode(modeAscii, 'ascii'));
      modeHybrid?.addEventListener('click', () => activateMode(modeHybrid, 'hybrid'));
      modeRaw3d?.addEventListener('click', () => activateMode(modeRaw3d, 'raw3d'));

      // Audio Toggle
      const btnAudio = document.getElementById('btn-audio');
      const iconSoundOn = document.getElementById('icon-sound-on');
      const iconSoundOff = document.getElementById('icon-sound-off');

      btnAudio?.addEventListener('click', () => {
        const active = sound.toggle();
        document.querySelectorAll('[data-action="sound"]').forEach(b => b.setAttribute('aria-pressed', active ? 'true' : 'false'));
        if (active) {
          iconSoundOn?.classList.remove('hidden');
          iconSoundOff?.classList.add('hidden');
          showToast("Áudio e harmônicos biofílicos ativados.");
        } else {
          iconSoundOn?.classList.add('hidden');
          iconSoundOff?.classList.remove('hidden');
          showToast("Áudio silenciado.");
        }
      });

      // Inspector Controls: Charset
      const selectCharset = document.getElementById('select-charset');
      selectCharset?.addEventListener('change', (e) => {
        sound.playClick();
        engine.charsetKey = e.target.value;
        showToast(`Charset alterado: ${e.target.value.toUpperCase()}`);
      });

      // Inspector Controls: Ink Darkness
      const sliderInk = document.getElementById('slider-ink');
      const labelInk = document.getElementById('label-ink');
      if (sliderInk && labelInk) {
        sliderInk.addEventListener('input', (e) => {
          const val = parseFloat(e.target.value);
          engine.inkDarkness = val;
          labelInk.innerText = val <= 0.35 ? `Profunda (${val.toFixed(2)}x)` : (val >= 0.65 ? `Suave (${val.toFixed(2)}x)` : `Escura (${val.toFixed(2)}x)`);
        });
      }

      // Inspector Controls: Glyph Size
      const sliderGlyph = document.getElementById('slider-glyph-size');
      const labelGlyph = document.getElementById('label-glyph-size');
      sliderGlyph?.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        engine.glyphSize = val;
        if (labelGlyph) labelGlyph.innerText = `${val} px`;
        engine.resize();
      });

      // Inspector Controls: Contrast
      const sliderContrast = document.getElementById('slider-contrast');
      const labelContrast = document.getElementById('label-contrast');
      sliderContrast?.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        engine.contrast = val;
        if (labelContrast) labelContrast.innerText = `${val.toFixed(1)}x`;
      });

      // Inspector Controls: Rotation Speed & Orbit Toggle
      const sliderSpeed = document.getElementById('slider-speed');
      const labelSpeed = document.getElementById('label-speed');
      sliderSpeed?.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        engine.rotationSpeed = val * 0.004;
        if (labelSpeed) labelSpeed.innerText = `${val.toFixed(1)}x`;
      });

      const toggleOrbit = document.getElementById('toggle-orbit');
      toggleOrbit?.addEventListener('change', (e) => {
        sound.playClick();
        engine.autoRotate = e.target.checked;
      });

      // Inspector Controls: Wind
      const sliderWind = document.getElementById('slider-wind');
      const labelWind = document.getElementById('label-wind');
      sliderWind?.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        engine.windStrength = val;
        engine.targetWindStrength = val;
        if (labelWind) labelWind.innerText = val < 0.8 ? "Brisa Leve" : (val > 2.0 ? "Ventania Forte" : "Vento Médio");
      });

      // Petal / Foliage Storm Triggers
      const triggerStormAction = () => {
        sound.playClick();
        engine.burstPetals();
        showToast(engine.sakuraPhase === 4 ? "Rajada de folhas verdes na praça!" : (engine.sakuraPhase === 1 ? "Brisa de inverno nos galhos da cerejeira!" : "Tempestade de pétalas 3D liberada!"));
      };
      document.getElementById('btn-hero-storm')?.addEventListener('click', triggerStormAction);
      document.getElementById('btn-inspector-storm')?.addEventListener('click', triggerStormAction);
      document.getElementById('dock-tool-gust')?.addEventListener('click', triggerStormAction);

      // Phase cards interactive exploration on Totem
      document.querySelectorAll('.phase-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
          const ph = parseInt(card.getAttribute('data-phase'));
          if (ph && engine) {
            sound.playClick();
            engine.setSakuraPhase(ph);
            showToast(`Fase da Cerejeira: ${ph === 4 ? "Folhas Verdes de Verão" : (ph === 1 ? "Dormência de Inverno" : (ph === 2 ? "Botões Florais" : "Floração Mankai"))}`);
          }
        });
      });

      // Copy ASCII Frame to Clipboard
      document.getElementById('btn-copy-ascii')?.addEventListener('click', () => {
        sound.playClick();
        const text = engine.exportAsciiSnapshot(75, 38);
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast("Snapshot ASCII copiado para o Clipboard!");
        } catch(e) {
          showToast("Erro ao copiar para clipboard.");
        }
        document.body.removeChild(ta);
      });

      // Dock Reset Camera Tool
      document.getElementById('dock-tool-reset')?.addEventListener('click', () => {
        sound.playClick();
        engine.targetRotY = 0;
        engine.targetRotX = 0;
        showToast("Câmera 3D resetada.");
      });

      // Dock Text Scramble Trigger
      document.getElementById('dock-tool-scramble')?.addEventListener('click', () => {
        sound.playClick();
        triggerAllScrambles();
        showToast("Textos re-descriptografados com sucesso.");
      });

      // STRICT POINTER DRAG INTERACTION & MAGNETIC SPRING-BACK
      window.isTreeDragging = false;
      window.lastDragInteractionTime = 0;
      let dragStartX = 0;
      let dragStartY = 0;

      function isUIInteractiveElement(el) {
        if (!el || !(el instanceof Element)) return false;
        return Boolean(el.closest(
          'button, a, input, select, textarea, label, ' +
          '.glass-card, .glass-panel, .card-container, #main-court-schedule-card, ' +
          '#floating-nav-dock, .nav-pill-dock, .nav-tab, ' +
          '#custom-scroll-container, #custom-scroll-track, #custom-scroll-thumb, ' +
          'header, footer, #floating-dock, #totem-screensaver, #global-broadcast-modal, ' +
          '#modal-booking, #modal-zeladoria, #story, #render-viewer, #ba-slider, canvas#park-3d-canvas, ' +
          '#weekly-activities-container, #inspector-panel, #toast, ' +
          'p, h1, h2, h3, h4, h5, h6, span, strong, b, em, i, li, ul, ol, table, ' +
          '[data-prevent-tree-drag], .prevent-tree-drag'
        ));
      }

      function isCanvasEmptySpace(el) {
        if (!el || !(el instanceof Element)) return false;
        // Direct canvas or engine background container
        if (el.id === 'webgl-canvas' || el.id === 'ascii-canvas' || el.id === 'engine-background-container') {
          return true;
        }
        // In Zen mode, anything except header and docks is direct canvas
        if (zenActive && !el.closest('header, #floating-dock, #floating-nav-dock')) {
          return true;
        }
        // If element is any UI interactive element or text node, NEVER rotate tree
        if (isUIInteractiveElement(el)) {
          return false;
        }
        // If clicking on scroller layout layer itself (empty background space showing through)
        if (el.id === 'content-scroller' || el.id === 'main-content-canvas' || el.classList.contains('main-content-backdrop')) {
          return true;
        }
        // If target is inside an element that explicitly prevents drag
        if (el.closest('[data-prevent-tree-drag], .prevent-tree-drag')) {
          return false;
        }
        return false;
      }

      // Strict UI Isolation: Attach stopPropagation on all interactive elements
      document.querySelectorAll(
        'button, a, input, select, textarea, .glass-card, .glass-panel, ' +
        '#floating-nav-dock, #floating-dock, #custom-scroll-container, ' +
        '#global-broadcast-modal, #modal-booking, #modal-zeladoria'
      ).forEach(el => {
        ['mousedown', 'touchstart', 'pointerdown'].forEach(evt => {
          el.addEventListener(evt, (e) => e.stopPropagation(), { passive: true });
        });
      });

      window.addEventListener('mousedown', (e) => {
        if (!isCanvasEmptySpace(e.target)) return;
        window.isTreeDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        window.lastDragInteractionTime = Date.now();
      });

      window.addEventListener('mousemove', (e) => {
        if (!window.isTreeDragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;

        if (window.engine) {
          window.engine.targetRotY += dx * 0.007;
          window.engine.targetRotX += dy * 0.005;
          window.engine.targetRotX = Math.max(-0.6, Math.min(0.6, window.engine.targetRotX));
        }
        window.lastDragInteractionTime = Date.now();
      });

      window.addEventListener('mouseup', () => {
        if (window.isTreeDragging) {
          window.isTreeDragging = false;
          window.lastDragInteractionTime = Date.now();
        }
      });

      // Touch handlers: strictly isolate canvas touch from mobile content scrolling
      window.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        // On touch screens, only initiate 3D tree drag when touching direct canvas elements or in Zen mode
        const isDirectCanvas = e.target.id === 'webgl-canvas' || e.target.id === 'ascii-canvas' || e.target.id === 'engine-background-container' || (zenActive && !e.target.closest('header, #floating-dock, #floating-nav-dock'));
        if (!isDirectCanvas) return;
        window.isTreeDragging = true;
        dragStartX = e.touches[0].clientX;
        dragStartY = e.touches[0].clientY;
        window.lastDragInteractionTime = Date.now();
      }, { passive: true });

      window.addEventListener('touchmove', (e) => {
        if (!window.isTreeDragging || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - dragStartX;
        const dy = e.touches[0].clientY - dragStartY;
        dragStartX = e.touches[0].clientX;
        dragStartY = e.touches[0].clientY;

        if (window.engine) {
          window.engine.targetRotY += dx * 0.009;
          window.engine.targetRotX += dy * 0.007;
        }
        window.lastDragInteractionTime = Date.now();
      }, { passive: true });

      window.addEventListener('touchend', () => {
        if (window.isTreeDragging) {
          window.isTreeDragging = false;
          window.lastDragInteractionTime = Date.now();
        }
      });

      // Keyboard shortcuts: Space (Storm), R (Reset), V (Zen mode)
      window.addEventListener('keydown', (e) => {
        if (['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON', 'A', 'SUMMARY'].includes(e.target.tagName)) return;
        if (e.key === ' ') {
          e.preventDefault();
          triggerStormAction();
        } else if (e.key === 'r' || e.key === 'R') {
          document.getElementById('dock-tool-reset')?.click();
        } else if (e.key === 'v' || e.key === 'V') {
          toggleZen();
        }
      });

    });
