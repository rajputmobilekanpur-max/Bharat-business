/* Hindi-English alias matching shared by product and service marketplaces. */
(function(){
 const groups=[
 ["electrician","इलेक्ट्रिशियन","इलेक्ट्रीशियन","बिजली मिस्त्री","बिजली वाला","bijli mistri","bijli wala"],
 ["plumber","प्लंबर","प्लम्बर","नल मिस्त्री","नल वाला","nal mistri"],
 ["carpenter","कारपेंटर","बढ़ई","badhai"],
 ["painter","पेंटर","रंगाई","पुताई","रंगसाज"],
 ["mechanic","मैकेनिक","गाड़ी मिस्त्री"],
 ["ac repair","एसी रिपेयर","एसी मैकेनिक","एयर कंडीशनर","ac mechanic"],
 ["refrigerator repair","फ्रिज रिपेयर","फ्रिज मैकेनिक","फ्रिज सुधार"],
 ["mobile repair","मोबाइल रिपेयर","मोबाइल मरम्मत","फोन रिपेयर"],
 ["computer repair","कंप्यूटर रिपेयर","कम्प्यूटर मरम्मत","लैपटॉप रिपेयर"],
 ["teacher","टीचर","शिक्षक","अध्यापक","ट्यूशन","tuition"],
 ["beautician","ब्यूटीशियन","ब्यूटी पार्लर","पार्लर","सौंदर्य सेवा"],
 ["driver","ड्राइवर","चालक","गाड़ी चालक"],
 ["cleaner","क्लीनर","सफाई","सफाई कर्मचारी"],
 ["welder","वेल्डर","वेल्डिंग","लोहे का काम"],
 ["tailor","टेलर","दर्जी","सिलाई","कपड़े सिलना"],
 ["mason","राजमिस्त्री","चिनाई","निर्माण मजदूर"],
 ["cook","कुक","रसोइया","खाना बनाने वाला","कैटरिंग"],
 ["photographer","फोटोग्राफर","फोटो खींचना","वीडियोग्राफर"],\n ["uttar pradesh","उत्तर प्रदेश","up"],["madhya pradesh","मध्य प्रदेश","mp"],["bihar","बिहार"],["rajasthan","राजस्थान"],["delhi","दिल्ली"],["maharashtra","महाराष्ट्र"],["gujarat","गुजरात"],["haryana","हरियाणा"],["punjab","पंजाब"],["uttarakhand","उत्तराखंड"],["jharkhand","झारखंड"],["chhattisgarh","छत्तीसगढ़"],["west bengal","पश्चिम बंगाल"],["odisha","ओडिशा","उड़ीसा"],["assam","असम"],["himachal pradesh","हिमाचल प्रदेश"],["jammu and kashmir","जम्मू और कश्मीर","जम्मू कश्मीर"],["tamil nadu","तमिलनाडु"],["karnataka","कर्नाटक"],["kerala","केरल"],["telangana","तेलंगाना"],["andhra pradesh","आंध्र प्रदेश"],["goa","गोवा"]
 ];
 const norm=s=>String(s||"").normalize("NFKC").toLocaleLowerCase("hi-IN").trim();
 window.bbMatches=function(query,fields){
  const q=norm(query);if(!q)return true;
  const terms=new Set([q]);
  groups.forEach(g=>{if(g.some(w=>norm(w)===q||norm(w).includes(q)||q.includes(norm(w))))g.forEach(w=>terms.add(norm(w)));});
  const hay=norm(fields.join(" "));
  return [...terms].some(t=>t.length>1&&hay.includes(t));
 };
})();