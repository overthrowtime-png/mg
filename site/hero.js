// Rest and outer positions are percentages of the square product stage.
// Each arc stays on its own side of the bottle's tilted axis.
// Model, resting x/y, width, tilt, layer, exit x/y, roll in degrees, signed turn amplitude.
// Retail prices in VND. Source https://morning-green.vercel.app/shop
// Ingredient lists follow the full Vietnamese labels embedded in each .blend.
const money = value => value.toLocaleString('vi-VN')+'đ';
const menu = {};
for (const [id,name,k,ingredients,color] of [
 ['s01','Gọn Bụng Nhẹ Tênh',69,'Bó xôi, lê, dưa leo, cần tây, chanh','cbd99a'],
 ['s02','Da Sáng Dáng Gọn',65,'Bó xôi, dưa leo, dứa, chanh, xoài','e2de9c'],
 ['s03','Thải Độc Thanh Lọc',65,'Bó xôi, táo, cần tây, chanh, ngò tây, gừng','a7cfad'],
 ['s04','Eo Thon Cực Chill',65,'Ổi, táo, chanh, hạt chia, dưa leo, bó xôi','c1daa1'],
 ['s05','No Lâu Bền Bỉ',69,'Bó xôi, sữa đậu nành, chuối, bơ, bột quế, mật ong','dbce9e'],
 ['s06','No Lành Thanh Dáng',69,'Bó xôi, sữa đậu nành, táo, bơ, hạt lanh','bdd6b3'],
 ['s07','Bền Sức Tôn Dáng',69,'Bó xôi, sữa đậu nành, xoài, bơ, bí ngòi, hạt lanh','e8d397'],
 ['s08','Trà Xanh Thanh Lọc',65,'Bó xôi, trà xanh, dứa, táo, dưa leo, cần tây, bạc hà','afcba8'],
 ['s09','Hồng Hào Rạng Rỡ',69,'Dâu tây, chuối, củ dền, sữa chua, sữa đậu nành','eabad1'],
 ['s10','Tỏa Sáng Xuất Thần',65,'Cà rốt, khoai lang, xoài, cam, hạt lanh, gừng','f2bd7f'],
 ['s11','Da Mướt Mịn Màng',69,'Nước dừa, xoài, dứa, dưa leo, chanh, bạc hà, hạt chia','c0dbbe'],
 ['s12','Dưỡng Dáng Êm Bụng',75,'Sữa yến mạch, sữa chua, xoài, chuối, bí ngòi, hạt chia','e5cea1'],
 ['j01','Dáng Thon Cực Phẩm',85,'Thơm, ổi, bó xôi','b3d5ae'],
 ['j02','Táo Khoẻ Đẹp Da',89,'Táo, cam, cà rốt','f6ca90'],
 ['j03','Tiên Nữ Tỷ Tỷ',79,'Cà rốt, cam, nghệ, nước dừa','f6c891'],
 ['j04','Tươi Trẻ Rạng Ngời',85,'Cà rốt, cà chua, củ dền, táo, cần tây, cam','eeb2a7'],
 ['j05','Sắc Vóc Tuyệt Mỹ',79,'Bó xôi, dưa leo, ổi, cần tây','abcbbc'],
 ['j06','Cần Tây Thanh Mát',85,'Cần tây, táo, dưa leo','b5d4a5'],
 ['j07','Cần Tây Chân Ái',89,'Cần tây','cee1a9']
]) menu[id]={id,name,price:k*1000,ingredients,color,type:id[0]==='j'?'Nước ép':'Sinh tố'};
const plans=[
 [1,1,5,349],[2,1,6,419],[3,3,5,1029],[7,5,2,739],[9,5,3,1049],
 [4,5,5,1699],[8,7,2,1029],[10,7,3,1459],[5,7,5,2379],[6,14,5,4749]
].map(([num,days,daily,k])=>({id:'p'+String(num).padStart(2,'0'),days,daily,count:days*daily,price:k*1000,name:'Gói '+days+' ngày · '+daily+' chai/ngày'}));

const products = [
  {
    id: 's01', name: 'Gọn Bụng Nhẹ Tênh', type: 'Sinh tố rau tươi',
    ingredients: 'Bó xôi, lê, dưa leo, cần tây và chanh.',
    produce: [
      ['spinach', 26, 21, 29, -27, 'back', 30, 10, 21, .75],
      ['celery', 86.3, 67, 26, -35, 'back', 92, 68, 18, .81],
      ['lemon', 66.5, 86.5, 19.5, -19, 'front', 76, 80, -29, -1],
      ['pear', 88, 36, 24.5, 12, 'front', 88.5, 48, 22, .98],
      ['cucumber', 13.6, 55, 27.5, 9, 'front', 11.5, 36, -24, .95]
    ]
  },
  {
    id: 'j04', name: 'Tươi Trẻ Rạng Ngời', type: 'Nước ép rau củ',
    ingredients: 'Cà rốt, cà chua, củ dền, táo, cần tây và cam.',
    produce: [
      ['carrot', 29, 17.5, 31, 9, 'back', 26, 12, -26, -.96],
      ['celery', 86.3, 67, 26, -35, 'back', 92, 68, 18, .81],
      ['orange', 87, 36.5, 26.5, -12, 'front', 90, 29, 27, 1],
      ['apple', 66.5, 86.5, 19.5, -4, 'front', 76, 80, -24, -.92],
      ['beet', 9.5, 69.8, 21.6, -13, 'overlay', 4.4, 77, -26, .86],
      ['tomato', 13.5, 43, 21.7, -7, 'front', 9.1, 59, 23, -.89]
    ]
  },
  {
    id: 's02', name: 'Da Sáng Dáng Gọn', type: 'Sinh tố rau tươi',
    ingredients: 'Bó xôi, dưa leo, dứa, chanh và xoài.',
    produce: [
      ['pineapple', 27, 21, 31, 12, 'back', 30, 12, -22, -.94],
      ['spinach', 86, 67, 25, -32, 'back', 92, 66, 25, .87],
      ['lemon', 66.5, 86.5, 19.5, -19, 'front', 76, 80, -29, -1],
      ['mango', 87, 36.5, 23, 17, 'front', 89, 48, 25, .97],
      ['cucumber', 13.6, 55, 27.5, 9, 'front', 11.5, 36, -24, .95]
    ]
  },
  {
    id: 'j03', name: 'Tiên Nữ Tỷ Tỷ', type: 'Nước ép rau củ',
    ingredients: 'Cà rốt, cam, nghệ và nước dừa.',
    produce: [
      ['carrot', 29, 17.5, 31, 9, 'back', 26, 12, -26, -.96],
      ['turmeric', 13.5, 56, 23, -8, 'back', 19, 32, -12, .78],
      ['coconut', 85.9, 43, 27.4, -7, 'front', 89, 55, 23, .96],
      ['orange', 72, 81, 26.5, -12, 'front', 76, 80, -24, -1]
    ]
  },
  {
    id: 'j01', name: 'Dáng Thon Cực Phẩm', type: 'Nước ép rau củ',
    ingredients: 'Thơm (dứa), ổi và bó xôi.',
    produce: [
      ['pineapple', 27, 21, 31, 12, 'back', 30, 12, -22, -.94],
      ['spinach', 13, 56, 25.5, -27, 'back', 18, 35, 29, .95],
      ['guava', 86.5, 44, 25, 24, 'front', 89, 54, 23, .95],
      ['spinach', 72, 81, 25, 53, 'front', 77, 82, -25, -.83]
    ]
  }
];

const runtime = { current: 0, pending: null, queued: null, busy: false };
const hero = document.querySelector('.hero');
const stage = hero.querySelector('.stage');
// On grid-based mobile layouts, mirror the real stage layout without a per-frame read.
const foregroundStage=hero.querySelector('.stage-foreground');
function alignForegroundStage(){
  foregroundStage.style.setProperty('--foreground-x',stage.offsetLeft+'px');
  foregroundStage.style.setProperty('--foreground-y',stage.offsetTop+'px');
  foregroundStage.style.setProperty('--foreground-size',stage.offsetWidth+'px');
}
alignForegroundStage();
if(typeof ResizeObserver!=='undefined'){
 const alignmentObserver=new ResizeObserver(alignForegroundStage);
 for(const el of [hero,stage,hero.querySelector('.intro'),hero.querySelector('.header')])if(el)alignmentObserver.observe(el);
}
window.addEventListener('resize',alignForegroundStage,{passive:true});
document.fonts?.ready.then(alignForegroundStage);

const opening = stage.querySelector('.opening');
const introVideo=opening?.querySelector('.opening-video');
let introReady=false,introIntent=!!window.__mgIntroIntent,introHandoff=false,introWarmTimer=0;
const cardList = document.querySelector('.cards');
cardList.replaceChildren();
function videoPose(now,mediaTime){
  if(!introVideo||!opening?.isConnected||!opening.classList.contains('video-ready'))return false;
  const phase=2*Math.PI*((mediaTime??introVideo.currentTime)%2.4)/2.4;
  const yaw=7.4*Math.sin(phase);
  elapsed=.75*(1-Math.cos(phase));
  sight.yaw=sight.target=sight.filtered=sight.mouseYaw=yaw;sight.velocity=7.4*2*Math.PI/2.4*Math.cos(phase);
  sight.lastMouse=now;sight.time=now;sight.last=null;
  followPointer(0);floatAt(arrived(),elapsed);return true;
}
function endOpening(){clearTimeout(introWarmTimer);if(introVideo)introVideo.pause();opening?.remove();pumpProduce();}


const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// The hero has no toolbar. Keep an explicit site preference independent
// of the OS default and of any button, including during flavour switches.
const motionKey = 'morning-green:motion:' + location.pathname.replace(/\/index\.html$/, '/');
function savedMotion() {
  try {
    const value = localStorage.getItem(motionKey);
    if (value === 'on' || value === 'off') return value;
  } catch { /* Storage may be blocked in private browsing. */ }
  return 'system';
}
function initialMotion() {
  const url = new URL(location.href);
  const choice = url.searchParams.get('motion');
  if (!['on', 'off', 'system'].includes(choice)) return savedMotion();
  try {
    if (choice === 'system') localStorage.removeItem(motionKey);
    else localStorage.setItem(motionKey, choice);
    // Sharing the normal address should leave other viewers' settings alone.
    url.searchParams.delete('motion');
    history.replaceState(history.state, '', url.href);
  } catch { /* Keep the explicit choice in the URL if storage is unavailable. */ }
  return choice;
}
let motionChoice = initialMotion();
function syncScrollMode() {
  document.documentElement.toggleAttribute('data-scroll-motion', motionChoice !== 'off');
}
syncScrollMode();
// New visits start rotating without a click, query parameter or saved state.
// Reduced motion softens the idle movement. Only a direct opt-out pauses it.
let motionEnabled = motionChoice !== 'off';
function gentleMotion() {
  return motionChoice === 'system' && reducedMotion.matches;
}
hero.dataset.motion = motionEnabled ? 'on' : 'off';
const switchDuration = 820;

