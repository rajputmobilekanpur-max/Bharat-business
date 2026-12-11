/* Bharat Business: per-listing SEO metadata and structured data. */
(function(){
  "use strict";
  function meta(name,content,property){
    if(!content)return;
    const selector=property?'meta[property="'+name+'"]':'meta[name="'+name+'"]';
    let el=document.head.querySelector(selector);
    if(!el){el=document.createElement("meta");if(property)el.setAttribute("property",name);else el.setAttribute("name",name);document.head.appendChild(el);}
    el.setAttribute("content",String(content).slice(0,1000));
  }
  function canonical(url){
    let el=document.head.querySelector('link[rel="canonical"]');
    if(!el){el=document.createElement("link");el.rel="canonical";document.head.appendChild(el);}
    el.href=url;
  }
  function schema(data){
    let el=document.getElementById("bb-dynamic-schema");
    if(!el){el=document.createElement("script");el.id="bb-dynamic-schema";el.type="application/ld+json";document.head.appendChild(el);}
    el.textContent=JSON.stringify(data).replace(/</g,"\\u003c");
  }
  function clean(v){return String(v||"").trim().split(" ").filter(Boolean).join(" ");}
  function absoluteImage(v){const s=String(v||"");return s.indexOf("https://")===0||s.indexOf("http://")===0?s:"";}
  window.bbSetListingSEO=function(data){
    const title=clean(data.title)||"Bharat Business";
    const description=clean(data.description)||"Bharat Business पर भारत भर के वास्तविक बिजनेस, उत्पाद और सेवाएँ खोजें।";
    const url=location.origin+location.pathname+(data.id?"?id="+encodeURIComponent(data.id):"");
    document.title=title+" | Bharat Business";
    meta("description",description);
    meta("robots","index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1");
    meta("og:type",data.ogType||"website",true);
    meta("og:site_name","Bharat Business",true);
    meta("og:title",title+" | Bharat Business",true);
    meta("og:description",description,true);
    meta("og:url",url,true);
    meta("og:image",absoluteImage(data.image),true);
    meta("twitter:card",absoluteImage(data.image)?"summary_large_image":"summary");
    meta("twitter:title",title+" | Bharat Business");
    meta("twitter:description",description);
    if(absoluteImage(data.image))meta("twitter:image",absoluteImage(data.image));
    canonical(url);
    if(data.schema)schema(data.schema);
  };
  window.bbSetListingNoIndex=function(){
    meta("robots","noindex,follow");
  };
  window.bbSetCollectionSEO=function(items,type){
    const list=(items||[]).slice(0,100).map((x,i)=>({
      "@type":"ListItem","position":i+1,
      "name":clean(x.name),
      "url":x.url?new URL(x.url,location.href).href:location.origin+location.pathname+"?id="+encodeURIComponent(x.id)
    })).filter(x=>x.name&&x.url);
    schema({"@context":"https://schema.org","@type":"CollectionPage",
      "name":document.title,"url":location.href,
      "mainEntity":{"@type":"ItemList","itemListElement":list}});
  };
})();