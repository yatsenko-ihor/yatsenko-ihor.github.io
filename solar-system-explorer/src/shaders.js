// GLSL-шейдери. Усі враховують логарифмічний буфер глибини.

const LOG_V_PARS = '#include <common>\n#include <logdepthbuf_pars_vertex>';
const LOG_F_PARS = '#include <logdepthbuf_pars_fragment>';

const NOISE = /* glsl */`
  vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - 0.5;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    vec4 j = p - 49.0 * floor(p / 49.0);
    vec4 x_ = floor(j / 7.0);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = (x_ * 2.0 + 0.5) / 7.0 - 1.0;
    vec4 y = (y_ * 2.0 + 0.5) / 7.0 - 1.0;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = 1.79284291400159 - 0.85373472095314 * vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  float fbm(vec3 p){
    float a = 0.5, s = 0.0;
    for (int i = 0; i < 5; i++){ s += a * snoise(p); p *= 2.03; a *= 0.5; }
    return s;
  }
`;

export const surfaceVertex = /* glsl */`
  ${LOG_V_PARS}
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vW;
  varying vec3 vAxis;
  varying vec3 vLocal;
  void main(){
    vUv = uv;
    vLocal = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vAxis = normalize(mat3(modelMatrix) * vec3(0.0, 1.0, 0.0));
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }
`;

// Небо: піднімаємо тьмяну смугу галактики, але не даємо зорям перепалитися.
export const skyFragment = /* glsl */`
  ${LOG_F_PARS}
  uniform sampler2D map;
  uniform float gain;
  varying vec2 vUv;
  void main(){
    #include <logdepthbuf_fragment>
    vec3 c = texture2D(map, vUv).rgb;
    vec3 col = c * gain / (1.0 + c * (gain - 1.6));
    gl_FragColor = vec4(col * vec3(0.96, 0.98, 1.08), 1.0);
  }
`;

// Планети та супутники. Сонце стоїть у початку координат.
export const planetFragment = /* glsl */`
  ${LOG_F_PARS}
  uniform sampler2D map;
  uniform vec3 tint;
  uniform float bump;
  uniform vec2 texel;
  uniform vec3 atmoColor;
  uniform float atmoPower;
  #ifdef EARTH
    uniform sampler2D nightMap;
    uniform sampler2D specMap;
    uniform sampler2D normalMap2;
    uniform sampler2D cloudMap;
    uniform float cloudShift;
  #endif
  #ifdef RING_SHADOW
    uniform sampler2D ringMap;
    uniform vec3 ringCenter;
    uniform vec3 ringNormal;
    uniform float ringInner;
    uniform float ringOuter;
  #endif
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vW;
  varying vec3 vAxis;

  float lum(vec2 uv){ return dot(texture2D(map, uv).rgb, vec3(0.299, 0.587, 0.114)); }

  void main(){
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vN);
    vec3 L = normalize(-vW);
    vec3 V = normalize(cameraPosition - vW);
    vec3 T = cross(vAxis, N);
    T = length(T) > 0.001 ? normalize(T) : vec3(1.0, 0.0, 0.0);
    vec3 B = cross(N, T);
    float geo = dot(N, L);

    vec3 albedo = texture2D(map, vUv).rgb * tint;
    vec3 n = N;
    #ifdef EARTH
      vec3 tn = texture2D(normalMap2, vUv).xyz * 2.0 - 1.0;
      tn.xy *= 1.6;
      n = normalize(mat3(T, B, N) * tn);
    #else
      if (bump > 0.0) {
        float hx = lum(vUv + vec2(texel.x, 0.0)) - lum(vUv - vec2(texel.x, 0.0));
        float hy = lum(vUv + vec2(0.0, texel.y)) - lum(vUv - vec2(0.0, texel.y));
        n = normalize(N - (T * hx + B * hy) * bump * 2.2);
      }
    #endif

    float diff = max(dot(n, L), 0.0) * smoothstep(-0.08, 0.18, geo);
    vec3 col = albedo * (diff * 1.25 + 0.012);

    #ifdef EARTH
      // тіні хмар на поверхні
      float cShadow = texture2D(cloudMap, vUv + vec2(cloudShift + 0.0012, -0.0008)).r;
      col *= 1.0 - 0.45 * cShadow;
      // відблиск океану
      float water = texture2D(specMap, vUv).r;
      vec3 H = normalize(L + V);
      float spec = pow(max(dot(N, H), 0.0), 140.0) * water * smoothstep(0.0, 0.2, geo);
      col += vec3(1.0, 0.86, 0.62) * spec * 1.4 * (1.0 - cShadow);
      // нічні міста
      vec3 night = texture2D(nightMap, vUv).rgb;
      float dark = 1.0 - smoothstep(-0.15, 0.12, geo);
      col += pow(night, vec3(1.25)) * vec3(1.6, 1.25, 0.85) * dark * 1.7 * (1.0 - 0.7 * cShadow);
    #endif

    #ifdef RING_SHADOW
      float denom = dot(L, ringNormal);
      if (abs(denom) > 0.0001) {
        float t = dot(ringCenter - vW, ringNormal) / denom;
        if (t > 0.0) {
          float r = length(vW + L * t - ringCenter);
          if (r > ringInner && r < ringOuter) {
            float a = texture2D(ringMap, vec2((r - ringInner) / (ringOuter - ringInner), 0.5)).a;
            col *= 1.0 - 0.85 * a;
          }
        }
      }
    #endif

    // атмосферний серпанок біля краю диска
    if (atmoPower > 0.0) {
      float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
      float day = smoothstep(-0.2, 0.45, geo);
      vec3 haze = mix(vec3(1.0, 0.42, 0.18), atmoColor, smoothstep(-0.05, 0.35, geo));
      col = mix(col, haze * day * 1.25, clamp(rim * atmoPower * 0.85, 0.0, 0.92) * smoothstep(-0.25, 0.1, geo));
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const cloudFragment = /* glsl */`
  ${LOG_F_PARS}
  uniform sampler2D map;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vW;
  void main(){
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vN);
    vec3 L = normalize(-vW);
    float geo = dot(N, L);
    float c = texture2D(map, vUv).r;
    vec3 light = mix(vec3(1.0, 0.5, 0.25), vec3(1.0), smoothstep(0.0, 0.35, geo));
    vec3 col = light * (max(geo, 0.0) * 1.5 + 0.006);
    gl_FragColor = vec4(col, smoothstep(0.02, 0.95, c) * 0.93);
  }
