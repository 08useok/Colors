// Design targets only. These never alter combat damage, stats or AI.
// Crystal counters tanks; use Purple instead of Crimson as its target counter.
export const BETA8_COUNTER_CYCLE = [
  // Season 9 (2026-11-02): Raspberry joins between Chartreuse and Yellow.
  // Official 1-2 (2026-12-11): Maroon joins between Yellow and Ivory.
  // Official 1-3 (2026-12-22): Brown joins between Azure and Lavender.
  // Official 1-3 (2026-12-24): Tan joins between Yellow and Maroon.
  // Official 1-3 (2026-12-27): Hacienda joins between Salmon and Gold.
  'red', 'chartreuse', 'raspberry', 'yellow', 'tan', 'maroon', 'ivory', 'salmon', 'hacienda', 'gold', 'green', 'azure', 'brown',
  'lavender', 'crimson', 'blue', 'orange', 'mint', 'cyan', 'pink', 'purple', 'crystal',
];
export const BETA8_COUNTER_TARGETS = BETA8_COUNTER_CYCLE.map((id,index,cycle)=>({
  id,targetWin:cycle[(index+1)%cycle.length],targetLoss:cycle[(index+cycle.length-1)%cycle.length],
}));