hero.style.setProperty('--pace', Math.round(switchDuration * .52) + 'ms');
const front = document.querySelector('.primary-bottle');
const rotor = stage.querySelector('.turntable');
const printFace = document.createElement('div');
printFace.className = 'fine-print';
stage.querySelector('.tilt').append(printFace);
function loadPrint(product) {
  if (product.print) return;
  const img = new Image();
  img.alt = '';
  img.decoding = 'async';
  product.print = img;
  const file = 'assets/print-composite/' + product.id + '.webp?v=registered3';
  img.src = typeof labelFiles === 'undefined' ? file : labelFiles[product.id];
  product.printTask = img.decode().then(() => {
    product.printReady = true;
    if (product === arrived()) sight.last = null;
  }).catch(() => { product.printReady = false; });
}
// The lower text and QR share one original texture, sampled independently
// of the two rotating frames. Coordinates refer to the 384 x 960 camera.
const labelProjection=[[216.754,4.26,0.0,432.781,151.5,665.583],[217.271,4.083,0.017,432.775,152.414,665.65],[217.789,3.906,0.035,432.77,153.327,665.716],[218.306,3.729,0.052,432.764,154.241,665.782],[218.823,3.552,0.069,432.759,155.155,665.848],[219.341,3.375,0.087,432.753,156.069,665.914],[219.858,3.198,0.104,432.748,156.982,665.98],[220.22,3.37,0.09,432.585,157.822,665.921],[220.583,3.542,0.076,432.422,158.661,665.862],[220.945,3.714,0.063,432.259,159.501,665.803],[221.307,3.885,0.049,432.097,160.341,665.744],[221.669,4.057,0.035,431.934,161.18,665.685],[222.031,4.229,0.021,431.771,162.02,665.626],[222.373,3.974,0.018,431.91,163.017,665.683],[222.715,3.72,0.014,432.05,164.013,665.741],[223.058,3.465,0.011,432.189,165.01,665.798],[223.4,3.211,0.007,432.329,166.007,665.855],[223.742,2.956,0.004,432.468,167.003,665.912],[224.084,2.701,0.0,432.608,168.0,665.97],[224.357,2.43,0.023,432.412,168.882,665.936],[224.631,2.158,0.046,432.217,169.763,665.902],[224.904,1.887,0.069,432.021,170.644,665.868],[225.177,1.615,0.091,431.826,171.526,665.834],[225.451,1.344,0.114,431.63,172.408,665.8],[225.724,1.072,0.137,431.435,173.289,665.766],[225.908,1.113,0.119,431.443,174.191,665.781],[226.084,1.143,0.102,431.45,175.094,665.794],[226.251,1.164,0.086,431.458,175.997,665.807],[226.41,1.176,0.071,431.464,176.902,665.82],[226.56,1.179,0.058,431.471,177.807,665.831],[226.701,1.173,0.045,431.477,178.713,665.842],[226.833,1.158,0.034,431.482,179.619,665.853],[226.956,1.136,0.024,431.488,180.527,665.862],[227.07,1.105,0.014,431.492,181.435,665.871],[227.175,1.068,0.006,431.497,182.343,665.88],[227.27,1.023,-0.001,431.501,183.253,665.887],[227.356,0.972,-0.008,431.504,184.163,665.894],[227.433,0.914,-0.014,431.508,185.073,665.901],[227.5,0.85,-0.019,431.511,185.984,665.907],[227.557,0.78,-0.023,431.513,186.895,665.912],[227.605,0.705,-0.027,431.515,187.807,665.916],[227.643,0.624,-0.03,431.517,188.72,665.921],[227.671,0.539,-0.032,431.519,189.632,665.924],[227.688,0.449,-0.034,431.52,190.545,665.927],[227.696,0.355,-0.036,431.521,191.459,665.929],[227.694,0.257,-0.037,431.522,192.372,665.931],[227.681,0.155,-0.037,431.522,193.286,665.932],[227.657,0.051,-0.038,431.522,194.2,665.933],[227.624,-0.057,-0.038,431.522,195.115,665.933],[227.579,-0.167,-0.037,431.522,196.029,665.933],[227.524,-0.28,-0.037,431.521,196.944,665.932],[227.459,-0.395,-0.036,431.52,197.858,665.931],[227.382,-0.511,-0.036,431.519,198.773,665.929],[227.294,-0.628,-0.035,431.517,199.688,665.927],[227.196,-0.747,-0.034,431.516,200.603,665.925],[227.086,-0.866,-0.033,431.514,201.517,665.921],[226.965,-0.985,-0.033,431.512,202.432,665.918],[226.833,-1.105,-0.032,431.51,203.347,665.914],[226.689,-1.224,-0.032,431.507,204.261,665.909],[226.534,-1.343,-0.032,431.504,205.175,665.904],[226.367,-1.461,-0.032,431.502,206.089,665.899],[226.189,-1.577,-0.032,431.499,207.003,665.894],[225.998,-1.692,-0.033,431.496,207.917,665.887],[225.796,-1.805,-0.034,431.492,208.83,665.881],[225.582,-1.916,-0.035,431.489,209.743,665.874],[225.356,-2.025,-0.038,431.485,210.656,665.867],[225.118,-2.13,-0.04,431.482,211.568,665.859],[224.867,-2.233,-0.043,431.478,212.48,665.852],[224.604,-2.331,-0.047,431.474,213.391,665.843],[224.329,-2.427,-0.052,431.47,214.302,665.835],[224.041,-2.518,-0.057,431.466,215.212,665.826],[223.741,-2.604,-0.063,431.461,216.122,665.817],[223.428,-2.686,-0.07,431.457,217.031,665.807],[223.102,-2.762,-0.077,431.453,217.94,665.797],[222.763,-2.834,-0.086,431.448,218.848,665.787],[222.412,-2.899,-0.095,431.444,219.755,665.777],[222.047,-2.959,-0.106,431.439,220.662,665.766],[221.669,-3.012,-0.117,431.435,221.568,665.756],[221.278,-3.058,-0.13,431.43,222.473,665.745],[220.873,-3.098,-0.144,431.426,223.377,665.733],[220.456,-3.13,-0.159,431.421,224.28,665.722],[220.024,-3.154,-0.175,431.416,225.183,665.71],[219.579,-3.171,-0.193,431.412,226.084,665.698],[219.12,-3.179,-0.211,431.407,226.985,665.686],[218.648,-3.178,-0.232,431.402,227.885,665.673],[218.162,-3.337,-0.206,431.533,228.74,665.624],[217.677,-3.496,-0.18,431.664,229.594,665.575],[217.191,-3.655,-0.154,431.794,230.449,665.525],[216.705,-3.813,-0.128,431.925,231.304,665.476],[216.22,-3.972,-0.102,432.056,232.158,665.427],[215.734,-4.131,-0.076,432.187,233.013,665.378],[215.206,-4.183,-0.063,432.216,233.927,665.344],[214.678,-4.234,-0.051,432.245,234.842,665.309],[214.15,-4.286,-0.038,432.275,235.756,665.275],[213.622,-4.337,-0.025,432.304,236.671,665.241],[213.094,-4.389,-0.013,432.333,237.585,665.206],[212.565,-4.44,0.0,432.363,238.5,665.172],[212.057,-4.498,-0.082,432.221,239.3,665.195],[211.549,-4.556,-0.165,432.079,240.1,665.219],[211.041,-4.614,-0.247,431.937,240.9,665.242],[210.533,-4.672,-0.33,431.795,241.7,665.266],[210.025,-4.729,-0.412,431.653,242.5,665.289],[209.517,-4.787,-0.495,431.511,243.3,665.313],[208.829,-4.845,-0.487,431.544,244.215,665.295],[208.14,-4.902,-0.479,431.578,245.131,665.278],[207.451,-4.96,-0.471,431.612,246.046,665.26],[206.762,-5.017,-0.463,431.645,246.962,665.243],[206.074,-5.074,-0.455,431.679,247.877,665.226],[205.385,-5.132,-0.448,431.713,248.793,665.208]];
function positionPrint(product,yaw,amount=1){
  if(amount<=0||Math.abs(yaw)>=21.6)return;
  loadPrint(product);if(!product.printReady)return;
  const alpha=amount*.99*smooth((21.6-Math.abs(yaw))/6);
  if(alpha<.001)return;
  const pos=Math.max(0,Math.min(108,54+yaw/.4)),i=Math.floor(pos),t=pos-i,L=labelProjection[i],R=labelProjection[Math.min(108,i+1)];
  const f=L.map((x,k)=>x+(R[k]-x)*t),scale=rotor.height/960;
  paint.save();paint.globalCompositeOperation='source-over';paint.globalAlpha=alpha;
  paint.transform(f[0]*scale,f[1]*scale,f[2]*scale,f[3]*scale,f[4]*scale,f[5]*scale);
  paint.drawImage(product.print,-.5,-.5,1,1);
  paint.restore();
}
const paint = rotor.getContext('2d');
// Softbox reflection rendered from the PET wall. Cap and label occlude the lights.
const windowPass = new Image();
windowPass.decoding = 'async';
windowPass.src = 'assets/startup/reflection.webp';
let passReady = false;
const lightReady = windowPass.decode().then(()=>{
  passReady = true;
  sight.last = null;
}).catch(()=>{ /* Original studio frames remain usable. */ });
function reflectPET(yaw) {
  if (!passReady) return;
  const degrees = ((yaw + 12) % 360 + 360) % 360;
  const sample = degrees <= 24 ? degrees : 24 + (degrees-24)/8;
  const index = Math.floor(sample), mix = sample-index;
  paint.globalCompositeOperation='screen';
  for(let n=0;n<2;n++){
    const alpha = .52 * (n ? mix : 1-mix);
    if(alpha < .001) continue;
    const k = (index+n)%66;
    const front = k<25, j=front?k:k-25;
    const w=front?144:72, h=front?360:180, cols=front?7:14;
    paint.globalAlpha=alpha;
    paint.drawImage(windowPass,j%cols*w,(front?0:1440)+Math.floor(j/cols)*h,w,h,0,0,rotor.width,rotor.height);
  }
  paint.globalCompositeOperation='lighter';
  paint.globalAlpha=1;
}
// Pick one family for the lifetime of the page, including phone rotations.
// These atlases are already at display resolution and retain every camera angle.
const phone = matchMedia('(pointer: coarse) and (max-width: 1024px), (max-width: 740px) and (hover: none)').matches;
function motionAsset(path) {
  if(!phone&&typeof bundledImages==='undefined'&&path.startsWith('produce/')&&stage.clientWidth*devicePixelRatio<=780)
    return 'assets/presized/'+path;
  const key = (phone ? 'assets/phone/' : 'assets/') + path;
  if (typeof bundledImages !== 'undefined') return bundledImages.get(key);
  if (path === 'produce/turmeric.webp') return key + '?v=rhizome1';
  if (path === 'produce/coconut.webp') return key + '?v=roots1';
  if (path === 'produce/orange.webp') return key + '?v=half1';
  if (/^produce\/(celery|spinach)\.webp$/.test(path)) return key + '?v=botanical1';
  if (path === 'produce/beet.webp') return key + '?v=harvest1';
  return path === 'produce/mango.webp' ? key + '?v=peel1' : key;
}
function turnURL(id,side){
  const name=id+(side<0?'-left':'-right')+'.webp';
  if(!phone&&typeof bundledImages==='undefined')return 'assets/presized/'+(stage.clientWidth<=545?460:570)+'/turn/'+name;
  return motionAsset('turn/'+name);
}

// Decode at most two sheets together, including during rapid keyboard navigation.
const decodeQueue = [];
let decoding = 0;
function pumpDecoder() {
  if (decoding >= 2 || !decodeQueue.length) return;
  const job = decodeQueue.shift();
  ++decoding;
  decodeSheet(job.src, job.detail, job.live).then(job.resolve, job.reject).finally(() => {
    --decoding;
    pumpDecoder();
  });
}
function scheduleSheet(src, detail = false, live = () => true) {
  return new Promise((resolve, reject) => {
    const job = { src, resolve, reject, detail, live };
    if (!detail && runtime.busy) decodeQueue.unshift(job);
    else decodeQueue.push(job);
    pumpDecoder();
  });
}
// Resizing via createImageBitmap(HTMLImageElement, options) can synchronously
// decode an entire atlas in the UI thread. Transfer finished bitmaps instead.
const jobs = new Map();
let decoder, nextJob = 0, workerFailed = false;
// Restore small print once per decoded front-view atlas. Estimate the paper
// from nearby pixels, so the original studio shading and ink hue survive.
function clarifyPrint(sheet) {
  const scale = sheet.height / 3840;
  if (typeof OffscreenCanvas === 'undefined' || sheet.width !== sheet.height * .8) return sheet;
  const surface = new OffscreenCanvas(sheet.width, sheet.height);
  const ctx = surface.getContext('2d', {willReadFrequently:true});
  if (!ctx) return sheet;
  ctx.drawImage(sheet,0,0);
  const w = Math.round(216*scale), h = Math.round(228*scale);
  const row = w*4;
  for (let i=0;i<31;i++) {
    const yaw = (i-15)*.8;
    const center = 201 + 2.29*yaw - .018*yaw*yaw;
    const x = Math.round(((i%8)*384 + center-108)*scale);
    const y = Math.round((Math.floor(i/8)*960 + 642)*scale);
    const patch = ctx.getImageData(x,y,w,h);
    const dst = patch.data, src = dst.slice();
    for(let v=2;v<h-2;v++) {
      const py = 642+v/scale;
      // Leave the artwork, gold edge and the entire QR region alone.
      const inset = Math.ceil((10+Math.max(yaw,0)*.56)*scale);
      const end = py>779 && py<842 ? Math.floor(143*scale) : w-inset;
      const gain = py<692 ? .58 : py<781 ? 1.18 : .64;
      for (let u=inset;u<end;u++) {
        const k=v*row+u*4;
        const tone=src[k];
        if(tone<48) continue;
        const paper=Math.max(src[k-8],src[k+8],src[k-row*2],src[k+row*2],
                             src[k-row-4],src[k+row+4],src[k-row+4],src[k+row-4]);
        const ink=paper-tone-6;
        if(ink<=0) continue;
        const weight=Math.min(1,(tone-48)/75);
        const drop=Math.min(76,ink*gain*weight);
        dst[k]=tone-drop;
        dst[k+1]-=drop*.91;
        dst[k+2]-=drop*.95;
      }
    }
    ctx.putImageData(patch,x,y);
  }
  const result=surface.transferToImageBitmap();
  sheet.close();
  return result;
}
function scaleInWorker(src, options, detail) {
  if (!decoder) {
    const program = `
      ${clarifyPrint.toString()}
      self.onmessage = async ({data:{id,src,options,detail}}) => {
        try {
          let blob = src;
          if (typeof src === 'string') {
            const response = await fetch(src);
            if (!response.ok) throw new Error('Missing sheet');
            blob = await response.blob();
          }
          let sheet = await createImageBitmap(blob, options);
          if (detail) {
            try { sheet = clarifyPrint(sheet); } catch { /* Use the original on constrained devices. */ }
          }
          self.postMessage({id,sheet},[sheet]);
        } catch { self.postMessage({id}); }
      };
    `;
    const url = URL.createObjectURL(new Blob([program], {type:'text/javascript'}));
    try { decoder = new Worker(url); }
    finally { URL.revokeObjectURL(url); }
    decoder.onmessage = ({data:{id,sheet}}) => {
      jobs.get(id)?.(sheet);
      jobs.delete(id);
    };
    decoder.onerror = () => {
      workerFailed = true;
      decoder.terminate();
      for (const resolve of jobs.values()) resolve(null);
      jobs.clear();
    };
  }
  return new Promise(resolve => {
    const id = ++nextJob;
    jobs.set(id,resolve);
    decoder.postMessage({id,src,options,detail});
  });
}
async function decodeSheet(src, detail, live) {
  if (!live()) return;
  const height = detail ? detailHeight : phone || stage.clientWidth <= 400 ? 360 : stage.clientWidth <= 545 ? 460 : 570;
  const nativeSize = detail ? height === 960 : (phone || src.includes('/presized/'));
  const options = nativeSize ? {} : {
    resizeWidth: Math.round(height * .4 * (detail ? 8 : 9)),
    resizeHeight: height * (detail ? 8 : 6),
    resizeQuality: detail ? 'high' : 'medium'
  };
  const url = new URL(src, document.baseURI);
  if (url.protocol !== 'file:' && !workerFailed && typeof Worker !== 'undefined') {
    try {
      const blob = typeof bundledImages !== 'undefined' && bundledImages.sources.get(src);
      const bitmap = await scaleInWorker(blob || url.href, options, detail);
      if (bitmap) return bitmap;
    } catch { workerFailed = true; }
  }
  // File URLs and browsers that disallow workers use the asynchronous
  // HTML decoder. Keep natural pixels here to avoid a blocking CPU resize.
  const sheet = new Image();
  sheet.decoding = 'async';
  sheet.src = src;
  await sheet.decode();
  if (!live()) return;
  return sheet;
}

