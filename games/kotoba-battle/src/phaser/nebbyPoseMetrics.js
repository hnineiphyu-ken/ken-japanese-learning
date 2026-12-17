// Exact per-skin, per-pose normalization (measured from 400x720 sprite RGBA bounds)
// Keeps head/body scale uniform and feet anchored cleanly across all 5 Nebby skins.
export const NEBBY_POSE_METRICS = {
  nebby: {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.0, dx: 0.0 },
    breath: { scale: 1.0, dx: 0.0 },
    anticipation: { scale: 1.0, dx: 0.0 },
    cast: { scale: 1.0, dx: 0.0 },
    release: { scale: 1.0, dx: 0.0 },
    hurt: { scale: 1.0, dx: 0.0 },
    defeat: { scale: 1.0, dx: 0.0 },
    victory: { scale: 1.0, dx: 0.0 },
  },
  'nebby-comet-rider': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.0, dx: 0.0 },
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
    blink: { scale: 1.0, dx: 0.0 },
    breath: { scale: 1.0, dx: 0.0 },
    anticipation: { scale: 1.0, dx: 0.0 },
    cast: { scale: 1.0, dx: 0.0 },
    release: { scale: 1.0, dx: 0.0 },
    hurt: { scale: 1.0, dx: 0.0 },
    defeat: { scale: 1.0, dx: 0.0 },
    victory: { scale: 1.0, dx: 0.0 },
  },
  'nebby-meteor-knight': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.0, dx: 0.0 },
    breath: { scale: 1.0, dx: 0.0 },
    anticipation: { scale: 1.0, dx: 0.0 },
    cast: { scale: 1.0, dx: 0.0 },
    release: { scale: 1.0, dx: 0.0 },
    hurt: { scale: 1.0, dx: 0.0 },
    defeat: { scale: 1.0, dx: 0.0 },
    victory: { scale: 1.0, dx: 0.0 },
  },
  'nebby-nebula-dragon': {
    front: { scale: 1.0, dx: 0.0 },
    blink: { scale: 1.0, dx: 0.0 },
    breath: { scale: 1.0, dx: 0.0 },
    anticipation: { scale: 1.0, dx: 0.0 },
    cast: { scale: 1.0, dx: 0.0 },
    release: { scale: 1.0, dx: 0.0 },
    hurt: { scale: 1.0, dx: 0.0 },
    defeat: { scale: 1.0, dx: 0.0 },
    victory: { scale: 1.0, dx: 0.0 },
  },
};

export function getNebbyPoseMetric(prefix, pose) {
  const skinTable = NEBBY_POSE_METRICS[prefix] || NEBBY_POSE_METRICS.nebby;
  return skinTable[pose] || { scale: 1.0, dx: 0.0 };
}
