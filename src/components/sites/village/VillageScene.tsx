"use client";

import { useEffect, useRef, useState, useCallback, useImperativeHandle, forwardRef } from "react";
import { MaterialIcon } from "./MaterialIcon";

type SceneState = "loading" | "ready" | "error" | "unavailable";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

interface LoadingProgress {
  phase: "init" | "metadata" | "model" | "parsing" | "done";
  percent: number;
  loaded: number;
  total: number;
}

export interface VillageSceneHandle {
  setView: (view: "overview" | "top" | "oblique") => void;
  rotate: (direction: "left" | "right") => void;
  zoom: (direction: "in" | "out") => void;
  resetView: () => void;
  focusOnPosition: (position: [number, number, number]) => void;
}

interface VillageSceneProps {
  onSceneReady?: () => void;
  onSceneError?: (error: string) => void;
  isAnimating: boolean;
}

export const VillageScene = forwardRef<VillageSceneHandle, VillageSceneProps>(
  function VillageScene({ onSceneReady, onSceneError, isAnimating }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sceneState, setSceneState] = useState<SceneState>("loading");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [loadingProgress, setLoadingProgress] = useState<LoadingProgress>({
    phase: "init",
    percent: 0,
    loaded: 0,
    total: 0,
  });
  const sceneInitialized = useRef(false);
  
  // Camera and controls refs for external control
  const cameraRef = useRef<InstanceType<typeof import("three").PerspectiveCamera> | null>(null);
  const controlsRef = useRef<InstanceType<typeof import("three/addons/controls/OrbitControls.js").OrbitControls> | null>(null);
  const viewMetadataRef = useRef<Record<string, { position: number[]; target: number[] }> | null>(null);
  
  // Animation state
  const riverMixerRef = useRef<InstanceType<typeof import("three").AnimationMixer> | null>(null);
  const clockRef = useRef<InstanceType<typeof import("three").Clock> | null>(null);
  const prefersReducedMotion = useRef(false);

  // Expose controls through ref
  useImperativeHandle(ref, () => ({
    setView: (view: "overview" | "top" | "oblique") => {
      if (!cameraRef.current || !controlsRef.current || !viewMetadataRef.current) return;
      const viewData = viewMetadataRef.current[view];
      if (!viewData) return;
      
      cameraRef.current.position.set(viewData.position[0], viewData.position[1], viewData.position[2]);
      controlsRef.current.target.set(viewData.target[0], viewData.target[1], viewData.target[2]);
      controlsRef.current.update();
    },
    rotate: (direction: "left" | "right") => {
      if (!cameraRef.current || !controlsRef.current) return;
      const angle = direction === "left" ? -Math.PI / 12 : Math.PI / 12;
      
      // Rotate camera around target using spherical coordinates
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      const target = controls.target;
      
      // Get current position relative to target
      const dx = camera.position.x - target.x;
      const dz = camera.position.z - target.z;
      
      // Rotate in the XZ plane
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      camera.position.x = target.x + dx * cos - dz * sin;
      camera.position.z = target.z + dx * sin + dz * cos;
      
      controls.update();
    },
    zoom: (direction: "in" | "out") => {
      if (!cameraRef.current || !controlsRef.current) return;
      const factor = direction === "in" ? 0.85 : 1.18;
      
      // For perspective camera, move camera along view direction
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      const target = controls.target;
      
      const dx = camera.position.x - target.x;
      const dy = camera.position.y - target.y;
      const dz = camera.position.z - target.z;
      
      camera.position.x = target.x + dx * factor;
      camera.position.y = target.y + dy * factor;
      camera.position.z = target.z + dz * factor;
      
      controls.update();
    },
    resetView: () => {
      if (!cameraRef.current || !controlsRef.current || !viewMetadataRef.current) return;
      const overview = viewMetadataRef.current.overview;
      if (!overview) return;
      
      cameraRef.current.position.set(overview.position[0], overview.position[1], overview.position[2]);
      controlsRef.current.target.set(overview.target[0], overview.target[1], overview.target[2]);
      controlsRef.current.update();
    },
    focusOnPosition: (position: [number, number, number]) => {
      if (!cameraRef.current || !controlsRef.current) return;
      
      // Move camera target to the position
      controlsRef.current.target.set(position[0], position[1], position[2]);
      
      // Position camera at an offset for a good view (closer for perspective)
      const offset = { x: 25, y: 40, z: 35 };
      cameraRef.current.position.set(
        position[0] + offset.x,
        position[1] + offset.y,
        position[2] + offset.z
      );
      
      controlsRef.current.update();
    },
  }));

  const initScene = useCallback(async () => {
    if (sceneInitialized.current || !canvasRef.current) return;
    sceneInitialized.current = true;

    const canvas = canvasRef.current;
    
    // Check WebGL 2 support
    const gl = canvas.getContext("webgl2");
    if (!gl) {
      setSceneState("unavailable");
      setErrorMessage("WebGL 2 不可用");
      onSceneError?.("WebGL 2 not supported");
      return;
    }

    try {
      // Dynamic import of Three.js to avoid SSR issues
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
      const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");

      // Load metadata first - use basePath for GitHub Pages compatibility
      // On Vercel, basePath is empty; on GitHub Pages it's /qingxi-village
      const basePath = typeof window !== "undefined" && window.location.pathname.startsWith("/qingxi-village") 
        ? "/qingxi-village" 
        : "";
      setLoadingProgress({ phase: "metadata", percent: 5, loaded: 0, total: 0 });
      
      const metadataResponse = await fetch(`${basePath}/models/village.metadata.json`);
      if (!metadataResponse.ok) {
        throw new Error("无法加载模型元数据");
      }
      const metadata = await metadataResponse.json();
      
      const expectedModelSize = metadata.stats?.bytes || 65650832;

      // Setup scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(metadata.presentation?.background || "#e2eff0");

      // Setup camera (perspective for better 3D depth perception)
      const aspect = canvas.clientWidth / canvas.clientHeight;
      const camera = new THREE.PerspectiveCamera(
        45, // FOV - moderate angle for good depth without distortion
        aspect,
        1,
        2000
      );
      
      // Adjust initial position for perspective view (closer and lower for better depth)
      const overviewPos = metadata.views?.overview?.position || [75, 198, 218];
      const overviewTarget = metadata.views?.overview?.target || [0, 2, -12];
      // Scale down position for perspective (closer view)
      camera.position.set(
        overviewPos[0] * 0.6,
        overviewPos[1] * 0.5,
        overviewPos[2] * 0.6
      );
      
      // Store view metadata for camera controls (scaled for perspective)
      viewMetadataRef.current = {
        overview: { 
          position: [overviewPos[0] * 0.6, overviewPos[1] * 0.5, overviewPos[2] * 0.6], 
          target: overviewTarget 
        },
        top: { 
          position: [0, 180, 20],
          target: [0, 0, 0] 
        },
        oblique: { 
          position: [100, 80, 100], 
          target: [0, 0, 0] 
        },
      };

      // Setup renderer
      const renderer = new THREE.WebGLRenderer({ 
        canvas, 
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);

      // Setup controls
      const controls = new OrbitControls(camera, canvas);
      controls.target.set(overviewTarget[0], overviewTarget[1], overviewTarget[2]);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.maxPolarAngle = Math.PI / 2; // Don't go below horizontal
      controls.minAzimuthAngle = -Math.PI / 3; // ~-60°
      controls.maxAzimuthAngle = Math.PI / 3;  // ~+60°
      controls.update();
      
      // Store refs for external control
      cameraRef.current = camera;
      controlsRef.current = controls;

      // Setup lighting
      const ambientIntensity = metadata.presentation?.ambientIntensity || 0.85;
      const sunIntensity = metadata.presentation?.sunIntensity || 3.2;
      
      const ambientLight = new THREE.AmbientLight(0xffffff, ambientIntensity);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, sunIntensity);
      directionalLight.position.set(50, 100, 50);
      scene.add(directionalLight);

      // Setup fog (adjusted for perspective camera - distances are from camera)
      if (metadata.presentation?.fog) {
        scene.fog = new THREE.Fog(
          metadata.presentation.background || "#e2eff0",
          80,  // Near fog starts closer for perspective
          400  // Far fog ends sooner for perspective
        );
      }

      // Check prefers-reduced-motion
      prefersReducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      
      // Load GLB model with timeout and progress tracking
      const loader = new GLTFLoader();
      setLoadingProgress({ phase: "model", percent: 10, loaded: 0, total: expectedModelSize });
      
      type GLTF = Awaited<ReturnType<typeof loader.loadAsync>>;
      const loadPromise = new Promise<GLTF>((resolve, reject) => {
        const timeoutId = setTimeout(() => {
          reject(new Error("模型加载超时（60秒）"));
        }, 120000);

        loader.load(
          `${basePath}/models/village.glb`,
          (gltf) => {
            clearTimeout(timeoutId);
            setLoadingProgress({ phase: "parsing", percent: 95, loaded: expectedModelSize, total: expectedModelSize });
            resolve(gltf);
          },
          (xhr) => {
            if (xhr.lengthComputable) {
              const percent = 10 + (xhr.loaded / xhr.total) * 85;
              setLoadingProgress({
                phase: "model",
                percent: Math.min(95, percent),
                loaded: xhr.loaded,
                total: xhr.total,
              });
            } else {
              const estimated = Math.min(xhr.loaded / expectedModelSize, 1);
              setLoadingProgress({
                phase: "model",
                percent: 10 + estimated * 85,
                loaded: xhr.loaded,
                total: expectedModelSize,
              });
            }
          },
          (error) => {
            clearTimeout(timeoutId);
            reject(error);
          }
        );
      });

      const gltf = await loadPromise;
      const model = gltf.scene;
      scene.add(model);
      
      // Setup animation mixer for river
      const clock = new THREE.Clock();
      clockRef.current = clock;
      
      if (gltf.animations && gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(model);
        riverMixerRef.current = mixer;
        
        gltf.animations.forEach((clip) => {
          const action = mixer.clipAction(clip);
          action.play();
        });
      }

      // Validate buildings against metadata
      const buildingErrors: string[] = [];
      for (const building of metadata.buildings || []) {
        const anchor = model.getObjectByName(building.anchorNode);
        if (!anchor) {
          buildingErrors.push(`Missing anchor: ${building.anchorNode}`);
        }
      }

      if (buildingErrors.length > 0) {
        console.warn("模型与建筑元数据不匹配:", buildingErrors);
      }

      // Animation loop
      let animationId: number;
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        
        // Update river animation if mixer exists and not reduced motion
        if (riverMixerRef.current && clockRef.current) {
          const delta = clockRef.current.getDelta();
          riverMixerRef.current.update(delta);
        }
        
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      // Handle resize
      const handleResize = () => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        
        renderer.setSize(width, height);
      };
      
      window.addEventListener("resize", handleResize);

      // Handle WebGL context loss
      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        cancelAnimationFrame(animationId);
        setSceneState("error");
        setErrorMessage("WebGL 上下文丢失");
      });

      canvas.addEventListener("webglcontextrestored", () => {
        setSceneState("ready");
        animate();
      });

      setSceneState("ready");
      onSceneReady?.();

      // Cleanup
      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", handleResize);
        renderer.dispose();
        controls.dispose();
      };

    } catch (error) {
      const message = error instanceof Error ? error.message : "加载失败";
      setSceneState("error");
      setErrorMessage(message);
      onSceneError?.(message);
    }
  }, [onSceneReady, onSceneError]);

  useEffect(() => {
    // Use requestAnimationFrame to defer initialization outside the render cycle
    const frameId = requestAnimationFrame(() => {
      initScene();
    });
    return () => cancelAnimationFrame(frameId);
  }, [initScene]);

  // Handle animation play/pause
  useEffect(() => {
    if (!riverMixerRef.current) return;
    
    // Always pause if reduced motion is preferred
    if (prefersReducedMotion.current) {
      riverMixerRef.current.timeScale = 0;
      return;
    }
    
    // Otherwise respect the isAnimating prop
    riverMixerRef.current.timeScale = isAnimating ? 1 : 0;
  }, [isAnimating]);

  const handleRetry = () => {
    sceneInitialized.current = false;
    setSceneState("loading");
    setErrorMessage("");
    initScene();
  };

  return (
    <section className="village-stage" aria-label="村庄三维观察区">
      <div 
        className="scene-canvas" 
        data-testid="scene" 
        data-state={sceneState}
      >
        <canvas
          ref={canvasRef}
          aria-label="可交互的三维村庄"
          aria-description="左键拖拽平移，右键或 Shift + 左键拖拽旋转，滚轮缩放；聚焦后方向键平移"
          tabIndex={0}
        />
        <div className="scene-labels">
          <span className="building-label" aria-hidden="true" hidden />
          <div className="topic-labels" hidden />
        </div>
      </div>

      <div className="scene-ui">
        {(sceneState === "loading" || sceneState === "error" || sceneState === "unavailable") && (
          <div className="scene-feedback" role="status" aria-live="polite">
            {sceneState === "loading" && (
              <>
                <span className="spinner" />
                <strong>正在加载三维村庄</strong>
                <div className="progress-container">
                  <div 
                    className="progress-bar" 
                    style={{ width: `${loadingProgress.percent}%` }}
                  />
                </div>
                <p className="progress-text">
                  {loadingProgress.phase === "init" && "初始化..."}
                  {loadingProgress.phase === "metadata" && "加载配置..."}
                  {loadingProgress.phase === "model" && (
                    loadingProgress.total > 0 
                      ? `下载模型 ${formatBytes(loadingProgress.loaded)} / ${formatBytes(loadingProgress.total)}`
                      : "下载模型..."
                  )}
                  {loadingProgress.phase === "parsing" && "解析场景..."}
                </p>
                <p className="progress-hint">
                  {loadingProgress.phase === "model" && loadingProgress.total > 50_000_000 && 
                    "首次加载约需 10-30 秒，取决于网络速度"
                  }
                </p>
              </>
            )}
            {sceneState === "error" && (
              <>
                <strong>加载失败</strong>
                <p>{errorMessage || "无法加载三维场景"}</p>
                <button type="button" onClick={handleRetry}>
                  <MaterialIcon name="refresh" /> 重试
                </button>
              </>
            )}
            {sceneState === "unavailable" && (
              <>
                <strong>场景暂不可用</strong>
                <p>{errorMessage || "无法定位"}</p>
              </>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .village-stage {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .scene-canvas {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: auto;
          z-index: var(--z-scene);
        }

        .scene-canvas canvas {
          display: block;
          width: 100%;
          height: 100%;
          cursor: auto;
          touch-action: none;
        }

        .scene-canvas canvas:focus-visible {
          outline: 3px solid var(--accent);
          outline-offset: -3px;
        }

        .scene-labels {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .building-label {
          position: absolute;
          padding: 7px 12px;
          background: var(--accent);
          color: #fff;
          font-size: 16px;
          white-space: nowrap;
          border: 1px solid #fff;
          border-radius: 5px;
          transform: translate(-50%, -130%);
        }

        .scene-ui {
          position: absolute;
          inset: 207px 452px 135px;
          pointer-events: none;
        }

        .scene-feedback {
          position: absolute;
          top: 43%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: min(390px, 90%);
          padding: 28px;
          text-align: center;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          z-index: var(--z-controls);
          pointer-events: auto;
        }

        .scene-feedback strong {
          font-size: 20px;
        }

        .scene-feedback p {
          color: var(--muted);
          margin: 12px 0;
          font-size: 16px;
          line-height: 1.6;
        }

        .progress-container {
          width: 100%;
          height: 8px;
          background: var(--border);
          border-radius: 4px;
          margin: 16px 0 8px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), #4ade80);
          border-radius: 4px;
          transition: width 0.3s ease-out;
        }

        .progress-text {
          font-size: 14px;
          font-variant-numeric: tabular-nums;
          margin: 4px 0 !important;
        }

        .progress-hint {
          font-size: 13px;
          opacity: 0.7;
          margin: 4px 0 !important;
        }

        .scene-feedback button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          font: inherit;
          color: var(--text);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          cursor: pointer;
        }

        .scene-feedback button:hover:not(:disabled) {
          background: var(--data-hover);
          border-color: var(--accent);
        }
      `}</style>
    </section>
  );
});
