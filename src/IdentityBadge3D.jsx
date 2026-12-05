import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import {
  Environment, Lightformer, useGLTF, useTexture
} from "@react-three/drei";
import {
  BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { useReducedMotion } from "framer-motion";

extend({ MeshLineGeometry, MeshLineMaterial });

useGLTF.preload("/tag.glb");

function drawImageCover(context, image, x, y, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.width - sourceWidth) / 2;
  const sourceY = (image.height - sourceHeight) / 2;

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    x,
    y,
    width,
    height
  );
}

function BadgeCard({ card, joints, nodes, materials, dragged, setDragged, flipped, setFlipped, anchorX, anchorY }) {
  const pointerStart = useRef(null);
  const moved = useRef(false);
  const badgePivot = useRef(null);
  const portrait = useTexture("/images/portrait.jpg");
  const hardwareMaterial = useMemo(() => {
    const material = materials.metal.clone();
    material.color.set("#b8c0c8");
    material.metalness = 0.85;
    material.roughness = 0.25;
    return material;
  }, [materials.metal]);
  const baseTexture = materials.base.map;
  const cardTexture = useMemo(() => {
    const baseImage = baseTexture?.image;
    if (!baseImage?.width || !baseImage?.height) {
      throw new Error("The tag.glb base texture must be loaded before drawing the badge.");
    }

    const canvas = document.createElement("canvas");
    canvas.width = baseImage.width;
    canvas.height = baseImage.height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to create the badge canvas texture.");

    context.drawImage(baseImage, 0, 0, canvas.width, canvas.height);

    const faceWidth = canvas.width / 2;
    const faceHeight = canvas.height * 0.75;
    const topMargin = faceHeight * 0.18;
    context.fillStyle = "#e3e3df";
    context.fillRect(0, 0, faceWidth, faceHeight);

    context.textAlign = "center";
    context.fillStyle = "#33332f";
    context.font = `600 ${Math.round(faceHeight * 0.03)}px Arial, sans-serif`;
    context.fillText("TENZIN TSHERING / DIGITAL ID", faceWidth / 2, topMargin + faceHeight * 0.045);

    const photoWidth = faceWidth * 0.68;
    const photoHeight = faceHeight * 0.44;
    const photoX = (faceWidth - photoWidth) / 2;
    const photoY = topMargin + faceHeight * 0.08;
    context.fillStyle = "#c7c7c2";
    context.fillRect(photoX - 8, photoY - 8, photoWidth + 16, photoHeight + 16);
    drawImageCover(context, portrait.image, photoX, photoY, photoWidth, photoHeight);

    const centerX = faceWidth / 2;
    context.fillStyle = "#111111";
    context.font = `600 ${Math.round(faceHeight * 0.047)}px Arial, sans-serif`;
    context.fillText("TENZIN TSHERING", centerX, photoY + photoHeight + faceHeight * 0.075);
    context.fillStyle = "#444440";
    context.font = `500 ${Math.round(faceHeight * 0.027)}px Arial, sans-serif`;
    context.fillText("B.Sc. COMPUTER SCIENCE STUDENT", centerX, photoY + photoHeight + faceHeight * 0.13);
    context.font = `500 ${Math.round(faceHeight * 0.023)}px Arial, sans-serif`;
    context.fillText("PYTHON · AI/ML · COMPUTER VISION", centerX, photoY + photoHeight + faceHeight * 0.18);
    const texture = new THREE.CanvasTexture(canvas);
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    texture.wrapS = baseTexture.wrapS;
    texture.wrapT = baseTexture.wrapT;
    texture.minFilter = baseTexture.minFilter;
    texture.magFilter = baseTexture.magFilter;
    texture.needsUpdate = true;
    return texture;
  }, [baseTexture, portrait.image]);
  const rotation = useRef(new THREE.Quaternion());
  const euler = useRef(new THREE.Euler());
  const offset = useRef(new THREE.Vector3());
  const dragPoint = useRef(new THREE.Vector3());
  const dragDirection = useRef(new THREE.Vector3());
  const { camera } = useThree();

  useSphericalJoint(joints.j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useEffect(() => () => {
    cardTexture.dispose();
    hardwareMaterial.dispose();
  }, [cardTexture, hardwareMaterial]);

  useFrame((state, delta) => {
    if (!card.current) return;

    if (badgePivot.current) {
      badgePivot.current.rotation.y = THREE.MathUtils.damp(
        badgePivot.current.rotation.y,
        flipped ? Math.PI : 0,
        8,
        delta
      );
    }

    if (dragged) {
      dragPoint.current.set(state.pointer.x, state.pointer.y, 0.5).unproject(camera);
      dragDirection.current.copy(dragPoint.current).sub(camera.position).normalize();
      dragPoint.current.copy(camera.position).addScaledVector(dragDirection.current, camera.position.length());
      card.current.setNextKinematicTranslation({
        x: dragPoint.current.x - offset.current.x,
        y: dragPoint.current.y - offset.current.y,
        z: dragPoint.current.z - offset.current.z
      });
    } else {
      const current = card.current.rotation();
      rotation.current.set(current.x, current.y, current.z, current.w);
      euler.current.setFromQuaternion(rotation.current);
      const angular = card.current.angvel();
      card.current.setAngvel({
        x: angular.x - euler.current.x * 0.18,
        y: angular.y - euler.current.y * 0.18,
        z: angular.z - euler.current.z * 0.18
      });
    }
  });

  const handlePointerDown = event => {
    event.stopPropagation();
    event.target.setPointerCapture(event.pointerId);
    moved.current = false;
    pointerStart.current = { x: event.nativeEvent.clientX, y: event.nativeEvent.clientY };
    const position = card.current.translation();
    offset.current.copy(event.point).sub(dragPoint.current.set(position.x, position.y, position.z));
    [card, joints.j1, joints.j2, joints.j3, joints.fixed].forEach(body => body.current?.wakeUp());
    setDragged(true);
  };

  const handlePointerMove = event => {
    if (!dragged || !pointerStart.current) return;
    const distance = Math.hypot(
      event.nativeEvent.clientX - pointerStart.current.x,
      event.nativeEvent.clientY - pointerStart.current.y
    );
    if (distance > 5) moved.current = true;
  };

  const handlePointerUp = event => {
    if (event.target.hasPointerCapture?.(event.pointerId)) {
      event.target.releasePointerCapture(event.pointerId);
    }
    pointerStart.current = null;
    setDragged(false);
  };

  const handleClick = event => {
    event.stopPropagation();
    if (moved.current) {
      moved.current = false;
      return;
    }
    setFlipped(current => !current);
  };

  return (
    <RigidBody
      ref={card}
      position={[anchorX, anchorY - 1.1, 0]}
      type={dragged ? "kinematicPosition" : "dynamic"}
      colliders={false}
      canSleep={false}
      linearDamping={1.2}
      angularDamping={1.4}
    >
      <CuboidCollider args={[0.81, 1.125, 0.015]} />
      <group ref={badgePivot}>
        <group scale={2.25} position={[0, -1.2, -0.05]}>
          <mesh
            geometry={nodes.card.geometry}
            castShadow
            receiveShadow
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClick={handleClick}
          >
            <meshPhysicalMaterial
              map={cardTexture}
              map-anisotropy={16}
              clearcoat={1}
              clearcoatRoughness={0.15}
              roughness={0.3}
              metalness={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh geometry={nodes.clip.geometry} material={hardwareMaterial} />
          <mesh geometry={nodes.clamp.geometry} material={hardwareMaterial} />
        </group>
      </group>
    </RigidBody>
  );
}

function Band({ flipped, setFlipped, reduceMotion }) {
  const { nodes, materials } = useGLTF("/tag.glb");
  const texture = useTexture("/band-neutral.png");
  const band = useRef(null);
  const fixed = useRef(null);
  const j1 = useRef(null);
  const j2 = useRef(null);
  const j3 = useRef(null);
  const card = useRef(null);
  const lerpedJ1 = useRef(new THREE.Vector3());
  const lerpedJ2 = useRef(new THREE.Vector3());
  const initialized = useRef(false);
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()
  ]), []);
  const [dragged, setDragged] = useState(false);
  const viewport = useThree(state => state.viewport);
  const { width, height } = useThree(state => state.size);
  const anchorX = Math.min(viewport.width * 0.3, 3.2, Math.max(0, viewport.width / 2 - 1.1));
  const anchorY = Math.min(1, viewport.height * 0.2);
  const joints = { fixed, j1, j2, j3 };

  useEffect(() => {
    if (!reduceMotion) card.current?.applyImpulse({ x: 0.22, y: 0, z: 0 }, true);
  }, [reduceMotion]);

  useEffect(() => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.needsUpdate = true;
  }, [texture]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.65]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.65]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.65]);

  useFrame((_, delta) => {
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !band.current) return;

    const p1 = j1.current.translation();
    const p2 = j2.current.translation();
    if (!initialized.current) {
      lerpedJ1.current.set(p1.x, p1.y, p1.z);
      lerpedJ2.current.set(p2.x, p2.y, p2.z);
      initialized.current = true;
    }
    lerpedJ1.current.lerp(p1, 1 - Math.exp(-delta * 16));
    lerpedJ2.current.lerp(p2, 1 - Math.exp(-delta * 16));
    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(lerpedJ2.current);
    curve.points[2].copy(lerpedJ1.current);
    curve.points[3].copy(fixed.current.translation());
    curve.curveType = "chordal";
    band.current.geometry.setPoints(curve.getPoints(32));
  });

  return (
    <>
      <RigidBody ref={fixed} type="fixed" colliders={false} position={[anchorX, anchorY + 1.8, 0]} />
      <RigidBody ref={j1} type="dynamic" colliders={false} canSleep={false} linearDamping={1.2} angularDamping={1.4} position={[anchorX, anchorY + 1.15, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <RigidBody ref={j2} type="dynamic" colliders={false} canSleep={false} linearDamping={1.2} angularDamping={1.4} position={[anchorX, anchorY + 0.5, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <RigidBody ref={j3} type="dynamic" colliders={false} canSleep={false} linearDamping={1.2} angularDamping={1.4} position={[anchorX, anchorY - 0.15, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>
      <BadgeCard card={card} joints={joints} nodes={nodes} materials={materials} dragged={dragged} setDragged={setDragged} flipped={flipped} setFlipped={setFlipped} anchorX={anchorX} anchorY={anchorY} />
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          useMap
          map={texture}
          repeat={[-3, 1]}
          color="white"
          depthTest={true}
          depthWrite={true}
          resolution={[width, height]}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}


function BadgeScene({ flipped, setFlipped, reduceMotion, isHeroInView }) {
  return (
    <Physics paused={!isHeroInView} gravity={reduceMotion ? [0, 0, 0] : [0, -9.81, 0]} timeStep={1 / 60} interpolate>
      <Band flipped={flipped} setFlipped={setFlipped} reduceMotion={reduceMotion} />
    </Physics>
  );
}

export default function IdentityBadge3D({ isHeroInView }) {
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <div className="badge3d-stage" role="group" aria-label="Interactive 3D contact badge">
      <Canvas
        className="badge3d-canvas"
        camera={{ position: [0, 0, 9.5], fov: 28 }}
        dpr={[1, 1.5]}
        frameloop={isHeroInView ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        fallback={<div className="badge3d-fallback">3D badge unavailable. <a href="mailto:tenzintshering1907@gmail.com">Email Tenzin</a></div>}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 5, 6]} intensity={2.2} />
        <Suspense fallback={null}>
          <BadgeScene flipped={flipped} setFlipped={setFlipped} reduceMotion={reduceMotion} isHeroInView={isHeroInView} />
          <Environment resolution={64} blur={0.75}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
      <div className="badge3d-controls">
        <button className="badge3d-flip" type="button" aria-label={flipped ? "Show portrait side of badge" : "Flip badge to contact QR code"} onClick={() => setFlipped(value => !value)}>
          {flipped ? "SHOW PORTRAIT" : "FLIP TO CONTACT"}
        </button>
        <span className="badge3d-instructions">DRAG TO MOVE</span>
      </div>
    </div>
  );
}
