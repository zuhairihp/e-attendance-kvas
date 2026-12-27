/* Jambatan antara portal dan Apps Script untuk versi aplikasi. Data pelajar tidak disimpan dalam telefon. */
(()=>{
  const VALID=/^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;
  const saved=()=>{try{return localStorage.getItem('kvasApi')||'';}catch(e){return '';}};
  const url=()=>[window.KVAS_API,saved()].find(x=>VALID.test(x||''))||'';
  async function call(action,token,p){
    if(!url())throw Error('Aplikasi belum disambungkan kepada sistem.');
    let r;try{r=await fetch(url(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,token,p}),credentials:'omit',cache:'no-store'});}
    catch(e){throw Error(navigator.onLine?'Sistem tidak dapat dihubungi. Semak rekod sebelum mencuba semula.':'Tiada sambungan internet.');}
    let d;try{d=await r.json();}catch(e){throw Error('Jawapan sistem tidak sah. Pastikan deployment Apps Script ialah V2.7 dengan akses Anyone.');}
    if(!d.ok)throw Error(d.error||'Ralat sistem.');return d.data;
  }
  window.google={script:{get run(){let ok=()=>{},bad=()=>{};const o={withSuccessHandler:f=>(ok=f,o),withFailureHandler:f=>(bad=f,o),api:(a,t,p)=>{call(a,t,p).then(ok,bad);}};return o;}}};
  addEventListener('DOMContentLoaded',()=>{
    const $=id=>document.getElementById(id),setup=$('appSetup'),refresh=()=>{setup.hidden=!!url();$('loginForm').hidden=!url();};refresh();
    $('appSetupForm').onsubmit=e=>{e.preventDefault();const v=$('appUrl').value.trim();if(!VALID.test(v)){$('appSetupMsg').textContent='Pautan mesti bermula https://script.google.com/macros/s/ dan berakhir /exec.';return;}try{localStorage.setItem('kvasApi',v);}catch(x){}refresh();if(!url())$('appSetupMsg').textContent='Pautan tidak dapat disimpan dalam pelayar ini.';};
    let prompt=null;const install=$('appInstall');
    addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;install.hidden=false;});
    addEventListener('appinstalled',()=>{install.hidden=true;});
    install.onclick=async()=>{if(!prompt)return;prompt.prompt();await prompt.userChoice;prompt=null;install.hidden=true;};
    if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  });
})();
