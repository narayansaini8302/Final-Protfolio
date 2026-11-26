import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { err: false };
  }
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    if (this.state.err) return null;
    return this.props.children;
  }
}

function ScrollScene({ scrollRef, isMobile }) {
  const { camera } = useThree();
  const knotRef = useRef();
  const ringsRef = useRef();
  const camVec = useRef(new THREE.Vector3(0, 0, 7));

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const s = scrollRef.current || 0;

    // Smooth camera parallax + scroll depth glide
    const px = state.pointer.x * (isMobile ? 0.1 : 0.35);
    const py = state.pointer.y * (isMobile ? 0.08 : 0.22);
    camVec.current.set(px + Math.sin(s * Math.PI * 2) * 0.45, py - s * 0.8, 7 - s * 1.4);
    camera.position.lerp(camVec.current, dt * 2.5);
    camera.lookAt(0, -s * 0.4, 0);

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.18 + s * Math.PI * 2;
      knotRef.current.rotation.y = t * 0.25 + s * Math.PI * 1.5;
      knotRef.current.position.y = Math.sin(t * 0.6) * 0.25 - s * 0.6;
      knotRef.current.position.x = isMobile ? 0 : 2.8 - s * 5.2;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z = t * 0.08 + s * 2.2;
      ringsRef.current.rotation.x = 0.55 + Math.sin(s * Math.PI) * 0.4;
    }
  });

  return (
    <group>
      <Sparkles
        count={isMobile ? 28 : 70}
        scale={[14, 10, 8]}
        size={isMobile ? 1.3 : 1.9}
        speed={0.22}
        opacity={0.42}
        color="#ff8c59"
      />
      <Sparkles
        count={isMobile ? 16 : 36}
        scale={[12, 8, 6]}
        size={1.4}
        speed={0.18}
        opacity={0.3}
        color="#e5cbb0"
      />

      {/* Scroll-reactive 3D geometric wireframe sculpture */}
      {!isMobile && (
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
          <mesh ref={knotRef} position={[2.8, 0.2, -2.2]} scale={0.95}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color="#ff8c59"
              emissive="#ff8c59"
              emissiveIntensity={0.25}
              wireframe
              transparent
              opacity={0.22}
            />
          </mesh>
        </Float>
      )}

      {/* Subtle orbital rings in background */}
      <group ref={ringsRef} position={[0, 0, -4]}>
        <mesh>
          <torusGeometry args={[3.4, 0.012, 12, 96]} />
          <meshStandardMaterial color="#e5cbb0" emissive="#e5cbb0" emissiveIntensity={0.2} transparent opacity={0.14} />
        </mesh>
        <mesh rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[4.4, 0.01, 12, 96]} />
          <meshStandardMaterial color="#ff8c59" emissive="#ff8c59" emissiveIntensity={0.25} transparent opacity={0.12} />
        </mesh>
      </group>
    </group>
  );
}

export default function Ambient3D({ scrollProgress = 0, enabled = true }) {
  const scrollRef = useRef(scrollProgress);
  const [isMobile, setIsMobile] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setWebglOk(!!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))));
    } catch {
      setWebglOk(false);
    }
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!enabled || !webglOk) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-75" aria-hidden="true">
      <WebGLBoundary>
        <Canvas
          dpr={isMobile ? [1, 1] : [1, 1.5]}
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[4, 4, 4]} intensity={1} color="#ff8c59" />
          <Suspense fallback={null}>
            <ScrollScene scrollRef={scrollRef} isMobile={isMobile} />
          </Suspense>
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
