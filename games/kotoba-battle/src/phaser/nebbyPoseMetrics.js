// Exact per-skin, per-pose normalization (measured from 400x720 sprite RGBA bounds)
// Keeps head/body scale uniform and feet anchored cleanly across all 5 Nebby skins.
export const NEBBY_POSE_METRICS = {
  nebby: {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 0.981, dx: -1.4 },
    breath: { scale: 1.001, dx: -1.8 },
    anticipation: { scale: 0.981, dx: -15.7 },
    cast: { scale: 0.981, dx: -13.3 },
    release: { scale: 1.046, dx: -3.9 },
    hurt: { scale: 1.01, dx: 2.3 },
    defeat: { scale: 1.0, dx: -26.7 },
    victory: { scale: 1.014, dx: -5.5 },
  },
  'nebby-comet-rider': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.003, dx: 0.3 },
    breath: { scale: 1.003, dx: 0.6 },
    anticipation: { scale: 1.106, dx: -0.4 },
    cast: { scale: 1.111, dx: 8.9 },
    release: { scale: 1.109, dx: 19.9 },
    hurt: { scale: 1.16, dx: -3.8 },
    defeat: { scale: 1.0, dx: 10.1 },
    victory: { scale: 1.136, dx: 4.5 },
  },
  'nebby-void-bat': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 0.998, dx: 0.8 },
    breath: { scale: 0.992, dx: 1.8 },
    anticipation: { scale: 1.033, dx: 4.8 },
    cast: { scale: 1.048, dx: -0.4 },
    release: { scale: 1.048, dx: -0.7 },
    hurt: { scale: 1.102, dx: 2.7 },
    defeat: { scale: 1.0, dx: -7.8 },
    victory: { scale: 1.061, dx: -0.1 },
  },
  'nebby-meteor-knight': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.0, dx: 0.6 },
    breath: { scale: 1.0, dx: 0.6 },
    anticipation: { scale: 1.095, dx: 6.6 },
    cast: { scale: 1.066, dx: 3.0 },
    release: { scale: 1.068, dx: 26.2 },
    hurt: { scale: 1.16, dx: 9.6 },
    defeat: { scale: 1.0, dx: -2.3 },
    victory: { scale: 1.1, dx: -8.5 },
  },
  'nebby-nebula-dragon': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.0, dx: 1.8 },
    breath: { scale: 1.0, dx: 0.7 },
    anticipation: { scale: 1.041, dx: -2.3 },
    cast: { scale: 1.038, dx: 2.1 },
    release: { scale: 1.043, dx: 21.3 },
    hurt: { scale: 1.087, dx: 7.4 },
    defeat: { scale: 1.0, dx: 0.6 },
    victory: { scale: 1.058, dx: 3.5 },
  },
};

export function getNebbyPoseMetric(prefix, pose) {
  const skinTable = NEBBY_POSE_METRICS[prefix] || NEBBY_POSE_METRICS.nebby;
  return skinTable[pose] || { scale: 1.0, dx: 0.0 };
}
