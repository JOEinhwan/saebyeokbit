// 첫 화면 로고: 흰 배경을 투명하게, 다크모드에서는 흰 글씨 로고로 바꿈
(function(){
var d=document,dk=!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
var m=d.createElement('meta');m.name='color-scheme';m.content='light dark';d.head.appendChild(m);
var s=d.createElement('style');s.textContent='#ld img{visibility:hidden}'+(dk?'#ld{background:#121212!important}#ld .lt{color:#fff!important}#ld .bar{background:#333!important}':'');d.head.appendChild(s);
function put(src){var i=d.querySelector('#ld img');if(!i){if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',function(){put(src)});return}i.onload=i.onerror=function(){i.style.visibility='visible'};i.src=src}
function lim(x){return x<0?0:x>1?1:x}
var p=new Image();p.onerror=function(){put('logo.png')};
p.onload=function(){try{
var w=p.naturalWidth,h=p.naturalHeight,c=d.createElement('canvas');c.width=w;c.height=h;
var g=c.getContext('2d');g.drawImage(p,0,0);var im=g.getImageData(0,0,w,h),q=im.data;
for(var y=0;y<h;y++)for(var x=0;x<w;x++){
var i=(y*w+x)*4,r=q[i],b=q[i+2],gold=r-b>25,a=lim((255-Math.min(r,q[i+1],b))/(gold?189:242));if(a<.02)a=0;
var n=lim(42.5-Math.sqrt((x-42.5)*(x-42.5)+(y-280)*(y-280)));
if(n>0){q[i+3]=n*255}
else if(dk&&!gold){q[i]=q[i+1]=q[i+2]=255;q[i+3]=lim(a*1.35)*255}
else{for(var k=0;k<3;k++)q[i+k]=a?(q[i+k]-(1-a)*255)/a:0;q[i+3]=a*255}}
g.putImageData(im,0,0);put(c.toDataURL('image/png'))}catch(e){put('logo.png')}};
p.src='logo.png';
})();
