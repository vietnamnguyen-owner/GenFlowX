/* Update this one release record when publishing a new installer. */
const GENFLOWX_RELEASE=Object.freeze({
 version:"v0.0.4",sizeBytes:71131223,
 sha256:'e61a25030e010e1a28e380e07a1aaca439da84e2c8d71bf4af96bf6485fb7653',
 download:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/latest/download/GenFlowX-Setup.exe',
 notes:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/tag/v0.0.4'
});
document.addEventListener('DOMContentLoaded',()=>{
 const r=GENFLOWX_RELEASE;
 document.querySelectorAll('[data-release-download]').forEach(el=>el.href=r.download);
 document.querySelectorAll('[data-release-notes]').forEach(el=>el.href=r.notes);
 document.querySelectorAll('[data-release-version]').forEach(el=>el.textContent=r.version);
 document.querySelectorAll('[data-release-digest]').forEach(el=>el.textContent=r.sha256);
 document.querySelectorAll('[data-release-size]').forEach(el=>{
  // Match the size display on GitHub Releases (binary units, displayed as MB).
  el.textContent=(r.sizeBytes/1048576).toLocaleString(el.dataset.l==='vi'?'vi-VN':'en-US',{minimumFractionDigits:1,maximumFractionDigits:1})+' MB';
 });
});
