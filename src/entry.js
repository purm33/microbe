import {start} from './main.js'; import {teacher} from './teacher.js';
addEventListener('hashchange',()=>location.reload());
if(location.hash==='#teacher') teacher(); else { try{start()}catch(e){console.error(e);document.body.className='';document.body.innerHTML='<div id="t"><h1>3D 화면을 열 수 없어요</h1><p>브라우저를 새로 고치거나 다른 기기에서 열어 주세요.</p></div>'} }
