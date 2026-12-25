/* Update this one release record when publishing a new installer. */
const GENFLOWX_RELEASE=Object.freeze({
 version:"v0.0.3",sizeBytes:67914604,
 sha256:'b75f2494f5477e3afa2b63949cbc4494e7909a211d1a5094c5ffb5a2c5967493',
 download:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/latest/download/GenFlowX-Setup.exe',
 notes:'https://github.com/vietnamnguyen-owner/GenFlowX/releases/tag/v0.0.3'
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
