// Each vertex has a stable grid coordinate and a seed shared by the three projections.
const vertex = `#version 300 es
precision highp float;
uniform vec2 size, pointer;
uniform vec3 weights, pulse;
uniform float scroll, ratio, cols, count, clock;
out vec3 color;

mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(float n) {return fract(sin(n*12.9898)*43758.5453);}
float ridge(vec2 p,vec2 center,float width){
  vec2 q=(p-center+vec2(.09*sin(12.*p.y),0.))/vec2(width,.21);
  return exp(-dot(q,q));
}
void main() {
  float id=float(gl_VertexID);
  float u=mod(id,cols)/cols, v=floor(id/cols)*cols/count;
  float x=(u-.5)*2.6, seed=hash(id), jitter=hash(id+98.1);
  vec2 p=vec2(x+.032*sin(clock*.54+v*5.),v+.017*sin(clock*.62+x*5.));
  float h=.46*ridge(p,vec2(.06,.26),.24)+.36*ridge(p,vec2(.46,.58),.31)
    +.23*ridge(p,vec2(-.35,.65),.29)+.065*sin(7.*x+9.*v+clock*.58)
    +.028*cos(19.*x-13.*v-clock*.72)+.012*sin(35.*x+21.*v);
  float d=1./(1.45-v*.96-scroll*.22);
  vec2 ground=vec2((x+pointer.x*.14*(v-.32))*d,
    -.03+d*(.32*v-h+pointer.y*.105*(v-.45))+scroll*(.33-v*.28))*size;

  // Latitude bands, with a second inclined orbital belt.
  float a=u*6.2831853+pointer.x*.9+scroll*1.4+clock*.22;
  float b=acos(2.*v-1.);
  vec3 sphere=vec3(cos(a)*sin(b),cos(b),sin(a)*sin(b));
  float shell=1.+.035*sin(a*8.+b*11.-clock*1.8)*sin(7.*b-a*3.);
  sphere*=shell;
  if(seed>.89) sphere=vec3(cos(a)*1.42,(v-.5)*.05,sin(a)*1.42);
  sphere.yz=turn(.3+pointer.y*.5+.12*sin(clock*.57))*sphere.yz;
  sphere.xy=turn(-.44)*sphere.xy;
  float radius=min(size.x*.19,size.y*.29);
  vec2 globe=sphere.xy*radius*(1.+.12*sphere.z);

  // Spiral density arms with an oblique camera.
  float r=pow(jitter,.79);
  float phi=mod(id,4.)*1.570796+5.4*r+(seed-.5)*.64+pointer.x*.55+scroll*1.9+clock*.18;
  vec3 star=vec3(cos(phi)*r,sin(phi)*r,(hash(id+203.5)-.5)*(.13-.08*r));
  star.yz=turn(.94+pointer.y*.37+.12*sin(clock*.4))*star.yz;
  star.xy=turn(-.52)*star.xy;
  vec2 galaxy=star.xy*radius*1.58;
  float scatter=max(0.,1.-dot(weights,weights));
  vec2 pos=ground*weights.x+globe*weights.y+galaxy*weights.z;
  pos=turn(scatter*.65)*pos+vec2(seed-.5,jitter-.5)*radius*scatter;
  pos.y+=scroll*size.y*.24*(1.-weights.x);
  vec2 delta=pos-pulse.xy;
  float wave=max(0.,1.-pulse.z)*exp(-pow(abs(length(delta)/size.x-pulse.z*.85)/.048,2.));
  pos+=delta/max(1.,length(delta))*wave*radius*.18;
  float intensity=dot(weights,vec3(.18+h*1.4+v*.19,.11+.42*max(0.,sphere.z)+.17*seed,.11+.44*seed*seed));
  float highlight=step(.985,seed);
  color=mix(vec3(1.,.66,.15),vec3(1.,.94,.64),highlight+wave*.45)
    *max(.05,intensity+wave+highlight*.45);
  gl_Position=vec4(pos/size*vec2(2.,-2.),0.,1.);
  gl_PointSize=ratio*(dot(weights,vec3(1.55+d*.9,1.95,1.4+seed))+wave*3.+highlight*2.);
}`

const fragment = `#version 300 es
precision mediump float;
in vec3 color;
out vec4 pixel;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float falloff=max(0.,1.-dot(q,q));
  pixel=vec4(color*falloff,falloff);
}`

export function createScene(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)
  const location = (key: string) => gl.getUniformLocation(program, key)
  const size = location("size"),
    ratio = location("ratio"),
    cols = location("cols"),
    count = location("count")
  const clock = location("clock"),
    pointer = location("pointer"),
    weights = location("weights"),
    scroll = location("scroll"),
    pulse = location("pulse")
  let total = 0
  return {
    resize(w: number, h: number, scale: number) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      const columns = w < 640 ? 240 : 420
      total = columns * (w < 640 ? 80 : 132)
      gl.uniform2f(size, w, h)
      gl.uniform1f(cols, columns)
      gl.uniform1f(count, total)
      gl.uniform1f(ratio, scale * Math.min(1.18, w / 600))
    },
    draw(
      x: number,
      y: number,
      blend: number[],
      progress: number,
      px: number,
      py: number,
      age: number,
      seconds: number
    ) {
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(clock, seconds)
      gl.uniform2f(pointer, x, y)
      gl.uniform3fv(weights, blend)
      gl.uniform1f(scroll, progress)
      gl.uniform3f(pulse, px, py, age)
      gl.drawArrays(gl.POINTS, 0, total)
    },
    dispose() {
      gl.deleteProgram(program)
    },
  }
}
