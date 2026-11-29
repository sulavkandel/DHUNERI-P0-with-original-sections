(function(){
  var root=document.getElementById('dhuneri-farmers'); if(!root) return;
  var R=root.querySelector('#dfx-range'),pay=root.querySelector('#dfx-pay'),sub=root.querySelector('#dfx-sub'),
      cnt=root.querySelector('#dfx-count'),kgEl=root.querySelector('#dfx-kg'),mkt=root.querySelector('#dfx-mkt'),
      gain=root.querySelector('#dfx-gain'),fill=root.querySelector('#dfx-fill'),lbl=root.querySelector('#dfx-lbl'),
      btns=root.querySelectorAll('.x-presets button');
  var PER_TIN=125, LO=100, HI=118.75; // NPR per 50 g tin
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt=function(n){return Math.round(n).toLocaleString('en-US')};
  var shown=10000, raf;
  function animate(to){
    cancelAnimationFrame(raf);
    if(reduce){shown=to;pay.textContent='NPR '+fmt(to);return}
    var from=shown,t0=performance.now();
    (function step(t){var k=Math.min(1,(t-t0)/380);k=1-Math.pow(1-k,3);shown=from+(to-from)*k;
      pay.textContent='NPR '+fmt(shown); if(k<1) raf=requestAnimationFrame(step);})(t0);
  }
  function update(){
    var n=+R.value, kg=n*0.05, mann=n/800;
    cnt.textContent=n+(n===1?' tin':' tins');
    animate(n*PER_TIN);
    sub.textContent='for '+kg.toFixed(kg<10?2:1).replace(/\.?0+$/,'')+' kg, at NPR 2,500 per kg (NPR 100,000 per mann), in cash at harvest.';
    kgEl.textContent=(kg<10?kg.toFixed(2).replace(/\.?0+$/,''):kg.toFixed(1).replace(/\.0$/,''))+' kg';
    mkt.textContent='NPR '+fmt(n*LO)+' – '+fmt(n*HI);
    gain.textContent='+NPR '+fmt(n*PER_TIN-n*HI)+' – '+fmt(n*PER_TIN-n*LO);
    var p=(n/800*100);
    fill.style.width=p+'%'; R.style.setProperty('--p',p+'%');
    lbl.textContent=(mann>=1?'1 full mann':mann.toFixed(mann<0.1?3:2)+' mann');
    R.setAttribute('aria-valuetext',n+' tins, '+kg+' kilograms, NPR '+fmt(n*PER_TIN)+' paid to Ranjana');
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.v===n))});
  }
  R.addEventListener('input',update);
  btns.forEach(function(b){b.addEventListener('click',function(){R.value=b.dataset.v;update()})});
  update();
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    root.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  } else root.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
})();
