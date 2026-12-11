/* Google Analytics, Microsoft Clarity and Google AdSense load on every page visit. */
(function(){
  'use strict';
  try{localStorage.removeItem('sp-optional-consent-v1')}catch(e){}
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());
  window.gtag('config','G-K44B9PCZ16');
  var script=document.createElement('script');
  script.async=true;
  script.src='https://www.googletagmanager.com/gtag/js?id=G-K44B9PCZ16';
  document.head.appendChild(script);

  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i+'?ref=bwt';
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window,document,'clarity','script','yz9non0rsk');

  var adsScript=document.createElement('script');
  adsScript.async=true;
  adsScript.crossOrigin='anonymous';
  adsScript.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7937216909291905';
  document.head.appendChild(adsScript);
})();
