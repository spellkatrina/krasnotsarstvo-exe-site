import { collections } from '../data/winterEvent.json';

export const scenes = collections.flatMap(group => group.scenes);
export const sceneNames = new Map(scenes.map(({id,name}) => [id,name]));
export const ornamentUrl = (scene: string, large = false) =>
  `/winter/aquarelle/${scene}${large ? '' : '-small'}.webp`;

export const sceneWorld = (scene: string) =>
  scene.startsWith('real-') ? 'Красногвардейский район СПб' : 'КрасноЦарство';

export const levels = [
  { scale: 1, rows: [1,2,3,4,5,6] },
  { scale: 1.38, rows: [1,2,3,4,5,6,7] },
  { scale: 1.85, rows: [1,2,3,4,5,5,6,7,9] },
].map(level => ({ ...level, capacity: level.rows.reduce((sum,n) => sum+n, 0) }));
