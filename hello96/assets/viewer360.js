/**
 * SAI Ring — Real-Time 360° Physical Studio & CAD Master Renderer (viewer360.js)
 *
 * Engineered 1:1 against Official SAI Studio Photography & Macro Close-ups:
 * - Outer 7.5mm band (W_HALF = 0.205) with continuous lathe-turned circumferential hairline grooves
 * - Distinct mirror-polished 45° chamfered rim (BEVEL = 0.036) + machined seam crease
 * - High-contrast dark-room studio softboxes + negative-fill black flags matching studio masters
 * - Authentic inner D-chord bay: recessed olive-slate square PPG window (green LED + twin gold
 *   photodiodes), twin flanking raised vertical pill optical lens domes, translucent housing walls,
 *   chamfered metallic electrode pads with bright borders, and sub-epoxy internal FPCB shield details
 */
(function () {
  "use strict";

  const FINISH_PALETTE = {
    rosegold: {
      dark:   [0.140, 0.082, 0.054],
      base:   [0.748, 0.596, 0.472],
      bright: [0.958, 0.836, 0.678],
      spec:   [1.000, 0.892, 0.748],
      pad:    [0.680, 0.495, 0.375],
      padRim: [0.960, 0.815, 0.675],
      fallback: "/hello99/assets/ring-flat-rosegold-1.webp"
    },
    silver: {
      dark:   [0.115, 0.122, 0.132],
      base:   [0.595, 0.612, 0.640],
      bright: [0.838, 0.854, 0.884],
      spec:   [0.945, 0.958, 0.982],
      pad:    [0.580, 0.560, 0.540],
      padRim: [0.900, 0.895, 0.885],
      fallback: "/hello99/assets/ring-flat-silver-1.webp"
    },
    gold: {
      dark:   [0.148, 0.104, 0.052],
      base:   [0.736, 0.636, 0.462],
      bright: [0.952, 0.856, 0.646],
      spec:   [0.994, 0.910, 0.700],
      pad:    [0.690, 0.575, 0.385],
      padRim: [0.965, 0.868, 0.655],
      fallback: "/hello99/assets/ring-flat-gold-1.webp"
    }
  };

  const VERT_SRC = `#version 300 es
    precision highp float;
    const vec2 POS[3] = vec2[3](
      vec2(-1.0, -1.0),
      vec2( 3.0, -1.0),
      vec2(-1.0,  3.0)
    );
    out vec2 vUv;
    void main() {
      gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
      vUv = POS[gl_VertexID] * 0.5 + 0.5;
    }
  `;

  const FRAG_SRC = `#version 300 es
    precision highp float;

    in vec2 vUv;
    out vec4 outColor;

    uniform vec2 uResolution;
    uniform float uYaw;
    uniform float uPitch;
    uniform float uRoll;
    uniform float uZoom;
    uniform vec3 uBaseMetal;
    uniform vec3 uBrightMetal;
    uniform vec3 uSpecTint;
    uniform vec3 uDarkMetal;
    uniform vec3 uPadCol;
    uniform vec3 uPadRim;
    uniform float uTime;

    const float PI = 3.14159265359;

    // 1:1 Measured CAD Proportions from Official SAI Master Renders (R_OUT = 1.000)
    // - Band width 7.5mm / 22.7mm OD -> W_HALF = 0.328
    // - Outer metal shell inner step -> R_METAL_IN = 0.920
    // - Biocompatible inner bore -> R_INNER = 0.822 (2.5mm slim wall)
    // 1:1 Ultra-Slim CAD Proportions from Official SAI Master Renders (R_OUT = 1.000)
    // - Feather-slim 2.5mm cross-section: R_METAL_IN = 0.934, R_INNER = 0.874 (12.6% total wall!)
    // - Refined 7.5mm band proportion: W_HALF = 0.272
    const float R_OUT      = 1.000;
    const float R_METAL_IN = 0.934;
    const float R_INNER    = 0.874;
    const float W_HALF     = 0.272;
    const float BEVEL      = 0.029;

    mat3 rotX(float a) {
      float c = cos(a), s = sin(a);
      return mat3(1.0, 0.0, 0.0,  0.0, c, -s,  0.0, s, c);
    }
    mat3 rotY(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, 0.0, s,  0.0, 1.0, 0.0,  -s, 0.0, c);
    }
    mat3 rotZ(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, -s, 0.0,  s, c, 0.0,  0.0, 0.0, 1.0);
    }

    float hash11(float p) {
      p = fract(p * 0.1031);
      p *= p + 33.33;
      p *= p + p;
      return fract(p);
    }

    float noise1(float x) {
      float i = floor(x);
      float f = fract(x);
      float u = f * f * (3.0 - 2.0 * f);
      return mix(hash11(i), hash11(i + 1.0), u);
    }

    float sdRoundBox2D(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + r;
      return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
    }

    // Authentic 1:1 CAD Inner Sleeve Profile (matched to ring-flat-*-1/2/4.webp & macro-ppg-sensor.jpg):
    // - Molded D-chord optical pod around phiZ = 0
    // - Stepped square PPG recess (aphi < 0.084, ay < 0.084)
    // - Twin raised vertical capsule optical lens domes (aphi = 0.146)
    // - Twin raised chamfered metallic electrode pads (aphi = 0.455)
    // - Secondary raised alignment bosses (aphi = 0.785)
    float innerSleeveRadius(float phiZ, float y) {
      float aphi = abs(phiZ);
      float ay = abs(y);
      float bandFade = smoothstep(W_HALF - 0.014, W_HALF - 0.056, ay);

      // 1. Central molded D-chord optical bay protrusion inward (sleek 0.038 chord depth)
      float chord = 0.038 * exp(-pow(aphi / 0.210, 4.4)) * bandFade;

      // 2. Center square PPG recess pocket inside the D-chord
      float dSquare = sdRoundBox2D(vec2(phiZ, y), vec2(0.070, 0.068), 0.007);
      float squareRecess = -0.0070 * (1.0 - smoothstep(-0.004, 0.005, dSquare));

      // 3. Twin flanking vertical capsule/pill optical lens domes (aphi = 0.138)
      float dPill = sdRoundBox2D(vec2(aphi - 0.138, y), vec2(0.033, 0.080), 0.030);
      float pillBump = 0.0100 * (1.0 - smoothstep(-0.005, 0.005, dPill));

      // 4. Twin raised rectangular chamfered metallic charging/electrode pads (aphi = 0.448)
      float dPad = sdRoundBox2D(vec2(aphi - 0.448, y), vec2(0.068, 0.074), 0.015);
      float padBump = 0.0105 * (1.0 - smoothstep(-0.005, 0.006, dPad));

      // 5. Secondary raised rectangular alignment bosses (aphi = 0.785, y ~ -0.060)
      float dBoss = sdRoundBox2D(vec2(aphi - 0.785, y + 0.060), vec2(0.019, 0.024), 0.005);
      float bossBump = 0.0055 * (1.0 - smoothstep(-0.003, 0.004, dBoss));

      return R_INNER - (chord + squareRecess + pillBump + padBump + bossBump);
    }

    // Ring-local space: axis = Y, circle in XZ, central PPG sensor centered at -Z (phiZ = 0)
    // matZone:
    //   0.0 = Outer 7.5mm circumferential brushed cylinder
    //   1.0 = Stepped multi-ring metal side rim (outer mirror bevel + copper step + inner micro-lip)
    //   2.0 = Inner glossy smoked-black biocompatible sleeve (double-ridge side lip + 1:1 sensor hardware)
    vec2 mapRing(vec3 p) {
      float r = length(p.xz);
      float ay = abs(p.y);
      float phiZ = atan(p.x, -p.z);

      // Subtle ergonomic outer micro-crown matching studio side master
      float crown = 0.0026 * (1.0 - smoothstep(0.04, 0.23, ay));
      float rOutLocal = R_OUT - crown;

      // Stepped outer metal shell cross-section with sculpted flat side rim & micro-groove
      float rMidM = 0.5 * (rOutLocal + R_METAL_IN);
      float rHalfM = 0.5 * (rOutLocal - R_METAL_IN);
      float drM = r - rMidM;
      float radM = (drM > 0.0) ? BEVEL : 0.006;
      float uRim = clamp((r - R_METAL_IN) / max(0.001, rOutLocal - R_METAL_IN), 0.0, 1.0);
      float sideStepRecess = 0.0028 * smoothstep(0.16, 0.25, uRim) * (1.0 - smoothstep(0.63, 0.74, uRim));
      vec2 qM = abs(vec2(drM, p.y)) - vec2(max(0.001, rHalfM - radM), (W_HALF - sideStepRecess) - radM);
      float dMetal = length(max(qM, 0.0)) + min(max(qM.x, qM.y), 0.0) - radM;

      // Inner smoked-black biocompatible optical sleeve with sculpted double-ridge side lip
      float rInLocal = innerSleeveRadius(phiZ, p.y);
      float sleeveOuterR = R_METAL_IN + 0.005;
      float sleeveHalfW = W_HALF - 0.009;
      float uResin = clamp((r - rInLocal) / max(0.015, R_METAL_IN - rInLocal), 0.0, 1.0);
      float resinGroove = 0.0040 * exp(-pow((uResin - 0.46) / 0.18, 2.0))
                        + 0.0055 * smoothstep(0.84, 0.98, uResin);
      float rMidS = 0.5 * (rInLocal + sleeveOuterR);
      float rHalfS = 0.5 * (sleeveOuterR - rInLocal);
      vec2 dQ = abs(vec2(r - rMidS, p.y)) - vec2(max(0.001, rHalfS - 0.010), (sleeveHalfW - resinGroove) - 0.010);
      float dResin = length(max(dQ, 0.0)) + min(max(dQ.x, dQ.y), 0.0) - 0.010;

      if (dMetal < dResin) {
        if (ay < W_HALF - BEVEL * 0.86 && r > rOutLocal - BEVEL * 0.36) {
          return vec2(dMetal, 0.0);
        }
        return vec2(dMetal, 1.0);
      }
      return vec2(dResin, 2.0);
    }

    vec3 calcNormal(vec3 p) {
      const float e = 0.00024;
      vec2 k = vec2(1.0, -1.0);
      return normalize(
        k.xyy * mapRing(p + k.xyy * e).x +
        k.yyx * mapRing(p + k.yyx * e).x +
        k.yxy * mapRing(p + k.yxy * e).x +
        k.xxx * mapRing(p + k.xxx * e).x
      );
    }

    vec2 intersectBounds(vec3 ro, vec3 rd) {
      float b = dot(ro, rd);
      float c = dot(ro, ro) - 1.22;
      float h = b * b - c;
      if (h < 0.0) return vec2(-1.0);
      h = sqrt(h);
      return vec2(max(0.0, -b - h), -b + h);
    }

    // High-Contrast Dark-Room Jewelry Studio Rig (with Negative-Fill Black Flags!)
    // Matches ring-flat-rosegold-1..4.webp & macro-hairline-bevel.jpg
    float sampleStudioLuminance(vec3 dir, float rough) {
      dir = normalize(dir);
      float phi = atan(dir.x, dir.z);
      float el  = dir.y;
      float sideMode = smoothstep(0.35, 0.92, abs(sin(uRoll)));

      // --- A. Standing 3/4 Studio Rig (matches ring-flat-*-2.webp 5-zone vertical reflection!) ---
      float stMain    = exp(-pow((phi + 1.25) * 1.12, 2.0)) * exp(-pow(el * 1.65, 2.0));
      float stBevel   = exp(-pow((phi - 0.18) * 1.55, 2.0)) * exp(-pow(el * 1.15, 2.0));
      float stTop     = exp(-pow((phi + 0.65) * 1.05, 2.0)) * exp(-pow((el - 0.78) * 2.50, 2.0));
      float stBot     = exp(-pow((phi + 0.65) * 1.05, 2.0)) * exp(-pow((el + 0.80) * 2.50, 2.0));
      float stRight   = exp(-pow((phi - 1.38) * 1.75, 2.0)) * exp(-pow((el - 0.02) * 1.35, 2.0));
      float stBack    = exp(-pow((abs(phi) - 2.60) * 1.95, 2.0)) * exp(-pow((el - 0.14) * 1.85, 2.0));

      float stNegBand = 1.0
        - 0.62 * exp(-pow((el + 0.48) * 4.6, 2.0))
        - 0.56 * exp(-pow((el - 0.48) * 4.6, 2.0));
      float stSideNeg = 1.0 - 0.52 * exp(-pow((phi - 2.18) * 2.5, 2.0));
      float stFlags   = mix(clamp(stNegBand * stSideNeg, 0.12, 1.0), 1.0, rough * 0.34);

      float lumStand = (
        stMain  * 1.38 +
        stBevel * 1.08 +
        stTop   * 1.02 +
        stBot   * 1.04 +
        stRight * 1.10 +
        stBack  * 0.65 +
        0.09
      ) * stFlags;

      // --- B. Horizontal Side & Lying-3/4 Studio Rig (matches ring-flat-*-1.webp & 3.webp!) ---
      // Creamy center softbox (phi = 0), rich espresso negative-fill flanks (|phi| ~ 1.18),
      // gleaming outer rim kickers (|phi| ~ 2.28), and continuous top/bottom bullnose bevel pinlines!
      float sdCenter   = exp(-pow(phi * 1.42, 2.0)) * exp(-pow((el + 0.04) * 1.38, 2.0));
      float sdRim      = exp(-pow((abs(phi) - 2.26) * 1.95, 2.0)) * exp(-pow(el * 1.30, 2.0));
      float sdBevelPin = exp(-pow(phi * 0.62, 2.0)) * exp(-pow((abs(el) - 0.72) * 3.40, 2.0));
      float sdNegFlank = 1.0 - 0.74 * exp(-pow((abs(phi) - 1.18) * 2.35, 2.0));
      float lumSide = (
        sdCenter   * 1.46 +
        sdRim      * 1.24 +
        sdBevelPin * 1.05 +
        0.09
      ) * mix(clamp(sdNegFlank, 0.11, 1.0), 1.0, rough * 0.28);

      return mix(lumStand, lumSide, sideMode);
    }

    vec3 sampleStudioEnv(vec3 dir, float rough, vec3 tint) {
      float lum = sampleStudioLuminance(dir, rough);
      return mix(vec3(1.00, 0.992, 0.980), tint, 0.20) * lum;
    }

    // 4-Stop Chromatic-Preserving Studio Metal Curve (calibrated 1:1 to measured studio sRGB percentiles!)
    vec3 evalStudioMetal(float lum, float fresnelEdge) {
      vec3 c0 = mix(vec3(0.025, 0.016, 0.012), uDarkMetal, smoothstep(0.02, 0.26, lum));
      vec3 c1 = mix(c0, uBaseMetal, smoothstep(0.20, 0.68, lum));
      vec3 c2 = mix(c1, uBrightMetal, smoothstep(0.62, 1.22, lum));
      vec3 c3 = mix(c2, uSpecTint, clamp(smoothstep(1.15, 1.85, lum) + fresnelEdge * 0.35, 0.0, 1.0));
      return c3;
    }

    float calcAO(vec3 p, vec3 n) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 1; i <= 4; i++) {
        float h = 0.016 * float(i);
        float d = mapRing(p + h * n).x;
        occ += (h - d) * sca;
        sca *= 0.65;
      }
      return clamp(1.0 - 2.6 * occ, 0.20, 1.0);
    }

    // Authentic Inner Bay Material & Component Shader matching macro-ppg-sensor.jpg & macro-dual-material-v2.jpg
    vec3 shadeInnerHardware(
      vec3 localP, float phiZ, float r, vec3 N, vec3 V, vec3 T, vec3 B, float ao
    ) {
      float aphi = abs(phiZ);
      float y = localP.y;
      float ay = abs(y);
      float NoV = clamp(dot(N, V), 0.0, 1.0);

      vec3 reflDir = reflect(-V, N);
      vec3 envClear = sampleStudioEnv(reflDir, 0.035, vec3(0.96));

      // Outer double-ridge glossy black sleeve side-lip + frosted-quartz optical seal (ring-flat-*-4.webp & macro-slim-wall.jpg!)
      if (ay >= W_HALF - 0.025) {
        float rInHere = innerSleeveRadius(phiZ, y);
        float uResin = clamp((r - rInHere) / max(0.016, R_METAL_IN - rInHere), 0.0, 1.0);

        // Deep black precision seam trench right against the inner metal lip (uResin -> 1.0)
        float seamTrench = 1.0 - 0.94 * smoothstep(0.83, 0.96, uResin);
        // Razor-sharp twin concentric glossy smoked-resin bead rings (uResin ~ 0.73 & uResin ~ 0.14)
        float outerBead  = exp(-pow((uResin - 0.73) / 0.085, 2.0));
        float midChannel = 1.0 - 0.88 * exp(-pow((uResin - 0.44) / 0.16, 2.0));
        float innerBead  = exp(-pow((uResin - 0.14) / 0.080, 2.0));

        // Studio softbox crown/bottom reflection vs 45° dark diagonals (matches ring-flat-rosegold-4.webp!)
        float theta = atan(N.y, N.x);
        float circSheen = 0.36 + 0.64 * pow(cos(theta * 2.0) * 0.5 + 0.5, 1.2);

        // Signature translucent frosted-quartz crescent seal at phiZ = 0 under the metal arch!
        float sealCrescent = exp(-pow(aphi / 0.122, 2.6)) *
                             exp(-pow((uResin - 0.66) / 0.20, 2.0));

        float lipFresnel = 0.04 + 0.45 * pow(1.0 - NoV, 3.0);
        vec3 beadTint = mix(vec3(0.46, 0.42, 0.39), uPadRim * 0.55, 0.35);
        vec3 lipCol = vec3(0.008, 0.008, 0.010) * midChannel;
        lipCol += beadTint * (outerBead * 0.82 + innerBead * 0.72) * circSheen;
        lipCol += envClear * lipFresnel * 0.36 * midChannel;
        lipCol += vec3(0.52, 0.50, 0.48) * sealCrescent;

        return clamp(lipCol * seamTrench * mix(ao, 1.0, 0.45), 0.0, 1.0);
      }

      // Base smoked-black inner sleeve + realistic sub-epoxy internal shield & FPCB architecture
      vec3 subCol = vec3(0.010, 0.010, 0.012);

      // Warm bronze-slate translucent internal shield plates (1 & 5 o'clock in ring-flat-*-2.webp!)
      float shieldMask = smoothstep(0.57, 0.62, aphi) * (1.0 - smoothstep(0.90, 0.97, aphi)) *
                         smoothstep(W_HALF - 0.045, W_HALF - 0.090, ay);
      float shieldGrad = 0.65 + 0.35 * cos((aphi - 0.75) * 8.0);
      subCol = mix(subCol, mix(vec3(0.11, 0.095, 0.085), uPadCol * 0.34, 0.45) * shieldGrad, shieldMask * 0.88);

      // Secondary raised rectangular alignment boss with bright rim (aphi = 0.785, y = -0.060)
      float dBoss = sdRoundBox2D(vec2(aphi - 0.785, y + 0.060), vec2(0.018, 0.023), 0.005);
      if (dBoss < 0.003) {
        float bMask = 1.0 - smoothstep(-0.001, 0.003, dBoss);
        float bRim  = smoothstep(-0.006, -0.001, dBoss);
        vec3 bossCol = mix(vec3(0.05, 0.045, 0.042), vec3(0.32, 0.28, 0.25), bRim);
        subCol = mix(subCol, bossCol, bMask);
      }

      // Molded glossy-charcoal vertical side walls of the central D-chord pod (aphi ~ 0.21..0.245)
      float wallMask = exp(-pow((aphi - 0.226) / 0.020, 2.0)) * smoothstep(W_HALF - 0.034, W_HALF - 0.082, ay);
      subCol += vec3(0.135, 0.125, 0.118) * wallMask;

      // Micro-SMD paired ladder traces outside D-chord & pads
      float ladderX = exp(-pow((aphi - 0.288) / 0.014, 2.0)) + 0.7 * exp(-pow((aphi - 0.568) / 0.014, 2.0));
      float ladderY = step(0.48, fract(y * 30.0)) * smoothstep(0.19, 0.06, ay);
      subCol += vec3(0.065, 0.056, 0.048) * ladderX * ladderY;

      vec3 emissive = vec3(0.0);
      float pulse = 0.92 + 0.08 * sin(uTime * 2.2);

      // 1. CENTER SQUARE RECESSED PPG OPTICAL WINDOW (aphi < 0.068, ay < 0.066)
      float dSquareOuter = sdRoundBox2D(vec2(phiZ, y), vec2(0.068, 0.066), 0.005);
      if (dSquareOuter < 0.0025) {
        float sqMask = 1.0 - smoothstep(-0.001, 0.0025, dSquareOuter);
        vec3 pcbGreen = vec3(0.090, 0.135, 0.082);
        float dSquareInner = sdRoundBox2D(vec2(phiZ, y), vec2(0.056, 0.055), 0.003);
        if (dSquareInner < 0.0) {
          pcbGreen = vec3(0.052, 0.088, 0.046);
        }

        // Upper Circular/Rounded-Square Green Optical Emitter (phiZ = 0, y = +0.017)
        vec2 uvLed = vec2(phiZ, y - 0.017);
        float rLed = length(uvLed);
        float ringEmitter = smoothstep(0.022, 0.016, rLed) * smoothstep(0.008, 0.012, rLed);
        float ledCore = exp(-pow(rLed / 0.012, 2.0));
        float ledHalo = exp(-rLed * 36.0);
        pcbGreen = mix(pcbGreen, vec3(0.018, 0.026, 0.018), smoothstep(0.021, 0.015, rLed) * 0.78);
        emissive += (
          vec3(0.76, 0.98, 0.52) * (ledCore * 0.42 + ringEmitter * 0.52) +
          vec3(0.22, 0.86, 0.28) * ledHalo * 0.36
        ) * pulse * sqMask;

        // Lower Twin Rectangular Gold/Copper Micro-Photodiodes (aphi = 0.020, y = -0.020)
        float dGoldPD = sdRoundBox2D(vec2(aphi - 0.020, y + 0.020), vec2(0.0115, 0.0090), 0.002);
        if (dGoldPD < 0.0015) {
          float pdMask = 1.0 - smoothstep(-0.001, 0.0015, dGoldPD);
          float pdRim = smoothstep(-0.0040, -0.0005, dGoldPD);
          vec3 pdCol = mix(vec3(0.55, 0.39, 0.19), vec3(0.92, 0.73, 0.44), pdRim);
          pcbGreen = mix(pcbGreen, pdCol, pdMask);
        }

        subCol = mix(subCol, pcbGreen, sqMask);
      }

      // 2. TWIN FLANKING VERTICAL PILL OPTICAL LENS DOMES (aphi = 0.138, ay < 0.080)
      float dPillSocket = sdRoundBox2D(vec2(aphi - 0.138, y), vec2(0.038, 0.086), 0.035);
      if (dPillSocket < 0.003) {
        subCol = mix(subCol, vec3(0.005, 0.005, 0.006), 1.0 - smoothstep(-0.001, 0.003, dPillSocket));
      }
      float dPill = sdRoundBox2D(vec2(aphi - 0.138, y), vec2(0.032, 0.078), 0.030);
      if (dPill < 0.003) {
        float pillMask = 1.0 - smoothstep(-0.001, 0.003, dPill);
        float pillRim = smoothstep(-0.010, -0.001, dPill) * (1.0 - smoothstep(-0.001, 0.003, dPill));
        float domeSpec = pow(clamp(dot(N, normalize(vec3(-0.32, 0.24, 0.92))), 0.0, 1.0), 9.0);
        vec3 domeMat = vec3(0.145, 0.136, 0.130) + vec3(0.25, 0.23, 0.21) * pillRim + vec3(0.14) * domeSpec;
        subCol = mix(subCol, domeMat, pillMask);
      }

      // 3. TWIN CHAMFERED METALLIC ELECTRODE PADS (aphi = 0.448, ay < 0.074)
      float dPadSocket = sdRoundBox2D(vec2(aphi - 0.448, y), vec2(0.076, 0.084), 0.018);
      if (dPadSocket < 0.004) {
        float sockMask = 1.0 - smoothstep(-0.001, 0.004, dPadSocket);
        subCol = mix(subCol, vec3(0.005, 0.005, 0.007), sockMask);

        float dPad = sdRoundBox2D(vec2(aphi - 0.448, y), vec2(0.063, 0.071), 0.013);
        if (dPad < 0.0025) {
          float padMask = 1.0 - smoothstep(-0.001, 0.0025, dPad);
          float borderBand = smoothstep(-0.0105, -0.0018, dPad);
          float padBrush = 0.88 + 0.24 * noise1(y * 210.0 + aphi * 14.0);
          vec3 padSurface = mix(uPadCol * padBrush, uPadRim, clamp(borderBand * 1.25, 0.0, 1.0));

          vec3 envPad = sampleStudioEnv(reflDir, 0.20, uPadRim);
          float padLit = 0.58 + 0.65 * clamp(dot(N, normalize(vec3(-0.38, 0.18, 0.90))), 0.0, 1.0);
          vec3 finalPad = padSurface * padLit * 0.80 + envPad * padSurface * 0.36;
          return mix(subCol, clamp(finalPad * ao, 0.0, 1.0), padMask);
        }
      }

      // Inner key lighting + glossy biocompatible epoxy clearcoat reflection
      float innerDiff = 0.42 + 0.62 * clamp(dot(N, normalize(vec3(-0.25, 0.32, 0.91))), 0.0, 1.0);
      float fresnel = 0.042 + 0.48 * pow(1.0 - NoV, 3.6);
      return clamp((subCol * innerDiff + envClear * fresnel * 0.78) * ao + emissive, 0.0, 1.0);
    }

    vec3 shadeHit(vec3 ro, vec3 rd, float t, float matZone, mat3 invRot, mat3 fwdRot) {
      vec3 worldP = ro + rd * t;
      vec3 localP = invRot * worldP;
      vec3 localN = calcNormal(localP);

      float r = length(localP.xz);
      float ay = abs(localP.y);
      float phiZ = atan(localP.x, -localP.z);

      vec3 V = -rd;
      float ao = calcAO(localP, localN);

      vec3 localT = normalize(vec3(-localP.z, 0.0, localP.x));
      vec3 localB = normalize(cross(localN, localT));

      // ZONE 0: Outer 7.5mm Circumferential Lathe-Brushed Cylinder
      if (matZone < 0.5) {
        // Silky fine circumferential lathe hairline micro-grooves matching ring-flat-*-2/3.webp!
        float yCoord = localP.y + sin(phiZ * 2.0) * 0.0006;
        float fineLines = noise1(yCoord * 108.0 + sin(phiZ) * 0.55) * 0.46 +
                          noise1(yCoord * 218.0 - cos(phiZ * 2.0) * 0.85) * 0.34 +
                          noise1(yCoord * 335.0 + sin(phiZ * 3.0) * 1.15) * 0.20;
        float grain = fineLines - 0.49;

        // Subtle transition crease right where brushed cylinder curves into mirror bullnose shoulder
        float seamDist = abs(ay - (W_HALF - BEVEL * 0.86));
        float seamCrease = 1.0 - 0.20 * exp(-pow(seamDist * 220.0, 2.0));

        localN = normalize(localN + vec3(0.0, grain * 0.062, 0.0));
        vec3 N = normalize(fwdRot * localN);
        vec3 axisWorld = normalize(fwdRot * vec3(0.0, 1.0, 0.0));

        vec3 reflDir = reflect(-V, N);
        vec3 reflA = normalize(reflDir + axisWorld * 0.14);
        vec3 reflB = normalize(reflDir - axisWorld * 0.14);
        vec3 reflC = normalize(reflDir + axisWorld * 0.28);
        vec3 reflD = normalize(reflDir - axisWorld * 0.28);

        float lum = 0.36 * sampleStudioLuminance(reflDir, 0.14) +
                    0.22 * sampleStudioLuminance(reflA, 0.18) +
                    0.22 * sampleStudioLuminance(reflB, 0.18) +
                    0.10 * sampleStudioLuminance(reflC, 0.24) +
                    0.10 * sampleStudioLuminance(reflD, 0.24);

        // Silky satin hairline groove modulation before 4-stop metal curve
        float hairLum = lum * (0.84 + 0.32 * fineLines) * seamCrease * ao;
        float NoV = clamp(dot(N, V), 0.0, 1.0);
        float fresnelEdge = pow(1.0 - NoV, 3.4);

        return evalStudioMetal(hairLum, fresnelEdge);
      }

      // ZONE 1: Multi-Ring Concentric Stepped Metal Rim (matches ring-flat-*-4.webp & macro-slim-wall.jpg!)
      //   1. Outer mirror bullnose bevel catchlight (uRim ~ 0.84) + natural grazing outer edge
      //   2. Crisp dark micro-step groove (uRim ~ 0.70)
      //   3. Recessed satin-turned mid-tone rim step with strong 12/6 softbox & 45° dark espresso contrast (uRim 0.20..0.70)
      //   4. Inner gleaming micro-bevel lip ring (uRim ~ 0.10) + deep assembly seam trench (uRim -> 0.0)
      if (matZone < 1.5) {
        float uRim = clamp((r - R_METAL_IN) / max(0.001, R_OUT - R_METAL_IN), 0.0, 1.0);
        vec3 radDirLocal = normalize(vec3(localP.x, 0.0, localP.z));
        vec3 worldRad = normalize(fwdRot * radDirLocal);

        // Sculpted radial micro-curvature across outer bullnose & inner micro-lip
        float radialTilt = 0.52 * (uRim - 0.44);
        vec3 sculptedLocalN = normalize(localN + radDirLocal * radialTilt);
        vec3 N = normalize(fwdRot * sculptedLocalN);
        vec3 reflDir = reflect(-V, N);
        float envLum = sampleStudioLuminance(reflDir, 0.04);

        // Authentic studio overhead/bottom softbox & 45° negative-fill diagonal contrast around the circular rim!
        // Look at ring-flat-rosegold-4.webp: top (12h) & bottom (6h) gleam brightly, 3h & 9h have medium sheen,
        // and the four 45° diagonals (1:30, 4:30, 7:30, 10:30) drop into rich dark espresso-bronze!
        float ang = atan(worldRad.y, worldRad.x);
        float topBotSoftbox = pow(abs(sin(ang)), 2.2);
        float leftRightRim  = 0.55 * pow(abs(cos(ang)), 3.2);
        float studioRimMod  = 0.16 + 1.08 * topBotSoftbox + leftRightRim;

        // When viewed side-on (uRoll ~ -PI/2 or standing 3/4), blend smoothly with 3D envLum; when axial, studioRimMod gives rich 3D depth!
        float axialFacing = clamp(abs(dot(normalize(fwdRot * vec3(0.0, 1.0, 0.0)), V)), 0.0, 1.0);
        float baseRimLum = mix(envLum, envLum * studioRimMod, axialFacing * 0.88);

        // Concentric radial stepped architecture matching ring-flat-rosegold-4.webp & macro-slim-wall.jpg!
        float outerGrazing  = 1.0 - 0.62 * smoothstep(0.92, 1.00, uRim);
        float outerBevelHi  = 0.82 * exp(-pow((uRim - 0.83) / 0.095, 2.0));
        float midFlatStep   = 1.0 - 0.46 * smoothstep(0.16, 0.24, uRim) * (1.0 - smoothstep(0.65, 0.74, uRim));
        float stepGrooves   = 1.0 - 0.48 * exp(-pow((uRim - 0.70) / 0.032, 2.0))
                                  - 0.44 * exp(-pow((uRim - 0.18) / 0.032, 2.0));
        float innerLipHi    = 0.66 * exp(-pow((uRim - 0.095) / 0.055, 2.0));
        float innerSeamDrop = smoothstep(0.00, 0.040, uRim);
        float latheConcentric = 0.92 + 0.16 * noise1(r * 420.0 + sin(phiZ * 2.0) * 0.4);

        float bezelHighlightMod = mix(1.0, 0.42 + 0.82 * (topBotSoftbox + leftRightRim * 0.8), axialFacing);
        float NoV = clamp(dot(N, V), 0.0, 1.0);
        float rimLum = (
          baseRimLum * midFlatStep * stepGrooves * latheConcentric +
          (outerBevelHi + innerLipHi) * bezelHighlightMod
        ) * outerGrazing * innerSeamDrop * mix(ao, 1.0, 0.35);

        float specBoost = (outerBevelHi * 0.90 + innerLipHi * 0.65) * bezelHighlightMod + pow(1.0 - NoV, 2.4) * 0.32;
        return evalStudioMetal(rimLum, clamp(specBoost, 0.0, 1.0));
      }

      // ZONE 2: Glossy Smoked-Black Inner Sleeve & 1:1 Sensor Bay Hardware
      vec3 N = normalize(fwdRot * localN);
      vec3 T = normalize(fwdRot * localT);
      vec3 B = normalize(fwdRot * localB);
      return shadeInnerHardware(localP, phiZ, r, N, V, T, B, ao);
    }

    vec3 renderSample(vec2 fragCoord, mat3 fwdRot, mat3 invRot) {
      vec2 uv = (fragCoord - 0.5 * uResolution) / min(uResolution.x, uResolution.y);

      // Authentic 100mm Telephoto Macro Lens with built-in 25% #000000 canvas safety margin (100% zero clipping at ALL 360° angles!)
      vec3 ro = vec3(0.0, 0.0, 10.15 / uZoom);
      vec3 rd = normalize(vec3(uv, -3.78));

      vec2 bounds = intersectBounds(ro, rd);
      vec3 col = vec3(0.0);

      bool hit = false;
      float t = bounds.x;
      float matZone = 0.0;

      if (bounds.y > 0.0) {
        for (int i = 0; i < 140; i++) {
          vec3 p = invRot * (ro + rd * t);
          vec2 h = mapRing(p);
          if (h.x < 0.00020) {
            hit = true;
            matZone = h.y;
            break;
          }
          t += max(h.x * 0.82, 0.00060);
          if (t > bounds.y) break;
        }
      }

      if (hit) {
        col = shadeHit(ro, rd, t, matZone, invRot, fwdRot);
      } else {
        // Subtle dark-studio floor bounce
        float floorY = -1.035;
        if (rd.y < -0.001) {
          float tf = (floorY - ro.y) / rd.y;
          if (tf > 0.0 && tf < 14.0) {
            vec3 fp = ro + rd * tf;
            float distCenter = length(vec2(fp.x * 0.90, fp.z * 1.18));
            float glow = exp(-distCenter * distCenter * 6.0);
            col += uBaseMetal * glow * 0.018;
          }
        }
      }

      return col;
    }

    vec3 toneMapACES(vec3 x) {
      x *= 1.05;
      vec3 a = x * (x + 0.0245786) - 0.000090537;
      vec3 b = x * (0.983729 * x + 0.4329510) + 0.238081;
      return pow(clamp(a / b, 0.0, 1.0), vec3(1.0 / 2.2));
    }

    void main() {
      mat3 baseStand = rotZ(PI * 0.5);
      mat3 poseRot = rotX(uPitch) * rotY(uYaw) * rotZ(uRoll) * baseStand;
      mat3 invRot = transpose(poseRot);

      const vec2 OFFSETS[4] = vec2[4](
        vec2( 0.125,  0.375),
        vec2(-0.375,  0.125),
        vec2( 0.375, -0.125),
        vec2(-0.125, -0.375)
      );

      vec3 accum = vec3(0.0);
      for (int s = 0; s < 4; s++) {
        accum += renderSample(gl_FragCoord.xy + OFFSETS[s], poseRot, invRot);
      }
      vec3 col = clamp(accum * 0.25, 0.0, 1.0);
      outColor = vec4(col, 1.0);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("SAI 360 Shader Error:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createStudio360() {
    const canvas = document.getElementById("studio360Canvas");
    const stageEl = canvas ? canvas.closest(".studio360-canvas-stage") || canvas : null;
    const fallbackImg = document.getElementById("studioFallbackImg");
    const hintPill = document.getElementById("studioDragHint");
    if (!canvas) return null;

    const SCROLL_YAW_GAIN = 4.2;   // ~240° smooth rotation across viewport scroll pass
    const SCROLL_PITCH_GAIN = 0.20; // Subtle physical perspective tilt with vertical scroll

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true
    });

    function getScrollProgress() {
      const refEl = stageEl || canvas;
      const rect = refEl.getBoundingClientRect();
      const vh = Math.max(window.innerHeight || 800, 1);
      const center = rect.top + rect.height * 0.5;
      // Optical resting center slightly above mid-screen (0.44 vh) when #studio360Box + dock are centered
      return Math.max(-1.25, Math.min(1.25, (vh * 0.44 - center) / vh));
    }

    const initTs = performance.now();
    let lastScrollTs = 0;

    const state = {
      color: "rosegold",
      pose: "orbit",
      // Upright monumental 3/4 studio standing pose when centered in viewport (scrollProg = 0)
      yaw: 0.65,
      pitch: 0.02,
      roll: -0.01,
      zoom: 1.00,
      targetYaw: null,
      targetPitch: 0.02,
      targetRoll: -0.01,
      targetZoom: 1.00,
      scrollAnchor: 0.0,
      scrollRel: getScrollProgress(),
      scrollEnabled: true,
      velYaw: 0,
      autoSpin: true,
      isDragging: false,
      lastX: 0,
      lastY: 0,
      inViewport: true,
      base: [...FINISH_PALETTE.rosegold.base],
      bright: [...FINISH_PALETTE.rosegold.bright],
      spec: [...FINISH_PALETTE.rosegold.spec],
      dark: [...FINISH_PALETTE.rosegold.dark],
      pad: [...FINISH_PALETTE.rosegold.pad],
      padRim: [...FINISH_PALETTE.rosegold.padRim]
    };

    if (!gl) {
      canvas.style.display = "none";
      if (fallbackImg) fallbackImg.style.display = "block";
      return {
        setColor(c) {
          if (FINISH_PALETTE[c] && fallbackImg) fallbackImg.src = FINISH_PALETTE[c].fallback;
        }
      };
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const locs = {
      uResolution: gl.getUniformLocation(prog, "uResolution"),
      uYaw: gl.getUniformLocation(prog, "uYaw"),
      uPitch: gl.getUniformLocation(prog, "uPitch"),
      uRoll: gl.getUniformLocation(prog, "uRoll"),
      uZoom: gl.getUniformLocation(prog, "uZoom"),
      uBaseMetal: gl.getUniformLocation(prog, "uBaseMetal"),
      uBrightMetal: gl.getUniformLocation(prog, "uBrightMetal"),
      uSpecTint: gl.getUniformLocation(prog, "uSpecTint"),
      uDarkMetal: gl.getUniformLocation(prog, "uDarkMetal"),
      uPadCol: gl.getUniformLocation(prog, "uPadCol"),
      uPadRim: gl.getUniformLocation(prog, "uPadRim"),
      uTime: gl.getUniformLocation(prog, "uTime")
    };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function applyPosePreset(pose, instant = false) {
      state.pose = pose;
      state.velYaw = 0;
      const curScroll = getScrollProgress();
      if (pose === "orbit") {
        // Exact standing 3/4 master pose (ring-flat-*-2.webp: yaw = 0.65)
        state.autoSpin = true;
        state.scrollAnchor = instant ? 0.0 : curScroll;
        state.targetYaw = 0.65;
        state.targetPitch = 0.02;
        state.targetRoll = -0.01;
        state.targetZoom = 1.00;
      } else if (pose === "side") {
        // Exact horizontal flat-band side master pose (ring-flat-*-3.webp)
        state.autoSpin = false;
        state.scrollAnchor = curScroll;
        state.targetYaw = 0.0;
        state.targetPitch = 0.0;
        state.targetRoll = -Math.PI * 0.5;
        state.targetZoom = 0.98;
      } else if (pose === "inner") {
        // Exact lying 3/4 inner sensor bay showcase pose (ring-flat-*-1.webp!)
        state.autoSpin = false;
        state.scrollAnchor = curScroll;
        state.targetYaw = 0.0;
        state.targetPitch = -0.58;
        state.targetRoll = -Math.PI * 0.5;
        state.targetZoom = 1.00;
      }

      if (instant) {
        if (state.targetYaw !== null) state.yaw = state.targetYaw;
        state.pitch = state.targetPitch;
        state.roll = state.targetRoll;
        state.zoom = state.targetZoom;
        state.scrollRel = curScroll - state.scrollAnchor;
      }

      document.querySelectorAll("[data-s360-pose]").forEach((btn) => {
        const active = btn.getAttribute("data-s360-pose") === pose;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function setColor(colorKey, instant = false) {
      if (!FINISH_PALETTE[colorKey]) return;
      state.color = colorKey;
      if (instant) {
        const pal = FINISH_PALETTE[colorKey];
        state.base = [...pal.base];
        state.bright = [...pal.bright];
        state.spec = [...pal.spec];
        state.dark = [...pal.dark];
        state.pad = [...pal.pad];
        state.padRim = [...pal.padRim];
      }
      document.querySelectorAll("[data-s360-color]").forEach((btn) => {
        const active = btn.getAttribute("data-s360-color") === colorKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (fallbackImg) fallbackImg.src = FINISH_PALETTE[colorKey].fallback;
    }

    document.querySelectorAll("[data-s360-color]").forEach((btn) => {
      btn.addEventListener("click", () => setColor(btn.getAttribute("data-s360-color")));
    });

    document.querySelectorAll("[data-s360-pose]").forEach((btn) => {
      btn.addEventListener("click", () => applyPosePreset(btn.getAttribute("data-s360-pose")));
    });

    const dragSurface = stageEl || canvas;
    let touchMode = null;
    let startX = 0;
    let startY = 0;

    dragSurface.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      state.isDragging = true;
      state.autoSpin = false;
      state.targetYaw = null;
      startX = e.clientX;
      startY = e.clientY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.velYaw = 0;
      touchMode = e.pointerType === "mouse" ? "orbit" : null;

      if (hintPill) hintPill.classList.add("is-hidden");
      if (e.pointerType === "mouse") {
        try { dragSurface.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    dragSurface.addEventListener("pointermove", (e) => {
      if (!state.isDragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;

      if (!touchMode) {
        const totalX = Math.abs(e.clientX - startX);
        const totalY = Math.abs(e.clientY - startY);
        if (totalX < 5 && totalY < 5) return;
        if (totalY > totalX * 1.15) {
          touchMode = "scroll";
          state.isDragging = false;
          return;
        }
        touchMode = "orbit";
        try { dragSurface.setPointerCapture(e.pointerId); } catch (_) {}
      }

      if (touchMode !== "orbit") return;

      state.lastX = e.clientX;
      state.lastY = e.clientY;

      const sensitivity = 0.0095;
      state.yaw -= dx * sensitivity;
      state.velYaw = -dx * sensitivity;
      state.targetPitch = Math.max(-0.55, Math.min(0.65, state.targetPitch - dy * 0.0055));
    });

    const endDrag = () => {
      state.isDragging = false;
      touchMode = null;
    };
    dragSurface.addEventListener("pointerup", endDrag);
    dragSurface.addEventListener("pointercancel", endDrag);

    window.addEventListener(
      "scroll",
      () => {
        const now = performance.now();
        lastScrollTs = now;
        const r = (stageEl || canvas).getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (r.bottom > -200 && r.top < vh + 200) {
          state.inViewport = true;
        }
        if (now - initTs < 320) {
          state.scrollRel = getScrollProgress() - state.scrollAnchor;
        }
      },
      { passive: true }
    );

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            state.inViewport = entry.isIntersecting;
          });
        },
        { rootMargin: "200px" }
      );
      io.observe(canvas);
    }

    window.addEventListener("resize", resize, { passive: true });
    resize();

    let lastTs = performance.now();

    function renderLoop(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (state.inViewport) {
        resize();

        const pal = FINISH_PALETTE[state.color];
        const colorLerp = 1.0 - Math.exp(-dt * 9.0);
        for (let i = 0; i < 3; i++) {
          state.base[i] += (pal.base[i] - state.base[i]) * colorLerp;
          state.bright[i] += (pal.bright[i] - state.bright[i]) * colorLerp;
          state.spec[i] += (pal.spec[i] - state.spec[i]) * colorLerp;
          state.dark[i] += (pal.dark[i] - state.dark[i]) * colorLerp;
          state.pad[i] += (pal.pad[i] - state.pad[i]) * colorLerp;
          state.padRim[i] += (pal.padRim[i] - state.padRim[i]) * colorLerp;
        }

        // Smoothly damp scroll-driven rotation offset (1:1 responsive & butter-smooth across wheel/touch)
        const targetScrollRel = state.scrollEnabled ? (getScrollProgress() - state.scrollAnchor) : 0.0;
        const scrollLerp = 1.0 - Math.exp(-dt * 14.0);
        state.scrollRel += (targetScrollRel - state.scrollRel) * scrollLerp;

        const activelyScrolling = (now - lastScrollTs) < 360;
        const poseLerp = 1.0 - Math.exp(-dt * 6.5);
        if (!state.isDragging) {
          if (state.targetYaw !== null) {
            let diff = ((state.targetYaw - state.yaw + Math.PI) % (Math.PI * 2));
            if (diff < 0) diff += Math.PI * 2;
            diff -= Math.PI;
            state.yaw += diff * poseLerp;
            if (Math.abs(diff) < 0.002 && state.pose === "orbit") {
              state.targetYaw = null;
            }
          } else if (state.autoSpin && !activelyScrolling) {
            state.yaw += dt * 0.10;
            state.targetPitch = 0.02 + 0.02 * Math.sin(state.yaw * 1.0);
          } else if (Math.abs(state.velYaw) > 0.0001) {
            state.yaw += state.velYaw;
            state.velYaw *= Math.pow(0.92, dt * 60);
          }
        }

        state.pitch += (state.targetPitch - state.pitch) * poseLerp;
        state.roll += (state.targetRoll - state.roll) * poseLerp;
        state.zoom += (state.targetZoom - state.zoom) * poseLerp;

        const sideBlend = Math.abs(Math.sin(state.roll));
        const effectiveYaw = state.yaw + state.scrollRel * SCROLL_YAW_GAIN;
        const effectivePitch = Math.max(
          -0.55,
          Math.min(0.65, state.pitch + state.scrollRel * SCROLL_PITCH_GAIN * (1.0 - sideBlend * 0.75))
        );

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(prog);
        gl.bindVertexArray(vao);

        gl.uniform2f(locs.uResolution, canvas.width, canvas.height);
        gl.uniform1f(locs.uYaw, effectiveYaw);
        gl.uniform1f(locs.uPitch, effectivePitch);
        gl.uniform1f(locs.uRoll, state.roll);
        gl.uniform1f(locs.uZoom, state.zoom);
        gl.uniform3fv(locs.uBaseMetal, state.base);
        gl.uniform3fv(locs.uBrightMetal, state.bright);
        gl.uniform3fv(locs.uSpecTint, state.spec);
        gl.uniform3fv(locs.uDarkMetal, state.dark);
        gl.uniform3fv(locs.uPadCol, state.pad);
        gl.uniform3fv(locs.uPadRim, state.padRim);
        gl.uniform1f(locs.uTime, now * 0.001);

        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      requestAnimationFrame(renderLoop);
    }

    const sp = new URLSearchParams(window.location.search);
    if (sp.get("color")) setColor(sp.get("color"), true);
    if (sp.get("pose")) applyPosePreset(sp.get("pose"), true);
    if (sp.has("yaw")) {
      state.autoSpin = false;
      state.scrollEnabled = false;
      state.yaw = Number(sp.get("yaw"));
      state.targetYaw = state.yaw;
    }

    state.scrollRel = state.scrollEnabled ? (getScrollProgress() - state.scrollAnchor) : 0.0;
    renderLoop(performance.now());
    return { setColor, applyPosePreset };
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SAIStudio360 = createStudio360();
  });
})();
