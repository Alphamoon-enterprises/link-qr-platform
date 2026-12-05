const $=id=>document.getElementById(id);let currentUser=null;
async function api(path,options={}){const response=await fetch(path,{...options,headers:{"content-type":"application/json",...(options.headers||{})},credentials:"same-origin"});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"Request failed");return data}
function message(id,text,error=false){const el=$(id);el.textContent=text;el.style.color=error?"#c0392b":"#697386"}
function renderGoogle(){
 const clientId=document.querySelector('meta[name="google-client-id"]').content;
 if(!clientId||clientId.startsWith("REPLACE_")){message("authMessage","Google sign-in needs a Google OAuth Web client ID configured in dashboard.html and Cloudflare.",true);return}
 const timer=setInterval(()=>{
  if(!window.google?.accounts?.id)return;
  clearInterval(timer);
  google.accounts.id.initialize({client_id:clientId,callback:async response=>{
   try{const result=await api("/api/auth/google",{method:"POST",body:JSON.stringify({credential:response.credential})});currentUser=result.user;await showDashboard()}
   catch(e){message("authMessage",e.message,true)}
  }});
  let renderedWidth=0;
  const mountButton=()=>{
   const available=Math.floor($("googleButton").getBoundingClientRect().width);
   if(!available||available===renderedWidth)return;
   renderedWidth=available;
   $("googleButton").innerHTML="";
   google.accounts.id.renderButton($("googleButton"),{theme:"outline",size:"large",shape:"rectangular",text:"continue_with",width:Math.min(400,Math.max(200,available))});
  };
  mountButton();
  if("ResizeObserver" in window)new ResizeObserver(mountButton).observe($("googleButton"));
  else window.addEventListener("resize",mountButton);
 },150);
}
async function showDashboard(){ $("authCard").classList.add("hidden");$("dashboard").classList.remove("hidden");$("userLabel").textContent=currentUser.name+" · "+currentUser.email;await Promise.all([loadLinks(),loadKeys(),loadStats(),loadQrCount(),loadOrganisation()])}
let groups=[],campaigns=[];
async function loadOrganisation(){
 const [g,c]=await Promise.all([api("/api/groups"),api("/api/campaigns")]);groups=g.data||[];campaigns=c.data||[];
 const fill=(id,items,label)=>{const el=$(id);const selected=el.value;el.innerHTML='<option value="">No '+label+'</option>';for(const item of items){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;el.append(option)}el.value=selected};
 fill("linkGroup",groups,"group");fill("linkCampaign",campaigns,"campaign");
 $("groupsList").replaceChildren(...groups.map(item=>{const chip=document.createElement("span");chip.className="organise-chip";chip.textContent=item.name;return chip}));
 $("campaignsList").replaceChildren(...campaigns.map(item=>{const chip=document.createElement("span");chip.className="organise-chip";chip.textContent=item.name;return chip}));
}
async function createOrganisationItem(type){
 const isGroup=type==="groups",input=$(isGroup?"newGroupName":"newCampaignName"),name=input.value.trim();if(!name)return message("organisationMessage","Enter a name first.",true);
 try{await api("/api/"+type,{method:"POST",body:JSON.stringify({name})});input.value="";await loadOrganisation();message("organisationMessage",(isGroup?"Group":"Campaign")+" created.");}
 catch(e){message("organisationMessage",e.message,true)}
}
async function loadLinks(){
 const result=await api("/api/links");const body=$("linksBody");body.innerHTML="";
 if(!result.data.length){body.innerHTML='<tr><td colspan="6">No links yet. Create your first one above.</td></tr>';return}
 for(const link of result.data){
  const row=document.createElement("tr");
  const short=document.createElement("a");short.href="/s/"+encodeURIComponent(link.slug);short.target="_blank";short.rel="noopener";short.textContent=location.host+"/s/"+link.slug;
  const dest=document.createElement("span");dest.textContent=link.destination_url;dest.style.wordBreak="break-all";
  const meta=document.createElement("div");meta.className="link-meta";for(const value of [link.group_name,link.campaign_name])if(value){const tag=document.createElement("span");tag.textContent=value;meta.append(tag)}const cells=[short,dest,meta,String(link.clicks||0),link.is_active?"Active":"Paused"];
  for(const cell of cells){const td=document.createElement("td");if(cell instanceof Node)td.append(cell);else td.textContent=cell;row.append(td)}
  const actions=document.createElement("td");actions.style.whiteSpace="nowrap";
  const edit=document.createElement("button");edit.className="btn secondary";edit.type="button";edit.textContent="Edit";edit.addEventListener("click",()=>editLink(link));
  const toggle=document.createElement("button");toggle.className="btn secondary";toggle.type="button";toggle.textContent=link.is_active?"Pause":"Resume";toggle.addEventListener("click",()=>toggleLink(link));
  const remove=document.createElement("button");remove.className="btn secondary";remove.type="button";remove.textContent="Delete";remove.addEventListener("click",()=>deleteLink(link));
  for(const button of [edit,toggle,remove]){button.style.padding="7px 9px";button.style.margin="2px";button.style.fontSize="12px";actions.append(button)}
  row.append(actions);body.append(row);
 }
}
async function editLink(link){
 const destination=prompt("Destination URL:",link.destination_url);if(destination===null)return;
 const slug=prompt("Custom alias (3–40 characters):",link.slug);if(slug===null)return;
 const title=prompt("Link title (leave blank to clear):",link.title||"");if(title===null)return;
 const currentExpiry=link.expires_at?new Date(link.expires_at).toISOString().slice(0,16):"";
 const expiry=prompt("Expiry date/time in YYYY-MM-DDTHH:MM format. Leave blank for no expiry:",currentExpiry);if(expiry===null)return;
 try{
  await api("/api/links/"+encodeURIComponent(link.id),{method:"PATCH",body:JSON.stringify({destination_url:destination.trim(),slug:slug.trim(),title:title.trim(),expires_at:expiry.trim()?new Date(expiry).toISOString():null})});
  await Promise.all([loadLinks(),loadStats()]);
 }catch(e){alert(e.message)}
}
async function toggleLink(link){
 try{await api("/api/links/"+encodeURIComponent(link.id),{method:"PATCH",body:JSON.stringify({is_active:!link.is_active})});await loadLinks()}
 catch(e){alert(e.message)}
}
async function deleteLink(link){
 if(!confirm("Delete the short link /s/"+link.slug+"? This cannot be undone."))return;
 try{await api("/api/links/"+encodeURIComponent(link.id),{method:"DELETE"});await Promise.all([loadLinks(),loadStats()])}
 catch(e){alert(e.message)}
}
async function loadStats(){try{const r=await api("/api/analytics/summary");$("linkCount").textContent=r.data.links||0;$("clickCount").textContent=r.data.clicks||0}catch{}}
async function loadQrCount(){try{const r=await api("/api/qr");$("qrCount").textContent=r.data.length}catch{}}
async function loadKeys(){const r=await api("/api/keys");$("keysList").innerHTML=r.data.map(k=>'<div class="key-row"><strong>'+escapeHtml(k.name)+'</strong> · '+escapeHtml(k.key_prefix)+'•••• · <span class="muted">Created '+new Date(k.created_at).toLocaleDateString()+'</span></div>').join("")||'<p class="muted tiny">No API keys created yet.</p>'}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("linkForm").addEventListener("submit",async e=>{e.preventDefault();message("linkMessage","Creating link…");try{const result=await api("/api/links",{method:"POST",body:JSON.stringify({destination_url:$("destination").value,slug:$("alias").value,title:$("linkTitle").value,group_id:$("linkGroup").value||null,campaign_id:$("linkCampaign").value||null})});$("linkForm").reset();const shortUrl=result.data.short_url||new URL("/s/"+encodeURIComponent(result.data.slug),location.origin).toString();message("linkMessage","Short link created: "+shortUrl);await Promise.all([loadLinks(),loadStats()])}catch(err){message("linkMessage",err.message,true)}});
$("refreshBtn").addEventListener("click",()=>Promise.all([loadLinks(),loadStats(),loadKeys(),loadQrCount(),loadOrganisation()]));
$("createGroupBtn").addEventListener("click",()=>createOrganisationItem("groups"));
$("createCampaignBtn").addEventListener("click",()=>createOrganisationItem("campaigns"));
$("logoutBtn").addEventListener("click",async()=>{await api("/api/auth/logout",{method:"POST",body:"{}"});location.reload()});
$("createKeyBtn").addEventListener("click",async()=>{try{const r=await api("/api/keys",{method:"POST",body:JSON.stringify({name:$("apiKeyName").value||"My API key"})});$("newKey").textContent=r.data.key;$("newKeyBox").classList.remove("hidden");$("apiKeyName").value="";await loadKeys()}catch(e){alert(e.message)}});
$("copyKeyBtn").addEventListener("click",async()=>{await navigator.clipboard.writeText($("newKey").textContent);$("copyKeyBtn").textContent="Copied"});
(async()=>{try{const r=await api("/api/me");currentUser=r.user;await showDashboard()}catch{location.replace("/signup.html?intent=signin&next=%2Fdashboard.html")}})();