const previousBackdrop = hero.querySelector('.green');
const nextBackdrop = hero.querySelector('.red');
// Decode and first paint are separate operations. Prime real ingredient
// canvases while hidden, and touch the bottle textures on a reusable surface.
const paintQueue = [];
const primer = document.createElement('canvas');
const previewPaint = primer.getContext('2d');
let primingFrame = 0;
let swipeAhead = null;
let swipeStep = 1;

function priorityOf(product) {
  if (product === products[runtime.queued?.index] || product === products[runtime.pending]) return 0;
  if (product === products[runtime.current]) return 1;
  return 2;
}

function schedulePaint() {
  if (primingFrame || !paintQueue.length || document.hidden || !motionEnabled) return;
  if (!inView && !runtime.busy) return;
  primingFrame = requestAnimationFrame(() => {
    primingFrame = 0;
    // Keep unrelated first paints out of the visible transition.
    let pick = -1, best = runtime.busy ? 2 : 3;
    for (let i = 0; i < paintQueue.length; ++i) {
      const product = paintQueue[i].product;
      if (activeTurn && product !== products[runtime.queued?.index] &&
          product !== swipeAhead && !(phone && activeTurn.committed && product === products[runtime.current])) continue;
      const rank = product===swipeAhead ? Math.min(1,priorityOf(product)) : priorityOf(product);
      if (rank < best) { pick = i; best = rank; }
      if (best === 0) break;
    }
    if (pick < 0) return;
    const [job] = paintQueue.splice(pick, 1);
    try { job.draw(); job.resolve(); } catch (error) { job.reject(error); }
    schedulePaint();
  });
}

function firstPaint(product, draw) {
  return new Promise((resolve, reject) => {
    paintQueue.push({product, draw, resolve, reject});
    schedulePaint();
  });
}

function primeBottle(product, image, columns, rows, frame = 0) {
  return firstPaint(product, () => {
    const w = (image.naturalWidth || image.width) / columns;
    const h = (image.naturalHeight || image.height) / rows;
    if (primer.width !== rotor.width || primer.height !== rotor.height) {
      primer.width = rotor.width;
      primer.height = rotor.height;
    }
    previewPaint.globalCompositeOperation = 'copy';
    previewPaint.drawImage(image, frame % columns * w, Math.floor(frame / columns) * h,
      w, h, 0, 0, primer.width, primer.height);
  });
}


const produceSheets = new Map();
const produceLoaders = new Map();
const produceQueue = [];
let produceActive = 0;
function pumpProduce(){
  // Overlap network latency without decoding every ingredient at once.
  const slots = navigator.connection?.saveData ? 1 : (phone ? 2 : 3);
  while(produceActive < slots && produceQueue.length){
    const job=produceQueue.shift();
    produceActive++;
    job().finally(()=>{produceActive--;pumpProduce();});
  }
}
function ensureArt(product, urgent=false){
  if(!product)return Promise.resolve();
  for(const item of product.items)produceLoaders.get(item.asset)?.(urgent);
  return product.artReady;
}
products.forEach((product, index) => {
  const { id, name } = product;
  product.poster = 'assets/' + id + '.webp';
  product.turns = {};
  product.ready = {};
  product.preload = side => {
    if (runtime.busy && product.ready[side] && !product.turns[side]) {
      const src=turnURL(id,side);
      const at=decodeQueue.findIndex(job=>job.src===src);
      if(at>0)decodeQueue.unshift(...decodeQueue.splice(at,1));
    }
    if (!product.ready[side]) {
      const task = scheduleSheet(turnURL(id, side)).then(async sheet => {
        await primeBottle(product, sheet, 9, 6, 22);
        if (product.ready[side] === task) product.turns[side] = sheet;
        else sheet.close?.();
      }).catch(() => {
        if (product.ready[side] === task) delete product.ready[side];
      });
      product.ready[side] = task;
    }
    return product.ready[side];
  };

  const button = document.createElement('button');
  button.className = 'card';
  button.type = 'button';
  button.setAttribute('aria-pressed', String(index === 0));
  button.innerHTML = '<img alt="" src="' + product.poster + '">';
  button.addEventListener('click', () => select(index, index > runtime.current ? 1 : -1));
  button.title = name + ' · ' + money(menu[id].price);
  button.setAttribute('aria-label', button.title);
  cardList.append(button); window.MG?.translate(button);
  product.button = button;
  const poster = button.querySelector('img');
  const posterReady = poster.decode().then(() => index===0 ? primeBottle(product,poster,1,1) : undefined).catch(() => {});
  let hoverTimer;
  const warm = () => {
    if (motionEnabled && !runtime.busy && index !== runtime.current) {
      const direction = index > runtime.current ? 1 : -1;
      arrived().preload(direction);
      product.preload(-direction);
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => {
        if (!runtime.busy) { loadPrint(product); ensureArt(product,true); }
      }, 85);
    }
  };
  button.addEventListener('pointerenter', warm);
  button.addEventListener('focus', warm);
  button.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  button.addEventListener('blur', () => clearTimeout(hoverTimer));

  product.items = [];
  product.layers = ['back', 'front', 'overlay'].map(layer => {
    const set = document.createElement('div');
    set.className = 'ingredient-set' + (index === 0 ? ' active' : '');
    for (const [asset, x, y, size, angle, depth, endX, endY, roll, twist] of product.produce) {
      if (layer !== depth) continue;
      const pose = document.createElement('span');
      const canvas = document.createElement('canvas');
      const shadow = document.createElement('canvas');
      pose.className = 'ingredient-pose';
      canvas.className = 'ingredient';
      shadow.className = 'produce-shadow';
      if (asset === 'beet') pose.classList.add('mobile-hide');
      canvas.dataset.asset = asset;
      pose.style.cssText = '--x:' + x + '%;--y:' + y + '%;--size:' + size + '%;--angle:' + angle + 'deg';
      pose.append(shadow, canvas);
      set.append(pose);
      const item = { asset, canvas, pose, shadow, depth, angle, x, y, endX, endY, roll, twist,
        context: canvas.getContext('2d'), frame: -1 };
      product.items.push(item);
      canvas.width = canvas.height = phone ? 156 : stage.clientWidth < 420 ? 168 : 256;
      if (!produceSheets.has(asset)) produceSheets.set(asset, new Promise(resolve => {
        let requested=false;
        const load = async () => {
          const src=motionAsset('produce/' + asset + '.webp');
          try {
            if (!workerFailed && typeof Worker !== 'undefined' && location.protocol !== 'file:') {
              const bitmap=await scaleInWorker(new URL(src,document.baseURI).href,{},false);
              if(bitmap){resolve(bitmap);return;}
            }
          } catch {}
          const atlas=new Image();
          atlas.decoding='async';atlas.src=src;
          try {await atlas.decode();resolve(atlas);} catch {resolve(null);}
        };
        produceLoaders.set(asset,(urgent=false)=>{
          if(requested){
            const pos=urgent ? produceQueue.indexOf(load) : -1;
            if(pos>0){produceQueue.splice(pos,1);produceQueue.unshift(load);}
            return;
          }
          requested=true;
          if(urgent)produceQueue.unshift(load);else produceQueue.push(load);
          pumpProduce();
        });
        if(index===0)produceLoaders.get(asset)();
      }));
      item.ready = produceSheets.get(asset).then(atlas => {
        if (!atlas) { pose.style.display = 'none'; return; }
        item.atlas = atlas;
        if (index === runtime.current || !motionEnabled) {
          drawView(item, 0);
        } else {
          return firstPaint(product, () => {
            if (item.sample == null) drawView(item, 0);
          });
        }
      });
    }
    document.querySelector('#produce-' + layer).append(set);
    return set;
  });
  product.artReady = Promise.all([posterReady, ...product.items.map(item => item.ready)])
    .then(() => { product.painted = true; });
});

const currentPrice = document.querySelector('#current-price');
currentPrice.textContent = ' · ' + money(menu[products[0].id].price);
window.MG?.translate(document.querySelector('.product-note'));
function showProduct(index) {
  const product = products[index];
  runtime.current = index;
  previousBackdrop.dataset.theme = hero.dataset.product;
  nextBackdrop.dataset.theme = product.id;
  nextBackdrop.style.opacity = '0';
  hero.dataset.product = product.id;
  hero.style.setProperty('--accent', product.accent ?? '');
  products.forEach((entry, i) => {
    entry.button.setAttribute('aria-pressed', String(i === index));
    entry.layers.forEach(layer => layer.classList.toggle('active', i === index));
  });
  document.querySelector('#product-name').textContent = product.name;
  document.querySelector('#product-type').textContent = product.type.toLocaleUpperCase('vi') + ' · 330 ML';
  currentPrice.textContent = ' · ' + money(menu[product.id].price);
  window.MG?.translate(document.querySelector('.product-note'));
}

// Integrate a smooth velocity ramp, then cruise through the handoff at the back.
// Both products are rendered at the same physical angle throughout the overlap.
function spinAngle(t) {
  const ramp = .21;
  const u = Math.min(t, 1 - t);
  const k = u / ramp;
  // For adjacent turns in the same direction preserve a little angular
  // momentum at the join. The correction and its slope vanish at cruise.
  const carry = t < .5 ? activeTurn?.carryIn : activeTurn?.carryOut;
  const distance = u < ramp
    ? ramp * (k ** 3 * (1 - .5 * k) + (carry || 0) * k * (1 - k) ** 3)
    : u - .5 * ramp;
  const degrees = 360 * distance / (1 - ramp);
  return t <= .5 ? degrees : 360 - degrees;
}

function expose(sheet, degrees, amount) {
  if (amount <= 0 || !sheet) return;
  // Atlas columns run left to right. Extra samples protect the printed label at low speed.
  // 0–4.8° in 1.2° steps, 4.8–48° in 2.4° steps, then 4.8° up to 196.8°.
  const sample = degrees < 4.8 ? degrees / 1.2 :
    degrees < 48 ? 4 + (degrees - 4.8) / 2.4 : 22 + (degrees - 48) / 4.8;
  const base = Math.floor(sample);
  const mix = sample - base;
  const w = sheet.width / 9, h = sheet.height / 6;
  for (let n = 0; n <= 1; n++) {
    const alpha = amount * (n ? mix : 1 - mix);
    if (alpha < .0001) continue;
    const i = base + n;
    paint.globalAlpha = alpha;
    paint.drawImage(sheet, i % 9 * w, Math.floor(i / 9) * h, w, h, 0, 0, rotor.width, rotor.height);
  }
}

