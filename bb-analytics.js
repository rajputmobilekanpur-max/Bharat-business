/* Bharat Business: real profile views and buyer leads. Requires Firebase compat app/auth/firestore. */
(function(){
 if(!window.firebase||!firebase.apps.length||!firebase.firestore)return;
 const db=firebase.firestore(),auth=firebase.auth();
 const params=new URLSearchParams(location.search),businessId=params.get("id");
 if(businessId){
  auth.onAuthStateChanged(async user=>{
   try{
    const snap=await db.collection("businesses").doc(businessId).get();
    if(!snap.exists)return;
    const b=snap.data(),ownerUid=b.ownerUid;
    if(!ownerUid||(user&&user.uid===ownerUid))return;
    await db.collection("profileViews").add({
     businessId,ownerUid,viewerUid:user?user.uid:"",createdAt:firebase.firestore.FieldValue.serverTimestamp()
    });
   }catch(e){console.warn("Profile view tracking:",e.code||e.message);}
  });
 }
 document.addEventListener("click",async ev=>{
  const a=ev.target.closest('a[href^="tel:"],a[href*="wa.me/"],a[href*="buyer_supplier_chat.html"]');
  if(!a||!businessId)return;
  try{
   const user=auth.currentUser;if(!user)return;
   const snap=await db.collection("businesses").doc(businessId).get();if(!snap.exists)return;
   const ownerUid=snap.data().ownerUid;if(!ownerUid||ownerUid===user.uid)return;
   await db.collection("buyerLeads").add({
    businessId,ownerUid,buyerUid:user.uid,contactType:a.href.startsWith("tel:")?"call":a.href.includes("wa.me")?"whatsapp":"chat",
    createdAt:firebase.firestore.FieldValue.serverTimestamp()
   });
  }catch(e){console.warn("Buyer lead tracking:",e.code||e.message);}
 });
})();