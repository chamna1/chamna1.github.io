/* 두 사이트(내 생활, 130가지 답)를 한 앱으로 묶습니다. 아래 메뉴는 앱으로 열었을 때만 보입니다. */
(()=>{
const box=document.getElementById('appbox'),go=document.getElementById('appgo'),how=document.getElementById('apphow'),ua=navigator.userAgent;
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){tabs();return}
if(!box)return;
let ask=null;box.hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
addEventListener('appinstalled',()=>{box.hidden=true});
const say=s=>{how.textContent=s;how.hidden=false};
go.addEventListener('click',async()=>{
  if(ask){const a=ask;ask=null;a.prompt();await a.userChoice;return}
  if(/KAKAOTALK|NAVER\(inapp/i.test(ua))say('지금은 카카오톡이나 네이버 안에서 열려 있어요. 메뉴에서 「다른 브라우저로 열기」를 고른 뒤 다시 눌러 주세요.');
  else if(/iPhone|iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))say('사파리의 공유 버튼을 누르고 「홈 화면에 추가」를 고르세요. 지금까지 적은 기록은 앱으로 옮겨지지 않을 수 있으니, 설치한 뒤에는 앱에서 적어 주세요.');
  else say('브라우저 메뉴를 열고 「홈 화면에 추가」 또는 「앱 설치」를 고르세요. 이미 설치했다면 홈 화면에서 아이콘을 찾아보세요.');
});
function tabs(){
  const T=[['/myway/','내 생활','<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>'],['/retirement-webbook/','130가지 답','<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2z"/><path d="M12 6v14"/>']];
  const here=T.find(x=>location.pathname.startsWith(x[0]));if(!here)return;
  const mem=p=>{try{return sessionStorage.getItem('tab'+p)||''}catch{return ''}},keep=()=>{try{sessionStorage.setItem('tab'+here[0],location.hash)}catch{}};
  const st=document.createElement('style');
  st.textContent='body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}#toast{bottom:calc(90px + env(safe-area-inset-bottom))!important}#apptabs{position:fixed;inset:auto 0 0;z-index:8;display:flex;background:#0e2a33;border-top:1px solid #ffffff40;padding-bottom:env(safe-area-inset-bottom)}#apptabs a{flex:1;display:grid;justify-items:center;align-content:center;gap:2px;height:76px;color:#fff;text-decoration:none;font-size:18px;font-weight:700;line-height:1.3}#apptabs svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}#apptabs a[aria-current]{color:#cfe85c}#apptabs a:focus-visible{outline:3px solid #cfe85c;outline-offset:-5px}';
  document.head.append(st);
  const nav=document.createElement('nav');nav.id='apptabs';nav.setAttribute('aria-label','앱 메뉴');
  for(const x of T){const a=document.createElement('a');a.href=x[0]+(x===here?'':mem(x[0]));if(x===here)a.setAttribute('aria-current','page');a.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${x[2]}</svg>`;a.append(x[1]);nav.append(a)}
  document.body.append(nav);keep();addEventListener('hashchange',keep);
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[target]');if(a&&a.origin===location.origin)a.removeAttribute('target')},true);
}
})();
