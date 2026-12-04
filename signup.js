async function postGoogleCredential(credential){
 const response=await fetch("/api/auth/google",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify({credential})});
 const result=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(result.error||"Google sign-in could not be completed.");
 return result;
}
function signupMessage(text,isError=false){const el=document.getElementById("signupMessage");el.textContent=text;el.classList.toggle("is-error",isError)}
function safeReturnPath(value){
 if(!value)return "/dashboard.html";
 try{const parsed=new URL(value,location.origin);if(parsed.origin!==location.origin)return "/dashboard.html";return parsed.pathname+parsed.search+parsed.hash}
 catch{return "/dashboard.html"}
}
function configureIntent(){
 const params=new URLSearchParams(location.search);
 const intent=params.get("intent");
 const title=document.getElementById("authTitle"),eyebrow=document.getElementById("authEyebrow"),description=document.getElementById("authDescription"),tagline=document.getElementById("authTagline");
 if(intent==="shorten"){
  eyebrow.textContent="YOUR SHORT LINK IS NEXT";
  title.textContent="One tap away from your link.";
  description.textContent="Continue with Google and we'll bring you straight back to finish creating your Smolr link.";
  tagline.innerHTML="Your next link. <span>Made smaller.</span>";
 }else{
  eyebrow.textContent="YOUR LINKS START HERE";
  title.textContent="One tap. You're in.";
  description.textContent="Create an account or sign in with Google. Smolr will take care of the rest.";
  tagline.innerHTML="Less link. <span>More reach.</span>";
 }
 return safeReturnPath(params.get("next"));
}
function initSignup(returnPath){
 const clientId=document.querySelector('meta[name="google-client-id"]').content;
 if(!clientId||clientId.startsWith("REPLACE_")){signupMessage("Google sign-in is not configured yet. Please try again later.",true);return}
 google.accounts.id.initialize({client_id:clientId,callback:async response=>{
  signupMessage("Getting your Smolr workspace ready…");
  try{await postGoogleCredential(response.credential);location.replace(returnPath)}
  catch(error){signupMessage(error.message||"Something went wrong. Please try again.",true)}
 }});
 let renderedWidth=0;
 const mountButton=()=>{
  const target=document.getElementById("googleButton"),available=Math.floor(target.getBoundingClientRect().width);
  if(!available||available===renderedWidth)return;
  renderedWidth=available;target.innerHTML="";
  google.accounts.id.renderButton(target,{theme:"outline",size:"large",shape:"rectangular",text:"continue_with",width:Math.min(400,Math.max(200,available))});
 };
 mountButton();
 if("ResizeObserver" in window)new ResizeObserver(mountButton).observe(document.getElementById("googleButton"));
 else window.addEventListener("resize",mountButton);
}
(async()=>{
 const returnPath=configureIntent();
 try{const response=await fetch("/api/me",{credentials:"same-origin"});if(response.ok){location.replace(returnPath);return}}catch{}
 const wait=setInterval(()=>{if(window.google?.accounts?.id){clearInterval(wait);initSignup(returnPath)}},150);
})();