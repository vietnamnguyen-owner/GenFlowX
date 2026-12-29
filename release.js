/* Update this one release record when publishing a new installer. */
const GENFLOWX_RELEASE=Object.freeze({
 version:"v0.0.7",sizeBytes:71908135,
 sha256:'9631be9fd95999e35dd3e5683bb59aaa675428ba33f2855264c2f47058cf6fb6',
 download:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/latest/download/GenFlowX-Setup.exe',
 notes:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/tag/v0.0.7'
});
document.addEventListener('DOMContentLoaded',()=>{
 const r=GENFLOWX_RELEASE;
 document.querySelectorAll('[data-release-download]').forEach(el=>el.href=r.download);
 document.querySelectorAll('[data-release-notes]').forEach(el=>el.href=r.notes);
 document.querySelectorAll('[data-release-version]').forEach(el=>el.textContent=r.version);
 document.querySelectorAll('[data-release-size]').forEach(el=>{
  // Match the size display on GitHub Releases (binary units, displayed as MB).
  el.textContent=(r.sizeBytes/1048576).toLocaleString(el.dataset.l==='vi'?'vi-VN':'en-US',{minimumFractionDigits:1,maximumFractionDigits:1})+' MB';
 });
});
