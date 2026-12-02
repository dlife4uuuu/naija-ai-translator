let translator;
const files=new Map();
async function load(){
 if(translator)return translator;
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
 env.allowLocalModels=false;
 env.useBrowserCache=true;
 env.backends.onnx.wasm.numThreads=1;
 translator=await pipeline('translation','Xenova/nllb-200-distilled-600M',{
  device:'wasm',dtype:'q8',progress_callback:p=>{
   if(p.status==='progress'&&Number.isFinite(p.total)&&p.total>0){files.set(p.file,{loaded:p.loaded,total:p.total});self.postMessage({type:'progress',percent:p.progress,message:`Downloading ${p.file}: ${Math.round(p.progress||0)}% (per file)`});}
   else if(p.status==='initiate')self.postMessage({type:'progress',message:`Preparing ${p.file||'model'}…`});
   else if(p.status==='done')self.postMessage({type:'progress',message:`Loaded ${p.file||'model file'}; preparing remaining components…`});
  }
 });
 self.postMessage({type:'ready'});return translator;
}
self.onmessage=async({data})=>{try{const run=await load();const start=performance.now();const result=await run(data.text,{src_lang:data.src,tgt_lang:data.tgt,max_new_tokens:256,num_beams:4});const text=result?.[0]?.translation_text;if(typeof text!=='string'||!text.trim())throw Error('The model returned an empty response');self.postMessage({type:'result',text,ms:performance.now()-start});}catch(e){self.postMessage({type:'error',message:e?.message||String(e)});}};
