import React, { useRef, useEffect, useState } from "react";
import { RotateCw, ZoomIn, ZoomOut } from "lucide-react";

type Product3DViewerProps = {
    objUrl: string;
    productName: string;
};

// Declare THREE on window to avoid TypeScript errors
declare global {
    interface Window {
        THREE: any;
        threeJSLoaded?: boolean;
        threeJSLoading?: Promise<void>;
    }
}

export default function Product3DViewer({ objUrl, productName }: Product3DViewerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sceneRef = useRef<any>(null);
    const animationIdRef = useRef<number | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        let mounted = true;

        const initViewer = async () => {
            if (!canvasRef.current) return;

            const canvas = canvasRef.current;
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

            if (!gl) {
                setError("WebGL not supported");
                setIsLoading(false);
                return;
            }

            try {
                // Load Three.js and OBJLoader
                await loadThreeJS();
                await loadOBJLoader();

                if (!mounted) return;

                // Set up the 3D scene
                setupThreeJSViewer(canvas, objUrl);
            } catch (err) {
                console.error('Failed to initialize 3D viewer:', err);
                if (mounted) {
                    setError("Failed to load 3D viewer");
                    setIsLoading(false);
                }
            }
        };

        initViewer();

        return () => {
            mounted = false;
            // Cancel animation frame
            if (animationIdRef.current !== null) {
                cancelAnimationFrame(animationIdRef.current);
                animationIdRef.current = null;
            }
            // Clean up scene
            if (sceneRef.current) {
                sceneRef.current = null;
            }
        };
    }, [objUrl]);

    const loadThreeJS = async () => {
        // If Three.js is already loaded, return immediately
        if (window.THREE && window.threeJSLoaded) {
            return Promise.resolve();
        }

        // If Three.js is currently loading, wait for it
        if (window.threeJSLoading) {
            return window.threeJSLoading;
        }

        // Start loading Three.js
        window.threeJSLoading = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
            script.onload = () => {
                window.threeJSLoaded = true;
                window.threeJSLoading = undefined;
                resolve();
            };
            script.onerror = () => {
                window.threeJSLoading = undefined;
                reject(new Error('Failed to load Three.js'));
            };
            
            // Only add script if it doesn't exist
            const existingScript = document.querySelector('script[src*="three.min.js"]');
            if (!existingScript) {
                document.head.appendChild(script);
            } else {
                // Script already exists, just resolve
                window.threeJSLoaded = true;
                window.threeJSLoading = undefined;
                resolve();
            }
        });

        return window.threeJSLoading;
    };

    const loadOBJLoader = async () => {
        // Check if OBJLoader already exists
        if (window.THREE && window.THREE.OBJLoader) {
            return Promise.resolve();
        }

        return new Promise<void>((resolve, reject) => {
            // Check if script already exists
            const existingScript = document.querySelector('script[src*="OBJLoader"]');
            if (existingScript) {
                // Wait a bit for it to register
                setTimeout(() => resolve(), 100);
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/OBJLoader.js';
            script.onload = () => {
                // Wait for OBJLoader to register
                setTimeout(() => {
                    if (window.THREE && window.THREE.OBJLoader) {
                        resolve();
                    } else {
                        reject(new Error('OBJLoader failed to register'));
                    }
                }, 100);
            };
            script.onerror = () => {
                reject(new Error('Failed to load OBJLoader'));
            };
            document.head.appendChild(script);
        });
    };

    const setupThreeJSViewer = (canvas: HTMLCanvasElement, objPath: string) => {
        const THREE = window.THREE;

        // Verify OBJLoader is available
        if (!THREE.OBJLoader) {
            setError("OBJLoader not available");
            setIsLoading(false);
            return;
        }

        // Scene setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf3f4f6);

        // Camera
        const camera = new THREE.PerspectiveCamera(
            75,
            canvas.width / canvas.height,
            0.1,
            1000
        );
        camera.position.z = 5;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(canvas.width, canvas.height);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
        directionalLight2.position.set(-5, -5, -5);
        scene.add(directionalLight2);

        // Store scene reference
        sceneRef.current = { scene, camera, renderer, model: null };

        // Load OBJ
        const loader = new THREE.OBJLoader();
        
        loader.load(
            objPath,
            (object: any) => {
                console.log('OBJ loaded successfully:', object);
                
                // Center and scale the object
                const box = new THREE.Box3().setFromObject(object);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());
                
                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 3.5 / maxDim; // Slightly smaller for better view
                
                object.scale.multiplyScalar(scale);
                object.position.sub(center.multiplyScalar(scale));

                // Apply material to all meshes
                object.traverse((child: any) => {
                    if (child.isMesh) {
                        child.material = new THREE.MeshPhongMaterial({
                            color: 0xFFD200, // Rail-Ability yellow
                            shininess: 30,
                            flatShading: false,
                            side: THREE.DoubleSide // Render both sides
                        });
                        
                        // Enable shadows
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });

                scene.add(object);
                
                if (sceneRef.current) {
                    sceneRef.current.model = object;
                }
                
                setIsLoading(false);

                // Animation loop
                const animate = () => {
                    if (!sceneRef.current) return;

                    animationIdRef.current = requestAnimationFrame(animate);
                    
                    if (sceneRef.current.model) {
                        sceneRef.current.model.rotation.x = rotation.x;
                        sceneRef.current.model.rotation.y = rotation.y;
                    }
                    
                    camera.position.z = 5 / zoom;
                    
                    renderer.render(scene, camera);
                };
                animate();
            },
            (xhr: any) => {
                // Progress
                if (xhr.lengthComputable) {
                    const percentComplete = (xhr.loaded / xhr.total) * 100;
                    console.log(`Loading: ${percentComplete.toFixed(2)}%`);
                }
            },
            (error: any) => {
                console.error('Error loading OBJ:', error);
                setError("Failed to load 3D model. Please check the file path.");
                setIsLoading(false);
            }
        );

        // Handle resize
        const handleResize = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };

        window.addEventListener('resize', handleResize);
    };

    // Update rotation when state changes
    useEffect(() => {
        if (sceneRef.current && sceneRef.current.model) {
            sceneRef.current.model.rotation.x = rotation.x;
            sceneRef.current.model.rotation.y = rotation.y;
        }
    }, [rotation]);

    // Update zoom when state changes
    useEffect(() => {
        if (sceneRef.current && sceneRef.current.camera) {
            sceneRef.current.camera.position.z = 5 / zoom;
        }
    }, [zoom]);

    // Mouse controls
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setLastMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;

        const deltaX = e.clientX - lastMousePos.x;
        const deltaY = e.clientY - lastMousePos.y;

        setRotation(prev => ({
            x: prev.x + deltaY * 0.01,
            y: prev.y + deltaX * 0.01
        }));

        setLastMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const resetView = () => {
        setRotation({ x: 0, y: 0 });
        setZoom(1);
    };

    const handleZoomIn = () => {
        setZoom(prev => Math.min(prev + 0.2, 3));
    };

    const handleZoomOut = () => {
        setZoom(prev => Math.max(prev - 0.2, 0.5));
    };

    return (
        <div className="relative w-full h-full bg-gray-100 rounded-lg overflow-hidden">
            {/* Canvas */}
            <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="w-full h-full cursor-grab active:cursor-grabbing"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            />

            {/* Loading Overlay */}
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFD200] mx-auto mb-4"></div>
                        <p className="text-gray-600 font-semibold mb-2">Loading 3D model...</p>
                        <p className="text-gray-500 text-sm">This may take a moment</p>
                    </div>
                </div>
            )}

            {/* Error Overlay */}
            {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center text-gray-600 max-w-md px-4">
                        <p className="font-semibold mb-2">Unable to load 3D model</p>
                        <p className="text-sm mb-3">{error}</p>
                        <p className="text-xs text-gray-500">Make sure excavator.obj is in /public/models/</p>
                    </div>
                </div>
            )}

            {/* Controls */}
            {!isLoading && !error && (
                <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                    <button
                        onClick={handleZoomIn}
                        className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
                        title="Zoom In"
                    >
                        <ZoomIn className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                        onClick={handleZoomOut}
                        className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
                        title="Zoom Out"
                    >
                        <ZoomOut className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                        onClick={resetView}
                        className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
                        title="Reset View"
                    >
                        <RotateCw className="w-5 h-5 text-gray-700" />
                    </button>
                </div>
            )}

            {/* Instructions */}
            {!isLoading && !error && (
                <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-lg shadow-md">
                    <p className="text-sm text-gray-700">
                        🖱️ <span className="font-semibold">Drag</span> to rotate • 
                        <span className="font-semibold ml-2">Scroll</span> or use buttons to zoom
                    </p>
                </div>
            )}
        </div>
    );
}
