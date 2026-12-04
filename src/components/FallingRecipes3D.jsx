import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Generates a lightweight procedural Recipe Card texture
function createRecipeCardTexture({ title, time, level, ingredients, steps }) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext("2d");

  // Warm cream recipe card background
  ctx.fillStyle = "#fffdf9";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Amber top accent bar
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(0, 0, canvas.width, 22);

  // Outer border
  ctx.strokeStyle = "#e7e5e4";
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 28, canvas.width - 28, canvas.height - 42);

  // Badge
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(40, 55, 195, 34);
  ctx.fillStyle = "#b45309";
  ctx.font = "bold 17px monospace";
  ctx.textAlign = "left";
  ctx.fillText("CHEF MAYA'S RECIPE", 50, 78);

  // Recipe Title
  ctx.fillStyle = "#1c1917";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(title, 40, 135);

  // Prep time & difficulty
  ctx.fillStyle = "#78716c";
  ctx.font = "19px monospace";
  ctx.fillText(`⏱ ${time}   •   🔥 ${level}`, 40, 172);

  // Divider
  ctx.beginPath();
  ctx.moveTo(40, 198);
  ctx.lineTo(472, 198);
  ctx.strokeStyle = "#d6d3d1";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ingredients Section
  ctx.fillStyle = "#d97706";
  ctx.font = "bold 20px monospace";
  ctx.fillText("INGREDIENTS", 40, 238);

  ctx.fillStyle = "#292524";
  ctx.font = "20px sans-serif";
  ingredients.forEach((item, i) => {
    ctx.fillText(`• ${item}`, 45, 274 + i * 36);
  });

  // Method Section
  const methodStartY = 274 + ingredients.length * 36 + 30;
  ctx.fillStyle = "#d97706";
  ctx.font = "bold 20px monospace";
  ctx.fillText("QUICK METHOD", 40, methodStartY);

  ctx.fillStyle = "#44403c";
  ctx.font = "19px sans-serif";
  steps.forEach((step, i) => {
    ctx.fillText(`${i + 1}. ${step}`, 45, methodStartY + 36 + i * 38);
  });

  // Footer
  ctx.fillStyle = "#a8a29e";
  ctx.font = "16px monospace";
  ctx.textAlign = "center";
  ctx.fillText("BEST FOOD KITCHEN • SAVE & COOK", 256, 680);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function FallingRecipes3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 7.5;

    // 2. Transparent Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Soft Warm Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const dirLight = new THREE.DirectionalLight(0xffedd5, 1.1);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    // Helper to build a curved 3D recipe card mesh
    const buildRecipeMesh = (recipeData, startPos, startRot) => {
      const geo = new THREE.PlaneGeometry(1.65, 2.35, 12, 16);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        pos.setZ(i, Math.sin(y * 1.3) * 0.1);
      }
      geo.computeVertexNormals();

      const mat = new THREE.MeshStandardMaterial({
        map: createRecipeCardTexture(recipeData),
        side: THREE.DoubleSide,
        roughness: 0.75,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...startPos);
      mesh.rotation.set(...startRot);
      scene.add(mesh);
      return { mesh, geo, mat };
    };

    // Two floating recipe cards on opposite sides so center text stays clear
    const card1 = buildRecipeMesh(
      {
        title: "Truffle Wood Pizza",
        time: "25 Mins",
        level: "Medium",
        ingredients: [
          "48hr cold-ferment dough",
          "Wild roasted mushrooms",
          "Fresh buffalo mozzarella",
          "Black truffle & basil oil",
        ],
        steps: [
          "Stretch dough gently by hand",
          "Top with cheese & mushrooms",
          "Bake at 450°C until blistered",
        ],
      },
      [2.6, 2.5, 0],
      [0.2, -0.35, 0.18]
    );

    const card2 = buildRecipeMesh(
      {
        title: "Saffron Herb Pasta",
        time: "18 Mins",
        level: "Easy",
        ingredients: [
          "Handmade tagliatelle",
          "Kashmiri saffron threads",
          "Roasted garlic & cream",
          "Aged parmesan & thyme",
        ],
        steps: [
          "Infuse saffron in warm broth",
          "Toss al dente pasta in sauce",
          "Finish with fresh herbs",
        ],
      },
      [-2.7, 3.6, -0.6],
      [-0.15, 0.4, -0.22]
    );

    // 4. GSAP ScrollTrigger Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });

    // Right recipe card drifts down & across
    tl.to(card1.mesh.position, { y: -2.6, x: 1.8, ease: "none" }, 0)
      .to(card1.mesh.rotation, { x: Math.PI * 1.2, y: 0.5, z: -0.35, ease: "none" }, 0)
      // Left recipe card falls slightly slower for depth
      .to(card2.mesh.position, { y: -2.2, x: -1.9, ease: "none" }, 0)
      .to(card2.mesh.rotation, { x: -Math.PI, y: -0.45, z: 0.3, ease: "none" }, 0);

    // 5. Render Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // 6. Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      [card1, card2].forEach(({ geo, mat }) => {
        geo.dispose();
        mat.map?.dispose();
        mat.dispose();
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 hidden md:block"
    />
  );
}
