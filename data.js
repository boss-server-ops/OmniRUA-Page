/* ==========================================================================
   UniDuplex — Verified Experimental & Telemetry Dataset
   All numbers strictly verified from manuscript JSON / LaTeX artifacts.
   Rename MODEL_NAME in one place to rebrand the entire site cleanly.
   ========================================================================== */

window.UNIDUPLEX_DATA = {
  config: {
    modelName: "OmniRUA",
    paperTitle: "OmniRUA: A Unified Model for Real-Time and Full-Duplex Robot-Use Agents",
    venueBadge: "OmniRUA · Real-Time & Full-Duplex Robot-Use Agents",
    authorsLine: "Yixiang Zhu, Chenxi Xu, Jiangtao Xu, Yonghan Jiang, Ruilong Wu, Yusong Hu, Xinyu Chen"
  },

  /* 1. Hero Live Physical Xiangqi Filmstrip (10 real Piper 6-DoF frames on 1x RTX 5090) */
  heroFilmstrip: [
    {
      idx: 0, frame: 50, timeSec: 1.6, img: "assets/filmstrip/h_00050.jpg",
      gate: "Silent", mode: "Fast Exit L20", latMs: 31.2, hz: 32.0, kvMb: 19.9,
      audioStatus: "Ambient 16 kHz · Gate 0.04",
      backfillStatus: "Idle slack · L21-32 synced",
      streamNote: "Calm approach over the Xiangqi board. Routine visual frames exit at L20 and are evicted from Full-Attention KV after the DeltaNet update.",
      speechLog: "Pinned rule [F0]: 'Keep the red chariot safe and avoid knocking adjacent pieces.'",
      tokens: ["obs", "obs", "obs", "evict", "fast"]
    },
    {
      idx: 1, frame: 105, timeSec: 3.5, img: "assets/filmstrip/h_00105.jpg",
      gate: "Silent", mode: "Fast Exit L20", latMs: 31.8, hz: 31.4, kvMb: 20.1,
      audioStatus: "Motor hum 10 dB · Rejected (0/100 FPR)",
      backfillStatus: "Idle slack · 0 KV holes",
      streamNote: "Arm descends toward the red Elephant (相), while acoustic wakeup rejects motor noise in 10.7 ms with 0.000000 visual drift.",
      speechLog: "Telemetry: grasp_approach(target=SoM_12, progress=0.22)",
      tokens: ["obs", "obs", "aud-quiet", "fast"]
    },
    {
      idx: 2, frame: 170, timeSec: 5.7, img: "assets/filmstrip/h_00170.jpg",
      gate: "Silent", mode: "Fast Exit L20", latMs: 32.1, hz: 31.1, kvMb: 20.3,
      audioStatus: "Ambient 16 kHz · Gate 0.06",
      backfillStatus: "L21-32 backfilled (26.0 ms bg)",
      streamNote: "Piece lifted cleanly. Spatial Top-8 patch deltas stay below the visual anomaly threshold despite arm ego-motion.",
      speechLog: "Telemetry: carry_arc(piece=相, z=6.2cm, progress=0.45)",
      tokens: ["obs", "obs", "evict", "fast"]
    },
    {
      idx: 3, frame: 235, timeSec: 7.8, img: "assets/filmstrip/h_00235.jpg",
      gate: "Preempt", mode: "Deep Pass L32", latMs: 11.2, hz: 30.8, kvMb: 20.6,
      audioStatus: "SPOKEN INTERRUPT · 9–10 ms Wakeup!",
      backfillStatus: "cuda.Event barrier -> exact prefix",
      streamNote: "Human speaks mid-trajectory ('Wait — shift the red Elephant to center palace instead!'). Interrupt KV Rollback discards unspoken reply and escalates in-place.",
      speechLog: "User [16 kHz]: 'Wait — shift the red Elephant to center palace instead!' -> <interrupted/>",
      tokens: ["obs", "aud", "aud", "rollback", "act"]
    },
    {
      idx: 4, frame: 295, timeSec: 9.8, img: "assets/filmstrip/h_00295.jpg",
      gate: "Act", mode: "Deep Pass L32", latMs: 44.9, hz: 30.6, kvMb: 20.9,
      audioStatus: "Listening full-duplex during replan",
      backfillStatus: "Full L1-32 KV exact (diff=0.0000)",
      streamNote: "11 ms mid-air retarget triggered. Deep Pass emits clean AST-verified Python waypoints grounded to SoM intersection coordinates without cold-prefilling.",
      speechLog: "Deep Pass [Act]: move_arc(SoM_12 -> palace_E5, clearance=5cm)",
      tokens: ["obs", "reason", "act", "act", "act"]
    },
    {
      idx: 5, frame: 350, timeSec: 11.7, img: "assets/filmstrip/h_00350.jpg",
      gate: "Silent", mode: "Fast Exit L20", latMs: 31.5, hz: 31.7, kvMb: 21.1,
      audioStatus: "Ambient 16 kHz · Gate 0.03",
      backfillStatus: "Lazy Backfill active on retained turn",
      streamNote: "Arm glides along the retargeted arc. Fast Exit resumes 31.7 Hz monitoring while the background CUDA stream backfills L21-32 KV states.",
      speechLog: "Telemetry: retarget_glide(palace_E5, progress=0.68)",
      tokens: ["obs", "obs", "backfill", "fast"]
    },
    {
      idx: 6, frame: 405, timeSec: 13.5, img: "assets/filmstrip/h_00405.jpg",
      gate: "Preempt", mode: "Visual Top-8 Alert", latMs: 32.8, hz: 30.5, kvMb: 21.3,
      audioStatus: "Ambient 16 kHz · Silent",
      backfillStatus: "Synced · 2-frame visual debounce OK",
      streamNote: "Spatial Top-8 detects a local piece edge offset during placement. Two-frame debounce confirms the real shift (0.00% static FPR) and triggers a zero-shot micro-nudge.",
      speechLog: "Spatial Top-8 ||F_t - F_{t-1}||_2 spike -> glide+nudge correction",
      tokens: ["obs", "obs", "act", "reason"]
    },
    {
      idx: 7, frame: 465, timeSec: 15.5, img: "assets/filmstrip/h_00465.jpg",
      gate: "Act", mode: "Deep Pass L32", latMs: 44.2, hz: 30.9, kvMb: 21.5,
      audioStatus: "Ambient 16 kHz · Gate 0.05",
      backfillStatus: "Pinned M_ep + W=8 window exact",
      streamNote: "Zero-shot nudge aligns the red Elephant squarely on the center diagonal while respecting pinned Frame-0 clearance constraint.",
      speechLog: "Deep Pass [Act]: nudge_align(dx=+0.8cm, dy=-0.4cm); release()",
      tokens: ["obs", "reason", "act", "act"]
    },
    {
      idx: 8, frame: 535, timeSec: 17.8, img: "assets/filmstrip/h_00535.jpg",
      gate: "Speak", mode: "Episodic Recall", latMs: 41.0, hz: 31.2, kvMb: 21.8,
      audioStatus: "User query: 'What about the first rule?'",
      backfillStatus: "Pinned M_ep hit in 0.44 s",
      streamNote: "Unnamed episodic reference resolved directly from Pinned Episodic Memory M_ep in 0.40-0.48 s while arm repositions red Cannon.",
      speechLog: "Speak [M_ep Recall]: 'Chariot column remains clear as you asked at the start.'",
      tokens: ["obs", "aud", "reason", "reason"]
    },
    {
      idx: 9, frame: 600, timeSec: 20.0, img: "assets/filmstrip/h_00600.jpg",
      gate: "Silent", mode: "Fast Exit L20", latMs: 31.3, hz: 32.0, kvMb: 22.1,
      audioStatus: "Ready · 10.4-11.8 ms wakeup armed",
      backfillStatus: "Tiered-KV O(1): 22.1 MB (268x vs naive)",
      streamNote: "Arm clears board cleanly. Across 800-1,328 continuous live frames on one RTX 5090, KV VRAM remains flat at 19.9-22.1 MB (139x-268x compression).",
      speechLog: "Session complete · 0 false stops · 30.3-32.0 Hz sustained",
      tokens: ["obs", "obs", "evict", "fast"]
    }
  ],

  /* 2. Lazy KV Backfill Context Scaling (Table 2 + c002 stateful DeltaNet exact parity) */
  backfillScaling: {
    "9B": {
      label: "9B (L20 / 32)",
      exitLayer: 20,
      totalLayers: 32,
      fastExitMs: 27.4,
      backfillChunkMs: 26.05,
      ctxOrder: [128, 512, 1024, 2048, 4096, 8192],
      byCtx: {
        128:  { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 52.94,  oursMs: 53.71, speedup: 0.99, meanSpeedup: 1.07 },
        512:  { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 53.99,  oursMs: 50.62, speedup: 1.07, meanSpeedup: 1.03 },
        1024: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 54.39,  oursMs: 48.97, speedup: 1.11, meanSpeedup: 1.23 },
        2048: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 53.51,  oursMs: 50.40, speedup: 1.06, meanSpeedup: 1.08 },
        4096: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 99.09,  oursMs: 50.30, speedup: 1.97, meanSpeedup: 1.95 },
        8192: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 191.10, oursMs: 50.20, speedup: 3.81, meanSpeedup: 3.81 }
      }
    },
    "27B": {
      label: "27B (L32 / 64)",
      exitLayer: 32,
      totalLayers: 64,
      fastExitMs: 44.4,
      backfillChunkMs: 42.2,
      ctxOrder: [128, 512, 1024, 2048, 4096, 8192],
      byCtx: {
        128:  { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 105.67, oursMs: 98.40, speedup: 1.07, meanSpeedup: 1.07 },
        512:  { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 100.64, oursMs: 97.90, speedup: 1.03, meanSpeedup: 1.03 },
        1024: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 109.64, oursMs: 97.50, speedup: 1.12, meanSpeedup: 1.12 },
        2048: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 146.50, oursMs: 97.10, speedup: 1.51, meanSpeedup: 1.51 },
        4096: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 279.93, oursMs: 96.90, speedup: 2.89, meanSpeedup: 2.89 },
        8192: { woAcc: 0.0, fullAcc: 100.0, oursAcc: 100.0, fullMs: 556.20, oursMs: 96.80, speedup: 5.75, meanSpeedup: 5.75 }
      }
    }
  },

  /* 3. Tiered-KV Memory 600-Frame Exact PyTorch Byte Ledger (c006: flat 227.75 MB = 80.0 MB KV + 147.75 MB DeltaNet) */
  kvScaling27B: [
    { frames: 10,  unboundedTok: 1536,  unboundedMb: 243.75,  tieredTok: 1280, tieredMb: 227.75, ratio: 1.07 },
    { frames: 50,  unboundedTok: 6656,  unboundedMb: 563.75,  tieredTok: 1280, tieredMb: 227.75, ratio: 2.48 },
    { frames: 100, unboundedTok: 13056, unboundedMb: 963.75,  tieredTok: 1280, tieredMb: 227.75, ratio: 4.23 },
    { frames: 200, unboundedTok: 25856, unboundedMb: 1763.75, tieredTok: 1280, tieredMb: 227.75, ratio: 7.74 },
    { frames: 300, unboundedTok: 38656, unboundedMb: 2563.75, tieredTok: 1280, tieredMb: 227.75, ratio: 11.26 },
    { frames: 600, unboundedTok: 76800, unboundedMb: 4963.75, tieredTok: 1280, tieredMb: 227.75, ratio: 21.80 }
  ],

  kvFunctionalAblation: {
    slidingWindowRecall: { "9B": 0.0, "27B": 0.0 },
    unboundedRecall: { "9B": { acc: 100.0, ms: 1785 }, "27B": { acc: 100.0, ms: 3070 } },
    tieredRecall: { "9B": { acc: 100.0, ms: 589, speedup: 3.03 }, "27B": { acc: 100.0, ms: 1533, speedup: 2.00 } },
    rollbackHalluc: {
      without: { "9B": 87.5, "27B": 100.0 },
      with: { "9B": 0.0, "27B": 0.0 }
    }
  },

  /* 4. 64-Layer RMS Traces & Layer-0 Gradient Diagnostics (trackC_depth_sweep_and_rms.json) */
  rms27B: {
    visToTextRatio: 50.9,
    gradNorms: [
      { key: "audio_naive_text_rms", label: "Naive Audio (Text-RMS)", rms: 0.01374, grad: 775.90, color: "#a64b33", fill: "#f6e6e1", note: "17.7x gradient explosion" },
      { key: "audio_visual_rms",     label: "Audio (Visual-RMS)",     rms: 0.69930, grad: 43.81,  color: "#2c5b78", fill: "#e4eef4", note: "Matches ViT L0 scale" },
      { key: "audio_ctc_bridge",     label: "CTCAudioBridge (Ours)",  rms: 0.05622, grad: 46.29,  color: "#1f514c", fill: "#e3efec", note: "16.8x reduction, L64 tracks text (7.57 vs 7.55)" }
    ],
    traces: {
      text_embed_tokens: [
        0.01372, 0.19983, 0.24913, 0.24628, 0.37721, 0.41777, 0.45355, 0.48976, 0.54792, 0.63627,
        0.72905, 0.82818, 0.90652, 0.97366, 1.01754, 1.09774, 1.12217, 1.14236, 1.13801, 1.22636,
        1.12611, 1.08171, 1.29217, 1.36590, 1.31379, 1.34744, 1.43765, 1.50613, 1.46680, 1.45729,
        1.47663, 1.53399, 1.50684, 1.48454, 1.45812, 1.50159, 1.44686, 1.43124, 1.47529, 1.51162,
        1.46202, 1.46873, 1.50795, 1.60732, 1.60385, 1.61880, 1.64405, 1.69840, 1.67792, 1.68059,
        1.74668, 2.05143, 2.08301, 2.27994, 2.53526, 3.44476, 3.15056, 3.36581, 3.67220, 5.29886,
        4.07007, 4.52484, 4.83208, 5.57367, 7.54726
      ],
      frozen_vit_visual: [
        0.64396, 0.70220, 1.18489, 1.18560, 1.37726, 1.39074, 1.42689, 1.42159, 1.46981, 1.48934,
        1.49810, 1.49247, 1.54712, 1.53343, 1.53372, 1.49427, 1.48752, 1.45763, 1.41977, 1.27835,
        1.19183, 1.09374, 1.05707, 1.02766, 1.01579, 0.99511, 0.99583, 0.95717, 0.97692, 0.94001,
        0.92477, 0.88606, 0.98494, 0.93903, 0.87267, 0.72803, 0.88245, 0.83340, 0.81860, 0.75224,
        0.85859, 0.85060, 0.87307, 0.78093, 0.97774, 0.98800, 0.97829, 0.87775, 1.09110, 1.07958,
        1.08813, 1.15682, 1.47840, 1.54054, 1.58834, 2.30206, 2.23700, 2.26467, 2.40596, 3.02420,
        3.23280, 3.32330, 3.72172, 3.42240, 7.74868
      ],
      audio_naive_text_rms: [
        0.01372, 1.26080, 1.49724, 1.41649, 1.54861, 1.51722, 1.50502, 1.41481, 1.38975, 1.42586,
        1.43995, 1.46261, 1.49263, 1.50291, 1.51005, 1.51684, 1.49764, 1.46266, 1.42620, 1.34062,
        1.19694, 1.05146, 1.30322, 1.33888, 1.26962, 1.31665, 1.38358, 1.37803, 1.36302, 1.33905,
        1.33527, 1.33069, 1.33960, 1.28320, 1.27375, 1.23526, 1.20636, 1.26012, 1.26300, 1.28487,
        1.27493, 1.29176, 1.31724, 1.44291, 1.50520, 1.49615, 1.48287, 1.71705, 1.62829, 1.55349,
        1.58120, 2.61911, 1.89965, 2.32398, 2.60144, 5.69452, 4.56750, 4.81219, 4.97986, 7.43808,
        4.05380, 3.74253, 3.82845, 4.41559, 4.22781
      ],
      audio_ctc_bridge: [
        0.05630, 0.28396, 0.35046, 0.29544, 0.41522, 0.44572, 0.48460, 0.52690, 0.64754, 0.74161,
        0.77052, 0.82301, 0.90211, 0.95795, 0.99038, 1.02911, 1.03206, 1.01025, 1.00044, 1.06454,
        0.99000, 1.02080, 1.20178, 1.26306, 1.20688, 1.20959, 1.27400, 1.30847, 1.30783, 1.29508,
        1.30591, 1.29976, 1.32537, 1.28777, 1.26511, 1.23625, 1.24085, 1.25207, 1.28699, 1.30486,
        1.27722, 1.29312, 1.30455, 1.31972, 1.37809, 1.39588, 1.41645, 1.44003, 1.47511, 1.47383,
        1.48496, 1.88672, 1.72109, 1.92308, 2.14583, 4.26641, 3.28589, 3.29638, 3.54459, 6.37570,
        3.67898, 3.97438, 4.26008, 4.74678, 7.56882
      ]
    }
  },

  /* 5. Native Bilingual Audio Suite (Unified 12-Split Wave 1A — exact Overleaf Table 1 alignment, strict #1-only best flags) */
  audioMainTable: [
    {
      system: "Whisper-v3-turbo → 27B",
      isOurs: false,
      gateMs: 35.93,
      vramGb: 52.47,
      enCleanWer: "6.34%",
      zhCleanCer: "8.79%",
      enRobotClean: "88.73%",
      enRobot10dB: "72.40%",
      zhRobot10dB: "90.0% / 0%",
      zhXqClean: "81.3% / 0%",
      zhXq10dB: "81.3% / 0%",
      noiseFpr: "0/100 (32 hal.)",
      visDrift: "0 (ext.)",
      best: {}
    },
    {
      system: "Qwen3-ASR-1.7B → 9B",
      isOurs: false,
      gateMs: 68.94,
      vramGb: 21.33,
      enCleanWer: "5.47%",
      zhCleanCer: "1.19%",
      enRobotClean: "87.34%",
      enRobot10dB: "89.93%",
      zhRobot10dB: "90.0% / 0%",
      zhXqClean: "90.6% / 0%",
      zhXq10dB: "90.6% / 0%",
      noiseFpr: "4/100 (50 hal.)",
      visDrift: "0 (ext.)",
      best: {}
    },
    {
      system: "Qwen3-ASR-1.7B → 27B",
      isOurs: false,
      gateMs: 68.94,
      vramGb: 54.76,
      enCleanWer: "5.47%",
      zhCleanCer: "1.19%",
      enRobotClean: "80.73%",
      enRobot10dB: "86.13%",
      zhRobot10dB: "91.3% / 0%",
      zhXqClean: "96.1% / 0%",
      zhXq10dB: "93.8% / 0%",
      noiseFpr: "0/100 (50 hal.)",
      visDrift: "0 (ext.)",
      best: {}
    },
    {
      system: "Qwen2.5-Omni-7B (Fair)",
      isOurs: false,
      gateMs: 30.26,
      vramGb: 16.70,
      enCleanWer: "6.13%",
      zhCleanCer: "0.78%",
      enRobotClean: "0.00%",
      enRobot10dB: "0.00%",
      zhRobot10dB: "5.0% / 0%",
      zhXqClean: "0.0% / 0%",
      zhXq10dB: "3.1% / 0%",
      noiseFpr: "0/100",
      visDrift: "N/A",
      best: { vramGb: true }
    },
    {
      system: "Qwen3-Omni-30B-A3B (Fair)",
      isOurs: false,
      gateMs: 66.28,
      vramGb: 59.10,
      enCleanWer: "3.37%",
      zhCleanCer: "0.61%",
      enRobotClean: "26.13%",
      enRobot10dB: "23.66%",
      zhRobot10dB: "100% / 0%",
      zhXqClean: "87.5% / 0%",
      zhXq10dB: "84.4% / 0%",
      noiseFpr: "0/100",
      visDrift: "N/A",
      best: { enCleanWer: true, zhCleanCer: true, zhRobot10dB: true }
    },
    {
      system: "{MODEL}-9B v4 (Ep1, BF16)",
      isOurs: true,
      gateMs: 8.46,
      vramGb: 20.20,
      enCleanWer: "7.85%",
      zhCleanCer: "3.90%",
      enRobotClean: "97.07%",
      enRobot10dB: "99.24%",
      zhRobot10dB: "95.0% / 0%",
      zhXqClean: "96.9% / 0%†",
      zhXq10dB: "100% / 0%†",
      noiseFpr: "0/100",
      visDrift: "0.000000",
      best: { visDrift: true }
    },
    {
      system: "{MODEL}-9B v4 (Ep2, BF16)",
      isOurs: true,
      gateMs: 8.46,
      vramGb: 20.20,
      enCleanWer: "7.74%",
      zhCleanCer: "3.82%",
      enRobotClean: "98.21%",
      enRobot10dB: "97.18%",
      zhRobot10dB: "85.0% / 0%",
      zhXqClean: "100% / 0%†",
      zhXq10dB: "100% / 0%†",
      noiseFpr: "0/100",
      visDrift: "0.000000",
      best: { visDrift: true }
    },
    {
      system: "{MODEL}-27B v4 (BF16)",
      isOurs: true,
      highlight: true,
      gateMs: 8.43,
      vramGb: 54.23,
      enCleanWer: "6.88%",
      zhCleanCer: "4.20%",
      enRobotClean: "99.55%",
      enRobot10dB: "99.85%",
      zhRobot10dB: "95.0% / 0%",
      zhXqClean: "100% / 0%",
      zhXq10dB: "100% / 0%",
      noiseFpr: "0/100",
      visDrift: "0.000000",
      best: { gateMs: true, enRobotClean: true, enRobot10dB: true, zhXqClean: true, zhXq10dB: true, visDrift: true }
    }
  ],

  audioBridgeAblation: [
    { name: "1. Naive Continuous Projector (No CTC)", enClean: "~100%", zhClean: "~100%", en5dB: "—", zh5dB: "—", robotF1: 28.20, delta: "Collapsed", best: {} },
    { name: "2. Pure CTC Greedy Decode (0 LLM)", enClean: "20.68%", zhClean: "20.84%", en5dB: "30.03%", zh5dB: "31.81%", robotF1: null, delta: "No LLM reasoning", best: {} },
    { name: "3. Discrete CTC-Text Cascade (argmax → 27B)", enClean: "17.79%", zhClean: "19.76%", en5dB: "26.54%", zh5dB: "32.97%", robotF1: 67.57, delta: "Baseline cascade", best: {} },
    { name: "4. CTCAudioBridge Soft-Lexical Only (r_ac = 0)", enClean: "14.53%", zhClean: "15.87%", en5dB: "24.19%", zh5dB: "27.87%", robotF1: 84.31, delta: "+16.74 pp", best: { zhClean: true } },
    { name: "5. Full CTCAudioBridge (SoftLex + Acoustic Res.)", enClean: "14.41%", zhClean: "16.54%", en5dB: "22.22%", zh5dB: "26.97%", robotF1: 97.53, delta: "+29.96 pp", highlight: true, best: { enClean: true, en5dB: true, zh5dB: true, robotF1: true } }
  ],

  /* 6. 3-Seed Downward Early-Exit Sweep (remedy_pack3_depth_sweep_v2.json) */
  depthSweep3Seed: {
    "9B": {
      points: [
        { depth: "L8",  layers: 8,  ms: 11.02, hz: 90.8, tau030: { f1: 57.53, std: 1.59, vis: 22.0, fpr: 2.14 }, tau050: { f1: 51.97, std: 0.59, vis: 12.0, fpr: 1.02 }, tau070: { f1: 41.35, std: 2.09, vis: 9.33,  fpr: 0.52 } },
        { depth: "L12", layers: 12, ms: 16.93, hz: 59.1, tau030: { f1: 68.45, std: 1.28, vis: 36.0, fpr: 1.83 }, tau050: { f1: 63.06, std: 0.29, vis: 20.0, fpr: 1.08 }, tau070: { f1: 58.11, std: 1.09, vis: 14.0,  fpr: 0.59 } },
        { depth: "L16", layers: 16, ms: 22.20, hz: 45.0, tau030: { f1: 76.28, std: 0.24, vis: 50.0, fpr: 1.45 }, tau050: { f1: 78.19, std: 0.31, vis: 42.67, fpr: 0.53 }, tau070: { f1: 75.80, std: 0.69, vis: 38.0, fpr: 0.34 } },
        { depth: "L20", layers: 20, ms: 27.41, hz: 36.5, chosen: true, tau030: { f1: 78.82, std: 1.10, vis: 55.33, fpr: 1.45 }, tau050: { f1: 80.56, std: 0.63, vis: 49.33, fpr: 0.68 }, tau070: { f1: 81.81, std: 0.95, vis: 46.0, fpr: 0.22 } },
        { depth: "L24", layers: 24, ms: 32.77, hz: 30.5, tau030: { f1: 79.03, std: 0.57, vis: 54.67, fpr: 1.36 }, tau050: { f1: 81.53, std: 1.20, vis: 50.67, fpr: 0.59 }, tau070: { f1: 81.81, std: 1.01, vis: 47.33, fpr: 0.31 } },
        { depth: "L32", layers: 32, ms: 44.25, hz: 22.6, full: true, tau030: { f1: 78.42, std: 0.63, vis: 52.0, fpr: 1.30 }, tau050: { f1: 81.77, std: 0.23, vis: 50.0, fpr: 0.49 }, tau070: { f1: 81.56, std: 0.92, vis: 46.67, fpr: 0.31 } }
      ],
      native: { depth: "L20", ms: 27.41, hz: 36.5, tau030: { f1: 73.24, vis: 70.0, fpr: 3.90 }, tau050: { f1: 78.69, vis: 58.0, fpr: 1.67 }, tau070: { f1: 83.95, vis: 50.0, fpr: 0.09 } }
    },
    "27B": {
      points: [
        { depth: "L16", layers: 16, ms: 21.86, hz: 45.8, tau030: { f1: 66.54, std: 0.48, vis: 30.0, fpr: 1.46 }, tau050: { f1: 67.68, std: 1.25, vis: 22.67, fpr: 0.68 }, tau070: { f1: 58.94, std: 0.68, vis: 11.33, fpr: 0.40 } },
        { depth: "L24", layers: 24, ms: 32.90, hz: 30.4, tau030: { f1: 70.64, std: 1.48, vis: 34.67, fpr: 1.21 }, tau050: { f1: 68.83, std: 1.52, vis: 21.33, fpr: 0.68 }, tau070: { f1: 64.50, std: 0.23, vis: 12.67, fpr: 0.40 } },
        { depth: "L32", layers: 32, ms: 44.42, hz: 22.5, chosen: true, tau030: { f1: 78.64, std: 0.33, vis: 52.67, fpr: 1.30 }, tau050: { f1: 78.54, std: 0.20, vis: 45.33, fpr: 0.65 }, tau070: { f1: 76.43, std: 1.04, vis: 36.0, fpr: 0.37 } },
        { depth: "L40", layers: 40, ms: 56.36, hz: 17.7, tau030: { f1: 79.61, std: 0.29, vis: 50.67, fpr: 0.96 }, tau050: { f1: 80.33, std: 0.23, vis: 46.0, fpr: 0.49 }, tau070: { f1: 75.85, std: 0.52, vis: 35.33, fpr: 0.43 } },
        { depth: "L48", layers: 48, ms: 64.93, hz: 15.4, tau030: { f1: 79.23, std: 0.95, vis: 50.0, fpr: 0.99 }, tau050: { f1: 79.83, std: 1.15, vis: 43.33, fpr: 0.40 }, tau070: { f1: 74.30, std: 0.38, vis: 30.67, fpr: 0.37 } },
        { depth: "L64", layers: 64, ms: 94.44, hz: 10.6, full: true, tau030: { f1: 74.96, std: 0.51, vis: 48.67, fpr: 1.80 }, tau050: { f1: 74.64, std: 0.96, vis: 36.67, fpr: 0.78 }, tau070: { f1: 73.05, std: 0.59, vis: 28.0, fpr: 0.40 } }
      ],
      native: { depth: "L32", ms: 44.42, hz: 22.5, tau030: { f1: 74.07, vis: 74.0, fpr: 4.00 }, tau050: { f1: 83.04, vis: 56.0, fpr: 0.65 }, tau070: { f1: 83.02, vis: 46.0, fpr: 0.00 } }
    }
  },

  /* 7. Upward Latent Looping Controlled Ablation (trackD_clean_teacher_loop_27b.json + Table loop_ablation) */
  upwardLoopAblation: [
    {
      id: "cot",
      shortLabel: "1. Explicit <think>",
      title: "Explicit <think> Chain-of-Thought",
      passes: [{ k: "K=1", ast: 14.6, ppl: "—" }],
      deltaText: "72.2 s / task",
      verdict: "Truncates severely under real-time token budgets (72.2 s/task).",
      tone: "act"
    },
    {
      id: "unaligned",
      shortLabel: "2. Unaligned Loop",
      title: "Unaligned Loop (KV Mismatch)",
      passes: [
        { k: "K=1", ast: 80.2, ppl: "1.60" },
        { k: "K=2", ast: 64.6, ppl: "1.59" },
        { k: "K=3", ast: 74.0, ppl: "1.58" }
      ],
      deltaText: "-15.6 / -6.2 pp",
      verdict: "Teacher-forcing PPL drops monotonically even while autoregressive rollout AST collapses -15.6 pp at K=2.",
      tone: "act"
    },
    {
      id: "shared_nokl",
      shortLabel: "3. Shared-KV (No KL)",
      title: "Exact 1x Shared-KV (No KL)",
      passes: [
        { k: "K=1", ast: 82.3, ppl: "1.59" },
        { k: "K=2", ast: 75.0, ppl: "1.58" },
        { k: "K=3", ast: 68.8, ppl: "1.58" }
      ],
      deltaText: "-7.3 / -13.5 pp",
      verdict: "Fixing KV alignment without trajectory distillation still degrades monotonically with extra passes.",
      tone: "muted"
    },
    {
      id: "noisy_kl",
      shortLabel: "4. Noisy KL (FP32)",
      title: "Shared-KV + Noisy KL (FP32 Gates)",
      passes: [
        { k: "K=1", ast: 72.9, ppl: "1.55" },
        { k: "K=2", ast: 76.0, ppl: "1.54" },
        { k: "K=3", ast: 77.1, ppl: "1.54" }
      ],
      deltaText: "+3.1 / +4.2 pp",
      verdict: "FP32 zero-init gates restore monotonic K=1→2→3 scaling, but noisy 14.6%-AST teacher traces tax K=1 by -10.4 pp.",
      tone: "obs"
    },
    {
      id: "clean_kl",
      shortLabel: "5. Clean-Teacher KL",
      title: "Clean-Teacher 100%-AST KL (256/289 Accepted)",
      passes: [
        { k: "K=1", ast: 82.29, som: 81.25, ppl: "1.588" },
        { k: "K=2", ast: 84.38, som: 83.33, ppl: "1.588" },
        { k: "K=3", ast: 80.21, som: 79.17, ppl: "1.589" }
      ],
      deltaText: "+2.09 / -2.08 pp",
      verdict: "Eliminates teacher tax and peaks at K=2 (84.38% AST, +2.09 pp internal / +3.88 pp vs 80.5% base), then reverses at K=3 (80.21%). Narrowly misses +4.0 pp promotion bar → K=1 remains default.",
      tone: "reason",
      highlight: true
    }
  ],

  /* 8. Single-GPU Precision Audit (Table 3 pareto_real — T=0.6 audit + rp=1.00/1.05 ablation) */
  precisionPareto: [
    {
      model: "9B BF16 (Native)", vram: 17.63, hz: 34.5, ms: 29.02, decodeMs: 35.50,
      t06:   { ast: 82.3, trunc: 15.6, calls: "10.72", somAgree: "Ref.",  bestCalls: true },
      rp100: { ast: 83.33, som: 84.38, trunc: 15.62, avgTok: 462.0 },
      rp105: { ast: 92.71, som: 92.71, trunc: 7.29,  avgTok: 409.5 }
    },
    {
      model: "9B W4-NF4 (g64)", vram: 7.96, hz: 30.2, ms: 33.12, decodeMs: 38.88,
      t06:   { ast: 96.9, trunc: 2.1, calls: "7.03", somAgree: "35.5%" },
      rp100: { ast: 92.71, som: 92.71, trunc: 7.29, avgTok: 257.5 },
      rp105: { ast: 98.96, som: 97.92, trunc: 1.04, avgTok: 206.4 }
    },
    {
      model: "27B BF16 (Native)", vram: 51.06, hz: 21.4, ms: 46.67, decodeMs: 67.03,
      t06:   { ast: 90.6, trunc: 9.4, calls: "9.00", somAgree: "Ref." },
      rp100: { ast: 89.58, som: 88.54, trunc: 10.42, avgTok: 358.8 },
      rp105: { ast: 91.67, som: 90.62, trunc: 8.33,  avgTok: 342.6 }
    },
    {
      model: "27B W4-NF4 (g64)", vram: 17.28, hz: 21.6, ms: 46.37, decodeMs: 67.99,
      t06:   { ast: 99.0, trunc: 1.0, calls: "6.21", somAgree: "41.9%" },
      rp100: { ast: 97.92, som: 97.92, trunc: 2.08, avgTok: 195.5 },
      rp105: { ast: 100.0, som: 98.96, trunc: 0.00, avgTok: 155.9 }
    }
  ],

  /* 9. Community Takeaways (synced to latest Overleaf metrics) */
  communityTakeaways: [
    {
      id: "omni",
      tab: "Omni-Modal LLMs",
      headline: "Anchor new modalities to the frozen vocabulary manifold before touching Layer 0.",
      body: "Freezing the base VLM is not enough if incoming continuous features sit at a 50.9× lower RMS scale than visual tokens: Layer-0 RMSNorm amplifies gradients 17.7× and destabilizes 48 downstream recurrent layers. Pairing CTC soft-lexical projections with RMS-matched acoustic residuals, soft non-blank retention, and token-gated LoRA yields 0.000000 non-audio drift while outperforming Whisper-large-v3-turbo, Qwen3-ASR-1.7B, and Qwen3-Omni-30B-A3B by +13.7 to +76.2 pp on 10 dB English robot control.",
      stats: [
        { k: "L0 Grad Reduction", v: "16.8× (775.9 → 46.3)" },
        { k: "Non-Audio Drift", v: "0.000000 exact" },
        { k: "10 dB EN Win vs Cascades", v: "+13.7 to +27.5 pp" }
      ]
    },
    {
      id: "robotics",
      tab: "Embodied Robotics",
      headline: "One hybrid backbone replaces fragile multi-GPU fast/slow pipelines.",
      body: "Multi-model pipelines split memory across processes and introduce 500 ms blind gaps and 1.2–5.3 s cold-prefill stalls. Running Fast Exit at 21–39 Hz with Spatial Top-8 patch deltas catches sudden events zero-shot, matches 2-GPU LiveRUA-27B sudden-shift SR (41.7%) on one RTX 5090 via mixed-precision W8/W4 with 100% verbal recall across 264 LIBERO-Live Unseen-8 episodes, lifts RUABench Dyn-17 score at 10 Hz with 0/33,336 FP, and completes 6 uncut 1.0× real-robot tasks on one RTX 5090.",
      stats: [
        { k: "Live Single-GPU Rate", v: "30–38 Hz (RTX 5090)" },
        { k: "LIBERO Unseen-8 (264 ep)", v: "41.7% shift · 100% verbal" },
        { k: "RoboDojo-42 Zero-Shot", v: "100% Interrupt, 0% FPR" }
      ]
    },
    {
      id: "systems",
      tab: "Inference Systems",
      headline: "Early exit without asynchronous KV backfill silently corrupts upper-layer attention.",
      body: "Exiting early on routine tokens leaves missing upper-layer KV slots ('KV holes') that drop multi-turn recall to 0.0%. Lazy KV Backfill preserves DeltaNet states and fills upper layers during idle slack on a second CUDA stream (0.01–0.05 ms barrier wait), accelerating 8,192-token escalation by 3.81× (9B) and 5.75× (27B) while Tiered-KV holds 27B state flat at 227.75 MB (21.8× total / 60.2× KV at 600f).",
      stats: [
        { k: "8K Escalation Speedup", v: "3.81× (9B) / 5.75× (27B)" },
        { k: "600f Compression (27B)", v: "21.8× total / 60.2× KV" },
        { k: "Dynamic Depth Rule", v: "Exit down, keep K=1" }
      ]
    },
    {
      id: "speech",
      tab: "Speech & Audio",
      headline: "Decouple acoustic wakeup from generation—and roll back unspoken KV tokens on interruption.",
      body: "Because text decoding outpaces physical TTS playback, interrupting mid-sentence leaves unspoken tokens inside the KV cache and causes 87.5%–100.0% dialogue hallucination. Probing 0.5 s chunks in 8.43–8.46 ms (4.3× faster than Whisper-large-v3-turbo and 8.2× faster than Qwen3-ASR-1.7B, with 92.9–166.4 ms concurrent interrupt-to-first-token) and truncating KV back to t_spoken with <interrupted/> cuts hallucination to 0.0%.",
      stats: [
        { k: "Audio Wakeup Gate", v: "8.46 / 8.43 ms (4.3–8.2×)" },
        { k: "Concurrent TTFT (H20F)", v: "92.9 / 166.4 ms" },
        { k: "Post-Interrupt Halluc.", v: "87.5–100% → 0.0%" }
      ]
    }
  ]
};
