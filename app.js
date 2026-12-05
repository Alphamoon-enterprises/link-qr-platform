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
async function showDashboard(){ $("authCard").classList.add("hidden");$("dashboard").classList.remove("hidden");$("userLabel").textContent=currentUser.name+" · "+currentUser.email;await Promise.all([loadLinks(),loadKeys(),loadStats(),loadQrCodes(),loadOrganisation()]);const params=new URLSearchParams(location.search);const pendingQr=params.get("qrContent");if(pendingQr){$("qrContent").value=pendingQr;$("qrLinkId").value=params.get("qrLinkId")||"";setTimeout(()=>$("qrWorkspace").scrollIntoView({behavior:"smooth",block:"start"}),120);history.replaceState({}, "", location.pathname+"#qrWorkspace")}}
let groups=[],campaigns=[],allLinks=[];
async function loadOrganisation(){
 const [g,c]=await Promise.all([api("/api/groups"),api("/api/campaigns")]);groups=g.data||[];campaigns=c.data||[];
 const fill=(id,items,label)=>{const el=$(id);const selected=el.value;el.innerHTML='<option value="">No '+label+'</option>';for(const item of items){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;el.append(option)}el.value=selected};
 fill("linkGroup",groups,"group");fill("linkCampaign",campaigns,"campaign");fill("qrCampaign",campaigns,"campaign");fill("editQrCampaign",campaigns,"campaign");
 const fillFilter=(id,items,label)=>{const el=$(id);const selected=el.value;el.innerHTML='<option value="">All '+label+'s</option>';for(const item of items){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;el.append(option)}el.value=selected};
 fillFilter("filterGroup",groups,"group");fillFilter("filterCampaign",campaigns,"campaign");
 fill("editGroup",groups,"group");fill("editCampaign",campaigns,"campaign");
 $("groupsList").replaceChildren(...groups.map(item=>{const chip=document.createElement("span");chip.className="organise-chip";chip.textContent=item.name;return chip}));
 $("campaignsList").replaceChildren(...campaigns.map(item=>{const chip=document.createElement("span");chip.className="organise-chip";chip.textContent=item.name;return chip}));
}
async function createOrganisationItem(type){
 const isGroup=type==="groups",input=$(isGroup?"newGroupName":"newCampaignName"),name=input.value.trim();if(!name)return message("organisationMessage","Enter a name first.",true);
 try{await api("/api/"+type,{method:"POST",body:JSON.stringify({name})});input.value="";await loadOrganisation();message("organisationMessage",(isGroup?"Group":"Campaign")+" created.");}
 catch(e){message("organisationMessage",e.message,true)}
}
async function loadLinks(){
 const result=await api("/api/links");allLinks=result.data||[];renderLinks();
}
function linkStatus(link){
 if(link.expires_at&&Date.parse(link.expires_at)<=Date.now())return "expired";
 return link.is_active?"active":"paused";
}
function renderLinks(){
 const body=$("linksBody");body.innerHTML="";
 const query=$("linkSearch").value.trim().toLowerCase(),group=$("filterGroup").value,campaign=$("filterCampaign").value,status=$("filterStatus").value;
 const filtered=allLinks.filter(link=>{
  const haystack=[link.slug,link.title,link.destination_url,link.group_name,link.campaign_name].join(" ").toLowerCase();
  return (!query||haystack.includes(query))&&(!group||link.group_id===group)&&(!campaign||link.campaign_id===campaign)&&(!status||linkStatus(link)===status);
 });
 $("filterCount").textContent=filtered.length+" of "+allLinks.length+" links";
 if(!filtered.length){body.innerHTML='<tr><td colspan="6">'+(allLinks.length?'No links match these filters.':'No links yet. Create your first one above.')+'</td></tr>';return}
 for(const link of filtered){
  const row=document.createElement("tr");
  const short=document.createElement("a");short.href="/s/"+encodeURIComponent(link.slug);short.target="_blank";short.rel="noopener";short.textContent=location.host+"/s/"+link.slug;
  const dest=document.createElement("span");dest.textContent=link.destination_url;dest.style.wordBreak="break-all";
  const meta=document.createElement("div");meta.className="link-meta";for(const value of [link.group_name,link.campaign_name])if(value){const tag=document.createElement("span");tag.textContent=value;meta.append(tag)}
  const status=linkStatus(link),statusCell=document.createElement("div");statusCell.className="link-status "+status;statusCell.textContent=status[0].toUpperCase()+status.slice(1);
  if(link.expires_at){const expiry=document.createElement("small");expiry.textContent="Expiry: "+new Date(link.expires_at).toLocaleString();statusCell.append(expiry)}
  const cells=[short,dest,meta,String(link.clicks||0),statusCell];
  for(const cell of cells){const td=document.createElement("td");if(cell instanceof Node)td.append(cell);else td.textContent=cell;row.append(td)}
  const actions=document.createElement("td");actions.className="link-actions";
  const edit=document.createElement("button");edit.className="btn secondary";edit.type="button";edit.textContent="Edit";edit.addEventListener("click",()=>editLink(link));
  const duplicate=document.createElement("button");duplicate.className="btn secondary";duplicate.type="button";duplicate.textContent="Duplicate";duplicate.addEventListener("click",()=>duplicateLink(link));
  const toggle=document.createElement("button");toggle.className="btn secondary";toggle.type="button";toggle.textContent=link.is_active?"Pause":"Resume";toggle.addEventListener("click",()=>toggleLink(link));
  const remove=document.createElement("button");remove.className="btn secondary";remove.type="button";remove.textContent="Delete";remove.addEventListener("click",()=>deleteLink(link));
  for(const button of [edit,duplicate,toggle,remove])actions.append(button);
  row.append(actions);body.append(row);
 }
}
function localDateTime(value){
 if(!value)return "";
 const date=new Date(value);if(Number.isNaN(date.getTime()))return "";
 return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16);
}
let editingLink=null;
function editLink(link){
 editingLink=link; $("editDestination").value=link.destination_url;$("editAlias").value=link.slug;$("editTitle").value=link.title||"";
 $("editGroup").value=link.group_id||"";$("editCampaign").value=link.campaign_id||"";$("editExpiry").value=localDateTime(link.expires_at);
 $("editLinkMessage").textContent="";$("linkEditDialog").showModal();
}
async function duplicateLink(link){
 if(!confirm("Create a new short link with the same destination, title, group and campaign? The duplicate starts without an expiry."))return;
 try{
  const result=await api("/api/links",{method:"POST",body:JSON.stringify({destination_url:link.destination_url,title:link.title||"",group_id:link.group_id||null,campaign_id:link.campaign_id||null})});
  await Promise.all([loadLinks(),loadStats()]);
  message("linkMessage","Duplicate created: "+(result.data.short_url||new URL("/s/"+encodeURIComponent(result.data.slug),location.origin).toString()));
 }catch(e){message("linkMessage",e.message,true)}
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
async function loadQrCodes(){
 try{const r=await api("/api/qr");const items=r.data||[];$("qrCount").textContent=items.length;$("qrLibraryCount").textContent=items.length+" saved";renderQrCodes(items)}
 catch(e){message("qrMessage",e.message,true)}
}
function renderQrCodes(items){
 const library=$("qrLibrary");library.replaceChildren();
 if(!items.length){const empty=document.createElement("p");empty.className="muted tiny";empty.textContent="No saved QR codes yet. Create your first one above.";library.append(empty);return}
 for(const item of items){
  const card=document.createElement("article");card.className="qr-library-card";
  const preview=document.createElement("div");preview.className="qr-library-preview";
  const encoded=item.qr_type==="dynamic"?item.qr_url:item.content;
  if(window.QRCode){try{new QRCode(preview,{text:encoded,width:112,height:112,colorDark:item.foreground||"#172B35",colorLight:item.background||"#FFFFFF",correctLevel:QRCode.CorrectLevel.H})}catch{preview.textContent="Preview unavailable"}}
  else preview.textContent="QR preview unavailable";
  const details=document.createElement("div");details.className="qr-library-details";
  const title=document.createElement("strong");title.textContent=item.label||"Untitled QR";
  const type=document.createElement("span");type.className="qr-type-tag "+(item.qr_type||"static");type.textContent=item.qr_type==="dynamic"?"DYNAMIC":"STATIC";
  const content=document.createElement("p");content.textContent=item.qr_type==="dynamic"?item.content:item.content;content.title=item.content;
  const meta=document.createElement("small");meta.textContent=(item.is_active?"Active":"Paused")+" · "+(item.qr_type==="dynamic"?(item.scans||0)+" scans":"Fixed content")+" · "+new Date(item.created_at).toLocaleDateString();
  details.append(title,type,content,meta);
  if(item.campaign_name){const campaign=document.createElement("small");campaign.textContent="Campaign · "+item.campaign_name;details.append(campaign)}
  const actions=document.createElement("div");actions.className="qr-library-actions";
  const download=document.createElement("button");download.type="button";download.className="btn secondary";download.textContent="PNG";download.addEventListener("click",()=>downloadQrCard(preview,item));
  if(item.qr_type==="dynamic"){const copyUrl=document.createElement("button");copyUrl.type="button";copyUrl.className="btn secondary";copyUrl.textContent="Copy QR link";copyUrl.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(item.qr_url);copyUrl.textContent="Copied"}catch{message("qrMessage","Clipboard access is unavailable in this browser.",true)}});actions.append(copyUrl)}
  const edit=document.createElement("button");edit.type="button";edit.className="btn secondary";edit.textContent="Edit";edit.addEventListener("click",()=>editQr(item));
  if(item.qr_type==="dynamic"){const insights=document.createElement("button");insights.type="button";insights.className="btn secondary";insights.textContent="Scans";insights.addEventListener("click",()=>showQrAnalytics(item));actions.append(insights)}
  const toggle=document.createElement("button");toggle.type="button";toggle.className="btn secondary";toggle.textContent=item.is_active?"Pause":"Resume";toggle.disabled=item.qr_type!=="dynamic";toggle.addEventListener("click",()=>toggleQr(item));
  const duplicate=document.createElement("button");duplicate.type="button";duplicate.className="btn secondary";duplicate.textContent="Duplicate";duplicate.addEventListener("click",()=>duplicateQr(item));
  const remove=document.createElement("button");remove.type="button";remove.className="btn secondary";remove.textContent="Delete";remove.addEventListener("click",()=>deleteQr(item));
  actions.append(download,edit,toggle,duplicate,remove);card.append(preview,details,actions);library.append(card);
 }
}
function qrContrast(foreground,background){
 const lum=hex=>{const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]};
 const a=lum(foreground),b=lum(background);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}
