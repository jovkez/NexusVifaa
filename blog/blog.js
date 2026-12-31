(function(){
  var L='sw';
  try{if(localStorage.getItem('nv-lang')==='en')L='en'}catch(e){}
  var $=function(id){return document.getElementById(id)};
  function render(){
    document.querySelectorAll('[data-sw]').forEach(function(el){el.textContent=el.getAttribute('data-'+L)});
    document.querySelectorAll('[data-l]').forEach(function(el){el.hidden=el.getAttribute('data-l')!==L});
    document.documentElement.lang=L;
    $('l-sw').setAttribute('aria-pressed',L==='sw');
    $('l-en').setAttribute('aria-pressed',L==='en');
    if(window.NVHours)NVHours.show(L);
    try{localStorage.setItem('nv-lang',L)}catch(e){}
  }
  $('l-sw').addEventListener('click',function(){L='sw';render()});
  $('l-en').addEventListener('click',function(){L='en';render()});
  $('yr').textContent=new Date().getFullYear();
  render();
})();
