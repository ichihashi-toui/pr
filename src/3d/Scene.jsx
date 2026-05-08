import React, { useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

function MovingCar({ node, offset }) {
    const ref = useRef();
    useFrame((state) => {
        if (ref.current) {
            const speed = 4;
            const t = (state.clock.elapsedTime * speed) + offset;
            const moveRange = 12;
            ref.current.position.z = node.position.z + ((t % moveRange) - (moveRange / 2));
            ref.current.position.x = node.position.x;
            ref.current.position.y = node.position.y;
        }
    });
    return (
        <mesh ref={ref} geometry={node.geometry} material={node.material} rotation={node.rotation} scale={node.scale} />
    );
}

export function Scene({ category, setCategory }) {
    const { camera } = useThree();
    const { nodes } = useGLTF('/models/hako.glb');
    const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

    // --- ① 作品画像のテクスチャを読み込む ---
    // ここを後でご自身の画像のパスに書き換えてください。
    const textures = useTexture({
        skills: '/images/meishi.jpg',
        career: '/images/meishi.jpg',
        projects: '/images/meishi.jpg',
    });

    // テクスチャが上下反転しないように設定（Three.jsのあるあるです）
    Object.values(textures).forEach(texture => {
        texture.flipY = false;
        // 画像が引き伸ばされないようにリピート設定などが必要になる場合があります
        // texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    });

    const cameraSettings = {
        general: { pos: [10, 10, 20], look: [0, 0, 0] },
        skills: { pos: [-4, 2, 8], look: [4, 2, 0] },
        career: { pos: [0, 4, 7], look: [-3, 2, -1] },
        projects: { pos: [0, 3, 16], look: [4, 0, 0] },
    };

    useFrame((state) => {
        if (state.controls) {
            state.controls.target.copy(targetLookAt.current);
            state.controls.update();
        } else {
            camera.lookAt(targetLookAt.current);
        }
    });

    const handleFocus = (catName) => {
        const setting = cameraSettings[catName] || cameraSettings.general;
        setCategory(catName);
        gsap.to(camera.position, { x: setting.pos[0], y: setting.pos[1], z: setting.pos[2], duration: 1.5, ease: "power3.inOut" });
        gsap.to(targetLookAt.current, { x: setting.look[0], y: setting.look[1], z: setting.look[2], duration: 1.5, ease: "power3.inOut" });
    };

    const handleReset = (e) => { e.stopPropagation(); handleFocus('general'); };
    const carOffsets = [0, 4, 8];

    return (
        <group>
            {/* Skills ビル */}
            <mesh
                geometry={nodes['sakuhin'].geometry}
                position={nodes['sakuhin'].position}
                rotation={nodes['sakuhin'].rotation}
                scale={nodes['sakuhin'].scale}
                onClick={(e) => { e.stopPropagation(); handleFocus('skills'); }}
            >
                {/* --- ② 選択された時だけ画像を貼るロジック --- */}
                <meshStandardMaterial
                    // テクスチャ適用時は本来の色を出すため白、未適用時はBlenderの色
                    color={category === 'skills' ? "#ffffff" : nodes['sakuhin'].material.color}
                    // mapプロパティに読み込んだテクスチャを適用
                    map={category === 'skills' ? textures.skills : null}
                    // 画像が見づらくなるため発光（emissive）はオフ
                    emissiveIntensity={0}
                />
            </mesh>

            {/* Career ビル (緑) */}
            <mesh
                geometry={nodes['photo'].geometry}
                position={nodes['photo'].position}
                rotation={nodes['photo'].rotation}
                scale={nodes['photo'].scale}
                onClick={(e) => { e.stopPropagation(); handleFocus('career'); }}
            >
                <meshStandardMaterial
                    color={category === 'career' ? "#ffffff" : nodes['photo'].material.color}
                    map={category === 'career' ? textures.career : null}
                    emissiveIntensity={0}
                />
            </mesh>

            {/* Projects ビル */}
            <mesh
                geometry={nodes['hobby'].geometry}
                position={nodes['hobby'].position}
                rotation={nodes['hobby'].rotation}
                scale={nodes['hobby'].scale}
                onClick={(e) => { e.stopPropagation(); handleFocus('projects'); }}
            >
                <meshStandardMaterial
                    color={category === 'projects' ? "#ffffff" : nodes['hobby'].material.color}
                    map={category === 'projects' ? textures.projects : null}
                    emissiveIntensity={0}
                />
            </mesh>

            {nodes['car'] && carOffsets.map((offset, index) => (
                <MovingCar key={index} node={nodes['car']} offset={offset} />
            ))}
            <mesh geometry={nodes['yuka'].geometry} material={nodes['yuka'].material} position={nodes['yuka'].position} rotation={nodes['yuka'].rotation} scale={nodes['yuka'].scale} onClick={handleReset} />
            <mesh geometry={nodes['douro'].geometry} material={nodes['douro'].material} position={nodes['douro'].position} rotation={nodes['douro'].rotation} scale={nodes['douro'].scale} onClick={handleReset} />
        </group>
    );
}

useGLTF.preload('/models/hako.glb');
// テクスチャのプリロードもしておくとスムーズです
// useTexture.preload('...');