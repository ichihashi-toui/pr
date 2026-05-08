import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
// OrbitControlsは後で追加できるようにインポートを残しておきます
import { OrbitControls } from '@react-three/drei';
import { Scene } from './3d/Scene';
import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';
import './styles/App.scss';

function App() {
    const [category, setCategory] = useState('general');

    return (
        <div className="portfolio-container">
            {/* ▲▲▲ 背景画像のdivを削除しました ▲▲▲ */}

            <LeftPanel category={category} />

            <div className="canvas-wrapper">
                <Canvas camera={{ position: [10, 10, 20], fov: 45 }}>
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Scene category={category} setCategory={setCategory} />
                    {/* 必要に応じてコメントアウトを外してOrbitControlsを使えるように */}
                    {/* <OrbitControls makeDefault /> */}
                </Canvas>
            </div>

            <RightPanel category={category} />
        </div>
    );
}

export default App;