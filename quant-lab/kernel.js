let py,env,clang,wasi
const status=msg=>postMessage({status:msg})
self.onmessage=async({data:{src,tests,cpp}})=>{
 let output='',results=[],space
 const log=s=>{if(output.length<18000)output+=s+'\n'}
 try{
 if(cpp){
 status('Loading Clang · large first download')
 clang??=await import('https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20695-13/gen/bundle.js')
 wasi??=await import('https://cdn.jsdelivr.net/npm/@bjorn3/browser_wasi_shim@0.4.2/+esm')
 status('Compiling C++20')
 let err=''
 const {program}=await clang.runClang(['clang++','lab.cpp','-std=c++20','-fno-exceptions','-o','program'],{'lab.cpp':src},{stderr:b=>{if(b)err+=new TextDecoder().decode(b)}}).catch(e=>{throw Error(err||String(e))})
 if(!program)throw Error(err||'No executable')
 const {WASI,OpenFile,File,ConsoleStdout}=wasi
 const w=new WASI(['lab'],[],[new OpenFile(new File([])),ConsoleStdout.lineBuffered(log),ConsoleStdout.lineBuffered(log)])
 const {instance}=await WebAssembly.instantiate(program,{wasi_snapshot_preview1:w.wasiImport})
 w.start(instance)
 if(tests)results=tests.map(([input,want],i)=>({input,want,got:output.trim().split('\n')[i]??'',ok:output.trim().split('\n').length===tests.length&&output.trim().split('\n')[i]===want}))
 }else{
 if(!py){
 status('Loading Python · first run may take a minute')
 const base='https://cdn.jsdelivr.net/pyodide/v0.29.3/full/'
 importScripts(base+'pyodide.js')
 py=await loadPyodide({indexURL:base})
 env=py.toPy({})
 }
 py.setStdout({batched:log})
 py.setStderr({batched:log})
 await py.loadPackagesFromImports(src,{messageCallback:status})
 status('Running Python')
 space=tests?py.toPy({}):env
 let ret=await py.runPythonAsync(src,{globals:space})
 if(ret!==undefined&&ret!==null)log(String(ret))
 ret?.destroy?.()
 if(tests)for(const [expr,expected] of tests){
 let res=py.runPython(`def _check():
 import math
 try:
  a=\x20${expr}
  b=\x20${expected}
  ok=math.isclose(a,b,rel_tol=1e-7,abs_tol=1e-8) if isinstance(b,float) else bool(a==b)
  return (ok,repr(a)[:500],repr(b))
 except Exception as e:
  return (False,str(e),${JSON.stringify(expected)})
_check()`,{globals:space})
 let [ok,got,want]=res.toJs();res.destroy();results.push({input:expr,want,got,ok})
 }
 }
 postMessage({output,results})
 }catch(e){postMessage({output,error:String(e).slice(-3500)})}finally{if(tests)space?.destroy?.()}
}