// Each close-up frame is 384 x 960. Don't permanently discard label detail
// based on the size of the window when this module first runs.
const detailHeight = phone ? (navigator.deviceMemory <= 4 ? 720 : 800) : 960;
const detailBudget = (navigator.deviceMemory <= 4 ? 72 : 144) * 1024 * 1024;
const detailLimit=1,detailCache=new Map();
let denseTimer=0,denseLoading=null;
function denseAt(product,yaw){
  if(Math.abs(yaw)>12.0001||!product.dense)return null;
  const pos=Math.max(0,Math.min(60,30+yaw/.4)),first=Math.floor(pos),frac=pos-first;
  const indexes=frac<.00001?[first]:[first,Math.min(60,first+1)];
  const cells=indexes.map(i=>({i,tile:product.dense.get(Math.floor(i/8))}));
  if(cells.some(c=>!c.tile))return null;
  return {cells,frac,readyAt:Math.max(...cells.map(c=>c.tile.at))};
}
function wantTile(product){
  const index=Math.round(Math.max(0,Math.min(60,30+(sight.yaw||0)/.4)));
  const mid=Math.floor(index/8),order=[mid,mid-1,mid+1,3,4,2,5,1,6,0,7];
  return order.find(i=>i>=0&&i<8&&!product.dense.has(i));
}
function requestDetail(product,warmOnly=false){
  clearTimeout(denseTimer);
  if(!motionEnabled||!inView||document.hidden||product!==arrived()||product.detailFailed||runtime.busy||activeTurn)return;
  const quiet=performance.now()-lastMotionInput;
  if(quiet<750){denseTimer=setTimeout(()=>requestDetail(arrived()),750-quiet);return;}
  if(openedAt&&performance.now()-openedAt<1900){denseTimer=setTimeout(()=>requestDetail(arrived()),1900-(performance.now()-openedAt));return;}
  for(const [old] of detailCache)if(old!==product){
    for(const tile of old.dense?.values()||[])tile.sheet.close?.();
    old.dense=null;detailCache.delete(old);
  }
  product.dense ||= new Map();detailCache.set(product,true);
  if(denseLoading){denseTimer=setTimeout(()=>requestDetail(arrived()),350);return denseLoading;}
  const index=wantTile(product);if(index==null)return;
  const src='assets/tiles/'+product.id+'-'+index+'.webp';
  const height=Math.max(640,Math.min(detailHeight,Math.ceil(stage.clientWidth*Math.min(2,devicePixelRatio)/80)*80));
  const options=height===960?{}:{resizeWidth:Math.round(height*.4)*8,resizeHeight:height,resizeQuality:'high'};
  const task=(async()=>{
    let sheet;
    try{
      if(!workerFailed&&typeof Worker!=='undefined'&&location.protocol!=='file:')sheet=await scaleInWorker(new URL(src,document.baseURI).href,options,false);
      if(!sheet){const img=new Image();img.decoding='async';img.src=src;await img.decode();sheet=img;}
      if(product!==arrived()||runtime.busy||activeTurn||!product.dense){sheet?.close?.();return;}
      await primeBottle(product,sheet,8,1,Math.min(7,60-index*8));
      if(product!==arrived()||runtime.busy||activeTurn||!product.dense){sheet?.close?.();return;}
      product.dense.set(index,{sheet,at:performance.now()});sight.last=null;
    }catch{sheet?.close?.();product.detailFailed=true;}
  })();
  denseLoading=task;
  task.finally(()=>{
    if(denseLoading===task)denseLoading=null;
    if(!document.hidden&&inView&&motionEnabled&&!runtime.busy&&!arrived().detailFailed)
      denseTimer=setTimeout(()=>requestDetail(arrived()),phone?620:500);
  });
  return task;
}
function paintDense(dense,yaw,amount){
  if(!dense||amount<=.0001)return;
  const step=130*Math.cos((yaw+4)*Math.PI/180)*.4*Math.PI/180;
  dense.cells.forEach(({i,tile},n)=>{
    const alpha=amount*(n?dense.frac:1-dense.frac);if(alpha<.0001)return;
    const sheet=tile.sheet,w=sheet.width/8,h=sheet.height;
    paint.globalAlpha=alpha;
    paint.drawImage(sheet,i%8*w,0,w,h,(dense.frac-n)*step*rotor.width/384,0,rotor.width,rotor.height);
  });
}
function paintFront(sheet,yaw,amount){
  if(!sheet||amount<=.0001)return;
  const rows=sheet.height/sheet.width>1.8?8:4;
  const interval=rows===8?.4:.8,center=rows===8?30:15;
  const pos=Math.max(0,Math.min(center*2,center+yaw/interval)),first=Math.floor(pos),fraction=pos-first;
  const w=sheet.width/8,h=sheet.height/rows;
  const step=130*Math.cos((yaw+4)*Math.PI/180)*interval*Math.PI/180;
  for(let n=0;n<=1;n++){
    const opacity=amount*(n?fraction:1-fraction);
    if(opacity<.0001)continue;
    const i=first+n;paint.globalAlpha=opacity;
    paint.drawImage(sheet,i%8*w,Math.floor(i/8)*h,w,h,(fraction-n)*step*rotor.width/384,0,rotor.width,rotor.height);
  }
}
function renderPose(product,fallback,yaw,amount){
  if(amount<=0)return;
  const degrees=Math.abs(yaw),detail=product.detail,dense=denseAt(product,yaw);
  const baseSheet=product.turns[Math.sign(yaw)]||fallback;
  const blend=(detail||dense)?smooth((12-degrees)/1.2):0;
  if(blend>0){
    const t=dense?(detail||baseSheet?smooth((performance.now()-dense.readyAt)/220):1):0;
    if(t<1){
      if(detail)paintFront(detail,yaw,amount*blend*(1-t));
      else expose(baseSheet,degrees,amount*blend*(1-t));
    }
    if(t>0)paintDense(dense,yaw,amount*blend*t);
  }
  if(blend<1)expose(baseSheet,degrees,amount*(1-blend));
}
function spin(outgoing, incoming, direction, progress) {
  const angle = activeTurn.direct ? activeTurn.yaw : spinAngle(progress);
  activeTurn.yaw = angle;
  const mix = smooth((angle - 164) / 32);
  // Match the actual angle on both ends. Ease the pointer contribution out
  // before the two back views coincide, then track the live cursor again.
  const from = direction * angle + sight.yaw * (1 - smooth(angle / 130));
  const to = direction * (angle - 360) + sight.yaw * smooth((angle - 230) / 130);
  paint.clearRect(0, 0, rotor.width, rotor.height);
  paint.globalCompositeOperation = 'lighter';
  renderPose(activeTurn.origin, outgoing, from, 1 - mix);
  renderPose(products[activeTurn.destination], incoming, to, mix);
  reflectPET(from*(1-mix)+(to+direction*360)*mix);
  positionPrint(activeTurn.origin,from,1-mix);positionPrint(products[activeTurn.destination],to,mix);
  paint.globalAlpha = 1;
  motionFX(progress, direction);
  const offset = -direction * Math.sin(Math.PI * progress) ** 2;
  rotor.style.transform = 'translate(' + (offset * 2.8) + '%, ' + (-offset * .48) + '%)';
}

function smooth(t) {
  t = clamp01(t);
  return t * t * (3 - 2 * t);
}

// Blend adjacent camera samples in premultiplied alpha, including the silhouette.
function produceSample(turn) {
  return Math.max(0, Math.min(48, 24 + 24 * turn));
}
function drawView(item, turn) {
  if (!item.atlas) return;
  // Reuse a composited pose until its change is visible at phone size.
  // Translation and rotation still track every display frame.
  const precision = phone ? 8 : 32;
  const sample = Math.round(produceSample(turn) * precision) / precision;
  if (item.sample === sample) return;
  const { context: ctx, atlas, canvas } = item;
  const cols = 7;
  const size = (atlas.naturalWidth || atlas.width) / cols;
  const first = Math.floor(sample);
  const weight = sample - first;
  const paint = (index, alpha) => {
    ctx.globalAlpha = alpha;
    ctx.drawImage(atlas, index % cols * size, Math.floor(index / cols) * size, size, size,
      0, 0, canvas.width, canvas.height);
  };
  if (phone) {
    // Each cell fills the entire output, including its transparent margins.
    ctx.globalCompositeOperation = 'copy';
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';
  }
  paint(first, 1 - weight);
  if (weight) {
    if (phone) ctx.globalCompositeOperation = 'lighter';
    paint(first + 1, weight);
  }
  ctx.globalAlpha = 1;
  item.sample = sample;
  if (!item.shadowReady) {
    // Cache the soft silhouette during the existing pre-paint pass. The wrapper
    // carries both layers through the orbit without re-blurring the live atlas.
    const shadow = item.shadow;
    shadow.width = shadow.height = 128;
    const shade = shadow.getContext('2d');
    shade.shadowColor = 'rgba(16, 9, 3, .28)';
    shade.shadowBlur = 14;
    shade.shadowOffsetX = 160;
    shade.drawImage(canvas, 24 - 160, 24, 80, 80);
    item.shadowReady = true;
  }
  item.frame = Math.round(sample);
}

// Period, phase and yaw amplitude.
const drift = {
  pineapple: [9.2, .67, .4], mango: [8.5, 1.45, .38],
  coconut: [8.9, 1.3, .38], turmeric: [9.8, .4, .37],
  guava: [8.8, 2.5, .36],
  spinach: [9.3, .2, .43], carrot: [8.7, .55, .32],
  cucumber: [8.1, .86, .38], tomato: [9.1, .95, .34],
  pear: [8.6, 1.35, .35], orange: [8.3, 1.6, .49],
  beet: [9.6, .78, .32], lemon: [10.2, 2.1, .35],
  apple: [9.6, 2.2, .38], celery: [9.2, 1.76, .46]
};

// Share the orbit across the arrangement so neighbouring ingredients can't
// catch up with one another. Keep each ingredient's own roll and 3D turn.
function restingPose(item, seconds) {
  const [period, phase, yaw] = drift[item.asset] ?? drift.pear;
  const t = seconds * Math.PI * 2 / period + phase;
  const amount = gentleMotion() ? .52 : 1;
  const a = amount * .068 * Math.sin(seconds * Math.PI * 2 / 9.2 + .7);
  const x = item.x - 50;
  const y = item.y - 50;
  const depth = amount * Math.cos(t + .65);
  const reach = 1 + .008 * depth;
  return {
    dx: (x * Math.cos(a) - y * Math.sin(a)) * reach - x - sight.x * 1.1,
    dy: (x * Math.sin(a) + y * Math.cos(a)) * reach - y - sight.y * .72,
    roll: amount * (4.8 * Math.sin(t + .45) + 1.5 * Math.sin(2 * t)),
    scale: 1 + .024 * depth,
    turn: amount * Math.sign(item.twist) * yaw * Math.sin(t + 1.14)
  };
}

function place(item, dx, dy, bank, scale, view) {
  item.pose.style.transform = `translate(-50%, -50%) translate(${dx}cqw, ${dy}cqw) rotate(${bank}deg) scale(${scale})`;
  drawView(item, view);
}
const compactLayout = matchMedia('(max-width:350px), (max-height:740px) and (max-width:740px)');
function floatAt(product, seconds) {
  for (const item of product.items) {
    if (item.asset === 'beet' && compactLayout.matches) continue;
    const pose = restingPose(item, seconds);
    place(item, pose.dx, pose.dy, item.angle + pose.roll, pose.scale, pose.turn);
  }
}

let inView = !['#menu', '#goi'].includes(location.hash);
new IntersectionObserver(([entry])=>{
  inView = entry.isIntersecting;
  if (!inView) neutralPointer();
  else preloadFrames();
  syncIdle();
}).observe(hero);
let elapsed = 0;
let lastTick = 0;
let idleId;
function floatFrame(now) {
  if (document.hidden || !inView || activeTurn) return;
  if (opening?.isConnected) return;
  if (!motionEnabled) {
    resetProduce(products[runtime.current]);
    return;
  }
  if (lastTick) elapsed += Math.min(64, now - lastTick) / 1000;
  followPointer(now);
  lastTick = now;
  floatAt(products[runtime.current], elapsed);
  idleId = requestAnimationFrame(floatFrame);
}

function syncIdle() {
  cancelAnimationFrame(idleId);
  lastTick = 0;
  if (runtime.busy && runtime.pending === null) return;
  if (!motionEnabled) {
    resetProduce(products[runtime.current]);
  } else if (!document.hidden) {
    idleId = requestAnimationFrame(floatFrame);
  }
}
document.addEventListener('visibilitychange', () => {
  syncIdle();
  if (!document.hidden) { schedulePaint(); preloadFrames(); }
});

syncIdle();

