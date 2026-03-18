import { Scene, PointLight, Vector3, Color3 } from 'babylonjs';

export class LightingManager {
    constructor(private scene: Scene) {}

    public attachCandleLight(position: Vector3, name: string): PointLight {
        const light = new PointLight(name, position, this.scene);
        light.diffuse = Color3.FromHexString('#ff8833');
        light.intensity = 0.8;
        light.range = 6;
        return light;
    }
}
