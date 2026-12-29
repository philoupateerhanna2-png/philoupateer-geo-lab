/* ─────────────────────────────────────────────────────────────
   Specimen3D — a turnable specimen model per sample.

   One photo per sample cannot be turned into a real 3D scan, so each
   model is generated: a displaced sphere shaped by the rock's class,
   textured with a palette sampled from that sample's own photo.
   The photo itself stays available next to the model.
   ───────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  /* ── noise ─────────────────────────────────────────────── */
  function hash3(ix, iy, iz, seed) {
    var h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^
            Math.imul(iz, 1274126177) ^ Math.imul(seed, 2654435761);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function smooth(t) { return t * t * (3 - 2 * t); }

  function noise3(x, y, z, seed) {
    var x0 = Math.floor(x), y0 = Math.floor(y), z0 = Math.floor(z);
    var fx = smooth(x - x0), fy = smooth(y - y0), fz = smooth(z - z0);
    var c000 = hash3(x0, y0, z0, seed),     c100 = hash3(x0 + 1, y0, z0, seed);
    var c010 = hash3(x0, y0 + 1, z0, seed), c110 = hash3(x0 + 1, y0 + 1, z0, seed);
    var c001 = hash3(x0, y0, z0 + 1, seed), c101 = hash3(x0 + 1, y0, z0 + 1, seed);
    var c011 = hash3(x0, y0 + 1, z0 + 1, seed), c111 = hash3(x0 + 1, y0 + 1, z0 + 1, seed);
    var a = c000 + (c100 - c000) * fx, b = c010 + (c110 - c010) * fx;
    var c = c001 + (c101 - c001) * fx, d = c011 + (c111 - c011) * fx;
    var e = a + (b - a) * fy, f = c + (d - c) * fy;
    return e + (f - e) * fz;
  }

  function fbm3(x, y, z, oct, seed) {
    var v = 0, amp = 0.5, f = 1, norm = 0;
    for (var i = 0; i < oct; i++) {
      v += amp * noise3(x * f, y * f, z * f, seed + i * 101);
      norm += amp; amp *= 0.5; f *= 2.03;
    }
    return v / norm;
  }

  function noise2(x, y, seed) {
    var x0 = Math.floor(x), y0 = Math.floor(y);
    var fx = smooth(x - x0), fy = smooth(y - y0);
    var a = hash3(x0, y0, 0, seed),     b = hash3(x0 + 1, y0, 0, seed);
    var c = hash3(x0, y0 + 1, 0, seed), d = hash3(x0 + 1, y0 + 1, 0, seed);
    var u = a + (b - a) * fx, w = c + (d - c) * fx;
    return u + (w - u) * fy;
  }

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) % 100000;
  }

  /* ── geometry ──────────────────────────────────────────── */
  function smoothNormals(geo) {
    var pos = geo.attributes.position;
    var nrm = geo.attributes.normal;
    var map = new Map();
    var i, k, v;
    for (i = 0; i < pos.count; i++) {
      k = pos.getX(i).toFixed(3) + "," + pos.getY(i).toFixed(3) + "," + pos.getZ(i).toFixed(3);
      v = map.get(k);
      if (!v) { v = [0, 0, 0]; map.set(k, v); }
      v[0] += nrm.getX(i); v[1] += nrm.getY(i); v[2] += nrm.getZ(i);
    }
    for (i = 0; i < pos.count; i++) {
      k = pos.getX(i).toFixed(3) + "," + pos.getY(i).toFixed(3) + "," + pos.getZ(i).toFixed(3);
      v = map.get(k);
      var L = Math.hypot(v[0], v[1], v[2]) || 1;
      nrm.setXYZ(i, v[0] / L, v[1] / L, v[2] / L);
    }
    nrm.needsUpdate = true;
  }

  function buildGeometry(sample) {
    var m = sample.m || {};
    var shape = m.shape || "rock";
    var detail = m.detail != null ? m.detail : (shape === "rock" ? 4 : 2);
    var seed = hashStr(sample.id);

    var geo = new THREE.IcosahedronGeometry(1, detail);
    var pos = geo.attributes.position;
    var v = new THREE.Vector3();

    var amp = (m.amp != null ? m.amp : 0.22) * 0.72;
    var freq = m.freq != null ? m.freq : 2.4;
    var flatten = m.flatten != null ? m.flatten : 1;
    var bands = m.bands || 0;
    var pits = m.pits || 0;
    var grain = m.grain || 0;

    /* no rock is a sphere: give each specimen its own proportions */
    var sx = 1 + (hash3(11, 2, 3, seed) - 0.5) * 0.42;
    var sy = 0.84 + (hash3(4, 15, 6, seed) - 0.5) * 0.26;
    var sz = 1 + (hash3(7, 8, 19, seed) - 0.5) * 0.34;

    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).normalize();

      var a1 = (fbm3(v.x * freq, v.y * freq, v.z * freq, 4, seed) - 0.5) * 2;
      var a2 = (fbm3(v.x * freq * 2.6, v.y * freq * 2.6, v.z * freq * 2.6, 3, seed + 53) - 0.5) * 2;
      var d = a1 * 0.68 + a2 * 0.32;

      var rg = Math.abs(fbm3(v.x * freq * 1.5, v.y * freq * 1.5, v.z * freq * 1.5, 2, seed + 91) - 0.5) * 2;
      d -= rg * 0.42;

      if (bands) {
        d += bands * Math.sin(v.y * 9.0 + fbm3(v.x * 1.3, v.y * 1.3, v.z * 1.3, 2, seed + 7) * 3.2) * 0.6;
      }
      if (grain) {
        d += grain * (fbm3(v.x * 17, v.y * 17, v.z * 17, 2, seed + 31) - 0.5) * 0.5;
      }

      var r = 1 + d * amp * 0.72 * (shape === "rock" ? 1.28 : 1);

      if (pits) {
        var p = fbm3(v.x * 7.5, v.y * 7.5, v.z * 7.5, 3, seed + 17);
        if (p > 0.55) r -= pits * (p - 0.55) * 2.2;
      }

      pos.setXYZ(i, v.x * r, v.y * r * flatten, v.z * r);
    }

    var sxv = shape === "faceted" ? 1 : sx;
    var syv = shape === "faceted" ? 1 : sy * flatten;
    var szv = shape === "faceted" ? 1 : sz;
    for (var j = 0; j < pos.count; j++) {
      pos.setXYZ(j, pos.getX(j) * sxv, pos.getY(j) * syv, pos.getZ(j) * szv);
    }

    pos.needsUpdate = true;
    geo.computeVertexNormals();
    if (shape !== "faceted") smoothNormals(geo);
    planarUVs(geo);
    geo.computeBoundingSphere();
    return geo;
  }

  /* ── texture from the sample's own photo ───────────────── */
  var paletteCache = new Map();

  function loadImage(src) {
    return new Promise(function (res) {
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = function () { res(null); };
      img.src = src;
    });
  }

  function palette(img) {
    if (!img) return [{ r: 120, g: 110, b: 100 }];
    var N = 64;
    var c = document.createElement("canvas");
    c.width = c.height = N;
    var x = c.getContext("2d");
    x.drawImage(img, 0, 0, N, N);
    var px = x.getImageData(0, 0, N, N).data;

    /* the crop is padded with the notebook page: measure that colour on the
       border, then keep only pixels that differ from it */
    var br = 0, bg = 0, bb = 0, bn = 0, i, r, g, b;
    for (i = 0; i < px.length; i += 4) {
      var xx = (i / 4) % N, yy = Math.floor((i / 4) / N);
      if (xx < 4 || yy < 4 || xx >= N - 4 || yy >= N - 4) {
        br += px[i]; bg += px[i + 1]; bb += px[i + 2]; bn++;
      }
    }
    br /= bn; bg /= bn; bb /= bn;

    var map = new Map();
    var cx = N / 2, cy = N / 2, rad = N * 0.42;
    for (i = 0; i < px.length; i += 4) {
      var qx = (i / 4) % N, qy = Math.floor((i / 4) / N);
      var ddx = qx - cx, ddy = qy - cy;
      if (Math.sqrt(ddx * ddx + ddy * ddy) > rad) continue;   /* specimen sits in the middle */
      r = px[i]; g = px[i + 1]; b = px[i + 2];
      var k = (r >> 4) + "," + (g >> 4) + "," + (b >> 4);
      var e = map.get(k);
      if (!e) { e = { r: 0, g: 0, b: 0, n: 0 }; map.set(k, e); }
      e.r += r; e.g += g; e.b += b; e.n++;
    }

    var all = Array.from(map.values());
    if (!all.length) {
      /* fall back to the plain average of the crop */
      var ar = 0, ag = 0, ab = 0, an = 0;
      for (i = 0; i < px.length; i += 4) { ar += px[i]; ag += px[i + 1]; ab += px[i + 2]; an++; }
      return [{ r: Math.round(ar / an), g: Math.round(ag / an), b: Math.round(ab / an) }];
    }
    all.forEach(function (e) {
      e.lum = 0.299 * e.r / e.n + 0.587 * e.g / e.n + 0.114 * e.b / e.n;
    });
    var arr = all.slice().sort(function (a, b2) { return b2.n - a.n; }).slice(0, 5);
    var dark = all.slice().sort(function (a, b2) { return a.lum - b2.lum; })[0];
    if (dark && arr.indexOf(dark) === -1) arr.push(dark);

    return arr.map(function (e) {
      return { r: Math.round(e.r / e.n), g: Math.round(e.g / e.n), b: Math.round(e.b / e.n) };
    });
  }

  function tintOf(sample) {
    var t2 = (sample.m && sample.m.tint) || "#8a8078";
    return { r: parseInt(t2.substr(1, 2), 16), g: parseInt(t2.substr(3, 2), 16), b: parseInt(t2.substr(5, 2), 16) };
  }


  /* ── the specimen's own crop, as the model's texture ───── */
  function photoTexture(img) {
    if (!img) return null;
    var S = Math.min(1024, Math.max(img.width || 512, img.height || 512));
    var c = document.createElement("canvas");
    c.width = c.height = S;
    var x = c.getContext("2d");
    /* the crop is square already; draw it edge to edge */
    x.drawImage(img, 0, 0, S, S);

    var bumpC = document.createElement("canvas");
    bumpC.width = bumpC.height = 512;
    var bx = bumpC.getContext("2d");
    bx.drawImage(img, 0, 0, 512, 512);
    var id = bx.getImageData(0, 0, 512, 512);
    var d = id.data, i, l;
    for (i = 0; i < d.length; i += 4) {
      l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      /* stretch the luminance so surface relief reads at a glance */
      l = Math.max(0, Math.min(255, (l - 60) * 1.7));
      d[i] = d[i + 1] = d[i + 2] = l;
    }
    bx.putImageData(id, 0, 0);

    var map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    map.generateMipmaps = false;
    map.minFilter = THREE.LinearFilter;
    map.magFilter = THREE.LinearFilter;
    map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
    map.needsUpdate = true;

    var bump = new THREE.CanvasTexture(bumpC);
    bump.wrapS = bump.wrapT = THREE.ClampToEdgeWrapping;
    bump.needsUpdate = true;
    return { map: map, bump: bump };
  }

  /* planar projection: the photo sits on the face you look at, and folds
     back on itself around the sides instead of smearing to a point */
  function planarUVs(geo) {
    var pos = geo.attributes.position;
    var uv = geo.attributes.uv;
    if (!uv) {
      geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
      uv = geo.attributes.uv;
    }
    function fold(t) {
      /* one copy of the photo across the face; the rim stretches instead of
         repeating, so the sticker is never duplicated on the far side */
      return t < 0 ? 0 : (t > 1 ? 1 : t);
    }
    for (var i = 0; i < pos.count; i++) {
      uv.setXY(i, fold(pos.getX(i) * 0.60 + 0.5), fold(pos.getY(i) * 0.60 + 0.5));
    }
    uv.needsUpdate = true;
  }

  function makeTexture(sample, pal) {
    /* The photo is mostly notebook page, so the sampled colours are used only
       for contrast; the specimen's own known colour anchors the ramp. That way
       basalt can never come out white. */
    var ti = tintOf(sample);
    var m0 = sample.m || {};
    var contrast = 1 + (m0.grain != null ? m0.grain : 0.3) * 0.3;
    function shade(f, warm) {
      return {
        r: Math.max(0, Math.min(255, Math.round(ti.r * f + (warm || 0)))),
        g: Math.max(0, Math.min(255, Math.round(ti.g * f))),
        b: Math.max(0, Math.min(255, Math.round(ti.b * f - (warm || 0) * 0.6)))
      };
    }
    var pal = [
      shade(1.08 * contrast, 7),
      shade(1.02 * contrast, 3),
      shade(0.9),
      shade(0.72),
      shade(0.55)
    ];

    var S = 256;
    var c = document.createElement("canvas");
    c.width = c.height = S;
    var ctx = c.getContext("2d");
    var img = ctx.createImageData(S, S);
    var data = img.data;
    var seed = hashStr(sample.id) + 3;
    var m = sample.m || {};
    var scale = m.shape === "faceted" ? 3.0 : 7.5;
    var band = m.bands || 0;
    var grain = m.grain != null ? m.grain : 0.25;
    var n = pal.length;

    for (var y = 0; y < S; y++) {
      for (var x = 0; x < S; x++) {
        var nx = x / S, ny = y / S;
        var v = fbm3(nx * scale, ny * scale, 0.35, 4, seed);
        v += (noise2(nx * 34, ny * 34, seed + 5) - 0.5) * 0.28;
        v += (hash3(x, y, 7, seed + 13) - 0.5) * grain * 1.7;

        if (band) {
          v += band * 0.5 * Math.sin(ny * 30 + fbm3(nx * 1.6, ny * 1.6, 0.9, 2, seed + 11) * 4);
        }

        var t = Math.min(0.999, Math.max(0, v)) * (n - 1);
        var i0 = Math.floor(t), i1 = Math.min(n - 1, i0 + 1), f = t - i0;
        var A = pal[i0], B = pal[i1];
        var idx = (y * S + x) * 4;
        data[idx]     = A.r + (B.r - A.r) * f;
        data[idx + 1] = A.g + (B.g - A.g) * f;
        data[idx + 2] = A.b + (B.b - A.b) * f;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    var rep = m.shape === "faceted" ? 1 : 1.6;
    tex.repeat.set(rep, rep);
    tex.anisotropy = 4;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* ── environment ───────────────────────────────────────── */
  function makeEnv(renderer) {
    var c = document.createElement("canvas");
    c.width = 256; c.height = 128;
    var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#5a4c3a");
    g.addColorStop(0.42, "#1c2026");
    g.addColorStop(1, "#05060a");
    x.fillStyle = g; x.fillRect(0, 0, 256, 128);

    var k1 = x.createRadialGradient(64, 26, 2, 64, 26, 66);
    k1.addColorStop(0, "rgba(255,231,190,.95)");
    k1.addColorStop(1, "rgba(255,231,190,0)");
    x.fillStyle = k1; x.fillRect(0, 0, 256, 128);

    var k2 = x.createRadialGradient(206, 52, 2, 206, 52, 78);
    k2.addColorStop(0, "rgba(140,178,255,.55)");
    k2.addColorStop(1, "rgba(140,178,255,0)");
    x.fillStyle = k2; x.fillRect(0, 0, 256, 128);

    var tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    var pmrem = new THREE.PMREMGenerator(renderer);
    var env = pmrem.fromEquirectangular(tex).texture;
    pmrem.dispose();
    tex.dispose();
    return env;
  }

  function shadowTexture() {
    var c = document.createElement("canvas");
    c.width = c.height = 128;
    var x = c.getContext("2d");
    var g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, "rgba(0,0,0,.85)");
    g.addColorStop(0.55, "rgba(0,0,0,.35)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  /* ── viewer ────────────────────────────────────────────── */
  function Viewer(canvas) {
    var self = this;
    this.canvas = canvas;
    this.ok = false;
    this.spin = true;
    this.rotY = -0.5;
    this.rotX = 0.06;
    this.velY = 0;
    this.velX = 0;
    this.dragging = false;
    this.zoom = 4.35;
    this.lastInput = 0;
    this.mesh = null;
    this.current = null;

    if (!global.THREE) return;

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance"
      });
    } catch (e) { return; }
    if (!this.renderer) return;

    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.88;

    var scene = this.scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x08090b, 6.5, 13);

    this.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    this.camera.position.set(0, 0.42, this.zoom);
    this.camera.lookAt(0, -0.1, 0);

    scene.environment = makeEnv(this.renderer);

    var key = new THREE.DirectionalLight(0xffe6c2, 1.70);
    key.position.set(-2.4, 3.2, 2.6);
    scene.add(key);

    var fill = new THREE.DirectionalLight(0x9dc0ff, 0.65);
    fill.position.set(3.2, 0.6, 1.4);
    scene.add(fill);

    var rim = new THREE.PointLight(0xffb066, 1.25, 12, 2);
    rim.position.set(1.6, 1.4, -2.8);
    scene.add(rim);

    var amb = new THREE.AmbientLight(0x2a3038, 0.45);
    scene.add(amb);

    /* turntable */
    var ped = new THREE.Group();
    var disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.14, 0.05, 72),
      new THREE.MeshStandardMaterial({ color: 0x0a0b0e, roughness: 0.96, metalness: 0.05, envMapIntensity: 0.12 })
    );
    disc.position.y = -0.995;
    ped.add(disc);

    var ring = new THREE.Mesh(
      new THREE.RingGeometry(0.99, 1.02, 96),
      new THREE.MeshBasicMaterial({ color: 0xe8b23a, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.952;
    ped.add(ring);

    var ring2 = new THREE.Mesh(
      new THREE.RingGeometry(1.34, 1.35, 96),
      new THREE.MeshBasicMaterial({ color: 0x8a8f98, transparent: true, opacity: 0.13, side: THREE.DoubleSide })
    );
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.y = -0.951;
    ped.add(ring2);

    var sh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 2.5),
      new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, opacity: 0.95, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = -0.948;
    ped.add(sh);

    scene.add(ped);

    this.group = new THREE.Group();
    this.group.position.y = -0.16;
    scene.add(this.group);

    /* interaction */
    canvas.addEventListener("pointerdown", function (e) {
      self.dragging = true; self.lastX = e.clientX; self.lastY = e.clientY;
      self.lastInput = performance.now();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!self.dragging) return;
      var dx = e.clientX - self.lastX, dy = e.clientY - self.lastY;
      self.lastX = e.clientX; self.lastY = e.clientY;
      self.rotY += dx * 0.008;
      self.rotX = Math.max(-0.75, Math.min(0.75, self.rotX + dy * 0.006));
      self.velY = dx * 0.008;
      self.velX = dy * 0.006;
      self.lastInput = performance.now();
    });
    function endDrag(e) {
      self.dragging = false;
      self.lastInput = performance.now();
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("pointerleave", function () { self.dragging = false; });
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      self.userZoomed = true;
      var lo = self.minDist || 3.1, hi = self.maxDist || 6.6;
      self.zoom = Math.max(lo, Math.min(hi, self.zoom + e.deltaY * 0.0022));
      self.lastInput = performance.now();
    }, { passive: false });

    this.fit = function () {
      var aspect = self.camera.aspect || 1;
      var vFov = self.camera.fov * Math.PI / 180;
      var dV = 1.78 / Math.tan(vFov / 2);
      var hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      var dH = 1.78 / Math.tan(hFov / 2);
      self.baseDist = Math.max(dV, dH);
      self.minDist = self.baseDist * 0.72;
      self.maxDist = self.baseDist * 1.5;
      if (!self.userZoomed) self.zoom = self.baseDist;
      self.zoom = Math.max(self.minDist, Math.min(self.maxDist, self.zoom));
    };
    this.resize = function () {
      var w = canvas.clientWidth || canvas.parentNode.clientWidth || 600;
      var h = canvas.clientHeight || canvas.parentNode.clientHeight || 600;
      if (!w || !h) return;
      self.renderer.setSize(w, h, false);
      self.camera.aspect = w / h;
      self.camera.updateProjectionMatrix();
      self.fit();
    };
    this.resize();
    this.ro = new ResizeObserver(this.resize);
    this.ro.observe(canvas.parentNode);

    this.ok = true;
    this.loop();
  }

  Viewer.prototype.loop = function () {
    var self = this;
    var prev = performance.now();
    function frame(now) {
      if (!self.ok) return;
      if (self.paused) { prev = now; self.raf = requestAnimationFrame(frame); return; }
      var dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      var idle = (now - self.lastInput) > 1600;
      if (self.dragging) {
        /* direct control */
      } else {
        if (idle && self.spin) self.rotY += 0.32 * dt;
        self.rotY += self.velY * 60 * dt * 0.55;
        self.velY *= 0.92;
        self.rotX += self.velX * 60 * dt * 0.4;
        self.velX *= 0.9;
        self.rotX += (0.06 - self.rotX) * 0.006;
      }

      self.group.rotation.y = self.rotY;
      self.group.rotation.x = self.rotX;
      if (self.mesh) self.mesh.rotation.z = Math.sin(now * 0.0002) * 0.015;

      var target = self.camera.position.z + (self.zoom - self.camera.position.z) * 0.12;
      self.camera.position.z = target;
      self.camera.lookAt(0, -0.1, 0);

      self.renderer.render(self.scene, self.camera);
      self.raf = requestAnimationFrame(frame);
    }
    this.raf = requestAnimationFrame(frame);
  };

  Viewer.prototype.show = function (sample) {
    if (!this.ok) return;
    var self = this;
    this.current = sample;

    var build = function (img) {
      if (self.current !== sample) return;
      var pal = palette(img);
      paletteCache.set(sample.id, pal);

      if (self.mesh) {
        self.group.remove(self.mesh);
        self.mesh.geometry.dispose();
        if (self.mesh.material.map) self.mesh.material.map.dispose();
        self.mesh.material.dispose();
        self.mesh = null;
      }

      var m = sample.m || {};
      var geo = buildGeometry(sample);
      var pt = photoTexture(img);
      var tex = pt ? pt.map : makeTexture(sample, pal);
      var mat = new THREE.MeshStandardMaterial({
        map: tex,
        bumpMap: pt ? pt.bump : tex,
        bumpScale: pt ? 0.055 : 0.035,
        roughness: m.rough != null ? m.rough : 0.88,
        metalness: m.metal || 0,
        flatShading: false,
        envMapIntensity: m.metal ? 1.4 : 0.6
      });

      var mesh = new THREE.Mesh(geo, mat);
      mesh.scale.setScalar(0.88);
      self.group.add(mesh);
      self.mesh = mesh;

      self.rotY = -0.55;
      self.rotX = 0.06;
      self.velY = 0;
      self.userZoomed = false;
      self.fit();
    };

    var cached = paletteCache.get(sample.id);
    var src = (global.TEX && global.TEX[sample.id]) || (global.PRACTICE && global.PRACTICE[sample.id]) || sample.photo;
    loadImage(src).then(function (img) { build(img); });
  };

  Viewer.prototype.setSpin = function (on) { this.spin = !!on; };

  Viewer.prototype.dispose = function () {
    this.ok = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    if (this.ro) this.ro.disconnect();
    if (this.mesh) {
      this.mesh.geometry.dispose();
      if (this.mesh.material.map) this.mesh.material.map.dispose();
      this.mesh.material.dispose();
    }
    if (this.renderer) this.renderer.dispose();
  };

  global.Specimen3D = { create: function (canvas) { return new Viewer(canvas); } };

})(window);