// Touch controls the same angular coordinate as the rendered Blender frames.
// While idle it is a signed yaw. During a transition it is measured from
// the outgoing face, in the current turn's direction, through the rear at 180.
let swipe = null;
const drag = { yaw:0, speed:0, time:0 };
const limit = (x, low, high) => Math.max(low, Math.min(high, x));
function trackAngle(state, target, dt, tau) {
  if (dt <= 0) return;
  const step = (target - state.yaw) * (1 - Math.exp(-dt / tau));
  state.yaw += step;
  state.speed = limit(step / dt, -.9, .9);
}

function followSwipe(now) {
  if (!motionEnabled) {
    drag.yaw = drag.speed = drag.time = 0;
    return;
  }
  if (activeTurn) return;
  const dt = drag.time ? limit(now - drag.time, 0, 48) : 16;
  drag.time = now;
  if (swipe?.tracking) {
    const target = swipe.anchor + swipe.delta;
    if (!target || arrived().turns[Math.sign(target)]) trackAngle(drag, target, dt, 16);
  } else if (!runtime.busy) {
    trackAngle(drag, 0, dt, 54);
    if (Math.abs(drag.yaw) < .045) drag.yaw = drag.speed = 0;
  }
}

// A second swipe can take control during a turn. The clock is suspended
// while dragging. On release, integrate from the last painted angle and speed.
function driveTurn(turn, dt) {
  const held = swipe?.tracking;
  if (held) {
    const target = swipe.anchor + swipe.delta * turn.direction;
    trackAngle(turn, limit(target, -50, 410), dt, 16);
  } else if (!turn.committed && runtime.queued?.index === runtime.current) {
    // The user reversed before the handoff. Take the short route back.
    const target = limit(-turn.yaw / 58, -.72, .72);
    turn.speed += (target - turn.speed) * (1 - Math.exp(-dt / 24));
    turn.yaw = Math.min(159, turn.yaw + turn.speed * dt);
    if (Math.abs(turn.yaw) < .3 && Math.abs(turn.speed) < .025) turn.yaw = 0;
  } else if (turn.yaw < 360) {
    const remaining = 360 - turn.yaw;
    const cruise = runtime.queued ? .87 : .69;
    const desired = Math.min(cruise, Math.sqrt(Math.max(0, .009 * remaining)));
    const prior = turn.speed;
    turn.speed += limit(desired - prior, -.006 * dt, .0075 * dt);
    turn.yaw = Math.min(360, turn.yaw + (turn.speed + prior) * dt * .5);
    if (remaining < .25) turn.yaw = 360;
  }
  // Preserve the existing ingredient and light timing around the rear handoff.
  return clamp01(turn.yaw / 360);
}

function cancelSwipe() { swipe = null; }
document.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  if (!event.isPrimary) { cancelSwipe(); return; }
  if (event.target !== stage) return;
  const width = stage.clientWidth;
  swipe = { id:event.pointerId, x:event.clientX, y:event.clientY, time:event.timeStamp,
    threshold:limit(width * .105, 26, 44), tracking:false, delta:0 };
  if (motionEnabled) {
    arrived().preload(1);
    arrived().preload(-1);
    neutralPointer();
  }
  stage.setPointerCapture(event.pointerId);
}, {passive:true});

stage.addEventListener('pointermove', event => {
  if (event.pointerId !== swipe?.id) return;
  const dx = event.clientX - swipe.x;
  const dy = event.clientY - swipe.y;
  if (!swipe.tracking) {
    if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) return cancelSwipe();
    if (Math.abs(dx) < 4 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    swipe.tracking = true;
    if(phone && !activeTurn && !runtime.busy && motionEnabled && !navigator.connection?.saveData){
      const step=dx<0?1:-1;
      const candidate=products[(runtime.current+step+products.length)%products.length];
      candidate.preload(step);
      loadPrint(candidate);
      ensureArt(candidate,true);
    }
    swipe.anchor = activeTurn ? activeTurn.yaw : drag.yaw;
    if (activeTurn) activeTurn.direct = true;
  }
  swipe.delta = 48 * Math.tanh(dx / (swipe.threshold * 2.55));
}, {passive:true});

stage.addEventListener('pointerup', event => {
  if (event.pointerId !== swipe?.id) return;
  const {x, y, time, threshold} = swipe;
  cancelSwipe();
  const dx = event.clientX - x;
  const distance = Math.abs(dx);
  const flick = distance >= 19 && distance >= .42 * (event.timeStamp - time);
  if (distance < Math.abs(event.clientY - y) * 1.35 || (!flick && distance < threshold)) return;
  // Atlas yaw is positive to the right. A left swipe advances the menu.
  advance(dx < 0 ? 1 : -1, {quick:true});
}, {passive:true});
for (const type of ['pointercancel', 'lostpointercapture']) {
  stage.addEventListener(type, event => {
    if (event.pointerId === swipe?.id) cancelSwipe();
  });
}
window.addEventListener('blur', cancelSwipe);
document.addEventListener('visibilitychange', cancelSwipe);


// Browsers can suppress the first synthetic click straight after a fast swipe.
// Commit a stationary touch on release and cancel its duplicate click only.
const picker = hero.querySelector('.picker');
let pickerTap = null;
picker.addEventListener('touchstart', event => {
  pickerTap = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
picker.addEventListener('touchcancel', () => { pickerTap = null; });
picker.addEventListener('touchend', event => {
  const start = pickerTap;
  pickerTap = null;
  if (!start || event.touches.length || !event.cancelable) return;
  const end = event.changedTouches[0];
  const button = event.target.closest('button');
  if (!button || start.identifier !== end.identifier ||
      Math.hypot(end.clientX - start.clientX, end.clientY - start.clientY) > 10) return;
  event.preventDefault();
  button.click();
}, {passive:false});


// Integrate input on the event timeline. Multiple mouse reports between
// paints contribute to one pose, including reports on either side of a reversal.
const sight = {
  x:0, y:0, tx:0, ty:0, yaw:0, velocity:0, filtered:0, target:0,
  time:performance.now(), last:null, reports:[], lastMouse:-Infinity, mouseYaw:0, autoSince:0
};
const ray = stage.querySelector('.light-pass');
const tiltRadians = 23 * Math.PI / 180;
let hasPointer = matchMedia('(any-pointer: fine)').matches;
let stageBounds;
function sizeTurntable() {
  stageBounds = null;
  const h = detailHeight;
  if (h && rotor.height !== h) {
    rotor.width = h * .4;
    rotor.height = h;
    sight.last = null;
  }
}
sizeTurntable();
new ResizeObserver(sizeTurntable).observe(stage);
window.addEventListener('scroll', () => { stageBounds = null; }, {passive:true});
window.addEventListener('resize', () => { stageBounds = null; }, {passive:true});
// Use the same filtered angle for autonomous motion, hover and the handoff
// into a spin. The front-facing range keeps the printed label in view.
function restingYaw() {
  const age = elapsed - sight.autoSince;
  // Ease into a front-facing hold on each pass; user input still takes priority.
  const phase = age % 7.2;
  const t = Math.max(0, Math.min(1, (phase % 3.6 - .36) / 2.88));
  return 9.6 * .94 * Math.sin(Math.PI * t) ** 2 * (phase < 3.6 ? 1 : -1);
}
function neutralPointer() {
  sight.lastMouse = -Infinity;
  sight.reports.length = 0;
  sight.tx = sight.ty = sight.target = 0;
}
hero.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || !motionEnabled) return;
  lastMotionInput=performance.now();
  if (!hasPointer) {
    hasPointer = true;
    sizeTurntable();
    requestDetail(arrived());
  }
  const reports = e.getCoalescedEvents?.();
  if (reports?.length) sight.reports.push(...reports);
  else sight.reports.push(e);
  if (sight.reports.length > 80) sight.reports.splice(0, sight.reports.length - 80);
}, {passive:true});
hero.addEventListener('pointerleave', neutralPointer);
hero.addEventListener('pointercancel', neutralPointer);
window.addEventListener('blur', neutralPointer);
document.addEventListener('visibilitychange', () => { if (document.hidden) neutralPointer(); });

// Exact damped spring following a low-pass target. The additional pole
// keeps acceleration continuous even when the mouse abruptly reverses.
function integrateTo(now) {
  const t = (now - sight.time) * .001;
  if (t <= 0) return;
  sight.time = now;
  const omega = 25;
  const decay = Math.exp(-omega * t);
  const a = sight.yaw - sight.target;
  const b = sight.velocity + omega * a;
  const c = .5 * omega * omega * (sight.filtered - sight.target);
  const movement = a + t * (b + t * c);
  sight.yaw = sight.target + movement * decay;
  sight.velocity = (b + 2 * c * t - omega * movement) * decay;
  sight.filtered = sight.target + (sight.filtered - sight.target) * decay;
  const speed = 1 - Math.exp(-t * 8);
  sight.x += (sight.tx - sight.x) * speed;
  sight.y += (sight.ty - sight.y) * speed;
}

function followPointer(now, reset = false) {
  if (now || reset) followSwipe(now);
  const product = arrived();
  if (reset) {
    neutralPointer();
    sight.filtered = sight.yaw = sight.velocity = sight.x = sight.y = 0;
    sight.time = performance.now();
  } else {
    const reports = sight.reports;
    if (reports.length) {
      const box = stageBounds ||= stage.getBoundingClientRect();
      let i = 0;
      while (i < reports.length && reports[i].timeStamp <= now) {
        const sample = reports[i++];
        integrateTo(sample.timeStamp);
        const dx = (sample.clientX - box.left) / box.width - .5;
        const dy = (sample.clientY - box.top) / box.height - .5;
        sight.lastMouse = sample.timeStamp;
        sight.tx = Math.tanh(dx * 1.45);
        sight.ty = Math.tanh(dy * 1.65);
        const across = dx * Math.cos(tiltRadians) + dy * Math.sin(tiltRadians);
        sight.target = sight.mouseYaw = -10.8 * Math.tanh(2.15 * across);
      }
      reports.splice(0, i);
    }
    if (swipe && !activeTurn) {
      // A finger takes the exact last displayed pose as its reference.
      sight.velocity = 0;
      sight.filtered = sight.target = sight.yaw;
      sight.time = now;
    } else {
      const release = smooth((now - sight.lastMouse - 650) / 850);
      if (release > 0) {
        sight.tx = sight.ty = 0;
        const ready = product.detail || product.dense?.size || (product.turns[1] && product.turns[-1]);
        const auto = ready && !activeTurn && !runtime.busy ? restingYaw() : 0;
        sight.target = sight.mouseYaw + (auto - sight.mouseYaw) * release;
      }
      integrateTo(now);
    }
  }
  if (activeTurn) { sight.last = null; return; }

  const yaw = sight.yaw + drag.yaw;
  const sheet = product.turns[yaw < 0 ? -1 : 1];
  const activeDense=denseAt(product,yaw);
  const enabled = !!(motionEnabled && (product.detail || activeDense || (sheet && (Math.abs(yaw) > .01 || product.turns[-1]))));
  // The poster and turntable share the same camera height. Composite the
  // stationary view too, even when rotation is disabled or still decoding.
  if (!enabled && passReady && front.complete && front.naturalWidth) {
    const key = product.id + ':poster';
    stage.classList.add('is-looking');
    if (sight.last === key) return;
    sight.last = key;
    const w = front.naturalHeight * .4;
    paint.globalCompositeOperation = 'copy';
    paint.globalAlpha = 1;
    paint.drawImage(front, (front.naturalWidth-w)/2, 0, w, front.naturalHeight,
      0, 0, rotor.width, rotor.height);
    reflectPET(0);
    positionPrint(product, 0);
    return;
  }
  stage.classList.toggle('is-looking', enabled);
  if (!enabled) { sight.last = null; return; }
  const key=product.id+':'+yaw.toFixed(3)+':'+!!product.detail+':'+(activeDense?(performance.now()-activeDense.readyAt<220?Math.round(performance.now()/8):'dense'):'base');
  if (key === sight.last) return;
  sight.last = key;
  paint.clearRect(0, 0, rotor.width, rotor.height);
  paint.globalCompositeOperation = 'lighter';
  renderPose(product, sheet, yaw, 1);
  reflectPET(yaw);
  positionPrint(product, yaw);
  paint.globalAlpha = 1;
}

