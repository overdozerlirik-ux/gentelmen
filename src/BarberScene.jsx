
import { useMemo, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  ContactShadows,
  Center,
  Bounds,
  useGLTF,
  Html,
} from '@react-three/drei';
import * as THREE from 'three';
import './App.css';

function Chair() {
  const group = useRef();
  const { scene } = useGLTF('/polyhaven-barbershopchair-01.glb');

  const model = useMemo(() => scene.clone(true), [scene]);

  useFrame((state) => {
    if (!group.current) return;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.18,
      0.035
    );

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.06,
      0.035
    );

    group.current.rotation.y += 0.0015;
  });

  return (
    <group ref={group}>
      <Bounds fit clip observe margin={1.4}>
        <Center>
          <primitive object={model} />
        </Center>
      </Bounds>
    </group>
  );
}

function Loading() {
  return (
    <Html center>
      <div style={{
        color: '#d8b8a0',
        fontSize: '13px',
        letterSpacing: '3px',
        whiteSpace: 'nowrap',
      }}>
        LOADING 3D MODEL...
      </div>
    </Html>
  );
}

export default function BarberScene() {
  return (
    <div className="barber-scene">
      <Canvas
        camera={{ position: [4, 2.5, 5], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >

        <ambientLight intensity={0.8} />

        <directionalLight
          position={[4, 6, 5]}
          intensity={3}
          color="#fff0df"
        />

        <pointLight
          position={[-3, 2, 1]}
          intensity={35}
          color="#a52b45"
        />

        <pointLight
          position={[3, -1, -3]}
          intensity={20}
          color="#d5a77e"
        />

        <Suspense fallback={<Loading />}>
          <Chair />

          <Environment preset="studio" />

          <ContactShadows
            position={[0, -0.8, 0]}
            opacity={0.45}
            scale={6}
            blur={2.5}
            far={4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload('/polyhaven-barbershopchair-01.glb');
