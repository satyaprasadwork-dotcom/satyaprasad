/* Google Analytics loads on every page visit. */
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
})();