// Real studio reflections are baked into every camera sample. Only during
// the fastest part of a turn is there a soft fill above the printed label.
function motionFX(progress, direction) {
  const pulse = Math.sin(Math.PI * progress) ** 4;
  // The phone atlas bakes the soft focus into the fast back views.
  // Keep the moving light layer but avoid filtering a new canvas every tick.
  if (!phone) {
    const blur = activeTurn.maxBlur * pulse;
    rotor.style.filter = blur < .05 ? '' : 'blur(' + blur.toFixed(2) + 'px)';
  }
  if (!phone && pulse > .025) {
    paint.save();
    paint.globalCompositeOperation = 'source-atop';
    paint.scale(rotor.width, rotor.height);
    const x = .48 + direction * (progress - .5) * 2.45;
    const softbox = paint.createRadialGradient(x, .306, 0, x, .306, .155);
    softbox.addColorStop(0, 'rgba(255,252,232,' + .085 * pulse + ')');
    softbox.addColorStop(.52, 'rgba(255,252,232,' + .043 * pulse + ')');
    softbox.addColorStop(1, 'rgba(255,252,232,0)');
    paint.fillStyle = softbox;
    paint.fillRect(0, .15, 1, .315);
    paint.restore();
  }
  ray.style.opacity = String((phone ? .16 : .14) * pulse);
  ray.style.transform = 'translateX(' + ((progress - .5) * direction * 245) + '%) rotate(23deg)';
}

const axisX = -Math.sin(tiltRadians), axisY = Math.cos(tiltRadians);
// Project the arrangement onto the bottle's long axis as it recedes. The
// projection keeps neighbouring paths apart even as the group contracts.
function flightPose(item, rest, t, direction) {
  const ox = item.x + rest.dx - 50, oy = item.y + rest.dy - 50;
  const shrink = .20 + .80 * t;
  const along = (axisX * ox + axisY * oy) * .38 * (1 - t);
  const x = shrink * ox + axisX * along;
  const y = shrink * oy + axisY * along;
  const angle = direction * .29 * Math.sin(Math.PI * t);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return {
    dx: 50 + x * cos - y * sin - item.x,
    dy: 50 + x * sin + y * cos - item.y,
    scale: rest.scale * (.16 + .84 * t),
    bank: item.angle + rest.roll + item.roll * direction * (1 - t),
    view: rest.turn + (item.asset === 'orange' ? .48 : .61) * direction * item.twist * (1 - t)
  };
}

function orbitProduce(product, direction, entering) {
  product.layers.forEach(layer => layer.classList.add('in-flight'));
  const visible = product.items.filter(i => i.asset !== 'beet' || !compactLayout.matches);
  return progress => {
    const q = clamp01(entering ? (progress - .515) / .485 : 1 - progress / .4);
    const t = entering ? 1 - (1 - q) ** 2 : smooth(q);
    visible.forEach((item,j) => {
      // Only stagger the reveal. Every centre follows the same clock.
      const opacity = smooth((q - .045 - (j % 3) * .034) / .23);
      item.pose.style.opacity = String(opacity);
      if (!opacity) return;
      const pose = flightPose(item, restingPose(item, elapsed), t, direction);
      place(item, pose.dx, pose.dy, pose.bank, pose.scale, pose.view);
    });
  };
}


function resetProduce(product) {
  product.layers.forEach(layer => layer.classList.remove('in-flight'));
  for (const item of product.items) {
    item.pose.style.transform = '';
    item.pose.style.opacity = '';
    if (!motionEnabled) drawView(item, 0);
  }
}

// A selection can supersede a pending load. During a turn we can still change
// the destination until the new backdrop and incoming produce become visible.
let requestId = 0;
let prepareTimer;
let frameId = 0;
let activeTurn = null;
const clamp01 = x => Math.max(0, Math.min(1, x));
const arrived = () => products[runtime.current];
function markChoice(index) {
  products.forEach((product, i) => product.button.setAttribute('aria-pressed', String(i === index)));
}

function settle(index) {
  if (index !== runtime.current) endOpening();
  cancelAnimationFrame(frameId);
  activeTurn = null;
  sight.autoSince = elapsed;
  const queued = runtime.queued;
  swipeAhead=null;
  runtime.pending = runtime.queued = null;
  if (runtime.current !== index) showProduct(index);
  front.src = products[index].poster;
  nextBackdrop.style.opacity = '1';
  previousBackdrop.dataset.theme = hero.dataset.product;
  stage.classList.remove('is-switching');
  stage.querySelector('.light-pass').style.opacity='0';
  rotor.style.filter='';rotor.style.transform='';
  sight.last = null;
  followPointer(0, !motionEnabled);
  for (const p of products) {
    if ((!motionEnabled && p === arrived()) ||
        p.layers.some(layer => layer.classList.contains('in-flight'))) resetProduce(p);
  }
  runtime.busy = false;
  if (motionEnabled) floatAt(arrived(), elapsed);
  syncIdle();
  if (queued && queued.index !== index) select(queued.index, queued.direction, true);
  else {
    markChoice(index);
    preloadFrames();
  }
}

async function select(index, direction, quick = false, carryIn = 0) {
  introIntent=true;clearTimeout(introWarmTimer);if(index===runtime.current&&introReady&&!runtime.busy)handoffIntro();
  syncSystemMotion();
  markChoice(index);
  const previous = arrived();
  const next = products[index];
  loadPrint(next);loadPrint(previous);
  ensureArt(next,true);ensureArt(previous,true);
  if (activeTurn) {
    const target = activeTurn.destination;
    runtime.queued = index === target ? null : { index, direction };
    clearTimeout(prepareTimer);
    if (runtime.queued) {
      schedulePaint();
      // Resolve the correct turn direction now. Warm close-ups only once
      // the burst pauses, so intermediate choices don't delay the last one.
      if (!activeTurn.committed) next.preload(-activeTurn.direction);
      else {
        products[activeTurn.destination].preload(direction);
        next.preload(-direction);
      }
      prepareTimer = setTimeout(() => {
        if (!activeTurn || runtime.queued?.index !== index) return;
        requestDetail(next);
      }, 85);
    }
    return;
  }
  clearTimeout(prepareTimer);
  const token = ++requestId;
  if (index === runtime.current || !motionEnabled) {
    runtime.queued = null;
    settle(index);
    return;
  }
  runtime.busy = true;
  runtime.pending = index;
  schedulePaint();
  if (!previous.turns[direction] || !next.turns[-direction] || !next.painted || !previous.painted || !next.printReady || !previous.printReady) {
    const ready = Promise.all([previous.preload(direction), next.preload(-direction),
      previous.artReady, next.artReady,previous.printTask,next.printTask]);
    requestDetail(next);
    let timeout;
    await Promise.race([ready, new Promise(resolve => { timeout = setTimeout(resolve, 2000); })]);
    clearTimeout(timeout);
    // Present the last cold draw before starting the animation clock.
    if (token === requestId && !document.hidden) await new Promise(requestAnimationFrame);
    if (token !== requestId) return;
  }
  requestDetail(next);
  const outgoing = previous.turns[direction];
  if (!motionEnabled || !outgoing || !next.turns[-direction] || !next.painted) {
    settle(index);
    return;
  }
  cancelAnimationFrame(idleId);
  if(opening?.isConnected)videoPose(performance.now());endOpening();
  const turn = activeTurn = {
    direction, origin: previous, destination: index, committed: false, carryIn,
    direct:quick || !!drag.yaw || !!swipe?.tracking, yaw:drag.yaw * direction,
    speed:drag.yaw ? drag.speed * direction : carryIn * .66,
    maxBlur: phone ? 0 : Math.min(5.6, stage.clientWidth * .0085)
  };

  if (swipe?.tracking) swipe.anchor = turn.yaw - swipe.delta * direction;
  drag.yaw = drag.speed = drag.time = 0;
  const depart = orbitProduce(previous, direction, false);
  let enter;
  let incoming = next.turns[-direction];
  let last = performance.now();
  let progress = 0, clock = 0;
  let duration = quick ? 690 : switchDuration;
  spin(outgoing, incoming, direction, 0);
  stage.classList.add('is-switching');
  depart(0);

  function draw(now) {
    if (activeTurn !== turn) return;
    const dt = Math.max(0, now - last);
    last = Math.max(last, now);
    // Keep the idle clock alive. The first and last poses are evaluated at
    // their actual display times, including when another turn follows.
    elapsed += Math.min(64, dt) / 1000;
    if (runtime.queued) duration = Math.max(680, duration - dt * .58);
    // Follow elapsed time at any refresh rate. If painting stalls, preserve
    // the mid-turn occlusion instead of skipping straight to the new label.
    if (turn.direct) {
      progress = driveTurn(turn, Math.min(dt, 48));
      if (!swipe?.tracking && !turn.committed && !turn.yaw && runtime.queued?.index === runtime.current) {
        settle(runtime.current);
        return;
      }
      if (document.hidden) progress = 1;
    } else {
      clock = clamp01(clock + dt / duration);
      progress = document.hidden ? 1 : Math.min(clock, progress + .135);
    }
    if (!turn.committed && progress >= .445) {
      const latest = runtime.queued;
      if (latest && products[latest.index].painted && products[latest.index].turns[-direction]) {
        turn.destination = latest.index;
        runtime.queued = null;
      }
      turn.committed = true;
      const destination = products[turn.destination];
      requestDetail(destination);
      incoming = destination.turns[-direction];
      showProduct(turn.destination);
      runtime.pending = null;
      warmSwipeChain(turn);
      if (runtime.queued) markChoice(runtime.queued.index);
      front.src = destination.poster;

      depart(1);
      enter = orbitProduce(destination, -direction, true);
    }
    followPointer(now);
    const queued = runtime.queued;
    if (progress >= .79 && turn.carryOut === undefined) {
      turn.carryOut = queued && queued.direction === direction &&
        arrived().turns[direction] && products[queued.index].turns[-direction] ? .22 : 0;
    }
    if ((progress >= 1 && (!swipe?.tracking || document.hidden)) || !motionEnabled) {
      if (turn.direct && motionEnabled && turn.yaw > 360) drag.yaw = (turn.yaw - 360) * direction;
      if (motionEnabled && !document.hidden && queued && products[queued.index].painted && queued.index !== runtime.current &&
          arrived().turns[queued.direction] && products[queued.index].turns[-queued.direction]) {
        // Reuse the live stage, without showing the poster or resetting
        // pointer velocity between two selections.
        const carry = direction === queued.direction ? turn.carryOut * 690 / duration : 0;
        activeTurn = null;
        runtime.queued = null;
        nextBackdrop.style.opacity = '1';
        previousBackdrop.dataset.theme = hero.dataset.product;
        if (turn.origin !== arrived()) resetProduce(turn.origin);
        select(queued.index, queued.direction, true, carry);
      } else settle(turn.destination);
      return;
    }
    if (turn.committed) {
      const t = clamp01((progress - .445) / .37);
      nextBackdrop.style.opacity = t * t * (3 - 2 * t);
    }
    if (!enter) {
      // Ease the produce into a turn already partly dragged by the finger.
      turn.departure = turn.direct ? Math.min(progress, (turn.departure || 0) + dt / 440) : progress;
      depart(turn.departure);
    }
    enter?.(progress);
    spin(outgoing, incoming, direction, progress);
    frameId = requestAnimationFrame(draw);
  }
  frameId = requestAnimationFrame(draw);
}


function advance(direction, {focus = false, quick = false} = {}) {
  const current = runtime.queued?.index ?? runtime.pending ?? runtime.current;
  const index = (current + direction + products.length) % products.length;
  if(quick && phone)swipeStep=direction;
  select(index, quick ? -direction : outgoingSide(direction), quick);
  if (focus) products[index].button.focus();
}

hero.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => advance(Number(button.dataset.step)));
});

document.querySelector('.picker').addEventListener('keydown', event => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  advance(direction, {focus:true});
});

