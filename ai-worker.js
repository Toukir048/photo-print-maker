// Runs the AI models off the main thread, so the page stays responsive.
// The runtime comes from a CDN. Pictures never leave the browser.
const CDN='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.30.0/dist/';
const task=new URL(self.location.href).searchParams.get('task');
let ready;

async function getModel(url){
  const r=await fetch(url);if(!r.ok)throw Error('model '+r.status);
  const total=+r.headers.get('Content-Length')||0,rd=r.body.getReader(),parts=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;postMessage({step:'model',n,total})}
  const out=new Uint8Array(n);let o=0;for(const p of parts){out.set(p,o);o+=p.length}return out;
}
async function open(gpu){
  const ort=await import(CDN+(gpu?'ort.webgpu.min.mjs':'ort.wasm.min.mjs'));
  ort.env.wasm.wasmPaths=CDN;ort.env.wasm.numThreads=1;ort.env.logLevel='error';
  const s=await ort.InferenceSession.create(open.model,{executionProviders:[gpu?'webgpu':'wasm']});
  return{ort,s,gpu};
}
async function start(){
  open.model=await getModel(task==='matte'?'models/matte.onnx':'models/upscale.onnx');
  postMessage({step:'start'});
  if(task==='upscale'&&navigator.gpu){try{if(await navigator.gpu.requestAdapter())return await open(true)}catch{}}
  return open(false);
}
const run=async(R,x,h,w)=>{const r=await R.s.run({[R.s.inputNames[0]]:new R.ort.Tensor('float32',x,[1,3,h,w])});const t=r[R.s.outputNames[0]],d=await t.getData();return d};

// person cut-out: returns one opacity byte per pixel
async function matte(R,{data,width:w,height:h}){
  const n=w*h,x=new Float32Array(n*3);
  for(let i=0;i<n;i++)for(let c=0;c<3;c++)x[c*n+i]=data[i*4+c]/127.5-1;
  const a=await run(R,x,h,w),out=new Uint8ClampedArray(n);
  for(let i=0;i<n;i++)out[i]=a[i]*255;
  return{alpha:out,w,h};
}
// 4x upscale in overlapping tiles
async function upscale(R,{data,width:w,height:h}){
  const T=112,P=8,S=T+2*P,W=w*4,out=new Uint8ClampedArray(W*h*4*4).fill(255),cols=Math.ceil(w/T),rows=Math.ceil(h/T);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    postMessage({step:'tile',n:r*cols+c,total:rows*cols});
    const x=new Float32Array(S*S*3);
    for(let j=0;j<S;j++)for(let i=0;i<S;i++){const sx=Math.min(w-1,Math.max(0,c*T+i-P)),sy=Math.min(h-1,Math.max(0,r*T+j-P)),k=(sy*w+sx)*4,o=j*S+i;x[o]=data[k]/255;x[S*S+o]=data[k+1]/255;x[2*S*S+o]=data[k+2]/255}
    const y=await run(R,x,S,S),Q=S*4,tw=Math.min(T,w-c*T)*4,th=Math.min(T,h-r*T)*4;
    if(!(y[0]===y[0]))throw Error('bad output');
    for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const k=((r*T*4+j)*W+c*T*4+i)*4,o=(j+P*4)*Q+i+P*4;out[k]=y[o]*255;out[k+1]=y[Q*Q+o]*255;out[k+2]=y[2*Q*Q+o]*255}
  }
  return{pix:out,w:W,h:h*4};
}
onmessage=async e=>{
  try{
    if(e.data==='open'){ready??=start();const R=await ready;postMessage({step:'ready',gpu:R.gpu});return}
    let R=await ready,res;
    try{res=await(task==='matte'?matte:upscale)(R,e.data)}
    catch(err){if(!R.gpu)throw err;ready=open(false);R=await ready;res=await upscale(R,e.data)} // graphics chip failed: use the processor
    postMessage({step:'done',...res,gpu:R.gpu},[(res.alpha||res.pix).buffer]);
  }catch(err){postMessage({step:'error',message:String(err&&err.message||err)})}
};
