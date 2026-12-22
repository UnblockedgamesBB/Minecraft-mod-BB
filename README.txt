AI Physics for Minecraft Bedrock — v0.1.0 foundation

WHAT THIS IS
This is the first, deliberately small source-code foundation for the AI
Physics Bedrock Add-On project. It is not the complete simulation yet.

FILES
AI_Physics_BP/manifest.json
  Declares the behavior pack and its @minecraft/server dependency.

AI_Physics_BP/scripts/main.js
  Starts a low-frequency scheduler. It currently makes no changes to blocks,
  entities, fluids, or vanilla physics. The scheduler is a foundation for
  adding features in small, testable stages.

IMPORTANT COMPATIBILITY NOTE
The manifest's minimum engine version and Script API dependency are initial
values and must be checked against the exact stable Bedrock release installed
on the test device before importing the pack.

IMPORTANT LIMITATIONS
A Bedrock Add-On cannot simply replace every part of the game's native
physics engine. Some systems will need to be approximated with scripts and
custom content. The project will be developed incrementally and tested for
performance on the target Chromebook. Lag-free operation is not guaranteed.

FOLDER STRUCTURE
Minecraft-mod-BB/
  README.txt
  AI_Physics_BP/
    manifest.json
    scripts/
      main.js

NEXT STEPS
Add and test one small feature at a time. Keep backups of worlds before
trying development builds. Do not enable experimental APIs unless a later
feature explicitly requires them.
