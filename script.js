// small client script: set year and simple interactions
document.addEventListener('DOMContentLoaded', function(){
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // Typewriter-style subtitle (simple)
  const subtitleEl = document.getElementById('subtitle');
  const fullText = subtitleEl ? subtitleEl.textContent : '';
  if(subtitleEl){
    subtitleEl.textContent = '';
    let i = 0;
    const t = setInterval(()=>{
      subtitleEl.textContent += fullText.charAt(i);
      i++;
      if(i>=fullText.length) clearInterval(t);
    },18);
  }

  // Tabbed navigation: show/hide sections instead of scrolling
  const navLinks = document.querySelectorAll('.nav a[data-tab]');
  const tabContents = document.querySelectorAll('.tab-content');
  function showTab(name){
    tabContents.forEach(tc=>{
      if(tc.id === name){
        tc.classList.add('active');
      } else {
        tc.classList.remove('active');
      }
    });
    navLinks.forEach(l=> l.classList.toggle('active', l.dataset.tab === name));
    // reveal visible reveal elements inside current tab only
    const activeTab = document.getElementById(name);
    if(activeTab) activeTab.querySelectorAll('.reveal').forEach(el=> el.classList.add('visible'));
  }
  navLinks.forEach(a=> a.addEventListener('click', e=>{
    e.preventDefault();
    const tab = a.dataset.tab || 'info';
    showTab(tab);
    // update location.hash without scrolling
    history.replaceState(null, '', '#'+tab);
  }));
  // On load: show tab from hash or default to info
  const hash = (location.hash || '').replace('#','');
  showTab(hash && document.getElementById(hash) ? hash : 'info');

  // Copy email button
  const copyBtn = document.getElementById('copyEmail');
  if(copyBtn){
    copyBtn.addEventListener('click', async ()=>{
      try{
        await navigator.clipboard.writeText('sthakre@charlotte.edu');
        copyBtn.textContent = 'Copied ✓';
        setTimeout(()=> copyBtn.textContent = 'Copy Email', 2000);
      }catch(e){
        // fallback: open mailto
        window.location.href = 'mailto:sthakre@charlotte.edu';
      }
    });
  }

  // Mailto fallback button in contact form
  const mailtoBtn = document.getElementById('mailtoBtn');
  if(mailtoBtn){
    mailtoBtn.addEventListener('click', ()=>{
      const subject = encodeURIComponent('Contact from portfolio');
      const body = encodeURIComponent('Hi Shreyash,%0D%0A%0D%0AI saw your portfolio and...');
      window.location.href = `mailto:sthakre@charlotte.edu?subject=${subject}&body=${body}`;
    });
  }

  // Reveal on scroll using IntersectionObserver
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        en.target.classList.add('visible');
      }
    });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));

});

