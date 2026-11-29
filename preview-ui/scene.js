import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let active = false;
export async function start() {
  const host = document.querySelector('#scene');
  const status = document.querySelector('#status');
  if (!window.WebGLRenderingContext) throw new Error('WebGL indisponível');
  const mobile = matchMedia('(max-width: 700px)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const renderer = new T.WebGLRenderer({ antialias: !mobile, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1 : 1.5));
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.prepend(renderer.domElement);

  const scene = new T.Scene();
  scene.background = new T.Color(0x101923);
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room).texture;
  room.dispose(); pmrem.dispose();

  const camera = new T.PerspectiveCamera(36, 1, .1, 100);
  camera.position.set(7.1, 3.35, 8.8);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, .9, 0); controls.enablePan = false;
  controls.minDistance = 6.4; controls.maxDistance = 14;
  controls.maxPolarAngle = Math.PI * .48; controls.update();

  const mat = (color, metalness = 0, roughness = .5, extra = {}) => new T.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const concrete = mat(0x343b43, .22, .26);
  const dark = mat(0x111923, .55, .33);
  const blue = mat(0x0764dc, .62, .26);
  const yellow = mat(0xffbd28, .48, .31);
  const steel = mat(0x9ba8b4, .82, .24);
  const wall = mat(0x4b5660, .22, .67);
  const black = mat(0x111315, .08, .84);

  function box(w,h,d,x,y,z,material,cast=true,receive=true) {
    const mesh = new T.Mesh(new T.BoxGeometry(w,h,d), material);
    mesh.position.set(x,y,z); mesh.castShadow=cast; mesh.receiveShadow=receive; scene.add(mesh); return mesh;
  }
  function cylinder(rt,rb,h,x,y,z,material) {
    const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,16),material);m.position.set(x,y,z);m.castShadow=true;scene.add(m);return m;
  }

  // Full garage slab replaces the artificial platform beneath the vehicle.
  box(19,.26,17,0,-.2,0,concrete,false,true);
  // Subtle polished floor joints and dark perimeter channels.
  for (const x of [-8,-4,4,8]) box(.018,.003,16,x,-.067,0,mat(0x56616a,.25,.45),false,false);
  for (const z of [-7,7]) box(18,.02,.12,0,-.055,z,dark,false,false);

  // Back wall, ribbed metal cladding, and side returns.
  box(19,5,.25,0,2.35,-8.15,wall,false,false);
  for(let x=-9;x<=9;x+=.75) box(.028,4.5,.035,x,2.35,-7.99,steel,false,false);
  box(.25,4.6,16,-9.45,2.2,0,wall,false,false); box(.25,4.6,16,9.45,2.2,0,wall,false,false);
  // A lower wall guard and blue indirect light reveal the room depth.
  box(18,.12,.15,0,.5,-7.95,blue,false,false);

  // Twin post lift with yellow swing arms; the truck is centered between posts.
  for(const x of [-3.25,3.25]) {
    box(.32,3.9,.42,x,1.9,-.05,blue);
    box(.5,.14,.6,x,.08,-.05,dark);
    box(.4,.16,.55,x,3.55,-.05,steel);
    const arm1=box(1.35,.15,.2,x+(x<0? .72:-.72),.2,.45,yellow);
    arm1.rotation.y=x<0?.12:-.12;
    box(.24,.12,.24,x+(x<0?1.3:-1.3),.24,.6,dark);
    const arm2=box(1.1,.14,.18,x+(x<0?.68:-.68),.2,-.55,yellow);
    arm2.rotation.y=x<0?-.14:.14;
  }
  box(6.55,.13,.18,0,3.83,-.05,steel);

  // Tool cabinets and workbench along the rear wall.
  box(5.9,.9,.72,-5.75,.48,-7.25,dark);
  box(6.1,.08,.86,-5.75,.98,-7.2,steel);
  for(let i=0;i<8;i++) { box(.055,.58,.02,-8.2+i*.7,.45,-6.87,steel,false,false); box(.26,.04,.04,-7.93+i*.7,.58,-6.83,yellow,false,false); }
  box(2.1,1.35,.65,7.05,.7,-7.3,dark);
  for(let i=0;i<3;i++){box(2.12,.035,.7,7.05,.25+i*.42,-6.94,steel,false,false);box(.14,.06,.03,6.3,.25+i*.42,-6.55,yellow,false,false);}
  // Pegboard and readable tool silhouettes.
  box(4.4,1.55,.12,-5.8,2.1,-7.78,dark,false,false);
  for(let i=0;i<7;i++){
    const t=box(.055,.55,.07,-7.5+i*.55,2.15,-7.65, i%2?steel:yellow,false,false);
    t.rotation.z=(i-3)*.08;
  }
  for(let x of [-8.1,8.35]) for(let y of [.35,.7,1.05]) box(.2,.06,.025,x,y,-6.75,yellow,false,false);

  // Suspended linear luminaires and soft blue side wash.
  for(const x of [-5.7,0,5.7]){
    cylinder(.035,.035,.75,x,4.45,-1.1,steel);box(2.8,.1,.46,x,4.05,-1.1,steel,false,false);
    box(2.5,.035,.26,x,3.98,-1.1,mat(0xe5f2ff,.05,.18,{emissive:0x9dcaff,emissiveIntensity:1.3}),false,false);
  }
  const hemi=new T.HemisphereLight(0xdceaff,0x333d46,1.45);scene.add(hemi);
  const key=new T.DirectionalLight(0xfff5e7,3.1);key.position.set(-4,8,5);key.castShadow=!mobile;key.shadow.mapSize.set(mobile?512:1024,mobile?512:1024);Object.assign(key.shadow.camera,{left:-9,right:9,top:8,bottom:-8});scene.add(key);
  const cool=new T.PointLight(0x1975ff,75,16);cool.position.set(-7,2.7,-3.5);scene.add(cool);
  const fill=new T.PointLight(0x358eff,55,15);fill.position.set(7,2.8,-3.5);scene.add(fill);
  for(const x of [-5.7,0,5.7]){const l=new T.PointLight(0xe2efff,mobile?18:28,8);l.position.set(x,3.8,-1);scene.add(l);}

  const draco = new DRACOLoader();
  draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/');
  const loader=new GLTFLoader();loader.setDRACOLoader(draco);
  let gltf;
  try { gltf=await loader.loadAsync('./assets/hilux.glb'); } finally { draco.dispose(); }
  const model=gltf.scene;
  const initial=new T.Box3().setFromObject(model), size=initial.getSize(new T.Vector3());
  model.scale.setScalar(5.15/Math.max(size.x,size.y,size.z));
  // Rotate 90° in plan so the Hilux sits lengthwise between the lift posts.
  model.rotation.y=Math.PI/2;
  const bounds=new T.Box3().setFromObject(model), center=bounds.getCenter(new T.Vector3());
  model.position.set(-center.x,.03-bounds.min.y,-center.z);
  model.traverse(o=>{if(o.isMesh){o.castShadow=!mobile;o.receiveShadow=true; if(o.material){const materials=Array.isArray(o.material)?o.material:[o.material];for(const m of materials){if('roughness' in m)m.roughness=Math.min(m.roughness??.5,.34);if('metalness' in m)m.metalness=Math.max(m.metalness??0,.12);if(m.map)m.map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());}}}});
  scene.add(model);

  let visible=true, dirty=true, frame=0;
  const ro=new ResizeObserver(()=>{dirty=true;});ro.observe(host);
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)dirty=true;},{threshold:.05});io.observe(host);
  controls.addEventListener('change',()=>{dirty=true;});
  function render(){frame=requestAnimationFrame(render);if(!visible||!dirty)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);dirty=false;}
  render(); active=true;
  status.textContent='Hilux 3D · arraste para girar · role para aproximar';
  const loadButton=document.querySelector('#load');
  loadButton.hidden=true;
  loadButton.style.display='none';
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();controls.dispose();renderer.dispose();},{once:true});
}
