import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
} from "@angular/core";

import * as THREE from "three";

@Component({
  selector: "app-rotating-globe",
  templateUrl: "./rotating-globe.component.html",
  styleUrls: ["./rotating-globe.component.css"],
})
export class RotatingGlobeComponent implements AfterViewInit, OnDestroy {
  @ViewChild("canvasHost", { static: true })
  canvasHost!: ElementRef<HTMLDivElement>;

  private renderer!: any;
  private scene!: any;
  private camera!: any;
  private globe!: any;

  private frameId: number | null = null;
  private resizeObserver?: ResizeObserver;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.initThree();
    this.startAnimation();
    this.setupResizeHandling();
  }

  ngOnDestroy(): void {
    this.stopAnimation();

    if (this.resizeObserver) this.resizeObserver.disconnect();

    // Dispose GPU resources safely
    if (this.globe) {
      this.globe.geometry.dispose();
      const mat = this.globe.material as any;

      mat.map?.dispose();
      mat.bumpMap?.dispose();
      (mat as any).specularMap?.dispose();
      mat.dispose();
    }

    if (this.renderer) {
      this.renderer.dispose();
    }

    // Remove canvas
    const host = this.canvasHost.nativeElement;
    while (host.firstChild) host.removeChild(host.firstChild);
  }

  private initThree(): void {
  const host = this.canvasHost.nativeElement;
  const rect = host.getBoundingClientRect();
  const width = rect.width || 1;
  const height = rect.height || 1;

  this.scene = new THREE.Scene();

  // ✅ Important: keep scene background null
  this.scene.background = null;

  this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  this.camera.position.set(0, 0, 3);

  // ✅ Transparent renderer
  this.renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,   // <--- enables transparency
  });

  this.renderer.setClearColor(0x000000, 0); // fully transparent
  this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  this.renderer.setSize(width, height);
  host.appendChild(this.renderer.domElement);

  // Color correction
  (this.renderer as any).outputColorSpace = THREE.SRGBColorSpace;

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.9);
  this.scene.add(ambient);

  const directional = new THREE.DirectionalLight(0xffffff, 1.2);
  directional.position.set(5, 3, 5);
  this.scene.add(directional);

  // 🌍 Earth
  const geometry = new THREE.SphereGeometry(1, 64, 64);

  const textureLoader = new THREE.TextureLoader();
  const earthTexture = textureLoader.load(
    "assets/textures/earth_day.png"
  );

  // ensure correct color space
  (earthTexture as any).colorSpace = THREE.SRGBColorSpace;

  const material = new THREE.MeshStandardMaterial({
    map: earthTexture,
    roughness: 0.7,
    metalness: 0.1,
  });

  this.globe = new THREE.Mesh(geometry, material);
  this.scene.add(this.globe);
}

  private startAnimation(): void {
    this.zone.runOutsideAngular(() => {
      const tick = () => {
        this.frameId = requestAnimationFrame(tick);

        // rotate
        if (this.globe) this.globe.rotation.y += 0.0035;

        this.renderer.render(this.scene, this.camera);
      };

      tick();
    });
  }

  private stopAnimation(): void {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  private setupResizeHandling(): void {
    const host = this.canvasHost.nativeElement;

    // Preferred (ResizeObserver)
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => this.onResize());
      this.resizeObserver.observe(host);
      return;
    }

    // Fallback (window resize)
    window.addEventListener("resize", () => this.onResize(), { passive: true });
  }

  private onResize = (): void => {
    if (!this.renderer || !this.camera) return;

    const host = this.canvasHost.nativeElement;
    const rect = host.getBoundingClientRect();
    const width = rect.width || 1;
    const height = rect.height || 1;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
  };
}