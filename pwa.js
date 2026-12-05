let deferredInstallPrompt=null;
const installButtons=()=>document.querySelectorAll("[data-install-pwa]");
function hideInstallButtons(){installButtons().forEach(button=>button.hidden=true)}
window.addEventListener("beforeinstallprompt",event=>{
 event.preventDefault();deferredInstallPrompt=event;
 installButtons().forEach(button=>button.hidden=false);
});
window.addEventListener("appinstalled",()=>{deferredInstallPrompt=null;hideInstallButtons()});
document.addEventListener("click",async event=>{
 const button=event.target.closest("[data-install-pwa]");
 if(!button||!deferredInstallPrompt)return;
 deferredInstallPrompt.prompt();
 await deferredInstallPrompt.userChoice;
 deferredInstallPrompt=null;hideInstallButtons();
});
if("serviceWorker" in navigator){
 window.addEventListener("load",()=>navigator.serviceWorker.register("/service-worker.js",{scope:"/"}).catch(error=>console.warn("Smolr offline support is unavailable:",error)));
}
