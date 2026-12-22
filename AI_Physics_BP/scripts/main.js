/**
 * AI Physics for Minecraft Bedrock
 * Version: 0.1.0 foundation
 *
 * This first source file is intentionally small. It establishes a low-cost
 * scheduler for later systems; it does not yet change vanilla block physics.
 * Keep expensive work out of the every-tick loop.
 */

import { system, world } from "@minecraft/server";

const CONFIG = {
  // Run the foundation scheduler once per second (20 game ticks).
  schedulerIntervalTicks: 20,

  // Only run world-facing work when at least one player is present.
  pauseWhenNoPlayers: true,

  // Reserved for later performance settings.
  quality: "auto"
};

let schedulerRuns = 0;

function runFoundationScheduler() {
  if (CONFIG.pauseWhenNoPlayers && world.getAllPlayers().length === 0) {
    return;
  }

  schedulerRuns += 1;

  // Future systems will be scheduled here in small, budgeted batches:
  // - nearby material and temperature updates
  // - event-driven structural checks
  // - limited AI town decisions
  // - chemistry and electromagnetism updates
  //
  // No blocks are scanned or changed in this foundation build.
}

system.runInterval(runFoundationScheduler, CONFIG.schedulerIntervalTicks);

console.warn("AI Physics 0.1.0 foundation loaded.");