// Keep the most useful directions in memory between consecutive switches.
// Do not dispose a sheet just because its flavour is temporarily off stage.
let warmTimer;
let openedAt=0,warmEpoch=0,lastMotionInput=-Infinity;
// The finger moves left for the next flavour. Buttons rotate the opposite way.
function outgoingSide(step){return phone ? -step : step;}
function warmSwipeChain(turn){
  if(!phone || !turn.direct || navigator.connection?.saveData || runtime.queued ||
     !inView || document.hidden || !motionEnabled) return;
  const step=-turn.direction;
  const current=arrived();
  const candidate=products[(runtime.current+step+products.length)%products.length];
  swipeAhead=candidate;
  // Only one more pair. Decode off the main thread while the label is hidden.
  current.preload(-step);
  candidate.preload(step);
  loadPrint(candidate);
  ensureArt(candidate);
  schedulePaint();
}
function targetTurns(){
  const n=products.length,i=runtime.current;
  return [[products[i],1],[products[i],-1],
    [products[(i+1)%n],-outgoingSide(1)],[products[(i+n-1)%n],-outgoingSide(-1)]];
}
function trimTurns(){
  if(runtime.busy||activeTurn)return;
  const keep=new Set(targetTurns().map(([p,d])=>p.id+':'+d));
  const limit=phone && (navigator.deviceMemory||4)<=4 ? 4 : 6;
  let loaded=products.flatMap(p=>[1,-1].filter(d=>p.turns[d]).map(d=>[p,d]));
  for(const [p,d] of loaded.filter(([p,d])=>!keep.has(p.id+':'+d))){
    if(loaded.length<=limit)break;
    p.turns[d]?.close?.();delete p.turns[d];delete p.ready[d];loaded=loaded.filter(([a,b])=>a!==p||b!==d);
  }
}
function preloadFrames(){
  clearTimeout(warmTimer);
  const epoch=++warmEpoch;
  if(runtime.busy||!motionEnabled||!inView||document.hidden||opening?.isConnected)return;
  schedulePaint();trimTurns();
  const i=runtime.current,n=products.length,current=arrived();
  const idle=()=>epoch===warmEpoch&&!runtime.busy&&motionEnabled&&inView&&!document.hidden;
  // Load both halves together, alongside the print and produce. Keep the
  // existing two-sheet decoder and memory limits on small devices.
  async function prepareSide(direction){
    const other=products[(i+direction+n)%n];
    loadPrint(other);
    const side=outgoingSide(direction);
    await Promise.allSettled([current.preload(side),other.preload(-side),
      other.printTask,ensureArt(other)]);
  }
  async function start(){
    if(!idle())return;
    if(!navigator.connection?.saveData){
      const first=phone?swipeStep:1;
      await prepareSide(first);
      if(!idle())return;
      await prepareSide(-first);
      if(!idle())return;
      trimTurns();
    }
    requestDetail(current);
  }
  warmTimer=setTimeout(start,phone?120:80);
}
async function initialFront(product){
  const src='assets/startup/s01-'+(phone?'phone':'desktop')+'.webp';
  let sheet;
  try{
    if(!workerFailed&&typeof Worker!=='undefined'&&location.protocol!=='file:')sheet=await scaleInWorker(new URL(src,document.baseURI).href,{},false);
    if(!sheet){const img=new Image();img.decoding='async';img.src=src;await img.decode();sheet=img;}
    if(product.detail){sheet.close?.();return;}
    await primeBottle(product,sheet,8,4,15);
    if(!product.detail){product.detail=sheet;sight.last=null;}
    else sheet.close?.();
  }catch{try{sheet?.close?.();}catch{}}
}
// Prepare the exact visible pose; leave expensive neighbouring sheets and
// full-resolution front artwork until after the first live frames.
function warmIntro(){
  clearTimeout(introWarmTimer);
  if(!opening?.isConnected||introIntent||!introReady||!inView||runtime.busy||document.hidden||!motionEnabled)return;
  const cur=products[0],next=products[1],prev=products[products.length-1];
  // Prepare the most likely first full rotation, then the opposite route.
  const jobs=[],side=outgoingSide(1);
  if(!cur.ready[side])jobs.push(()=>cur.preload(side));
  if(!next.ready[-side])jobs.push(()=>next.preload(-side));
  if(!next.painted)jobs.push(()=>ensureArt(next));
  if(!cur.ready[-side])jobs.push(()=>cur.preload(-side));
  if(!prev.ready[side])jobs.push(()=>prev.preload(side));
  if(!prev.painted)jobs.push(()=>ensureArt(prev));
  const work=()=>{
    if(!opening?.isConnected||introIntent||runtime.busy||!inView||document.hidden)return;
    const nextJob=jobs.shift();if(!nextJob)return;
    Promise.resolve().then(nextJob).catch(()=>{}).finally(()=>{if(!introIntent)introWarmTimer=setTimeout(work,phone?330:230);});
  };
  introWarmTimer=setTimeout(work,180);
}
function handoffIntro(){
  if(!introReady||introHandoff||!opening?.isConnected||runtime.busy)return;
  introHandoff=true;clearTimeout(introWarmTimer);
  const done=()=>{endOpening();syncIdle();openedAt=performance.now();preloadFrames();};
  requestAnimationFrame(now=>{
    if(!opening?.isConnected||runtime.busy){introHandoff=false;return;}
    if(motionEnabled&&videoPose(now)){
      opening.classList.add('handoff');const start=now;let finished=false;
      const finish=()=>{if(finished)return;finished=true;if(opening.isConnected&&!runtime.busy){videoPose(performance.now());done();}};
      const blend=(t,meta)=>{
        if(finished||!opening.isConnected)return;
        if(runtime.busy){finished=true;return;}
        videoPose(t,meta?.mediaTime);
        if(t-start<100){if(introVideo.requestVideoFrameCallback)introVideo.requestVideoFrameCallback(blend);else requestAnimationFrame(blend);}
        else finish();
      };
      if(introVideo.requestVideoFrameCallback)introVideo.requestVideoFrameCallback(blend);else requestAnimationFrame(blend);
      setTimeout(finish,170);
    }else{sight.last=null;followPointer(now,!motionEnabled);if(motionEnabled)floatAt(arrived(),elapsed);done();}
  });
}
function onIntroIntent(){
  if(!opening?.isConnected)return;
  introIntent=true;clearTimeout(introWarmTimer);if(introReady&&!runtime.busy)handoffIntro();
}
stage.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')onIntroIntent();},{passive:true});
stage.addEventListener('pointerdown',onIntroIntent,{passive:true});
introVideo?.addEventListener('error',onIntroIntent,{once:true});
if(introVideo)new IntersectionObserver(([entry])=>{
  if(!opening?.isConnected)return;
  if(!entry.isIntersecting||document.hidden){introVideo.pause();clearTimeout(introWarmTimer);}
  else{if(motionEnabled&&opening.classList.contains('video-ready'))introVideo.play().catch(onIntroIntent);if(introReady&&!introIntent)warmIntro();}
}).observe(stage);
document.addEventListener('visibilitychange',()=>{
 if(!opening?.isConnected||!introVideo)return;
 if(document.hidden){introVideo.pause();clearTimeout(introWarmTimer);}
 else if(inView&&motionEnabled){introVideo.play().catch(onIntroIntent);if(introReady&&!introIntent)warmIntro();}
});
function prepareHero(){
  const initial=arrived();loadPrint(initial);
  const layers=[front.decode(),lightReady,initial.printTask,...initial.items.map(item=>item.ready)];
  if(inView&&motionEnabled)layers.push(initialFront(initial));
  Promise.allSettled(layers).then(()=>{
    introReady=true;hero.dataset.interactiveReady='yes';
    if(!opening?.isConnected){openedAt=performance.now();preloadFrames();return;}
    if(runtime.busy)return;
    handoffIntro();
  });
}
prepareHero();
function syncSystemMotion() {
  syncScrollMode();
  const enabled = motionChoice !== 'off';
  if (motionEnabled === enabled) return;
  sight.autoSince = elapsed;
  motionEnabled = enabled;
  hero.dataset.motion = motionEnabled ? 'on' : 'off';
  if (!motionEnabled) { introIntent=true;introVideo?.pause();if(introReady)handoffIntro();neutralPointer();followPointer(0,true); }
  if (!motionEnabled && runtime.busy) {
    ++requestId;
    const index = runtime.queued?.index ?? runtime.pending ?? runtime.current;
    runtime.queued = null;
    settle(index);
  }
  preloadFrames();
  syncIdle();
}
reducedMotion.addEventListener('change', syncSystemMotion);
window.addEventListener('storage', event => {
  if (event.key !== motionKey && event.key !== null) return;
  motionChoice = savedMotion();
  syncSystemMotion();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    motionChoice = initialMotion();
    syncSystemMotion();
    preloadFrames();
    syncIdle();
  }
});

