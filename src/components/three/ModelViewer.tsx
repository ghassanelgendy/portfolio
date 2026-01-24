import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useGLTF, useAnimations } from '@react-three/drei';

export interface ModelViewerProps {
  src: string;
  animated?: boolean;
  scale?: number;
  [key: string]: unknown;
}

export default function ModelViewer({
  src,
  animated = false,
  scale = 1,
  ...rest
}: ModelViewerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(src);
  const { actions } = useAnimations(animations, groupRef);

  useEffect(() => {
    if (!animated || !animations?.length) return;
    const name = animations[0]?.name;
    const action = name ? actions[name] : undefined;
    if (action) {
      action.reset().fadeIn(0.2).setLoop(THREE.LoopRepeat, Infinity).play();
      return () => {
        action.fadeOut(0.2);
      };
    }
  }, [animated, animations, actions]);

  // Clear useGLTF cache on unmount so the next mount gets a fresh load.
  // Reusing a cached scene whose textures were created in a disposed WebGL
  // context can cause "glTexStorage2D/3D: Texture is immutable" when the
  // new context tries to re-allocate.
  useEffect(() => {
    return () => {
      useGLTF.clear(src);
    };
  }, [src]);

  return (
    <group ref={groupRef} {...rest}>
      <primitive object={scene} scale={scale} />
    </group>
  );
}