`;

// Зовнішнє сяйво атмосфери: оболонка, видима зсередини (BackSide).
export const atmoFragment = /* glsl */`
  ${LOG_F_PARS}
  uniform vec3 color;
  uniform float power;
  uniform vec3 center;
  uniform float inner;
  uniform float outer;
  varying vec3 vW;
  void main(){
    #include <logdepthbuf_fragment>
    vec3 rd = normalize(vW - cameraPosition);
    vec3 oc = center - cameraPosition;
    float t = max(dot(oc, rd), 0.0);
    vec3 closest = cameraPosition + rd * t - center;
    float b = length(closest);
    float h = clamp((b - inner) / (outer - inner), 0.0, 1.0);
    float density = exp(-h * 3.8) * (1.0 - smoothstep(0.6, 1.0, h));
    vec3 n = closest / max(b, 0.0001);
    vec3 L = normalize(-center);
    float mu = dot(n, L);
    float day = smoothstep(-0.3, 0.35, mu);
    float forward = pow(max(dot(rd, L), 0.0), 12.0);
    vec3 c = mix(vec3(1.0, 0.38, 0.14), color, smoothstep(-0.05, 0.4, mu));
    float a = density * power * (day * 1.15 + forward * 0.6 * smoothstep(-0.35, 0.1, mu));
    gl_FragColor = vec4(c * a, 1.0);
  }