function downloadQrCard(preview,item){
 const canvas=preview.querySelector("canvas"),img=preview.querySelector("img"),url=canvas?.toDataURL("image/png")||img?.src;
 if(!url){message("qrMessage","QR image is not ready yet.",true);return}
 const a=document.createElement("a");a.href=url;a.download=(item.label||"smolr-qr").trim().replace(/[^a-z0-9-_]+/gi,"-")+".png";document.body.append(a);a.click();a.remove();
}
async function duplicateQr(item){
 try{await api("/api/qr",{method:"POST",body:JSON.stringify({content:item.content,label:(item.label||"QR code")+" copy",link_id:item.link_id||null,campaign_id:item.campaign_id||null,type:item.qr_type,foreground:item.foreground,background:item.background})});await loadQrCodes();message("qrMessage","QR code duplicated.")}
 catch(e){message("qrMessage",e.message,true)}
}
async function deleteQr(item){
 if(!confirm("Delete this saved QR code? This cannot be undone."))return;
 try{await api("/api/qr/"+encodeURIComponent(item.id),{method:"DELETE"});await loadQrCodes();message("qrMessage","QR code deleted.")}
 catch(e){message("qrMessage",e.message,true)}
}
let editingQr=null;
function editQr(item){
 editingQr=item;$("editQrLabel").value=item.label||"";$("editQrContent").value=item.content;$("editQrContent").disabled=item.qr_type!=="dynamic";$("editQrContent").title=item.qr_type==="dynamic"?"Changing this destination will not change the printed QR.":"Static QR content is fixed when created."; $("editQrCampaign").value=item.campaign_id||"";$("editQrMessage").textContent="";$("qrEditDialog").showModal();
}
async function showQrAnalytics(item){
 try{const r=await api("/api/qr/"+encodeURIComponent(item.id)+"/analytics");const box=$("qrAnalyticsContent");box.replaceChildren();const total=document.createElement("p");total.className="qr-analytics-total";total.textContent=(r.data.total||0)+" recorded scans";box.append(total);if(!r.data.recent?.length){const empty=document.createElement("p");empty.className="muted tiny";empty.textContent="No scans yet. Share the QR to start collecting activity.";box.append(empty)}else{for(const scan of r.data.recent){const row=document.createElement("div");row.className="qr-scan-row";const date=document.createElement("strong");date.textContent=new Date(scan.scanned_at+"Z").toLocaleString();const meta=document.createElement("small");meta.textContent=[scan.device_type||"Unknown device",scan.country||"Unknown region",scan.referrer||"Direct / unavailable"].join(" · ");row.append(date,meta);box.append(row)}}$("qrAnalyticsDialog").showModal()}
 catch(e){message("qrMessage",e.message,true)}
}
async function toggleQr(item){
 try{await api("/api/qr/"+encodeURIComponent(item.id),{method:"PATCH",body:JSON.stringify({is_active:!item.is_active})});await loadQrCodes()}
 catch(e){message("qrMessage",e.message,true)}
}
$("qrCreateForm").addEventListener("submit",async e=>{
 e.preventDefault();message("qrMessage","Saving QR code…");
 try{
  const content=$("qrContent").value.trim();if(!content)throw new Error("Enter a URL or text for your QR code.");
  if(qrContrast($("qrForeground").value,$("qrBackground").value)<4.5)throw new Error("Choose QR colours with stronger contrast (at least 4.5:1) for reliable scanning.");
  const result=await api("/api/qr",{method:"POST",body:JSON.stringify({content,label:$("qrLabel").value.trim(),link_id:$("qrLinkId").value||null,campaign_id:$("qrCampaign").value||null,type:$("qrType").value,foreground:$("qrForeground").value,background:$("qrBackground").value})});
  $("qrCreateForm").reset();$("qrForeground").value="#172B35";$("qrBackground").value="#FFFFFF";await loadQrCodes();message("qrMessage",(result.data.qr_type==="dynamic"?"Dynamic":"Static")+" QR saved to your workspace.");
 }catch(err){message("qrMessage",err.message,true)}
});
$("qrType").addEventListener("change",()=>{$("qrContent").placeholder=$("qrType").value==="dynamic"?"https://example.com":"https://example.com or any text";$("qrContentHint").textContent=$("qrType").value==="dynamic"?"Dynamic QR requires a website URL. You can change it later without reprinting.":"Static QR stores the exact text or URL. It cannot be changed after printing.";});
$("qrEditForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!editingQr)return;
 try{await api("/api/qr/"+encodeURIComponent(editingQr.id),{method:"PATCH",body:JSON.stringify({label:$("editQrLabel").value,content:$("editQrContent").value,campaign_id:$("editQrCampaign").value||null})});$("qrEditDialog").close();editingQr=null;await loadQrCodes();message("qrMessage","QR code updated.")}
 catch(err){message("editQrMessage",err.message,true)}
});
$("closeQrEdit").addEventListener("click",()=>{$("qrEditDialog").close();editingQr=null});
$("closeQrAnalytics").addEventListener("click",()=>$("qrAnalyticsDialog").close());
$("cancelQrEdit").addEventListener("click",()=>{$("qrEditDialog").close();editingQr=null});
async function loadKeys(){const r=await api("/api/keys");$("keysList").innerHTML=r.data.map(k=>'<div class="key-row"><strong>'+escapeHtml(k.name)+'</strong> · '+escapeHtml(k.key_prefix)+'•••• · <span class="muted">Created '+new Date(k.created_at).toLocaleDateString()+'</span></div>').join("")||'<p class="muted tiny">No API keys created yet.</p>'}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("linkForm").addEventListener("submit",async e=>{
 e.preventDefault();message("linkMessage","Creating link…");
 try{
  const expiry=$("linkExpiry").value;
  if(expiry&&new Date(expiry).getTime()<=Date.now())throw new Error("Choose an expiry date and time in the future.");
  const result=await api("/api/links",{method:"POST",body:JSON.stringify({destination_url:$("destination").value,slug:$("alias").value,title:$("linkTitle").value,group_id:$("linkGroup").value||null,campaign_id:$("linkCampaign").value||null,expires_at:expiry?new Date(expiry).toISOString():null})});
  $("linkForm").reset();const shortUrl=result.data.short_url||new URL("/s/"+encodeURIComponent(result.data.slug),location.origin).toString();
  message("linkMessage","Short link created: "+shortUrl);await Promise.all([loadLinks(),loadStats()]);
 }catch(err){message("linkMessage",err.message,true)}
});
$("linkSearch").addEventListener("input",renderLinks);
for(const id of ["filterGroup","filterCampaign","filterStatus"])$(id).addEventListener("change",renderLinks);
$("linkEditForm").addEventListener("submit",async e=>{
 e.preventDefault();const expiry=$("editExpiry").value;
 if(expiry&&new Date(expiry).getTime()<=Date.now()){message("editLinkMessage","Choose an expiry date and time in the future, or clear it for Never expires.",true);return}
 if(!editingLink)return;
 try{
  await api("/api/links/"+encodeURIComponent(editingLink.id),{method:"PATCH",body:JSON.stringify({destination_url:$("editDestination").value.trim(),slug:$("editAlias").value.trim(),title:$("editTitle").value.trim(),group_id:$("editGroup").value||null,campaign_id:$("editCampaign").value||null,expires_at:expiry?new Date(expiry).toISOString():null})});
  $("linkEditDialog").close();editingLink=null;await Promise.all([loadLinks(),loadStats()]);
 }catch(err){message("editLinkMessage",err.message,true)}
});
$("closeLinkEdit").addEventListener("click",()=>{$("linkEditDialog").close();editingLink=null});
$("cancelLinkEdit").addEventListener("click",()=>{$("linkEditDialog").close();editingLink=null});
$("refreshBtn").addEventListener("click",()=>Promise.all([loadLinks(),loadStats(),loadKeys(),loadQrCodes(),loadOrganisation()]));
$("createGroupBtn").addEventListener("click",()=>createOrganisationItem("groups"));
$("createCampaignBtn").addEventListener("click",()=>createOrganisationItem("campaigns"));
$("logoutBtn").addEventListener("click",async()=>{await api("/api/auth/logout",{method:"POST",body:"{}"});location.reload()});
$("createKeyBtn").addEventListener("click",async()=>{try{const r=await api("/api/keys",{method:"POST",body:JSON.stringify({name:$("apiKeyName").value||"My API key"})});$("newKey").textContent=r.data.key;$("newKeyBox").classList.remove("hidden");$("apiKeyName").value="";await loadKeys()}catch(e){alert(e.message)}});
$("copyKeyBtn").addEventListener("click",async()=>{await navigator.clipboard.writeText($("newKey").textContent);$("copyKeyBtn").textContent="Copied"});
(async()=>{try{const r=await api("/api/me");currentUser=r.user;await showDashboard()}catch{location.replace("/signup.html?intent=signin&next=%2Fdashboard.html")}})();
