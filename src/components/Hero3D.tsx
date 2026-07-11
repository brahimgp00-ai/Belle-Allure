import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, useReducedMotion } from 'motion/react';

interface Hero3DProps {
  particleCount?: number;
  intensity?: number;
  colorPalette?: string[];
  mouseParallax?: boolean;
  floatingCards?: boolean;
  className?: string;
}

export default function Hero3D({
  particleCount = 2000,
  intensity = 1.0,
  colorPalette = ['#C8A45A', '#E79ABB', '#E2C97E', '#F3D7E4'],
  mouseParallax = true,
  floatingCards = true,
  className = ''
}: Hero3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const prefersReducedMotion = useReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;
    if (prefersReducedMotion) {
      setIsLoaded(true);
      return; // Skip WebGL setup if user prefers reduced motion
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;

    // 1. Scene & Renderer setup
    const scene = new THREE.Scene();
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1.5, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const directionLight = new THREE.DirectionalLight(0xffffff, 1);
    directionLight.position.set(-5, 3, 2);
    scene.add(directionLight);

    // 3. 3D Torus Ring (The Golden Medallion Ring)
    const ringGeometry = new THREE.TorusGeometry(2.5, 0.04, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C8A45A'),
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const torusRing = new THREE.Mesh(ringGeometry, ringMaterial);
    torusRing.rotation.x = Math.PI / 4;
    scene.add(torusRing);

    // A secondary thin outer ring for added luxury
    const outerRingGeometry = new THREE.TorusGeometry(3.0, 0.01, 8, 80);
    const outerTorusRing = new THREE.Mesh(outerRingGeometry, ringMaterial);
    outerTorusRing.rotation.y = Math.PI / 4;
    scene.add(outerTorusRing);

    // 4. Particles (Gold & Pink dust)
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scale = new Float32Array(particleCount);
    
    const parsedColors = colorPalette.map(c => new THREE.Color(c));

    for (let i = 0; i < particleCount; i++) {
      // Position particles in a spherical/ellipsoid volume
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.0 + Math.random() * 5.0; // radius

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Random color from our palette
      const selectedColor = parsedColors[Math.floor(Math.random() * parsedColors.length)];
      colors[i * 3] = selectedColor.r;
      colors[i * 3 + 1] = selectedColor.g;
      colors[i * 3 + 2] = selectedColor.b;

      // Custom sizes
      scale[i] = Math.random() * 0.1 + 0.02;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom circular particle texture using canvas
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const ctx = pCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.7)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(pCanvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15 * intensity,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Flower Petals Floating
    const petalsGroup = new THREE.Group();
    const petalCount = 15;
    const petalMeshes: { mesh: THREE.Mesh; speedX: number; speedY: number; speedRot: number }[] = [];

    const petalGeom = new THREE.BufferGeometry();
    // Create a curved simple quad to simulate a rose petal
    const petalVerts = new Float32Array([
      -0.1, -0.15, 0,
       0.1, -0.15, 0,
       0.15, 0.1, 0.05,
      -0.15, 0.1, 0.05,
    ]);
    const petalIndices = [0, 1, 2,  0, 2, 3];
    petalGeom.setAttribute('position', new THREE.BufferAttribute(petalVerts, 3));
    petalGeom.setIndex(petalIndices);
    petalGeom.computeVertexNormals();

    const petalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E79ABB'),
      roughness: 0.4,
      metalness: 0.1,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide
    });

    for (let i = 0; i < petalCount; i++) {
      const petalMesh = new THREE.Mesh(petalGeom, petalMat);
      petalMesh.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4
      );
      petalMesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      const s = 0.5 + Math.random() * 0.8;
      petalMesh.scale.set(s, s, s);
      petalsGroup.add(petalMesh);

      petalMeshes.push({
        mesh: petalMesh,
        speedX: (Math.random() - 0.5) * 0.005,
        speedY: -(0.003 + Math.random() * 0.005),
        speedRot: (Math.random() - 0.5) * 0.01
      });
    }
    scene.add(petalsGroup);

    // 6. Interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Resize handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // 8. Animation loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Lerp mouse
      if (mouseParallax) {
        mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
        mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

        // Apply mouse position to camera
        camera.position.x = mouseRef.current.x * 1.5;
        camera.position.y = mouseRef.current.y * 1.5;
        camera.lookAt(0, 0, 0);
      }

      // Rotate golden rings
      torusRing.rotation.y = elapsedTime * 0.15;
      torusRing.rotation.x = Math.PI / 4 + elapsedTime * 0.05;

      outerTorusRing.rotation.x = -elapsedTime * 0.1;
      outerTorusRing.rotation.y = Math.PI / 4 + elapsedTime * 0.08;

      // Rotate particle group
      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.z = elapsedTime * 0.01;

      // Animate flower petals
      petalMeshes.forEach(p => {
        p.mesh.position.y += p.speedY;
        p.mesh.position.x += p.speedX;
        p.mesh.rotation.x += p.speedRot;
        p.mesh.rotation.y += p.speedRot * 0.5;

        // Reset positions when they float below screen
        if (p.mesh.position.y < -4) {
          p.mesh.position.y = 4;
          p.mesh.position.x = (Math.random() - 0.5) * 8;
        }
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    setIsLoaded(true);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      ringGeometry.dispose();
      ringMaterial.dispose();
      outerRingGeometry.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      petalGeom.dispose();
      petalMat.dispose();
      renderer.dispose();
    };
  }, [particleCount, intensity, colorPalette, mouseParallax, prefersReducedMotion]);

  return (
    <div
      id="hero-canvas-container"
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden bg-radial from-ba-ivory via-[#FAF4F0] to-[#F1E5EC] ${className}`}
    >
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 block transition-opacity duration-1000 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      
      {/* Fallback elegant atmospheric circles if WebGL is disabled/reduced motion */}
      {prefersReducedMotion && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-ba-blush/30 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-ba-gold/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
      )}
    </div>
  );
}
