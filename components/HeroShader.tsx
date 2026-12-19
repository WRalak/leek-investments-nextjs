"use client";

import { useEffect, useRef } from "react";

const FRAG = `precision highp float;uniform vec2 r;uniform float t,s;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r.y;vec2 mu=m*vec2(r.x/r.y,1.);float d=length(uv-mu);
vec2 w=uv+.14*normalize(uv-mu+.001)*exp(-d*3.5);w.y+=s*.6;
float tt=t*.05;vec2 q=vec2(fb(w*1.5+tt),fb(w*1.5-tt+5.2));vec2 z=vec2(fb(w*1.5+3.*q+vec2(1.7,9.2)+tt*1.4),fb(w*1.5+3.*q+vec2(8.3,2.8)-tt));
float f=fb(w*1.5+3.*z);vec3 film=.5+.5*cos(6.2831*(f*2.2+z.x*1.3+vec3(0.,.33,.67)));
float sh=smoothstep(.5,.9,f+.25*z.y);vec3 col=film*sh*.8+vec3(1.,.36,.12)*pow(sh,5.)*.5;col+=exp(-d*6.)*vec3(.9,.4,.15)*.25;
gl_FragColor=vec4(col,1.);}`;

/** Iridescent oil-sheen layer drawn over the hero photo; follows the pointer. */
export default function HeroShader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const g = c.getContext("webgl", { antialias: false });
    if (!g) return;
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const sh = (ty: number, src: string) => {
      const o = g.createShader(ty)!;
      g.shaderSource(o, src);
      g.compileShader(o);
      return o;
    };
    const pr = g.createProgram()!;
    g.attachShader(pr, sh(g.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG));
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const pl = g.getAttribLocation(pr, "p");
    g.enableVertexAttribArray(pl);
    g.vertexAttribPointer(pl, 2, g.FLOAT, false, 0, 0);
    const U = (k: string) => g.getUniformLocation(pr, k);
    const ur = U("r"), ut = U("t"), um = U("m"), us = U("s");

    let mx = 0.7, my = 0.5, tx = 0.7, ty = 0.5, vis = true, raf = 0;
    const t0 = performance.now();
    const size = () => {
      const k = Math.min(devicePixelRatio, 1.5) * 0.6;
      c.width = (c.clientWidth * k) | 0;
      c.height = (c.clientHeight * k) | 0;
      g.viewport(0, 0, c.width, c.height);
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    size();
    const onMove = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width;
      ty = 1 - (e.clientY - b.top) / b.height;
    };
    window.addEventListener("pointermove", onMove);
    const io = new IntersectionObserver((es) => (vis = es[0].isIntersecting));
    io.observe(c);
    const draw = () => {
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      g.uniform2f(ur, c.width, c.height);
      g.uniform1f(ut, still ? 20 : (performance.now() - t0) / 1000);
      g.uniform1f(us, Math.min(1, window.scrollY / window.innerHeight));
      g.uniform2f(um, mx, my);
      g.drawArrays(g.TRIANGLES, 0, 3);
    };
    const loop = () => {
      if (vis) draw();
      if (!still) raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
