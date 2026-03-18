import { Scene, PBRMaterial, StandardMaterial, Color3 } from 'babylonjs';

export class MaterialManager {
    public brass!: PBRMaterial;
    public darkWood!: PBRMaterial;
    public ironRust!: PBRMaterial;
    public glass!: PBRMaterial;
    public agedWood!: PBRMaterial;
    public stone!: StandardMaterial;
    public wallPlaster!: StandardMaterial;
    public leather!: PBRMaterial;

    constructor(private scene: Scene) {}

    public init(): void {
        this.brass = new PBRMaterial("brass", this.scene);
        this.brass.albedoColor = new Color3(0.6, 0.45, 0.1);
        this.brass.metallic = 1.0;
        this.brass.roughness = 0.3;

        this.darkWood = new PBRMaterial("darkWood", this.scene);
        this.darkWood.albedoColor = new Color3(0.12, 0.08, 0.04);
        this.darkWood.metallic = 0.0;
        this.darkWood.roughness = 0.85;

        this.agedWood = new PBRMaterial("agedWood", this.scene);
        this.agedWood.albedoColor = new Color3(0.2, 0.15, 0.1);
        this.agedWood.metallic = 0.0;
        this.agedWood.roughness = 0.9;

        this.ironRust = new PBRMaterial("ironRust", this.scene);
        this.ironRust.albedoColor = new Color3(0.1, 0.08, 0.05);
        this.ironRust.metallic = 0.4;
        this.ironRust.roughness = 0.9;

        this.glass = new PBRMaterial("glass", this.scene);
        this.glass.albedoColor = new Color3(0.8, 0.9, 1.0);
        this.glass.metallic = 0.1;
        this.glass.roughness = 0.1;
        this.glass.alpha = 0.25;

        this.leather = new PBRMaterial("leather", this.scene);
        this.leather.albedoColor = new Color3(0.15, 0.05, 0.02);
        this.leather.metallic = 0.0;
        this.leather.roughness = 0.8;

        this.stone = new StandardMaterial("stone", this.scene);
        this.stone.diffuseColor = new Color3(0.4, 0.4, 0.4);

        this.wallPlaster = new StandardMaterial("wallPlaster", this.scene);
        this.wallPlaster.diffuseColor = new Color3(0.7, 0.7, 0.65);
    }
}
