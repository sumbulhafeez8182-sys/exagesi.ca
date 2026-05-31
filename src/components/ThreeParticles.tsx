import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
  color?: string;
  size?: number;
  speed?: number;
}

const ParticleField = ({ count = 2000, color = "#3b82f6", size = 0.015, speed = 0.3 }: ParticleFieldProps) => {
  const ref = useRef<THREE.Points>(null);
  const initialPositions = useRef<Float32Array | null>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Spread particles in a sphere
      const radius = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi) - 2;
    }
    initialPositions.current = positions.slice();
    return positions;
  }, [count]);

  useFrame((state) => {
    if (!ref.current || !initialPositions.current) return;
    
    const time = state.clock.getElapsedTime() * speed;
    const positionArray = ref.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const initialX = initialPositions.current[i3];
      const initialY = initialPositions.current[i3 + 1];
      const initialZ = initialPositions.current[i3 + 2];
      
      // Wave motion
      positionArray[i3] = initialX + Math.sin(time + initialY * 0.5) * 0.3;
      positionArray[i3 + 1] = initialY + Math.cos(time + initialX * 0.5) * 0.3;
      positionArray[i3 + 2] = initialZ + Math.sin(time * 0.5 + initialX * 0.3) * 0.2;
    }
    
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = time * 0.05;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const ConnectionLines = () => {
  const ref = useRef<THREE.LineSegments>(null);
  
  const { positions, colors } = useMemo(() => {
    const lineCount = 50;
    const positions = new Float32Array(lineCount * 6);
    const colors = new Float32Array(lineCount * 6);
    
    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6;
      
      // Random start point
      const x1 = (Math.random() - 0.5) * 10;
      const y1 = (Math.random() - 0.5) * 8;
      const z1 = (Math.random() - 0.5) * 6 - 2;
      
      // Random end point nearby
      const x2 = x1 + (Math.random() - 0.5) * 3;
      const y2 = y1 + (Math.random() - 0.5) * 3;
      const z2 = z1 + (Math.random() - 0.5) * 2;
      
      positions[i6] = x1;
      positions[i6 + 1] = y1;
      positions[i6 + 2] = z1;
      positions[i6 + 3] = x2;
      positions[i6 + 4] = y2;
      positions[i6 + 5] = z2;
      
      // Cyan to blue gradient
      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        // Primary blue
        colors[i6] = 0.23; colors[i6 + 1] = 0.51; colors[i6 + 2] = 0.96;
        colors[i6 + 3] = 0.23; colors[i6 + 4] = 0.51; colors[i6 + 5] = 0.96;
      } else if (colorChoice < 0.66) {
        // Cyan
        colors[i6] = 0.02; colors[i6 + 1] = 0.71; colors[i6 + 2] = 0.83;
        colors[i6 + 3] = 0.02; colors[i6 + 4] = 0.71; colors[i6 + 5] = 0.83;
      } else {
        // Gold/amber
        colors[i6] = 0.96; colors[i6 + 1] = 0.62; colors[i6 + 2] = 0.04;
        colors[i6 + 3] = 0.96; colors[i6 + 4] = 0.62; colors[i6 + 5] = 0.04;
      }
    }
    
    return { positions, colors };
  }, []);
  
  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();
    ref.current.rotation.y = Math.sin(time * 0.1) * 0.2;
    ref.current.rotation.x = Math.cos(time * 0.15) * 0.1;
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
};

const FloatingOrbs = () => {
  const group = useRef<THREE.Group>(null);
  
  const orbs = useMemo(() => [
    { position: [-3, 2, -3] as [number, number, number], color: "#3b82f6", scale: 0.15 },
    { position: [4, -1, -4] as [number, number, number], color: "#06b6d4", scale: 0.12 },
    { position: [-2, -2, -2] as [number, number, number], color: "#f59e0b", scale: 0.1 },
    { position: [3, 1.5, -5] as [number, number, number], color: "#3b82f6", scale: 0.08 },
    { position: [0, 3, -4] as [number, number, number], color: "#06b6d4", scale: 0.14 },
  ], []);
  
  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.getElapsedTime();
    
    group.current.children.forEach((orb, i) => {
      orb.position.y += Math.sin(time + i) * 0.002;
      orb.position.x += Math.cos(time * 0.5 + i) * 0.001;
    });
  });

  return (
    <group ref={group}>
      {orbs.map((orb, index) => (
        <mesh key={index} position={orb.position}>
          <sphereGeometry args={[orb.scale, 16, 16]} />
          <meshBasicMaterial
            color={orb.color}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
};

const ThreeParticles = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        
        {/* Main particle field - blue */}
        <ParticleField count={1500} color="#3b82f6" size={0.012} speed={0.2} />
        
        {/* Secondary particle field - cyan */}
        <ParticleField count={800} color="#06b6d4" size={0.008} speed={0.35} />
        
        {/* Accent particles - gold */}
        <ParticleField count={300} color="#f59e0b" size={0.015} speed={0.15} />
        
        {/* Connection lines */}
        <ConnectionLines />
        
        {/* Floating orbs */}
        <FloatingOrbs />
      </Canvas>
    </div>
  );
};

export default ThreeParticles;
