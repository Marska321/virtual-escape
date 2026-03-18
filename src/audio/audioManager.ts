import { Howl } from 'howler';

export class AudioManager {
    private sounds: { [key: string]: Howl } = {};

    public load(id: string, url: string, loop: boolean = false, volume: number = 0.5) {
        if (!this.sounds[id]) {
            this.sounds[id] = new Howl({
                src: [url],
                loop: loop,
                volume: volume,
                onloaderror: () => console.warn(`Audio ${id} failed to load from ${url}.`),
                onplayerror: () => console.warn(`Audio ${id} failed to play.`)
            });
        }
        return this.sounds[id];
    }

    public play(id: string) {
        if (this.sounds[id]) {
            this.sounds[id].play();
        } else {
            console.warn(`Audio ${id} not found.`);
        }
    }
}
