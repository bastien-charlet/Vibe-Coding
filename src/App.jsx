import "./App.css"
import "./components/UIOverlay.css" 
import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center, useFBX, useAnimations, useTexture } from '@react-three/drei'
import UIOverlay from './components/UIOverlay'
import * as THREE from 'three'

// 1. Background Mapping
const BACKGROUNDS = {
  Chic: "/assets/bg_red.png",
  Uniform: "/assets/bg_blue.png",
  Casual: "/assets/bg_pink.png",
};

// 2. Dynamic Background Component
const DynamicBackground = ({ outfit }) => {
  // useTexture loads the image and returns a texture object
  const texture = useTexture(BACKGROUNDS[outfit] || BACKGROUNDS.Uniform);
  
  // We apply the texture to the scene background
  return <primitive attach="background" object={texture} />;
};

// 3. Model Component
const Model = ({ url }) => {
  const fbx = useFBX(url);
  const { ref, actions, names } = useAnimations(fbx.animations);

  fbx.traverse((child) => {
    if (child.isMesh) {
      child.frustumCulled = false;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  React.useEffect(() => {
    if (actions && names.length > 0) {
      const action = actions[names[0]];
      action.reset().fadeIn(0.2).play();
      
      if (names[0].toLowerCase().includes('pose')) {
        action.setLoop(THREE.LoopOnce);
        action.clampWhenFinished = true;
      }
    }
  }, [actions, names]); 

  return (
    <primitive 
      ref={ref} 
      object={fbx} 
      scale={0.01} 
      position={[0, 0, 0]} 
    />
  );
}

// 4. Main App
const App = () => {
  const [outfit, setOutfit] = useState("Uniform"); 
  const [action, setAction] = useState("Pose"); 
  
  const modelUrl = `/assets/Chisato_${outfit}_${action}.fbx`;

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Canvas shadows camera={{ position: [0, 0.5, 5], fov: 10, near: 0.001 }}> 
        
        {/* Suspense must wrap everything that loads (Background + Model) */}
        <Suspense fallback={null}>
          <DynamicBackground outfit={outfit} />
          <Center bottom>
            <Model key={modelUrl} url={modelUrl}/>
          </Center>
        </Suspense>

        <ambientLight intensity={2} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />

        <OrbitControls 
          makeDefault
          target={[0, 0.5, 0]} 
          enablePan={false}
          minDistance={0.1}
          maxDistance={30}
        />
      </Canvas>

      <UIOverlay 
        currentOutfit={outfit} 
        setOutfit={setOutfit} 
        setAction={setAction}
      />
    </div>
  )
}

export default App