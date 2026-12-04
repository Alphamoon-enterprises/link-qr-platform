async function postGoogleCredential(credential){
 const response=await fetch("/api/auth/google",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify({credential})});
 const result=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(result.error||"Google sign-up could not be completed.");
 return result;
}
function signupMessage(text,isError=false){const el=document.getElementById("signupMessage");el.textContent=text;el.style.color=isError?"#c0392b":"#697386"}
function initSignup(){
 const clientId=document.querySelector('meta[name="google-client-id"]').content;
 if(!clientId||clientId.startsWith("REPLACE_")){signupMessage("Google sign-up is not configured yet. Please try again later.",true);return}
 google.accounts.id.initialize({client_id:clientId,callback:async response=>{
  signupMessage("Creating your Smolr account…");
  try{
   await postGoogleCredential(response.credential);
   const requested=new URLSearchParams(location.search).get("next")||"/dashboard.html";
   const safeNext=requested.startsWith("/")&&!requested.startsWith("//")?requested:"/dashboard.html";
   location.replace(safeNext);
  }catch(error){signupMessage(error.message||"Something went wrong. Please try again.",true)}
 }});
 let renderedWidth=0;
 const mountButton=()=>{
  const available=Math.floor(document.getElementById("googleButton").getBoundingClientRect().width);
  if(!available||available===renderedWidth)return;
  renderedWidth=available;
  document.getElementById("googleButton").innerHTML="";
  google.accounts.id.renderButton(document.getElementById("googleButton"),{theme:"outline",size:"large",shape:"rectangular",text:"signup_with",width:Math.min(400,Math.max(200,available))});
 };
 mountButton();
 if("ResizeObserver" in window)new ResizeObserver(mountButton).observe(document.getElementById("googleButton"));
 else window.addEventListener("resize",mountButton);
}
(async()=>{
 try{
  const response=await fetch("/api/me",{credentials:"same-origin"});
  if(response.ok){const requested=new URLSearchParams(location.search).get("next")||"/dashboard.html";location.replace(requested.startsWith("/")&&!requested.startsWith("//")?requested:"/dashboard.html");return}
 }catch{}
 const wait=setInterval(()=>{if(window.google?.accounts?.id){clearInterval(wait);initSignup()}},150);
})();