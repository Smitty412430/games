// Light as a weapon: the small bolts every gun fires, and the lance. Both are lines that always face you, with a white-hot middle and a coloured glow.
import * as T from './three.js';
const VERT = `uniform vec2 px;varying vec2 q;varying float L;varying float m;
  void seg(vec3 A,vec3 B,float w){vec3 a=(viewMatrix*vec4(A,1.)).xyz,b=(viewMatrix*vec4(B,1.)).xyz;float n=-1.2;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}
    if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));vec2 s=b.xy/-b.z-a.xy/-a.z;float l=length(s);vec2 d=l>1e-6?s/l:vec2(1.,0.);vec2 e=vec2(-d.y,d.x);
    vec3 P=position.x<0.?a:b;float W=max(w*(position.x<0.?px.y:1.),-P.z*px.x);P.xy+=(d*sign(position.x)+e*position.y*2.)*W;float D=-(a.z+b.z)*.5;L=l*D/max(w,D*px.x);q=vec2(position.x<0.?-1.:L+1.,position.y*2.);m=position.x<0.?0.:length(B-A);gl_Position=projectionMatrix*vec4(P,1.);}`;
const quad = () => { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
const GLOW = { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending };
export class Bolts {
  constructor(scene, n) {
    const g = this.g = quad(), A = (k, w) => { const a = new T.InstancedBufferAttribute(new Float32Array(n * w), w).setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); return a; }; this.a = A('a', 3); this.b = A('b', 3); this.c = A('c', 4); this.n = n; this.i = 0;
    this.m = new T.Mesh(g, new T.ShaderMaterial({ ...GLOW, uniforms: { px: { value: new T.Vector2(0.0040, 1) } }, vertexShader: `attribute vec3 a,b;attribute vec4 c;varying vec3 h;${VERT}void main(){h=c.rgb;seg(a,b,c.w);}`,
      fragmentShader: 'varying vec2 q;varying float L,m;varying vec3 h;void main(){float s=max(0.,max(-q.x,q.x-L)),r=length(vec2(s,q.y));if(r>1.)discard;float core=smoothstep(.30,.12,r),g=pow(1.-r,2.6);gl_FragColor=vec4(h*(g*1.1+core*.5)+(vec3(.5)+min(h*.75,vec3(2.7)))*core,1.);}' })); this.m.frustumCulled = false; this.m.renderOrder = 3; scene.add(this.m);
  }
  begin() { this.i = 0; }
  add(a, b, col, w) { const i = this.i++; if (i >= this.n) return; this.a.setXYZ(i, a.x, a.y, a.z); this.b.setXYZ(i, b.x, b.y, b.z); this.c.setXYZW(i, col.r, col.g, col.b, w); }
  end() { this.g.instanceCount = Math.min(this.i, this.n); this.m.visible = this.i > 0; this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true; }
}
// the lance: a thick white-gold beam with light racing along it and a loose violet sheath, so it can never be mistaken for the guns
const noise = 'float h(float n){return fract(sin(n)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}';
export class Lance {
  constructor(scene) {
    this.u = { px: { value: new T.Vector2(0.011, 0.13) }, A: { value: new T.Vector3() }, B: { value: new T.Vector3() }, w: { value: 5 }, k: { value: 0 }, t: { value: 0 } };
    this.m = new T.Mesh(quad(), new T.ShaderMaterial({ ...GLOW, uniforms: this.u, vertexShader: `uniform vec3 A,B;uniform float w;${VERT}void main(){seg(A,B,w);}`,
      fragmentShader: `varying vec2 q;varying float L,m;uniform float k,t;${noise}void main(){float s=max(0.,max(-q.x,q.x-L)),y=q.y,f=m*.022;float r=length(vec2(s,y));if(r>1.)discard;float fl=.9+.1*sin(t*90.);
        float wob=(n1(f*3.-t*16.)-.5)*.10;float core=smoothstep(.17,.07,abs(y+wob*.3)+s);float body=exp(-pow(abs(y)/.24,2.))*(1.-s);float halo=pow(1.-r,2.4);float run=pow(.5+.5*sin(f*5.-t*46.),6.);
        float s1=exp(-pow((y-.34*sin(f*2.6-t*22.))/.055,2.)),s2=exp(-pow((y+.34*sin(f*2.6-t*22.+.6))/.055,2.));
        vec3 c=vec3(3.4,3.1,2.5)*core+vec3(2.5,1.02,.13)*body*(.45+.9*run)+vec3(.55,.15,.05)*halo+vec3(1.3,.5,3.2)*(s1+s2)*.6*(1.-s);gl_FragColor=vec4(c*k*fl,1.);}` })); this.m.geometry.instanceCount = 1; this.m.frustumCulled = false; this.m.renderOrder = 4; this.m.visible = false; scene.add(this.m);
  }
  /** k: how bright, w: how thick */
  show(a, b, k, w, t) { this.m.visible = k > 0.01; this.u.A.value.copy(a); this.u.B.value.copy(b); this.u.k.value = k; this.u.w.value = w; this.u.t.value = t; }
}