`;

export const sunFragment = /* glsl */`
  ${LOG_F_PARS}
  ${NOISE}
  uniform sampler2D map;
  uniform float time;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vW;
  varying vec3 vLocal;
  void main(){
    #include <logdepthbuf_fragment>
    vec3 p = normalize(vLocal);
    vec3 q = p * 3.0 + vec3(fbm(p * 4.0 + time * 0.03), fbm(p * 4.0 - time * 0.025), fbm(p * 4.0 + 7.3));
    float gran = fbm(p * 34.0 + q * 0.8 + time * 0.12);
    float flow = fbm(q * 2.2 + time * 0.045);
    float spots = smoothstep(0.42, 0.72, fbm(p * 2.3 + 11.0 + time * 0.008));
    vec3 tex = texture2D(map, vUv + vec2(flow, gran) * 0.006).rgb;
    float heat = clamp(0.52 + flow * 0.75 + gran * 0.55 + (dot(tex, vec3(0.33)) - 0.3) * 0.7, 0.0, 1.0);
    vec3 col = mix(vec3(0.3, 0.025, 0.0), vec3(0.95, 0.22, 0.008), smoothstep(0.12, 0.58, heat));
    col = mix(col, vec3(1.7, 0.82, 0.16), smoothstep(0.58, 1.0, heat));
    col *= 1.0 - spots * 0.78;
    vec3 V = normalize(cameraPosition - vW);
    float mu = max(dot(normalize(vN), V), 0.0);
    col *= 0.42 + 0.72 * pow(mu, 0.55);
    col += vec3(1.2, 0.3, 0.03) * pow(1.0 - mu, 3.0) * 1.2;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const coronaVertex = /* glsl */`
  ${LOG_V_PARS}
  varying vec2 vP;
  uniform float size;
  void main(){
    vP = position.xy * 2.0;
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * size;
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
  }
`;

export const coronaFragment = /* glsl */`
  ${LOG_F_PARS}
  ${NOISE}
  uniform float time;
  uniform float core;
  varying vec2 vP;
  void main(){
    #include <logdepthbuf_fragment>
    float r = length(vP);
    if (r > 1.0) discard;
    float d = max(r - core, 0.0) / (1.0 - core);
    vec2 dir = vP / max(r, 0.0001);
    float rays = fbm(vec3(dir * 3.2, d * 2.5 - time * 0.07));
    float fine = fbm(vec3(dir * 11.0, d * 5.0 - time * 0.16));
    float glow = exp(-d * 9.0) * 0.95 + exp(-d * 3.2) * 0.2;
    glow *= 1.0 + rays * 0.9 + fine * 0.45;
    glow *= 1.0 - smoothstep(0.55, 1.0, r);
    glow *= smoothstep(core * 0.86, core, r);
    vec3 col = mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.78, 0.42), exp(-d * 8.0));
    gl_FragColor = vec4(col * max(glow, 0.0) * 0.8, 1.0);
  }
`;

export const ringVertex = /* glsl */`
  ${LOG_V_PARS}
  varying vec3 vW;
  varying float vR;
  uniform float inner;
  uniform float outer;
  void main(){
    vR = (length(position.xy) - inner) / (outer - inner);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }
`;

export const ringFragment = /* glsl */`
  ${LOG_F_PARS}
  uniform sampler2D map;
  uniform float useMap;
  uniform float opacity;
  uniform vec3 center;
  uniform float planetRadius;
  uniform vec3 ringNormal;
  varying vec3 vW;
  varying float vR;
  float hash(float n){ return fract(sin(n) * 43758.5453); }
  void main(){
    #include <logdepthbuf_fragment>
    float u = clamp(vR, 0.0, 1.0);
    vec4 c;
    if (useMap > 0.5) {
      c = texture2D(map, vec2(u, 0.5));
    } else {
      float g = floor(u * 90.0);
      float a = step(0.78, hash(g)) * hash(g + 3.1) + step(0.93, u) * step(u, 0.98);
      c = vec4(0.45, 0.55, 0.6, clamp(a, 0.0, 1.0));
    }
    vec3 L = normalize(-vW);
    vec3 oc = center - vW;
    float t = dot(oc, L);
    float shadow = 1.0;
    if (t > 0.0) {
      float d = length(oc - L * t);
      shadow = mix(0.07, 1.0, smoothstep(planetRadius * 0.98, planetRadius * 1.02, d));
    }
    vec3 V = normalize(cameraPosition - vW);
    float sameSide = step(0.0, dot(V, ringNormal) * dot(L, ringNormal));
    float lit = mix(0.55, 1.35, sameSide) * (0.45 + 0.55 * sqrt(abs(dot(L, ringNormal))));
    float scatter = pow(max(dot(-V, L), 0.0), 8.0) * 0.8;
    gl_FragColor = vec4(c.rgb * (lit + scatter) * shadow * 1.15, c.a * opacity);
  }
`;
