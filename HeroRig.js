import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export class HeroRig {
  constructor(scene, { tier = 1, archetype = 'knight' } = {}) {
    this.scene = scene;
    this.tier = tier;
    this.archetype = archetype;
    this.root = new THREE.Group();
    this.mixer = null;
    this.actions = {};
    this.activeAction = null;
    this.materials = [];
    this.flashTimer = 0;

    this.scene.add(this.root);
  }

  async loadGLB(url) {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(url);
    const model = gltf.scene;

    // 1. ضبط الماتيريال لأسلوب قريب من ألعاب الموبايل الحديثة (تباين + خشونة مدروسة)
    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        const mat = child.material;
        if (mat && mat.isMeshStandardMaterial) {
          mat.envMapIntensity = 1.15;
          mat.roughness = Math.min(Math.max(mat.roughness ?? 0.55, 0.25), 0.85);
          mat.metalness = child.name.toLowerCase().includes('armor') || child.name.toLowerCase().includes('metal')
            ? 0.75
            : Math.min(mat.metalness ?? 0.1, 0.35);

          // حفظ نسخة للوميض عند الإصابة بدون إفساد الأصل
          child.userData.baseEmissive = mat.emissive.clone();
          child.userData.baseEmissiveIntensity = mat.emissiveIntensity ?? 0;
          this.materials.push(mat);
        }
      }
    });

    // 2. توحيد الحجم والوقوف على الأرض (y = 0)
    const box = new THREE.Box3().setFromObject(model);
    const height = box.max.y - box.min.y || 1;
    const scale = 1.8 / height;
    model.scale.setScalar(scale);

    const scaledBox = new THREE.Box3().setFromObject(model);
    model.position.y -= scaledBox.min.y;

    this.root.add(model);

    // 3. إعداد الأنيميشن + CrossFade
    if (gltf.animations?.length) {
      this.mixer = new THREE.AnimationMixer(model);
      for (const clip of gltf.animations) {
        const key = clip.name.toLowerCase();
        this.actions[key] = this.mixer.clipAction(clip);
      }
      const firstKey = Object.keys(this.actions)[0];
      if (firstKey) this.play('idle', 0.05, firstKey);
    }

    this.applyTierVisuals(this.tier);
    return this;
  }

  play(name, fadeDuration = 0.18, fallbackKey = null) {
    if (!this.mixer) return;
    const next = this.actions[name] || (fallbackKey ? this.actions[fallbackKey] : null);
    if (!next || next === this.activeAction) return;

    next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
    if (this.activeAction) {
      this.activeAction.crossFadeTo(next, fadeDuration, true);
    }
    this.activeAction = next;
  }

  setMoveSpeedScale(speedRatio) {
    if (this.activeAction) {
      this.activeAction.timeScale = THREE.MathUtils.clamp(speedRatio, 0.5, 2.2);
    }
  }

  // ترقية بصرية واضحة للبطل (هالة/توهج/حجم بسيط حسب المستوى)
  applyTierVisuals(tier) {
    this.tier = tier;
    const tierScale = 1 + Math.min(tier - 1, 5) * 0.04;
    this.root.scale.setScalar(tierScale);

    const rimColor =
      tier >= 5 ? 0xffb703 :
      tier >= 3 ? 0x38bdf8 :
      tier >= 2 ? 0x4ade80 : 0x000000;

    for (const mat of this.materials) {
      if (mat.name?.toLowerCase().includes('trim') || mat.name?.toLowerCase().includes('glow')) {
        mat.emissive.setHex(rimColor);
        mat.emissiveIntensity = tier >= 2 ? 0.9 : 0;
      }
    }
  }

  // وميض إصابة سريع (75ms) بدون تعليق
  triggerHitFlash(colorHex = 0xff3b30) {
    this.flashTimer = 0.075;
    for (const mat of this.materials) {
      mat.emissive.setHex(colorHex);
      mat.emissiveIntensity = 1.6;
    }
  }

  update(dt) {
    if (this.mixer) this.mixer.update(dt);

    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) {
        this.applyTierVisuals(this.tier);
      }
    }
  }
}
