/*! liquid-dom (@liquid-dom/core 0.1.1), https://github.com/AndrewPrifer/liquid-dom
 * Bundled for Print Cam: only Scene, Container, Glass and WebGpuGlassCore.
 *
 * MIT License
 *
 * Copyright (c) 2026 Andras Prifer
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
var Le=Object.defineProperty;var ke=(e,t,n)=>t in e?Le(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var r=(e,t,n)=>ke(e,typeof t!="symbol"?t+"":t,n);var U=2,V=.6,ze=4,he=(ze-U)/V;function Ne(e){return Number.isFinite(e)?Math.max(e,0):0}function Fe(e){return Number.isFinite(e)?Math.min(Math.max(e,0),1):V}function ue(){return{a:1,b:0,c:0,d:1,e:0,f:0}}function T(e,t){return{a:e.a*t.a+e.c*t.b,b:e.b*t.a+e.d*t.b,c:e.a*t.c+e.c*t.d,d:e.b*t.c+e.d*t.d,e:e.a*t.e+e.c*t.f+e.e,f:e.b*t.e+e.d*t.f+e.f}}function Y(e,t){return{a:1,b:0,c:0,d:1,e,f:t}}function We(e,t){return{a:e,b:0,c:0,d:t,e:0,f:0}}function Ye(e){let t=Math.cos(e),n=Math.sin(e);return{a:t,b:n,c:-n,d:t,e:0,f:0}}function Xe(e){return T(Y(e.x,e.y),T(Y(e.origin.x,e.origin.y),T(Ye(e.rotation),T(We(e.scaleX,e.scaleY),Y(-e.origin.x,-e.origin.y)))))}function q(e,t){return T(e,t)}function de(e){let t=e.a*e.d-e.b*e.c;if(Math.abs(t)<1e-6)return null;let n=1/t;return{a:e.d*n,b:-e.b*n,c:-e.c*n,d:e.a*n,e:(e.c*e.f-e.d*e.e)*n,f:(e.b*e.e-e.a*e.f)*n}}function fe(e,t){return{a:e.a*t,b:e.b*t,c:e.c*t,d:e.d*t,e:e.e*t,f:e.f*t}}function _(e,t,n){return{x:e.a*t+e.c*n+e.e,y:e.b*t+e.d*n+e.f}}function pe(e){let t=Math.hypot(e.a,e.b),n=Math.hypot(e.c,e.d);return Math.max(Math.min(t,n),1e-4)}function Ue(e){return e?{x:e.x,y:e.y}:{x:0,y:0}}function ce(e){return e?{r:e.r,g:e.g,b:e.b,a:e.a}:{r:0,g:0,b:0,a:0}}function G(e,t){t&&(t.x!==void 0&&(e.x=t.x),t.y!==void 0&&(e.y=t.y),t.scaleX!==void 0&&(e.scaleX=t.scaleX),t.scaleY!==void 0&&(e.scaleY=t.scaleY),t.rotation!==void 0&&(e.rotation=t.rotation),t.origin!==void 0&&(e.origin=Ue(t.origin)))}function ge(e){let t=e instanceof B?e:e?._parent??null;for(;t;){if(t instanceof B)return t;t=t._parent}return null}function g(e){ge(e)?._notifyMutation()}function C(e){let t=e._parent;if(!t)return;let n=ge(e);t._children=t._children.filter(i=>i!==e),e._parent=null,n?._notifyMutation()}function L(e,t){if(e===t)throw new Error("A Group cannot be added to itself.");let n=e;for(;n;){if(n===t)throw new Error("A Group cannot be added to one of its descendants.");n="_parent"in n?n._parent:null}}function Ve(e){let t=e;for(;t instanceof S;)t=t._parent;return t}function me(e,t){if(!(!t||e instanceof S)&&!(t instanceof B&&(e instanceof M||e instanceof R))&&!(t instanceof M&&e instanceof D)&&!(t instanceof D&&e instanceof R))throw new Error("A Group child must match the node type accepted by its nearest non-group parent.")}function A(e,t){for(let n of e._children)me(n,t),n instanceof S&&A(n,t)}var R=class{constructor(e={}){r(this,"x",0);r(this,"y",0);r(this,"scaleX",1);r(this,"scaleY",1);r(this,"rotation",0);r(this,"origin",{x:0,y:0});r(this,"host");r(this,"_width",0);r(this,"_height",0);r(this,"_opacity",1);r(this,"_blur",0);r(this,"_zIndex",0);r(this,"_element",null);r(this,"_elementVersion",0);r(this,"_parent",null);this.host=document.createElement("div"),this.host.style.position="absolute",this.host.style.left="0",this.host.style.top="0",this.host.style.display="block",this.host.style.overflow="hidden",this.host.style.transformOrigin="0 0",G(this,e),e.width!==void 0?this.width=e.width:this.syncHostSize(),e.height!==void 0?this.height=e.height:this.syncHostSize(),e.opacity!==void 0&&(this.opacity=e.opacity),e.blur!==void 0&&(this.blur=e.blur),e.zIndex!==void 0&&(this.zIndex=e.zIndex),e.element!==void 0&&this.setElement(e.element)}get width(){return this._width}set width(e){this._width!==e&&(this._width=e,this.syncHostSize(),g(this))}get height(){return this._height}set height(e){this._height!==e&&(this._height=e,this.syncHostSize(),g(this))}get opacity(){return this._opacity}set opacity(e){this._opacity!==e&&(this._opacity=e,g(this))}get blur(){return this._blur}set blur(e){this._blur!==e&&(this._blur=e,g(this))}get zIndex(){return this._zIndex}set zIndex(e){this._zIndex!==e&&(this._zIndex=e,g(this))}get element(){return this._element}setElement(e){this._element!==e&&(this._element=e,this._elementVersion+=1,this.host.replaceChildren(),e&&this.host.append(e),g(this))}remove(){C(this)}syncHostSize(){this.host.style.width=`${this._width}px`,this.host.style.height=`${this._height}px`}},D=class extends EventTarget{constructor(t={}){super();r(this,"x",0);r(this,"y",0);r(this,"scaleX",1);r(this,"scaleY",1);r(this,"rotation",0);r(this,"origin",{x:0,y:0});r(this,"_width",0);r(this,"_height",0);r(this,"_cornerRadius",0);r(this,"_cornerSmoothing",V);r(this,"_pointerEvents",!1);r(this,"_zIndex",0);r(this,"_parent",null);r(this,"_children",[]);G(this,t),t.width!==void 0&&(this.width=t.width),t.height!==void 0&&(this.height=t.height),t.cornerRadius!==void 0&&(this.cornerRadius=t.cornerRadius),t.cornerSmoothing!==void 0&&(this.cornerSmoothing=t.cornerSmoothing),t.pointerEvents!==void 0&&(this.pointerEvents=t.pointerEvents),t.zIndex!==void 0&&(this.zIndex=t.zIndex)}get width(){return this._width}set width(t){this._width!==t&&(this._width=t,g(this))}get height(){return this._height}set height(t){this._height!==t&&(this._height=t,g(this))}get cornerRadius(){return this._cornerRadius}set cornerRadius(t){let n=Ne(t);this._cornerRadius!==n&&(this._cornerRadius=n,g(this))}get cornerSmoothing(){return this._cornerSmoothing}set cornerSmoothing(t){let n=Fe(t);this._cornerSmoothing!==n&&(this._cornerSmoothing=n,g(this))}get pointerEvents(){return this._pointerEvents}set pointerEvents(t){this._pointerEvents!==t&&(this._pointerEvents=t,g(this))}get zIndex(){return this._zIndex}set zIndex(t){this._zIndex!==t&&(this._zIndex=t,g(this))}add(t){return t instanceof S&&(L(this,t),A(t,this)),C(t),this._children.push(t),t._parent=this,g(t),t}remove(){C(this)}addEventListener(t,n,i){super.addEventListener(t,n,i)}removeEventListener(t,n,i){super.removeEventListener(t,n,i)}},M=class{constructor(e={}){r(this,"x",0);r(this,"y",0);r(this,"scaleX",1);r(this,"scaleY",1);r(this,"rotation",0);r(this,"origin",{x:0,y:0});r(this,"opacity",1);r(this,"spacing",12);r(this,"blur",8);r(this,"bezelWidth",14);r(this,"thickness",90);r(this,"displacementFactor",1);r(this,"displacementBlur",6);r(this,"normalDivergenceBlendPower",.5);r(this,"normalDivergenceBlendEnabled",!0);r(this,"ior",1.5);r(this,"contentIor",1);r(this,"contentDepth",0);r(this,"dispersion",0);r(this,"surfaceProfile","convex");r(this,"lightDirection",-Math.PI/4);r(this,"specularStrength",1);r(this,"specularWidth",1);r(this,"specularFalloff",1);r(this,"oppositeSpecularStrength",1);r(this,"specularSharpness",2);r(this,"specularOpacity",.45);r(this,"reflectionOffset",18);r(this,"tint",{r:1,g:1,b:1,a:.15});r(this,"shadowColor",{r:0,g:0,b:0,a:.12});r(this,"shadowOffsetX",0);r(this,"shadowOffsetY",10);r(this,"shadowBlur",24);r(this,"shadowSpread",0);r(this,"debugDisplacement",!1);r(this,"zIndex",0);r(this,"_parent",null);r(this,"_children",[]);G(this,e),e.opacity!==void 0&&(this.opacity=e.opacity),e.spacing!==void 0&&(this.spacing=e.spacing),e.blur!==void 0&&(this.blur=e.blur),e.bezelWidth!==void 0&&(this.bezelWidth=e.bezelWidth),e.thickness!==void 0&&(this.thickness=e.thickness),e.displacementFactor!==void 0&&(this.displacementFactor=e.displacementFactor),e.displacementBlur!==void 0&&(this.displacementBlur=e.displacementBlur),e.normalDivergenceBlendPower!==void 0&&(this.normalDivergenceBlendPower=e.normalDivergenceBlendPower),e.normalDivergenceBlendEnabled!==void 0&&(this.normalDivergenceBlendEnabled=e.normalDivergenceBlendEnabled),e.ior!==void 0&&(this.ior=e.ior),e.contentIor!==void 0&&(this.contentIor=e.contentIor),e.contentDepth!==void 0&&(this.contentDepth=e.contentDepth),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.surfaceProfile!==void 0&&(this.surfaceProfile=e.surfaceProfile),e.lightDirection!==void 0&&(this.lightDirection=e.lightDirection),e.specularStrength!==void 0&&(this.specularStrength=e.specularStrength),e.specularWidth!==void 0&&(this.specularWidth=e.specularWidth),e.specularFalloff!==void 0&&(this.specularFalloff=e.specularFalloff),this.oppositeSpecularStrength=e.oppositeSpecularStrength??this.specularStrength,e.specularSharpness!==void 0&&(this.specularSharpness=e.specularSharpness),e.specularOpacity!==void 0&&(this.specularOpacity=e.specularOpacity),e.reflectionOffset!==void 0&&(this.reflectionOffset=e.reflectionOffset),e.tint!==void 0&&(this.tint=ce(e.tint)),e.shadowColor!==void 0&&(this.shadowColor=ce(e.shadowColor)),e.shadowOffsetX!==void 0&&(this.shadowOffsetX=e.shadowOffsetX),e.shadowOffsetY!==void 0&&(this.shadowOffsetY=e.shadowOffsetY),e.shadowBlur!==void 0&&(this.shadowBlur=e.shadowBlur),e.shadowSpread!==void 0&&(this.shadowSpread=e.shadowSpread),e.debugDisplacement!==void 0&&(this.debugDisplacement=e.debugDisplacement),e.zIndex!==void 0&&(this.zIndex=e.zIndex)}add(e){return e instanceof S&&(L(this,e),A(e,this)),C(e),this._children.push(e),e._parent=this,g(e),e}remove(){C(this)}},S=class X{constructor(t={}){r(this,"x",0);r(this,"y",0);r(this,"scaleX",1);r(this,"scaleY",1);r(this,"rotation",0);r(this,"origin",{x:0,y:0});r(this,"_parent",null);r(this,"_children",[]);G(this,t)}add(t){t instanceof X&&L(this,t);let n=Ve(this);return me(t,n),t instanceof X&&A(t,n),C(t),this._children.push(t),t._parent=this,g(t),t}remove(){C(this)}},k=class extends S{constructor(t={}){super(t);r(this,"_zIndex",0);t.zIndex!==void 0&&(this._zIndex=t.zIndex)}get zIndex(){return this._zIndex}set zIndex(t){this._zIndex!==t&&(this._zIndex=t,g(this))}},B=class{constructor(){r(this,"_children",[]);r(this,"_listeners",new Set)}add(e){return e instanceof S&&(L(this,e),A(e,this)),C(e),this._children.push(e),e._parent=this,this._notifyMutation(),e}_subscribe(e){return this._listeners.add(e),()=>{this._listeners.delete(e)}}_notifyMutation(){for(let e of this._listeners)e()}};function ve(e){let t=[];function n(i,a){let s={value:0},l=[];$(i,a,s,(o,c)=>{(o instanceof M||o instanceof R)&&(l.push({child:o,transform:c,zIndex:o.zIndex,order:s.value}),s.value+=1)},(o,c)=>{l.push({child:o,transform:c,zIndex:o.zIndex,order:s.value}),s.value+=1}),l.sort((o,c)=>o.zIndex-c.zIndex||o.order-c.order);for(let o of l){if(o.child instanceof k){n(o.child._children,o.transform);continue}t.push({child:o.child,transform:o.transform,traversalIndex:t.length})}}return n(e._children,ue()),t}function xe(e){let t=[];function n(i,a){let s={value:0},l=[];$(i,a,s,(o,c)=>{o instanceof D&&(l.push({child:o,transform:c,zIndex:o.zIndex,order:s.value}),s.value+=1)},(o,c)=>{l.push({child:o,transform:c,zIndex:o.zIndex,order:s.value}),s.value+=1}),l.sort((o,c)=>o.zIndex-c.zIndex||o.order-c.order);for(let o of l){if(o.child instanceof k){n(o.child._children,o.transform);continue}t.push({glass:o.child,transform:o.transform,traversalIndex:t.length})}}return n(e._children,ue()),t}function $(e,t,n,i,a){for(let s of e){let l=q(t,Xe(s));if(s instanceof k){a(s,l);continue}if(s instanceof S){$(s._children,l,n,i,a);continue}i(s,l)}}var se=4,qe=Float32Array.BYTES_PER_ELEMENT;function h(...e){if(e.length>se)throw new Error("A vec4 layout lane cannot contain more than four fields.");return{type:"vec4f",fields:e}}function P(e){let t=Object.keys(e),n=t.length*se,i=n*qe,a=(s,l,o)=>{let c=l*n;if(c<0||c+n>s.length)throw new RangeError("GPU struct write is outside the target buffer.");s.fill(0,c,c+n);for(let f=0;f<t.length;f+=1){let u=t[f],p=e[u].fields,d=o[u],v=c+f*se;for(let m=0;m<p.length;m+=1)s[v+m]=d[p[m]]}};return{floatCount:n,byteSize:i,createArray(s=1){return new Float32Array(Math.max(s,1)*n)},wgsl(s){let l=t.map(o=>`  ${o}: vec4f,`).join(`
`);return`struct ${s} {
${l}
};`},write(s,l){a(s,0,l)},writeAt:a}}var I=class{constructor(e,t,n){r(this,"device");r(this,"layout");r(this,"data");r(this,"buffer");this.device=e,this.layout=t,this.data=t.createArray(),this.buffer=e.createBuffer({size:t.byteSize,usage:n})}get bindingResource(){return{buffer:this.buffer}}write(e){this.layout.write(this.data,e),this.device.queue.writeBuffer(this.buffer,0,this.data)}destroy(){this.buffer.destroy()}},be=class{constructor(e,t,n){r(this,"device");r(this,"layout");r(this,"usage");r(this,"data");r(this,"buffer",null);r(this,"capacity",0);this.device=e,this.layout=t,this.usage=n,this.data=t.createArray()}get bindingResource(){if(!this.buffer)throw new Error("GPU struct array buffer has not been allocated.");return{buffer:this.buffer}}ensureCapacity(e){let t=Math.max(e,1);this.buffer&&t<=this.capacity||(this.buffer?.destroy(),this.buffer=this.device.createBuffer({size:t*this.layout.byteSize,usage:this.usage}),this.data=this.layout.createArray(t),this.capacity=t)}writeAt(e,t){this.layout.writeAt(this.data,e,t)}upload(e){this.buffer&&this.device.queue.writeBuffer(this.buffer,0,this.data,0,Math.max(e,1)*this.layout.floatCount)}destroy(){this.buffer?.destroy(),this.buffer=null,this.capacity=0}},ie=P({params:h("directionX","directionY","radius")}),ae=P({canvas:h("width","height"),container:h("opacity"),shape:h("smoothing","bezelWidth","shapeCount","surfaceProfile"),sdf:h("normalDivergenceBlendPower","normalDivergenceBlendEnabled"),glass:h("thickness","displacementFactor","ior","dispersion"),content:h("ior","depth"),lighting:h("x","y"),specular:h("strength","width","sharpness","opacity"),specularSecondary:h("oppositeStrength","falloff","reflectionOffset"),tint:h("r","g","b","a"),shadow:h("offsetX","offsetY","spread","blur"),shadowColor:h("r","g","b","a"),debug:h("displacement")}),Be=P({inverse0:h("a","c","e","minimumScale"),inverse1:h("b","d","f","cornerRadius"),geometry:h("halfWidth","halfHeight","cornerSmoothing"),contentRange:h("start","count")}),_e=P({inverse0:h("a","c","e","copiedWidth"),inverse1:h("b","d","f","copiedHeight"),atlasRect:h("u","v","uScale","vScale"),opacity:h("value")}),Ae=P({bounds:h("minX","minY","maxX","maxY")}),Ie=P({canvas:h("width","height","uScale","vScale"),inverse0:h("a","c","e","copiedWidth"),inverse1:h("b","d","f","copiedHeight"),opacity:h("value")}),H=`
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -3.0),
    vec2f(-1.0, 1.0),
    vec2f(3.0, 1.0),
  );

  let position = positions[vertexIndex];
  var output: VertexOutput;
  output.position = vec4f(position, 0.0, 1.0);
  output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  return output;
}
`,$e=`
${H}

@group(0) @binding(0) var downsampleSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let textureSize = vec2f(textureDimensions(inputTexture));
  let texel = 1.0 / max(textureSize, vec2f(1.0));
  let clampedUv = clamp(in.uv, vec2f(0.0), vec2f(1.0));

  return (
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(-0.5, -0.5), 0.0) +
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(0.5, -0.5), 0.0) +
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(-0.5, 0.5), 0.0) +
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(0.5, 0.5), 0.0)
  ) * 0.25;
}
`,Ke=`
${H}

@group(0) @binding(0) var upsampleSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  return textureSampleLevel(inputTexture, upsampleSampler, in.uv, 0.0);
}
`,ye=`
${H}

@group(0) @binding(0) var blitSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  return textureSampleLevel(inputTexture, blitSampler, in.uv, 0.0);
}
`,Qe=`
${ie.wgsl("BlurParams")}
${H}

@group(0) @binding(0) var blurSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;
@group(0) @binding(2) var<uniform> blurParams: BlurParams;

const ADAPTIVE_BLUR_TAP_RADIUS: f32 = 6.0;
const ADAPTIVE_BLUR_CENTER_WEIGHT: f32 = 0.13702282;
const ADAPTIVE_BLUR_PAIR_OFFSETS: array<f32, 3> = array<f32, 3>(
  1.4584295,
  3.4039848,
  5.3518057,
);
const ADAPTIVE_BLUR_PAIR_WEIGHTS: array<f32, 3> = array<f32, 3>(
  0.23933733,
  0.1394403,
  0.052710965,
);

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let textureSize = vec2f(textureDimensions(inputTexture));
  let blurStep =
    blurParams.params.xy /
    max(textureSize, vec2f(1.0)) *
    (blurParams.params.z / ADAPTIVE_BLUR_TAP_RADIUS);
  let clampedUv = clamp(in.uv, vec2f(0.0), vec2f(1.0));

  var color = textureSampleLevel(inputTexture, blurSampler, clampedUv, 0.0) * ADAPTIVE_BLUR_CENTER_WEIGHT;

  for (var i = 0u; i < 3u; i = i + 1u) {
    let offset = blurStep * ADAPTIVE_BLUR_PAIR_OFFSETS[i];
    let weight = ADAPTIVE_BLUR_PAIR_WEIGHTS[i];
    color =
      color +
      (
        textureSampleLevel(inputTexture, blurSampler, clamp(clampedUv + offset, vec2f(0.0), vec2f(1.0)), 0.0) +
        textureSampleLevel(inputTexture, blurSampler, clamp(clampedUv - offset, vec2f(0.0), vec2f(1.0)), 0.0)
      ) *
      weight;
  }

  return color;
}
`,W=`
${ae.wgsl("Globals")}

${Be.wgsl("ShapeData")}

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

// Smooth union uses the classic polynomial smooth-min only after a normal gate.
// Nearly aligned normals are treated as duplicate or nested boundaries and fall
// back toward a hard union; diverging normals get the full blend radius so real
// corners can form a rounded transition.
// globals.sdf.x shapes a continuous ramp from aligned normals to opposed
// normals. A high power keeps smoothing very small until larger angle
// differences, without introducing a hard threshold in the blend radius.
// globals.sdf.y toggles that normal gate; when disabled, every pair receives
// the full configured smoothing distance.
const SDF_EPSILON: f32 = 0.0001;
const SDF_GRADIENT_STEP_PX: f32 = 1.0;
const DEBUG_DISPLACEMENT_ENCODE_SCALE: f32 = 0.01;
// Smooth blending can flatten the fused SDF so one distance unit covers
// more than one screen pixel. Specular is a screen-space rim effect, so it
// converts SDF distance back to pixels with derivatives and caps the correction
// when the local field becomes nearly flat.
const SPECULAR_DISTANCE_SCALE_FLOOR: f32 = 0.25;
// Width of the antialiased feather around the specular band edge in device
// pixels. This is separate from the configured specular band width.
const SPECULAR_EDGE_FEATHER_PX: f32 = 1.0;
const CIRCULAR_CORNER_EXPONENT: f32 = ${U.toFixed(8)};
const CORNER_SMOOTHING_EXPONENT_DELTA: f32 = ${he.toFixed(8)};

// Keep the SDF value and its local normal together. The normal is used to decide
// when smoothing is a real edge-to-edge blend instead of an overlap artifact.
struct SdfSample {
  distance: f32,
  gradient: vec2f,
};

fn normalizeSdfGradient(gradient: vec2f) -> vec2f {
  let magnitude = length(gradient);
  if (magnitude < SDF_EPSILON) {
    return vec2f(0.0, -1.0);
  }
  return gradient / magnitude;
}

fn hardUnion(left: SdfSample, right: SdfSample) -> SdfSample {
  if (left.distance <= right.distance) {
    return left;
  }
  return right;
}

fn smoothUnion(left: SdfSample, right: SdfSample, smoothing: f32) -> SdfSample {
  let normalAlignment = clamp(dot(left.gradient, right.gradient), -1.0, 1.0);
  let normalDivergenceBlendPower = max(globals.sdf.x, 0.0001);
  let gatedNormalDivergence = pow((1.0 - normalAlignment) * 0.5, normalDivergenceBlendPower);
  let normalDivergence = select(1.0, gatedNormalDivergence, globals.sdf.y > 0.5);
  let blendDistance = smoothing * normalDivergence;

  if (blendDistance <= SDF_EPSILON) {
    return hardUnion(left, right);
  }

  let h = clamp(0.5 + 0.5 * (right.distance - left.distance) / blendDistance, 0.0, 1.0);
  return SdfSample(
    mix(right.distance, left.distance, h) - blendDistance * h * (1.0 - h),
    normalizeSdfGradient(mix(right.gradient, left.gradient, h)),
  );
}

fn shapeLocalPos(shape: ShapeData, pos: vec2f) -> vec2f {
  return vec2f(
    shape.inverse0.x * pos.x + shape.inverse0.y * pos.y + shape.inverse0.z,
    shape.inverse1.x * pos.x + shape.inverse1.y * pos.y + shape.inverse1.z,
  );
}

fn superellipseLength(v: vec2f, exponent: f32) -> f32 {
  let a = abs(v);
  return pow(pow(a.x, exponent) + pow(a.y, exponent), 1.0 / exponent);
}

// CPU hit testing mirrors this in renderer/interaction.ts. If this p-norm
// approximation changes, update that path at the same time.
fn sdSmoothRoundRect(localPos: vec2f, halfSize: vec2f, radius: f32, cornerSmoothing: f32) -> f32 {
  let cornerLimit = min(halfSize.x, halfSize.y);
  let clampedRadius = min(max(radius, 0.0), cornerLimit);
  let q = abs(localPos) - halfSize + vec2f(clampedRadius);
  let maxSmoothingThatFits = select(
    0.0,
    max(cornerLimit / max(radius, SDF_EPSILON) - 1.0, 0.0),
    radius > SDF_EPSILON,
  );
  let effectiveSmoothing = min(clamp(cornerSmoothing, 0.0, 1.0), maxSmoothingThatFits);
  let exponent = CIRCULAR_CORNER_EXPONENT + effectiveSmoothing * CORNER_SMOOTHING_EXPONENT_DELTA;
  let cornerDistance = superellipseLength(max(q, vec2f(0.0)), exponent);
  return cornerDistance + min(max(q.x, q.y), 0.0) - clampedRadius;
}

fn shapeDistanceFromLocal(shape: ShapeData, localPos: vec2f) -> f32 {
  let halfSize = shape.geometry.xy;
  let localDistance = sdSmoothRoundRect(
    localPos - halfSize,
    halfSize,
    shape.inverse1.w,
    shape.geometry.z,
  );
  return localDistance * shape.inverse0.w;
}

fn shapeDistance(shape: ShapeData, pos: vec2f) -> f32 {
  return shapeDistanceFromLocal(shape, shapeLocalPos(shape, pos));
}

fn shapeGradient(shape: ShapeData, pos: vec2f) -> vec2f {
  let eps = SDF_GRADIENT_STEP_PX;
  return normalizeSdfGradient(vec2f(
    shapeDistance(shape, pos + vec2f(eps, 0.0)) - shapeDistance(shape, pos - vec2f(eps, 0.0)),
    shapeDistance(shape, pos + vec2f(0.0, eps)) - shapeDistance(shape, pos - vec2f(0.0, eps)),
  ));
}

fn shapeSdfSample(shape: ShapeData, pos: vec2f) -> SdfSample {
  return SdfSample(
    shapeDistance(shape, pos),
    shapeGradient(shape, pos),
  );
}

fn sceneSdfSample(pos: vec2f, shapeCount: u32, smoothing: f32) -> SdfSample {
  var result = SdfSample(1e5, vec2f(0.0, -1.0));
  var found = false;

  for (var i = 0u; i < shapeCount; i = i + 1u) {
    let nextSample = shapeSdfSample(shapes[i], pos);
    if (!found) {
      result = nextSample;
      found = true;
    } else {
      result = smoothUnion(result, nextSample, smoothing);
    }
  }

  return result;
}

fn smootherstep(value: f32) -> f32 {
  let x = clamp(value, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

fn smootherstepDerivative(value: f32) -> f32 {
  let x = clamp(value, 0.0, 1.0);
  return 30.0 * x * x * (x * (x - 2.0) + 1.0);
}

fn convexSquircle(x: f32) -> vec2f {
  let u = 1.0 - clamp(x, 0.0, 1.0);
  let inside = max(1.0 - pow(u, 4.0), 0.0001);
  let height = sqrt(inside);
  let derivative = 2.0 * pow(u, 3.0) / sqrt(inside);
  return vec2f(height, derivative);
}

fn concaveCircle(x: f32) -> vec2f {
  let squircle = convexSquircle(x);
  return vec2f(1.0 - squircle.x, -squircle.y);
}

fn evaluateHeightProfile(profileIndex: f32, x: f32) -> vec2f {
  if (profileIndex < 0.5) {
    return convexSquircle(x);
  }

  if (profileIndex < 1.5) {
    return concaveCircle(x);
  }

  let convex = convexSquircle(x);
  let concave = concaveCircle(x);
  let blend = smootherstep(x);
  let blendDerivative = smootherstepDerivative(x);
  let height = mix(convex.x, concave.x, blend);
  let derivative = mix(convex.y, concave.y, blend) + (concave.x - convex.x) * blendDerivative;
  return vec2f(height, derivative);
}

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -3.0),
    vec2f(-1.0, 1.0),
    vec2f(3.0, 1.0),
  );

  let position = positions[vertexIndex];
  var output: VertexOutput;
  output.position = vec4f(position, 0.0, 1.0);
  output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  return output;
}
`,Se=`
${W}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let fragCoord = in.uv * globals.canvas.xy;
  let sdfSample = sceneSdfSample(fragCoord, shapeCount, globals.shape.x);
  let distance = sdfSample.distance;
  let fillMask = 1.0 - smoothstep(0.0, 1.4, distance);
  let pixelWidth = max(fwidth(distance), 0.75);
  let bezelWidth = max(globals.shape.y, pixelWidth * 2.0);
  let inwardDistance = max(-distance, 0.0);
  let bezelProgress = clamp(inwardDistance / bezelWidth, 0.0, 1.0);
  let surfaceDerivative = select(
    evaluateHeightProfile(globals.shape.w, bezelProgress).y,
    0.0,
    inwardDistance > bezelWidth,
  );
  let clampedSlope = min(surfaceDerivative, tan(1.4835298));
  let surfaceSlope = sdfSample.gradient * clampedSlope;

  return vec4f(surfaceSlope * fillMask, 0.0, fillMask);
}
`,Ce=`
${W}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let fragCoord = in.uv * globals.canvas.xy;
  let shadowCoord = fragCoord - globals.shadow.xy;
  let distance = sceneSdfSample(shadowCoord, shapeCount, globals.shape.x).distance - globals.shadow.z;
  let pixelWidth = max(fwidth(distance), 0.75);
  let alpha = 1.0 - smoothstep(0.0, pixelWidth, distance);

  return vec4f(0.0, 0.0, 0.0, alpha);
}
`,Ee=`
${ae.wgsl("Globals")}
${H}

@group(0) @binding(0) var shadowSampler: sampler;
@group(0) @binding(1) var sceneTexture: texture_2d<f32>;
@group(0) @binding(2) var shadowMaskTexture: texture_2d<f32>;
@group(0) @binding(3) var<uniform> globals: Globals;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let sceneColor = textureSampleLevel(sceneTexture, shadowSampler, in.uv, 0.0);
  let shadowMask = textureSampleLevel(shadowMaskTexture, shadowSampler, in.uv, 0.0).a;
  let containerOpacity = clamp(globals.container.x, 0.0, 1.0);
  let shadowOpacity = clamp(shadowMask * globals.shadowColor.a * containerOpacity, 0.0, 1.0);
  let color = mix(sceneColor.rgb, globals.shadowColor.rgb, shadowOpacity);

  return vec4f(color, sceneColor.a);
}
`,we=`
${W}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;
@group(0) @binding(2) var backgroundSampler: sampler;
@group(0) @binding(3) var backgroundTextureSharp: texture_2d<f32>;
@group(0) @binding(4) var backgroundTextureBlurred: texture_2d<f32>;
@group(0) @binding(5) var glassContentTexture: texture_2d<f32>;

${_e.wgsl("ContentData")}

@group(0) @binding(6) var<storage, read> contentEntries: array<ContentData>;
@group(0) @binding(7) var displacementFieldTexture: texture_2d<f32>;

fn sampleBackgroundSharp(uv: vec2f) -> vec3f {
  return textureSampleLevel(backgroundTextureSharp, backgroundSampler, uv, 0.0).rgb;
}

fn sampleBackgroundBlurred(uv: vec2f) -> vec3f {
  return textureSampleLevel(backgroundTextureBlurred, backgroundSampler, uv, 0.0).rgb;
}

fn sampleSurfaceSlope(uv: vec2f) -> vec2f {
  let field = textureSampleLevel(displacementFieldTexture, backgroundSampler, uv, 0.0);
  return select(vec2f(0.0), field.xy / max(field.a, SDF_EPSILON), field.a > SDF_EPSILON);
}

fn contentLocalPos(content: ContentData, glassLocalPos: vec2f) -> vec2f {
  return vec2f(
    content.inverse0.x * glassLocalPos.x + content.inverse0.y * glassLocalPos.y + content.inverse0.z,
    content.inverse1.x * glassLocalPos.x + content.inverse1.y * glassLocalPos.y + content.inverse1.z,
  );
}

fn sampleGlassContentAtlas(content: ContentData, localPos: vec2f) -> vec4f {
  let copiedSize = vec2f(content.inverse0.w, content.inverse1.w);
  if (
    any(copiedSize <= vec2f(0.0)) ||
    any(content.atlasRect.zw <= vec2f(0.0)) ||
    any(localPos < vec2f(0.0)) ||
    any(localPos > copiedSize)
  ) {
    return vec4f(0.0);
  }

  let atlasUv = content.atlasRect.xy + localPos * content.atlasRect.zw;
  let contentColor = textureSampleLevel(glassContentTexture, backgroundSampler, atlasUv, 0.0);
  return vec4f(contentColor.rgb, contentColor.a * clamp(content.opacity.x, 0.0, 1.0));
}

fn sampleGlassContentEntry(
  content: ContentData,
  glassLocalRed: vec2f,
  glassLocalGreen: vec2f,
  glassLocalBlue: vec2f,
  contentMask: f32,
) -> vec4f {
  if (contentMask <= 0.0) {
    return vec4f(0.0);
  }

  let contentRed = sampleGlassContentAtlas(content, contentLocalPos(content, glassLocalRed));
  let contentGreen = sampleGlassContentAtlas(content, contentLocalPos(content, glassLocalGreen));
  let contentBlue = sampleGlassContentAtlas(content, contentLocalPos(content, glassLocalBlue));
  let alpha = max(contentGreen.a, max(contentRed.a, contentBlue.a)) * contentMask;
  return vec4f(vec3f(contentRed.r, contentGreen.g, contentBlue.b), alpha);
}

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let fragCoord = in.uv * globals.canvas.xy;
  let background = sampleBackgroundSharp(in.uv);
  let containerOpacity = clamp(globals.container.x, 0.0, 1.0);

  let sdfSample = sceneSdfSample(fragCoord, shapeCount, globals.shape.x);
  let distance = sdfSample.distance;
  let fillMask = 1.0 - smoothstep(0.0, 1.4, distance);
  let gradient = sdfSample.gradient;
  let pixelWidth = max(fwidth(distance), 0.75);
  let specularDistanceUnitsPerPx = max(
    length(vec2f(dpdx(distance), dpdy(distance))),
    SPECULAR_DISTANCE_SCALE_FLOOR,
  );
  let specularDistancePx = distance / specularDistanceUnitsPerPx;
  let specularInwardDistancePx = max(-specularDistancePx, 0.0);
  let rimWidthPx = max(globals.specular.y, 0.0001);
  let specularOuterMask = 1.0 - smoothstep(0.0, SPECULAR_EDGE_FEATHER_PX, specularDistancePx);
  let specularInnerMask = 1.0 - smoothstep(
    rimWidthPx,
    rimWidthPx + SPECULAR_EDGE_FEATHER_PX,
    specularInwardDistancePx,
  );
  let rimBandMask = specularOuterMask * specularInnerMask;
  let rimNormal = gradient;
  let lightDir = normalize(
    select(vec2f(1.0, 0.0), globals.lighting.xy, dot(globals.lighting.xy, globals.lighting.xy) > 0.0001),
  );
  let mirroredLightDir = -lightDir;

  let bezelWidth = max(globals.shape.y, pixelWidth * 2.0);
  let inwardDistance = max(-distance, 0.0);
  let bezelProgress = clamp(inwardDistance / bezelWidth, 0.0, 1.0);
  let profileResult = evaluateHeightProfile(globals.shape.w, bezelProgress);
  let profileHeight = profileResult.x * bezelWidth;
  let flatHeight = evaluateHeightProfile(globals.shape.w, 1.0).x * bezelWidth;
  let surfaceHeight = globals.glass.x + select(profileHeight, flatHeight, inwardDistance > bezelWidth);
  let surfaceSlope = sampleSurfaceSlope(in.uv);

  // The displacement prepass filters the 2D bevel slope before we rebuild the
  // 3D surface normal. Keeping this as a surface field, rather than a final
  // pixel displacement, lets the glass and content refraction paths still use
  // their own IOR, depth, and dispersion settings.
  let surfaceNormal = normalize(vec3f(surfaceSlope, 1.0));
  let dispersion = max(globals.glass.w, 0.0);
  let baseIor = max(globals.glass.z, 1.0001);
  let refractedRayRed = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(baseIor + dispersion, 1.0001),
  );
  let refractedRayGreen = refract(vec3f(0.0, 0.0, -1.0), surfaceNormal, 1.0 / baseIor);
  let refractedRayBlue = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(baseIor - dispersion, 1.0001),
  );
  let displacementPxRed = select(
    refractedRayRed.xy / max(-refractedRayRed.z, 0.0001) * surfaceHeight * globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let displacementPxGreen = select(
    refractedRayGreen.xy / max(-refractedRayGreen.z, 0.0001) * surfaceHeight * globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let displacementPxBlue = select(
    refractedRayBlue.xy / max(-refractedRayBlue.z, 0.0001) * surfaceHeight * globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  if (globals.debug.x > 0.5) {
    // Signed pixel displacement is centered at 0.5 for display in the color target:
    // red/green hold x/y displacement, blue stays zero.
    let debugDisplacement = displacementPxGreen * DEBUG_DISPLACEMENT_ENCODE_SCALE + vec2f(0.5);
    let debugColor = mix(background, vec3f(debugDisplacement, 0.0), fillMask);
    return vec4f(mix(background, debugColor, containerOpacity), 1.0);
  }
  let contentBaseIor = max(globals.content.x, 1.0001);
  let contentRefractedRayRed = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(contentBaseIor + dispersion, 1.0001),
  );
  let contentRefractedRayGreen = refract(vec3f(0.0, 0.0, -1.0), surfaceNormal, 1.0 / contentBaseIor);
  let contentRefractedRayBlue = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(contentBaseIor - dispersion, 1.0001),
  );
  let contentDisplacementPxRed = select(
    contentRefractedRayRed.xy /
      max(-contentRefractedRayRed.z, 0.0001) *
      globals.content.y *
      globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let contentDisplacementPxGreen = select(
    contentRefractedRayGreen.xy /
      max(-contentRefractedRayGreen.z, 0.0001) *
      globals.content.y *
      globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let contentDisplacementPxBlue = select(
    contentRefractedRayBlue.xy /
      max(-contentRefractedRayBlue.z, 0.0001) *
      globals.content.y *
      globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let refractedUvRed = in.uv + displacementPxRed / globals.canvas.xy;
  let refractedUvGreen = in.uv + displacementPxGreen / globals.canvas.xy;
  let refractedUvBlue = in.uv + displacementPxBlue / globals.canvas.xy;
  let refractedColor = vec3f(
    sampleBackgroundBlurred(refractedUvRed).r,
    sampleBackgroundBlurred(refractedUvGreen).g,
    sampleBackgroundBlurred(refractedUvBlue).b,
  );
  let reflectedUv = in.uv + rimNormal * globals.specularSecondary.z / globals.canvas.xy;
  let reflectedColor = sampleBackgroundBlurred(reflectedUv);
  let glass = mix(refractedColor, globals.tint.rgb, globals.tint.a);
  let refractedLuma = dot(refractedColor, vec3f(0.2126, 0.7152, 0.0722));
  let reflectedLuma = dot(reflectedColor, vec3f(0.2126, 0.7152, 0.0722));

  // Reflection only shows when the reflected sample is bright enough and the refracted sample
  // underneath is dark enough to accept it.
  let reflectionPresence = smoothstep(0.2, 0.85, reflectedLuma);
  let refractionAcceptance = 1.0 - smoothstep(0.35, 0.85, refractedLuma);
  let reflectionBlend = reflectionPresence * refractionAcceptance;
  let edgeSpecularColor = mix(refractedColor, reflectedColor, reflectionBlend);

  // Content rendered into per-glass canvas children is sampled from its own sharp atlas,
  // refracted with the same displacement field, and then layered over the tinted backdrop
  // before any specular contributions are applied.
  var glassInterior = glass;
  for (var i = 0u; i < shapeCount; i = i + 1u) {
    let shape = shapes[i];
    let contentStart = u32(shape.contentRange.x);
    let contentCount = u32(shape.contentRange.y);
    let shapeDistanceAtFrag = shapeDistance(shape, fragCoord);
    let contentBand = max(globals.shape.x, pixelWidth);
    let contentMask = 1.0 - smoothstep(contentBand, contentBand + pixelWidth, shapeDistanceAtFrag);
    let glassLocalRed = shapeLocalPos(shape, fragCoord + contentDisplacementPxRed);
    let glassLocalGreen = shapeLocalPos(shape, fragCoord + contentDisplacementPxGreen);
    let glassLocalBlue = shapeLocalPos(shape, fragCoord + contentDisplacementPxBlue);

    for (var contentOffset = 0u; contentOffset < contentCount; contentOffset = contentOffset + 1u) {
      let contentLayer = sampleGlassContentEntry(
        contentEntries[contentStart + contentOffset],
        glassLocalRed,
        glassLocalGreen,
        glassLocalBlue,
        contentMask,
      );
      glassInterior = mix(glassInterior, contentLayer.rgb, contentLayer.a);
    }
  }

  // White specular is a separate rim-only highlight driven by 2D normal/light alignment and
  // then masked back to the configured rim band. The mask uses derivative-scaled
  // screen-pixel distance so smooth SDF blends do not stretch hairline highlights.
  let primaryBandProgress = clamp(
    specularInwardDistancePx / max(rimWidthPx, SPECULAR_EDGE_FEATHER_PX),
    0.0,
    1.0,
  );
  let oppositeBandProgress = primaryBandProgress;
  let primaryStrength = globals.specular.x - globals.specularSecondary.y * primaryBandProgress * primaryBandProgress;
  let oppositeStrength =
    globals.specularSecondary.x - globals.specularSecondary.y * oppositeBandProgress * oppositeBandProgress;
  let oppositeRimBandMask = rimBandMask;
  let rimSpecular = pow(max(dot(rimNormal, lightDir), 0.0), globals.specular.z);
  let mirroredRimSpecular = pow(max(dot(rimNormal, mirroredLightDir), 0.0), globals.specular.z);
  let primarySpecularOpacity = clamp(rimSpecular * primaryStrength, 0.0, 1.0);
  let oppositeSpecularOpacity = clamp(mirroredRimSpecular * oppositeStrength, 0.0, 1.0);
  let combinedRimSpecularOpacity = clamp(
    primarySpecularOpacity * rimBandMask + oppositeSpecularOpacity * oppositeRimBandMask,
    0.0,
    1.0,
  );
  let whiteSpecularOpacity = combinedRimSpecularOpacity * globals.specular.w;
  let coloredEdgeOpacity = combinedRimSpecularOpacity;
  let whiteSpecular = vec3f(1.0) * whiteSpecularOpacity;

  var color = background;
  if (fillMask > 0.0) {
    color = mix(color, glassInterior, fillMask);
    color = mix(color, edgeSpecularColor, coloredEdgeOpacity);
    color = color + whiteSpecular;
  }

  return vec4f(mix(background, color, containerOpacity), 1.0);
}
`,Pe=`
${W}

${Ae.wgsl("MetricsBounds")}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;
@group(0) @binding(2) var metricsSampler: sampler;
@group(0) @binding(3) var blurredBackdrop: texture_2d<f32>;
@group(0) @binding(4) var<uniform> metricsBounds: MetricsBounds;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let positionPx = mix(metricsBounds.bounds.xy, metricsBounds.bounds.zw, in.uv);
  let insideCanvas =
    all(positionPx >= vec2f(0.0)) &&
    all(positionPx <= globals.canvas.xy);
  let distance = sceneSdfSample(positionPx, shapeCount, globals.shape.x).distance;
  // This uses bezel width as the interior cutoff. For heavily fused shapes with
  // spacing wider than the bezel, the transition band can extend past this threshold,
  // but we accept that simplification for now because it does not occur in our target use cases.
  let isInterior = insideCanvas && distance <= -globals.shape.y;
  let color = textureSampleLevel(blurredBackdrop, metricsSampler, positionPx / globals.canvas.xy, 0.0).rgb;
  return vec4f(color, select(0.0, 1.0, isInterior));
}
`,Te=`
${Ie.wgsl("HtmlCompositeParams")}

@group(0) @binding(0) var compositeSampler: sampler;
@group(0) @binding(1) var sceneTexture: texture_2d<f32>;
@group(0) @binding(2) var htmlTexture: texture_2d<f32>;
@group(0) @binding(3) var<uniform> params: HtmlCompositeParams;

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -3.0),
    vec2f(-1.0, 1.0),
    vec2f(3.0, 1.0),
  );

  let position = positions[vertexIndex];
  var output: VertexOutput;
  output.position = vec4f(position, 0.0, 1.0);
  output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  return output;
}

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let sceneColor = textureSampleLevel(sceneTexture, compositeSampler, in.uv, 0.0);
  let fragCoord = in.uv * params.canvas.xy;
  let localPos = vec2f(
    params.inverse0.x * fragCoord.x + params.inverse0.y * fragCoord.y + params.inverse0.z,
    params.inverse1.x * fragCoord.x + params.inverse1.y * fragCoord.y + params.inverse1.z,
  );
  let copiedSize = vec2f(params.inverse0.w, params.inverse1.w);

  if (
    any(params.canvas.zw <= vec2f(0.0)) ||
    any(copiedSize <= vec2f(0.0)) ||
    any(localPos < vec2f(0.0)) ||
    any(localPos > copiedSize)
  ) {
    return sceneColor;
  }

  let htmlColor = textureSampleLevel(htmlTexture, compositeSampler, localPos * params.canvas.zw, 0.0);
  let htmlAlpha = htmlColor.a * clamp(params.opacity.x, 0.0, 1.0);
  return vec4f(mix(sceneColor.rgb, htmlColor.rgb, htmlAlpha), 1.0);
}
`,y={MAP_READ:1,UNIFORM:64,STORAGE:128,COPY_DST:8},w={COPY_SRC:1,TEXTURE_BINDING:4,COPY_DST:2,RENDER_ATTACHMENT:16},He={r:0,g:0,b:0,a:1};function x(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:n})}function je(e,t,n=He){e.beginRenderPass({colorAttachments:[{clearValue:n,loadOp:"clear",storeOp:"store",view:t.createView()}]}).end()}function b(e,{pipeline:t,bindGroup:n,target:i,clearValue:a=He}){let s=e.beginRenderPass({colorAttachments:[{clearValue:a,loadOp:"clear",storeOp:"store",view:i.createView()}]});s.setPipeline(t),s.setBindGroup(0,n),s.draw(3),s.end()}var Ze=class{constructor(e,t){r(this,"device");r(this,"encoder");r(this,"currentTexture");r(this,"nextTexture");this.device=e,this.encoder=e.createCommandEncoder(),this.currentTexture=t.sceneA,this.nextTexture=t.sceneB,je(this.encoder,this.currentTexture)}get current(){return this.currentTexture}get next(){return this.nextTexture}submitAndSwap(){this.device.queue.submit([this.encoder.finish()]),this.encoder=this.device.createCommandEncoder();let e=this.currentTexture;this.currentTexture=this.nextTexture,this.nextTexture=e}submit(){this.device.queue.submit([this.encoder.finish()])}},Je=6,z={r:0,g:0,b:0,a:0};function et(e,t){let n=Number.isFinite(t)?Math.max(0,Math.floor(t)):0,i=Number.isFinite(e)?Math.max(e,0):0;if(i<=0)return{skip:!0,level:0,scale:1,effectiveRadius:0};let a=Math.ceil(Math.log2(i/Je)),s=Math.min(Math.max(a,0),n),l=2**s;return{skip:!1,level:s,scale:l,effectiveRadius:i/l}}function K(e,t){let n=e.createShaderModule({code:$e}),i=e.createShaderModule({code:Qe}),a=e.createShaderModule({code:Ke}),s=y.UNIFORM|y.COPY_DST;return{pipelines:{downsample:Z(e,t,n),blur:Z(e,t,i),upsample:Z(e,t,a)},horizontalBuffer:new I(e,ie,s),verticalBuffer:new I(e,ie,s)}}function Q(e){e?.horizontalBuffer.destroy(),e?.verticalBuffer.destroy()}function j({device:e,sampler:t,encoder:n,source:i,radiusPx:a,chain:s,resources:l}){if(s.levels.length===0)return i;let o=et(a,s.levels.length-1);if(o.skip)return i;let c=i;for(let d=1;d<=o.level;d+=1){let v=s.levels[d],m=x(e,l.pipelines.downsample,[{binding:0,resource:t},{binding:1,resource:c.createView()}]);b(n,{pipeline:l.pipelines.downsample,bindGroup:m,target:v.ping,clearValue:z}),c=v.ping}let f=s.levels[o.level];tt(o.effectiveRadius,l.horizontalBuffer,l.verticalBuffer);let u=x(e,l.pipelines.blur,[{binding:0,resource:t},{binding:1,resource:c.createView()},{binding:2,resource:l.horizontalBuffer.bindingResource}]);b(n,{pipeline:l.pipelines.blur,bindGroup:u,target:f.pong,clearValue:z});let p=x(e,l.pipelines.blur,[{binding:0,resource:t},{binding:1,resource:f.pong.createView()},{binding:2,resource:l.verticalBuffer.bindingResource}]);b(n,{pipeline:l.pipelines.blur,bindGroup:p,target:f.ping,clearValue:z}),c=f.ping;for(let d=o.level-1;d>=0;d-=1){let v=s.levels[d],m=x(e,l.pipelines.upsample,[{binding:0,resource:t},{binding:1,resource:c.createView()}]);b(n,{pipeline:l.pipelines.upsample,bindGroup:m,target:v.pong,clearValue:z}),c=v.pong}return c}function Z(e,t,n){return e.createRenderPipeline({layout:"auto",vertex:{module:n,entryPoint:"vertexMain"},fragment:{module:n,entryPoint:"fragmentMain",targets:[{format:t}]},primitive:{topology:"triangle-list"}})}function tt(e,t,n){let i=Math.max(e,0);t.write({params:{directionX:1,directionY:0,radius:i}}),n.write({params:{directionX:0,directionY:1,radius:i}})}function F(e,t,n,i){return e.createTexture({size:{width:n,height:i,depthOrArrayLayers:1},format:t,usage:w.COPY_SRC|w.TEXTURE_BINDING|w.RENDER_ATTACHMENT|w.COPY_DST})}function J(e,t,n,i){let a=[],s=Math.max(Math.floor(n),1),l=Math.max(Math.floor(i),1);for(;a.push({ping:F(e,t,s,l),pong:F(e,t,s,l),width:s,height:l}),!(s===1&&l===1);)s=Math.max(Math.ceil(s/2),1),l=Math.max(Math.ceil(l/2),1);return{format:t,levels:a}}function ee(e){if(e)for(let t of e.levels)t.ping.destroy(),t.pong.destroy()}function Re(e){e&&(ee(e.backdropBlur),ee(e.displacementBlur),ee(e.shadowBlur),e.sceneA.destroy(),e.sceneB.destroy())}function nt(e){return ve(e)}function rt(e){return xe(e)}function De(e,t,n){return e<=0||t<=0||n<=0?0:e/t*n}function Me(e,t,n){return e<=0||t<=0||n<=0?0:e/t/n}var E=32,oe=256,st=oe*E;function it(e,t,n){return Math.min(Math.max(e,t),n)}function at(){return{minX:Number.POSITIVE_INFINITY,minY:Number.POSITIVE_INFINITY,maxX:Number.NEGATIVE_INFINITY,maxY:Number.NEGATIVE_INFINITY}}function N(e,t,n){e.minX=Math.min(e.minX,t),e.minY=Math.min(e.minY,n),e.maxX=Math.max(e.maxX,t),e.maxY=Math.max(e.maxY,n)}function ot(e){return Number.isFinite(e.minX)&&Number.isFinite(e.minY)&&Number.isFinite(e.maxX)&&Number.isFinite(e.maxY)&&e.maxX>e.minX&&e.maxY>e.minY}function te(e,t){if(e.length===0)return 0;if(e.length===1)return e[0];let n=it((e.length-1)*t,0,e.length-1),i=Math.floor(n),a=Math.ceil(n),s=n-i;return e[i]+(e[a]-e[i])*s}function lt(e){let t=new Uint8Array(e.getMappedRange()),n=[],i=0,a=0,s=0;for(let o=0;o<E;o+=1){let c=o*oe;for(let f=0;f<E;f+=1){let u=c+f*4;if(t[u+3]/255<=.5)continue;let d=t[u]/255,v=t[u+1]/255,m=t[u+2]/255,O=d*.2126+v*.7152+m*.0722;i+=d,a+=v,s+=m,n.push(O)}}if(n.length===0)return null;n.sort((o,c)=>o-c);let l=n.length;return{averageLinearColor:{r:i/l,g:a/l,b:s/l},averageLuminance:n.reduce((o,c)=>o+c,0)/l,luminanceP10:te(n,.1),luminanceP50:te(n,.5),luminanceP90:te(n,.9)}}var ct=class{constructor(e){r(this,"isDestroyed");r(this,"device",null);r(this,"stateByContainer",new WeakMap);r(this,"trackedContainers",new Set);r(this,"pendingStates",new Set);this.isDestroyed=e}setDevice(e){this.device=e;for(let t of this.trackedContainers){let n=this.stateByContainer.get(t);n&&this.ensureResources(n)}}setTracking(e,t){if(t){let i=this.getOrCreateState(e);i.cleanupAfterPending=!1,this.trackedContainers.add(e),this.ensureResources(i);return}this.trackedContainers.delete(e);let n=this.stateByContainer.get(e);if(n){if(n.metrics=null,n.inScene=!1,n.pendingReadback){n.cleanupAfterPending=!0;return}this.cleanupState(n)}}getMetrics(e){if(!this.trackedContainers.has(e))return null;let t=this.stateByContainer.get(e);return!t||!t.inScene?null:t.metrics}getTrackedState(e){return this.trackedContainers.has(e)?this.getOrCreateState(e):null}ensureResources(e){!this.device||e.readbackBuffer||(e.readbackBuffer=this.device.createBuffer({size:st,usage:y.MAP_READ|y.COPY_DST}))}markSceneMembership(e){for(let t of this.trackedContainers){let n=this.stateByContainer.get(t);n&&(n.inScene=e.has(t),n.inScene||(n.metrics=null))}}scheduleReadback(e){let t=e.readbackBuffer;!t||e.pendingReadback||(e.pendingReadback=!0,this.pendingStates.add(e),t.mapAsync(GPUMapMode.READ).then(()=>{if(this.isDestroyed()||!this.trackedContainers.has(e.container)||!e.inScene){e.metrics=null;return}let n=lt(t);if(!n){e.metrics=null;return}e.metrics=n}).catch(n=>{!this.isDestroyed()&&!e.cleanupAfterPending&&console.error(n),e.metrics=null}).finally(()=>{t.mapState==="mapped"&&t.unmap(),e.pendingReadback=!1,this.pendingStates.delete(e),(this.isDestroyed()||e.cleanupAfterPending)&&this.cleanupState(e)}))}destroy(){for(let e of this.trackedContainers){let t=this.stateByContainer.get(e);t&&(t.pendingReadback?t.cleanupAfterPending=!0:this.cleanupState(t))}this.trackedContainers.clear();for(let e of this.pendingStates)e.cleanupAfterPending=!0}getOrCreateState(e){let t=this.stateByContainer.get(e);return t||(t={container:e,readbackBuffer:null,metrics:null,pendingReadback:!1,inScene:!1,cleanupAfterPending:!1},this.stateByContainer.set(e,t),t)}cleanupState(e){if(e.pendingReadback){e.cleanupAfterPending=!0;return}e.metrics=null,e.inScene=!1,e.cleanupAfterPending=!1,this.pendingStates.delete(e),e.readbackBuffer?.destroy(),e.readbackBuffer=null}};function ht(e,t){return e==="hairline"?1:e*t}var ne="rgba16float",re="rgba8unorm";function ut(e){return e==="convex"?0:e==="concave"?1:2}var dt=class{constructor({device:e,format:t}){r(this,"backdropMetrics",new ct(()=>this.destroyed));r(this,"destroyed",!1);r(this,"currentDpr",1);r(this,"width",1);r(this,"height",1);r(this,"contentSource",null);r(this,"device");r(this,"format");r(this,"globalsBuffer");r(this,"shapesBuffer",null);r(this,"backdropMetricsBoundsBuffer");r(this,"htmlCompositeParamsBuffer");r(this,"emptyContentEntriesBuffer");r(this,"sampler");r(this,"backdropBlurResources");r(this,"displacementBlurResources");r(this,"shadowBlurResources");r(this,"displacementFieldPipeline");r(this,"shadowMaskPipeline");r(this,"shadowCompositePipeline");r(this,"glassPipeline");r(this,"htmlCompositePipeline");r(this,"backdropMetricsPipeline");r(this,"blitPipeline");r(this,"targets",null);r(this,"backdropMetricsTarget");this.device=e,this.format=t,this.sampler=e.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"});let n=y.UNIFORM|y.COPY_DST;this.globalsBuffer=new I(e,ae,n),this.backdropMetricsBoundsBuffer=new I(e,Ae,n),this.htmlCompositeParamsBuffer=new I(e,Ie,n),this.emptyContentEntriesBuffer=new be(e,_e,y.STORAGE|y.COPY_DST),this.emptyContentEntriesBuffer.ensureCapacity(0),this.backdropBlurResources=K(e,t),this.displacementBlurResources=K(e,ne),this.shadowBlurResources=K(e,re),this.displacementFieldPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Se}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Se}),entryPoint:"fragmentMain",targets:[{format:ne}]},primitive:{topology:"triangle-list"}}),this.glassPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:we}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:we}),entryPoint:"fragmentMain",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),this.shadowMaskPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Ce}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Ce}),entryPoint:"fragmentMain",targets:[{format:re}]},primitive:{topology:"triangle-list"}}),this.shadowCompositePipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Ee}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Ee}),entryPoint:"fragmentMain",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),this.htmlCompositePipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Te}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Te}),entryPoint:"fragmentMain",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),this.backdropMetricsPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Pe}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Pe}),entryPoint:"fragmentMain",targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),this.blitPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:ye}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:ye}),entryPoint:"fragmentMain",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),this.backdropMetricsTarget=e.createTexture({size:{width:E,height:E,depthOrArrayLayers:1},format:"rgba8unorm",usage:w.RENDER_ATTACHMENT|w.COPY_SRC}),this.backdropMetrics.setDevice(e)}setBackdropMetricsTracking(e,t){this.backdropMetrics.setTracking(e,t)}getBackdropMetrics(e){return this.backdropMetrics.getMetrics(e)}render(e){if(this.destroyed)return;this.width=Math.max(1,Math.floor(e.width)),this.height=Math.max(1,Math.floor(e.height)),this.currentDpr=Math.max(e.dpr,1e-4),this.contentSource=e.contentSource??null,this.syncTargets();let t=e.layers??(e.scene?nt(e.scene):[]);try{this.drawFrame(t,e.outputTexture,e.backdropTexture??null)}finally{this.contentSource=null}}destroy(){this.destroyed||(this.destroyed=!0,Re(this.targets),this.targets=null,this.backdropMetricsTarget.destroy(),this.globalsBuffer.destroy(),this.shapesBuffer?.destroy(),this.emptyContentEntriesBuffer.destroy(),Q(this.backdropBlurResources),Q(this.displacementBlurResources),Q(this.shadowBlurResources),this.backdropMetricsBoundsBuffer.destroy(),this.htmlCompositeParamsBuffer.destroy(),this.backdropMetrics.destroy())}syncTargets(){this.targets&&this.targets.backdropBlur.levels[0]?.width===this.width&&this.targets.backdropBlur.levels[0]?.height===this.height||(Re(this.targets),this.targets={backdropBlur:J(this.device,this.format,this.width,this.height),displacementBlur:J(this.device,ne,this.width,this.height),shadowBlur:J(this.device,re,this.width,this.height),sceneA:F(this.device,this.format,this.width,this.height),sceneB:F(this.device,this.format,this.width,this.height)})}ensureShapesBuffer(e){this.shapesBuffer||(this.shapesBuffer=new be(this.device,Be,y.STORAGE|y.COPY_DST)),this.shapesBuffer.ensureCapacity(e)}writeGlobals(e,t){let n=this.currentDpr;this.globalsBuffer.write({canvas:{width:this.width,height:this.height},container:{opacity:e.opacity},shape:{smoothing:e.spacing*n,bezelWidth:e.bezelWidth*n,shapeCount:t,surfaceProfile:ut(e.surfaceProfile)},sdf:{normalDivergenceBlendPower:e.normalDivergenceBlendPower,normalDivergenceBlendEnabled:e.normalDivergenceBlendEnabled?1:0},glass:{thickness:e.thickness*n,displacementFactor:e.displacementFactor,ior:e.ior,dispersion:e.dispersion},content:{ior:e.contentIor,depth:e.contentDepth*n},lighting:{x:Math.sin(e.lightDirection),y:-Math.cos(e.lightDirection)},specular:{strength:e.specularStrength,width:ht(e.specularWidth,n),sharpness:e.specularSharpness,opacity:e.specularOpacity},specularSecondary:{oppositeStrength:e.oppositeSpecularStrength,falloff:e.specularFalloff,reflectionOffset:e.reflectionOffset*n},tint:{r:e.tint.r,g:e.tint.g,b:e.tint.b,a:e.tint.a},shadow:{offsetX:e.shadowOffsetX*n,offsetY:e.shadowOffsetY*n,spread:e.shadowSpread*n,blur:e.shadowBlur*n},shadowColor:{r:e.shadowColor.r,g:e.shadowColor.g,b:e.shadowColor.b,a:e.shadowColor.a},debug:{displacement:e.debugDisplacement?1:0}})}writeBackdropMetricsBounds(e){this.backdropMetricsBoundsBuffer.write({bounds:{minX:e.minX,minY:e.minY,maxX:e.maxX,maxY:e.maxY}})}packShapes(e,t){let n=this.currentDpr,i=rt(e),a=at(),s=0;this.ensureShapesBuffer(i.length);let l=this.shapesBuffer;for(let o of i){let c=o.glass;if(c.width<=0||c.height<=0)continue;let f=q(t,o.transform),u=fe(f,n),p=de(u);if(!p)continue;let d=_(u,0,0),v=_(u,c.width,0),m=_(u,0,c.height),O=_(u,c.width,c.height);N(a,d.x,d.y),N(a,v.x,v.y),N(a,m.x,m.y),N(a,O.x,O.y);let le=this.contentSource?.getGlassContentRange?.(c),Oe=c.width*.5,Ge=c.height*.5;l?.writeAt(s,{inverse0:{a:p.a,c:p.c,e:p.e,minimumScale:pe(u)},inverse1:{b:p.b,d:p.d,f:p.f,cornerRadius:c.cornerRadius},geometry:{halfWidth:Oe,halfHeight:Ge,cornerSmoothing:c.cornerSmoothing},contentRange:{start:le?.start??0,count:le?.count??0}}),s+=1}return l?.upload(s),{shapeCount:s,bounds:ot(a)?a:null}}renderDisplacementField(e,t){if(!this.shapesBuffer?.buffer||!this.targets)return null;let n=this.targets.displacementBlur.levels[0],i=x(this.device,this.displacementFieldPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource}]);return b(e,{pipeline:this.displacementFieldPipeline,bindGroup:i,target:n.ping,clearValue:{r:0,g:0,b:0,a:0}}),j({device:this.device,sampler:this.sampler,encoder:e,source:n.ping,radiusPx:t.displacementBlur*this.currentDpr,chain:this.targets.displacementBlur,resources:this.displacementBlurResources})}renderShadow(e,t,n,i){if(i.opacity<=0||i.shadowColor.a<=0||!this.shapesBuffer?.buffer||!this.targets)return!1;let a=this.targets.shadowBlur.levels[0],s=x(this.device,this.shadowMaskPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource}]);b(e,{pipeline:this.shadowMaskPipeline,bindGroup:s,target:a.ping,clearValue:{r:0,g:0,b:0,a:0}});let l=j({device:this.device,sampler:this.sampler,encoder:e,source:a.ping,radiusPx:i.shadowBlur*this.currentDpr,chain:this.targets.shadowBlur,resources:this.shadowBlurResources}),o=x(this.device,this.shadowCompositePipeline,[{binding:0,resource:this.sampler},{binding:1,resource:t.createView()},{binding:2,resource:l.createView()},{binding:3,resource:this.globalsBuffer.bindingResource}]);return b(e,{pipeline:this.shadowCompositePipeline,bindGroup:o,target:n}),!0}shouldRenderShadow(e){return e.opacity>0&&e.shadowColor.a>0&&!!this.shapesBuffer?.buffer&&!!this.targets}renderBackdropMetrics(e,t,n,i){if(!this.shapesBuffer?.buffer||!n||t.pendingReadback)return!n&&!t.pendingReadback&&(t.metrics=null),!1;if(this.backdropMetrics.ensureResources(t),!t.readbackBuffer)return!1;this.writeBackdropMetricsBounds(n);let a=x(this.device,this.backdropMetricsPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource},{binding:2,resource:this.sampler},{binding:3,resource:i.createView()},{binding:4,resource:this.backdropMetricsBoundsBuffer.bindingResource}]);return b(e,{pipeline:this.backdropMetricsPipeline,bindGroup:a,target:this.backdropMetricsTarget,clearValue:{r:0,g:0,b:0,a:0}}),e.copyTextureToBuffer({texture:this.backdropMetricsTarget},{buffer:t.readbackBuffer,bytesPerRow:oe,rowsPerImage:E},{width:E,height:E,depthOrArrayLayers:1}),!0}renderContainer(e,t,n,i,a){if(!this.shapesBuffer?.buffer)return;let s=this.contentSource?.contentEntriesBindingResource??this.emptyContentEntriesBuffer.bindingResource,l=this.contentSource?.atlasTexture??t,o=x(this.device,this.glassPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource},{binding:2,resource:this.sampler},{binding:3,resource:t.createView()},{binding:4,resource:n.createView()},{binding:5,resource:l.createView()},{binding:6,resource:s},{binding:7,resource:i.createView()}]);b(e,{pipeline:this.glassPipeline,bindGroup:o,target:a})}writeHtmlCompositeParams(e){if(!e.inverseTransform)return;let t=e.inverseTransform;this.htmlCompositeParamsBuffer.write({canvas:{width:this.width,height:this.height,uScale:Me(e.deviceWidth,e.width,e.textureWidth),vScale:Me(e.deviceHeight,e.height,e.textureHeight)},inverse0:{a:t.a,c:t.c,e:t.e,copiedWidth:De(e.copiedDeviceWidth,e.deviceWidth,e.width)},inverse1:{b:t.b,d:t.d,f:t.f,copiedHeight:De(e.copiedDeviceHeight,e.deviceHeight,e.height)},opacity:{value:e.html.opacity}})}compositeHtmlLayer(e,t,n,i){if(!i.filteredTexture&&!i.texture||!i.inverseTransform)return;this.writeHtmlCompositeParams(i);let a=x(this.device,this.htmlCompositePipeline,[{binding:0,resource:this.sampler},{binding:1,resource:t.createView()},{binding:2,resource:(i.filteredTexture??i.texture).createView()},{binding:3,resource:this.htmlCompositeParamsBuffer.bindingResource}]);b(e,{pipeline:this.htmlCompositePipeline,bindGroup:a,target:n})}blitTexture(e,t,n){let i=x(this.device,this.blitPipeline,[{binding:0,resource:this.sampler},{binding:1,resource:t.createView()}]);b(e,{pipeline:this.blitPipeline,bindGroup:i,target:n})}drawFrame(e,t,n){if(this.destroyed||!this.targets)return;let i=new Set,a=new Ze(this.device,this.targets);n&&this.blitTexture(a.encoder,n,a.current);for(let s of e){if(s.child instanceof R){if(s.child.opacity<=0)continue;let d=this.contentSource?.getSceneHtmlEntry?.(s.child);if(!d||!d.texture||!d.inverseTransform)continue;this.compositeHtmlLayer(a.encoder,a.current,a.next,d),a.submitAndSwap();continue}if(s.child.opacity<=0)continue;let l=this.packShapes(s.child,s.transform);this.writeGlobals(s.child,l.shapeCount);let o=s.child.blur*this.currentDpr,c=j({device:this.device,sampler:this.sampler,encoder:a.encoder,source:a.current,radiusPx:o,chain:this.targets.backdropBlur,resources:this.backdropBlurResources});o<=0&&this.shouldRenderShadow(s.child)&&(c=this.targets.backdropBlur.levels[0].pong,this.blitTexture(a.encoder,a.current,c));let f=this.renderDisplacementField(a.encoder,s.child);if(!f)continue;let u=this.backdropMetrics.getTrackedState(s.child),p=!1;u&&(i.add(s.child),p=this.renderBackdropMetrics(a.encoder,u,l.bounds,c)),this.renderShadow(a.encoder,a.current,a.next,s.child)&&a.submitAndSwap(),this.renderContainer(a.encoder,a.current,c,f,a.next),a.submitAndSwap(),u&&p&&this.backdropMetrics.scheduleReadback(u)}this.backdropMetrics.markSceneMembership(i),this.blitTexture(a.encoder,a.current,t),a.submit()}};export{M as Container,D as Glass,B as Scene,dt as WebGpuGlassCore};