// Catalog and order summary. No order is transmitted until the customer sends it.
let shopReady=false;
function initShop(){
 if(shopReady)return;shopReady=true;
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const catalog={...menu,...Object.fromEntries(plans.map(p=>[p.id,p]))};
const src=id=>typeof bundledImages==='undefined'?'assets/'+id+'.webp':bundledImages.get('assets/'+id+'.webp');
const photo=id=>'<img src="'+src(id)+'" alt="" loading="lazy" decoding="async" fetchpriority="low">';
const panel=$('#panel'),inside=$('#inside');
let basket={}, note='', active='all', selected=plans[3], toast;
const persist='morning-green-cart-1';
try {
 const saved=JSON.parse(localStorage.getItem(persist)||'{}');
 for(const [k,v] of Object.entries(saved))if(Object.hasOwn(catalog,k)&&Number.isInteger(v)&&v>=1&&v<=99)basket[k]=v;
}catch{}
function totals(){
 let amount=0,bottles=0,units=0;
 for(const [id,n] of Object.entries(basket)){
   amount+=catalog[id].price*n;bottles+=n*(catalog[id].count||1);units+=n;
 }
 return {amount,bottles,units};
}
function refresh(){
 try{localStorage.setItem(persist,JSON.stringify(basket))}catch{}
 all('.units').forEach(el=>el.textContent=totals().units);
 all('[data-add]').forEach(btn=>{
   const n=basket[btn.dataset.add]||0;
   const group=btn.parentElement, sub=group.firstElementChild, value=sub.nextElementSibling;
   if(!n && document.activeElement===sub) btn.focus({preventScroll:true});
   sub.hidden=value.hidden=!n;
   if(value.textContent!==String(n)) value.textContent=String(n);
   group.classList.toggle('filled',n>0);
   btn.setAttribute('aria-label','Thêm '+menu[btn.dataset.add].name+(n?', đang có '+n+' chai trong giỏ':''));
 });
 window.MG?.translate($('#list'));
}
function tell(text,cart=false){
 const el=$('#notice');clearTimeout(toast);el.textContent=text;
 if(cart)el.insertAdjacentHTML('beforeend','<button data-act="cart">Xem giỏ</button>');
 window.MG?.translate(el);el.classList.add('show');toast=setTimeout(()=>el.classList.remove('show'),2800);
}
function add(id,count=1){
 if((basket[id]||0)+count>99){if(panel.open)return cart();return tell('Tối đa 99 mỗi loại',true)}
 basket[id]=(basket[id]||0)+count;refresh();
 if(panel.open)panel.close();
 if(!menu[id]) tell('Đã thêm '+catalog[id].name,true);
}
function asset(id){
 return '<div class="still product-art" style="--tint:#'+menu[id].color+'">'+photo(id)+'</div>';
}
function render(){
 const sort=$('#sort').value;
 const rank='s01 j04 s10 j05 s09 s02 j03 s06 j01 s12 s08 j02 s03 s07 j06 s11 s05 j07 s04'.split(' ');
 const entries=Object.values(menu).filter(p=>active==='all'||p.id[0]===active);
 entries.sort((a,b)=>sort==='up'?a.price-b.price:sort==='down'?b.price-a.price:sort==='name'?(window.MG?.tr(a.name)||a.name).localeCompare(window.MG?.tr(b.name)||b.name,window.MG?.lang||'vi'):rank.indexOf(a.id)-rank.indexOf(b.id));
 $('#list').innerHTML=entries.map(p=>'<article><div class="article">'+asset(p.id)+'<span class="drink-kind">'+p.type+'</span><strong>'+p.name+'</strong><span class="mix">'+p.ingredients+'</span></div><div class="price"><span class="cost">'+money(p.price)+' <small>/ 330 ml</small></span><div class="quantity" role="group" aria-label="Số lượng '+p.name+'"><button hidden data-subtract="'+p.id+'" aria-label="Giảm '+p.name+'"><svg class="control-icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16"/></svg></button><span hidden class="added-count" aria-live="polite"></span><button data-add="'+p.id+'" aria-label="Thêm '+p.name+'"><svg class="control-icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16M10 4V16"/></svg></button></div></div></article>').join('')||'<div class="no-match">Chưa tìm thấy vị phù hợp. <button data-act="clear">Xóa bộ lọc</button></div>';
 refresh();
}
function filter(k){
 active=k;all('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.kind===active));render();
}
$('#sort').onchange=render;
function packArt(p){
 const pose={2:['s01','j04'],3:['j03','s01','j04'],5:['s11','j04','s01','j03','s09'],6:['s09','j05','j02','s01','j04','s10']}[p.daily];
 return '<div class="lineup" style="--n:'+p.daily+'">'+pose.map((id,i)=>{
 const k=i-(p.daily-1)/2;
 return '<div style="--i:'+k+';z-index:'+Math.round(10-2*Math.abs(k))+'">'+photo(id)+'</div>';
 }).join('')+'</div>';
}
function choose(p){
 selected=p;
 $('#days').innerHTML=[1,3,5,7,14].map(d=>'<button data-days="'+d+'" aria-pressed="'+(d===p.days)+'">'+d+' ngày</button>').join('');
 $('#options').innerHTML=plans.filter(a=>a.days===p.days).map(a=>'<button data-plan="'+a.id+'" aria-pressed="'+(a===p)+'"><i></i><span>'+a.daily+' chai/ngày <small>'+a.count+' chai</small></span><b>'+money(a.price)+'</b></button>').join('');
 $('#still').innerHTML='<div class="stamp">MORNING GREEN <span>'+p.count+' CHAI</span></div><div class="duration">'+p.days+' <em>ngày</em></div>'+packArt(p)+'<small>Hình minh họa &nbsp; · &nbsp; '+p.daily+' chai mỗi ngày</small>';
 $('#still').dataset.duration=p.days;
  for(const area of ['#days','#options','#still'])window.MG?.translate($(area));
}

function show(html){
 $('#notice').classList.remove('show');inside.innerHTML=html;window.MG?.translate(inside);
 if(!panel.open)panel.showModal();panel.scrollTop=0;
}
const links='<div class="channels"><a href="https://zalo.me/morninggreen" target="_blank" rel="noopener">Zalo</a><a href="https://facebook.com/morninggreenvn" target="_blank" rel="noopener">Facebook</a><a href="tel:+84839761494">0839 761 494</a></div>';
function orderText(){
 const t=totals(),l=window.MG?.lang||'vi',tr=x=>window.MG?.tr(x)||x;
 const head=l==='en'?'Hello Morning Green, I would like to order':l==='zh'?'您好 Morning Green，我想订购':'Chào Morning Green, mình muốn đặt';
 const tail=l==='en'?'Please confirm the menu, delivery schedule and delivery fee.':l==='zh'?'请确认菜单、配送时间及配送费用。':'Nhờ shop xác nhận thực đơn, lịch giao và phí giao giúp mình.';
 const items=Object.entries(basket).map(([id,n])=>{
   const p=catalog[id],sku=p.count?'MP'+id.slice(1):id.toUpperCase(),localized=tr(p.name);
   return n+' × '+sku+' · '+localized+(l==='vi'?'':' ['+p.name+']')+(p.count?' ('+tr(p.count+' chai')+')':'')+' — '+money(n*p.price);
 });
 const subtotal=(l==='en'?'Subtotal ':l==='zh'?'小计 ':'Tạm tính ')+money(t.amount)+' · '+tr(t.bottles+' chai');
 return [head,...items,subtotal,note.trim(),tail].filter(Boolean).join('\n');
}
function cart(){
 const t=totals();
 let html='<p class="overline">Morning Green</p><h2 id="panel-title">Giỏ hàng</h2>';
 if(!t.units){note='';show(html+'<p>Bạn chưa chọn chai hoặc gói nào.</p><a href="#menu" class="buy">Chọn vị đầu tiên</a><a class="under" href="#goi">Morning Green Packages</a>');return}
 for(const [id,n] of Object.entries(basket)){
   const p=catalog[id];
   html+='<div class="line">'+(p.count?'<div class="picon">'+p.days+'<small>ngày</small></div>':photo(id))+'<div><strong>'+p.name+'</strong><small>'+(p.count?p.count+' chai/gói':p.type+' · 330 ml')+'</small><div class="step"><button data-dec="'+id+'" aria-label="Giảm '+p.name+'"><svg class="control-icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16"/></svg></button><b>'+n+'</b><button data-inc="'+id+'" aria-label="Tăng '+p.name+'"><svg class="control-icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16M10 4V16"/></svg></button></div></div><div><b>'+money(n*p.price)+'</b><button data-remove="'+id+'">Xóa</button></div></div>';
 }
 show(html+'<div class="row"><span>Tạm tính · '+t.bottles+' chai</span><strong>'+money(t.amount)+'</strong></div><label>Ghi chú cho cửa hàng<textarea maxlength="450" id="note" placeholder="Vị yêu thích, nguyên liệu cần tránh, ngày muốn nhận…"></textarea></label><p class="hint">Chưa gồm phí giao hàng. Cửa hàng sẽ xác nhận các vị trong gói và lịch giao.</p><button data-act="checkout" class="buy">Kiểm tra đơn</button><button class="under" data-act="close">Tiếp tục chọn</button>');
 $('#note').value=note;$('#note').oninput=e=>note=e.target.value;
}
function checkout(){
 const text=orderText();
 show('<p class="overline">Morning Green</p><h2 id="panel-title">Gửi đơn cho shop</h2><textarea id="order" aria-label="Nội dung đơn" readonly></textarea><button class="buy" data-act="copy">Sao chép đơn <span>⧉</span></button><p class="hint" id="copyhint" aria-live="polite">Dán nội dung vào Zalo hoặc Facebook và nhấn gửi để đặt hàng.</p>'+links+'<a class="under" target="_blank" rel="noopener" href="https://wa.me/84839761494?text='+encodeURIComponent(text)+'">Mở WhatsApp với đơn đã điền</a><button class="under" data-act="cart">Sửa giỏ hàng</button>');
 $('#order').value=text;
}
let contactScroll;
function scrollToContact(){
 const target=$('#contact'), start=window.scrollY;
 const distance=target.getBoundingClientRect().bottom-innerHeight;
 if(Math.abs(distance)<1)return;
 const control=contactScroll=new AbortController();
 const stop=()=>control.abort();
 const opts={passive:true,signal:control.signal};
 for(const name of ['wheel','touchstart','pointerdown','keydown','popstate'])window.addEventListener(name,stop,opts);
 const duration=Math.min(1050,420+Math.abs(distance)*.14);
 const began=performance.now();
 function tick(now){
   if(control.signal.aborted)return;
   const t=Math.min(1,Math.max(0,(now-began)/duration));
   const progress=t*t*(3-2*t);
   const end=window.scrollY+target.getBoundingClientRect().bottom-innerHeight;
   window.scrollTo({top:start+(end-start)*progress,behavior:'instant'});
   if(t<1)requestAnimationFrame(tick);
   else stop();
 }
 requestAnimationFrame(tick);
}
function route(hash,scroll=true){
 contactScroll?.abort();
 if(hash==='#contact'){
   if(scroll)scrollToContact();
   return;
 }
 if(hash==='#story'){
   if(scroll)$('#story').scrollIntoView({block:'start'});
   return;
 }
 const pack=hash!=='#menu', shopping=hash==='#goi'||hash==='#menu';
 $('#menu').hidden=pack;$('#goi').hidden=!pack;
 all('.shop-tabs a').forEach(a=>a.setAttribute('aria-current',a.hash===(pack?'#goi':'#menu')?'page':'false'));

 if(scroll)(shopping?$('#shop'):hero).scrollIntoView({block:'start'});
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if(b.tagName==='A'&&['#contact','#goi','#menu','#hero','#story'].includes(b.getAttribute('href'))){
  e.preventDefault();if(panel.open)panel.close();
  if(location.hash!==b.hash)history.pushState(null,'',b.hash);
  route(b.hash);return;
 }
 if(d.kind)filter(d.kind);
 if(d.add)add(d.add);
 if(d.subtract){
   const key=d.subtract;
   if(basket[key]>1) basket[key]--; else delete basket[key];
   refresh();
 }
 if(d.days||d.plan){
   const opts=plans.filter(p=>p.days===+d.days);
   choose(d.days?opts.find(p=>p.daily===selected.daily)||opts[0]:catalog[d.plan]);
   $(d.days?'[data-days="'+d.days+'"]':'[data-plan="'+d.plan+'"]').focus({preventScroll:true});
 }
 if(d.inc||d.dec||d.remove){
   const key=d.inc||d.dec||d.remove;const n=d.remove?0:Math.min(99,basket[key]+(d.inc?1:-1));
   if(n)basket[key]=n;else delete basket[key];
   const y=panel.scrollTop;refresh();cart();panel.scrollTop=y;
   if(n)panel.querySelector('[data-'+(d.inc?'inc':'dec')+'="'+key+'"]').focus({preventScroll:true});
 }
 switch(d.act){
 case 'cart':cart();break;
 case 'clear':filter('all');break;
 case 'close':panel.close();break;
 case 'addplan':add(selected.id);cart();break;
 case 'checkout':checkout();break;
 case 'copy':{
   let ok=false;
   try{await navigator.clipboard.writeText($('#order').value);ok=true}catch{$('#order').select();ok=document.execCommand('copy')}
   $('#copyhint').textContent=ok?'Đã sao chép. Dán vào cuộc trò chuyện và nhấn gửi để đặt hàng.':'Chọn và sao chép nội dung đơn phía trên để gửi cho shop.';window.MG?.translate($('#copyhint'));break;
 }
 }
});
panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
window.addEventListener('popstate',()=>{if(panel.open)panel.close();route(location.hash)});
render();choose(selected);route(location.hash,!!location.hash);
 document.addEventListener('mg-language',()=>{if($('#sort').value==='name')render();});
}




const shopObserver=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting && entry.intersectionRatio>0.005){initShop();shopObserver.disconnect();}
},{rootMargin:'0px',threshold:0.005});
shopObserver.observe(document.querySelector('#shop'));
document.addEventListener('click',event=>{
  const target=event.target.closest('button,a');
  if(!target||shopReady)return;
  if(target.closest('#shop')||target.dataset.act==='cart'||
     ['#contact','#goi','#menu','#story','#hero'].includes(target.getAttribute('href')))initShop();
},true);
if(['#contact','#goi','#menu','#story'].includes(location.hash))initShop();
try{
 const saved=JSON.parse(localStorage.getItem('morning-green-cart-1')||'{}');
 const units=Object.entries(saved).filter(([k,v])=>(Object.hasOwn(menu,k)||plans.some(p=>p.id===k))&&Number.isInteger(v)&&v>0&&v<=99).reduce((sum,[k,v])=>sum+v,0);
 document.querySelectorAll('.units').forEach(el=>el.textContent=units);
}catch{}
// Keep the scroll effects reversible on browsers without native scroll timelines.
if (!CSS.supports('(animation-timeline:scroll(root block)) and (animation-range:0px 100svh)')) {
  const heading = document.querySelector('.shop-head');
  const moving = hero.querySelectorAll('.intro,.stage');
  let frame = 0;
  function updateScroll() {
    frame = 0;
    const height = window.innerHeight;
    const progress = Math.max(0, Math.min(1, window.scrollY / height));
    const remaining = Math.min(1, Math.max(0, (heading.getBoundingClientRect().top - height * .68) / (height * .32)));
    for (const node of moving) node.style.setProperty('--drift', progress * Math.min(height * .024,22) + 'px');
    heading.style.setProperty('--rise', remaining * 12 + 'px');
    heading.style.setProperty('--reveal', 1 - remaining * .35);
  }
  function scheduleScroll() {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', scheduleScroll, {passive:true});
  window.addEventListener('resize', scheduleScroll);
  window.addEventListener('pageshow', scheduleScroll);
  new ResizeObserver(scheduleScroll).observe(heading);
  scheduleScroll();
}

;(()=>{
  const section=document.querySelector('#story');
  const facts=section.querySelector('.story-facts');
  const numbers=Array.from(facts.querySelectorAll('dd'),node=>({node,total:Number(node.textContent)}));
  const blocks=Array.from(section.querySelectorAll('.story-copy p'),p=>{
    const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
    const nodes=[],words=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    for(const text of nodes){
      const fragment=document.createDocumentFragment();
      for(const token of text.data.split(/(\s+)/)){
        if(!token.trim()){fragment.append(token);continue}
        const word=document.createElement('span');
        word.textContent=token;
        words.push(word);
        fragment.append(word);
      }
      text.replaceWith(fragment);
    }
    return {p,words};
  });
  let frame=0, visible=false;
  const clamp=x=>Math.max(0,Math.min(1,x));
  function paint(){
    frame=0;
    const height=innerHeight;
    const rects=blocks.map(({p})=>p.getBoundingClientRect());
    const top=facts.getBoundingClientRect().top;
    const enabled=document.documentElement.hasAttribute('data-scroll-motion') &&
      window.scrollY+height<document.documentElement.scrollHeight-2;
    blocks.forEach(({words},i)=>{
      const r=rects[i];
      const progress=enabled?clamp((height*.72-r.top)/r.height):1;
      const edge=progress*(words.length+3);
      words.forEach((word,j)=>{
        const opacity=(.22+.78*clamp((edge-j)/4)).toFixed(2);
        if(word.dataset.lit!==opacity){word.style.opacity=opacity;word.dataset.lit=opacity}
      });
    });
    const amount=enabled?clamp((height*.96-top)/Math.min(210,height*.24)):1;
    for(const {node,total} of numbers){
      const next=String(Math.round(total*(1-(1-amount)**2)));
      if(node.textContent!==next) node.textContent=next;
    }
  }
  function queue(){if(visible&&!frame)frame=requestAnimationFrame(paint)}
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    queue();
  },{rootMargin:'120px'}).observe(section);
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue);
  new ResizeObserver(queue).observe(section);
  new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['data-scroll-motion']});
})();

window.__mgReady=true;
if(Number.isInteger(window.__mgBootChoice)){const i=window.__mgBootChoice;window.__mgBootChoice=null;select(i,i>runtime.current?1:-1);}
if(window.__mgBootAction){const target=window.__mgBootAction;window.__mgBootAction=null;if(target.isConnected)target.click();}

