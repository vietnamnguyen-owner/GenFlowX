/* Update this one release record when publishing a new installer. */
const GENFLOWX_RELEASE=Object.freeze({
 version:"v0.0.5",sizeBytes:71878278,
 sha256:'ffa109075a42e4266c0ed58b2db4fefb87614960391a8f0ab858fc02575e2d4f',
 download:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/latest/download/GenFlowX-Setup.exe',
 notes:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/tag/v0.0.5'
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
