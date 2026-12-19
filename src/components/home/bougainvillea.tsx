"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/motion/use-scroll-frame";

const VERTEX = `attribute vec2 p; varying vec2 v;
void main() { v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `precision mediump float; varying vec2 v; uniform sampler2D img, mask; uniform float t, power;
void main() {
  float m = texture2D(mask, v).r;
  float gust = .65 + .35 * sin(t * .55 + v.x * 2.5);
  vec2 swell = vec2(sin(t * 1.5 + v.y * 9. + v.x * 5.) * .0075, sin(t * 1.2 + v.x * 11.) * .004);
  vec2 flutter = vec2(sin(t * 4.1 + v.y * 70. + v.x * 31.), cos(t * 3.6 + v.x * 64. - v.y * 23.)) * .0017;
  gl_FragColor = texture2D(img, v + (swell + flutter) * m * gust * power);
}`;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

type BougainvilleaProps = {
  name: "bougainvillea" | "bougainvillea-hang";
  alt: string;
  className: string;
  power?: number;
};

/** Flowers that sway in a breeze: a WebGL displacement of the still image, weighted by a mask. */
export function Bougainvillea({
  name,
  alt,
  className,
  power = 1,
}: BougainvilleaProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const surface = canvas.current;
    if (!el || !surface || prefersReducedMotion()) return;
    const gl = surface.getContext("webgl", { premultipliedAlpha: true });
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    let raf = 0;
    let visible = false;
    let ready = false;
    let disposed = false;

    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL call, not a React hook
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "t");
    gl.uniform1f(gl.getUniformLocation(program, "power"), power);

    const addTexture = (
      unit: number,
      uniform: string,
      image: HTMLImageElement,
    ) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(program, uniform), unit);
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      surface.width = Math.round(el.clientWidth * ratio);
      surface.height = Math.round(el.clientHeight * ratio);
      gl.viewport(0, 0, surface.width, surface.height);
    };
    const draw = (now: number) => {
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      el.dataset.breeze = "on";
      raf = visible ? requestAnimationFrame(draw) : 0;
    };
    const start = () => {
      if (ready && visible && !raf) raf = requestAnimationFrame(draw);
    };

    const inView = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      start();
    });
    const sized = new ResizeObserver(() => {
      resize();
      start();
    });

    Promise.all([
      loadImage(`/images/${name}.webp`),
      loadImage(`/images/${name}-sway.png`),
    ])
      .then(([image, mask]) => {
        if (disposed) return;
        addTexture(0, "img", image);
        addTexture(1, "mask", mask);
        resize();
        ready = true;
        inView.observe(el);
        sized.observe(el);
      })
      .catch(() => {
        // The still image stays in place.
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      inView.disconnect();
      sized.disconnect();
      delete el.dataset.breeze;
    };
  }, [name, power]);

  return (
    <div ref={root} className={`breeze ${className}`}>
      <Image
        src={`/images/${name}.webp`}
        alt={alt}
        fill
        unoptimized
        className="object-contain"
      />
      {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: decorative canvas, never focusable */}
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
