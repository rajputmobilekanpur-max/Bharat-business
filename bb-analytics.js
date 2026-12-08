/* Bharat Business profile analytics. Logged-in visitors only. */
(function(){
 if(!window.firebase||!firebase.apps.length||!firebase.firestore)return;
 const db=firebase.firestore(),auth=firebase.auth(),businessId=new URLSearchParams(location.search).get("id");
 if(!businessId)return;
 auth.onAuthStateChanged(async user=>{
  if(!user)return;
  try{const snap=await db.collection("businesses").doc(businessId).get();if(!snap.exists)return;const ownerUid=snap.data().ownerUid;if(!ownerUid||ownerUid===user.uid)return;
   await db.collection("profileViews").add({businessId,ownerUid,viewerUid:user.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
  }catch(e){console.warn("Profile view tracking:",e.code||e.message);}
 });
 document.addEventListener("click",async ev=>{
  const link=ev.target.closest('a[href^="tel:"],a[href*="wa.me/"],a[href*="buyer_supplier_chat.html"]');
  const user=auth.currentUser;if(!link||!user)return;
  const target=link.href;ev.preventDefault();
  try{const snap=await db.collection("businesses").doc(businessId).get();if(snap.exists){const ownerUid=snap.data().ownerUid;if(ownerUid&&ownerUid!==user.uid)await db.collection("buyerLeads").add({businessId,ownerUid,buyerUid:user.uid,contactType:target.startsWith("tel:")?"call":target.includes("wa.me")?"whatsapp":"chat",createdAt:firebase.firestore.FieldValue.serverTimestamp()});}}
  catch(e){console.warn("Buyer lead tracking:",e.code||e.message);}
  location.href=target;
 });
})();