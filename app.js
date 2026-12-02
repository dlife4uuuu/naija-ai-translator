const $ = id => document.getElementById(id);
const languages = {eng_Latn:'English',hau_Latn:'Hausa',yor_Latn:'Yorùbá',ibo_Latn:'Igbo'};
const src=$('src'),tgt=$('tgt'),input=$('input'),output=$('output'),status=$('status'),progress=$('progress');
for (const el of [src,tgt]) for (const [code,name] of Object.entries(languages)) el.add(new Option(name,code));
tgt.value='yor_Latn';
let worker, busy=false, ready=false;
function count(){ $('count').textContent=`${input.value.length} / 500`; }
function setBusy(value){busy=value;for(const id of ['translate','swap','clear','src','tgt','input']) $(id).disabled=value;}
function report(message){status.textContent=message;}
function fail(message){progress.hidden=true;setBusy(false);report(message);if(worker)worker.terminate();worker=null;ready=false;}
function getWorker(){if(worker)return worker;worker=new Worker('./worker.js',{type:'module'});worker.onerror=e=>fail('Unable to start the model: '+(e.message||'check your connection and browser, then retry.'));worker.onmessage=({data:d})=>{
 if(d.type==='progress'){progress.hidden=false;if(Number.isFinite(d.percent))progress.value=d.percent;else progress.removeAttribute('value');report(d.message);}
 if(d.type==='ready'){ready=true;progress.hidden=true;report('Model loaded. Translating…');}
 if(d.type==='result'){output.value=d.text;progress.hidden=true;setBusy(false);report(`Translation completed in ${(d.ms/1000).toFixed(2)} seconds (excluding model loading).`);}
 if(d.type==='error')fail('Translation failed: '+d.message+' — check Wi-Fi or try Chrome on a computer, then retry.');
 };return worker;}
input.addEventListener('input',()=>{count();output.value='';});
for(const el of [src,tgt])el.addEventListener('change',()=>{output.value='';});
$('translate').addEventListener('click',()=>{if(busy)return;const text=input.value.trim().normalize('NFC');if(!text){report('Please enter text to translate.');return;}if(src.value===tgt.value){output.value=text;report('Source and target are identical; text returned unchanged.');return;}output.value='';setBusy(true);report(ready?'Translating…':'Loading the AI model…');if(!ready){progress.hidden=false;progress.removeAttribute('value');}try{getWorker().postMessage({text,src:src.value,tgt:tgt.value});}catch(e){fail(e.message);}});
$('swap').addEventListener('click',()=>{[src.value,tgt.value]=[tgt.value,src.value];if(output.value){input.value=output.value.slice(0,500);count();}output.value='';report('Languages swapped. Select Translate text to continue.');});
$('clear').addEventListener('click',()=>{input.value='';output.value='';count();report('Ready.');});
$('copy').addEventListener('click',async()=>{if(!output.value){report('No translation to copy.');return;}try{await navigator.clipboard.writeText(output.value);report('Translation copied.');}catch{output.focus();output.select();report('Select and copy the output manually.');}});
