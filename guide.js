/* Keep guide topic navigation compact on phones and available on desktops. */
(()=>{
  const topics=document.getElementById('guide-topics');
  if(!topics)return;
  const compact=matchMedia('(max-width:820px)');
  const adapt=()=>{topics.open=!compact.matches};
  adapt();compact.addEventListener('change',adapt);
})();
