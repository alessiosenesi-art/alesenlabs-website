const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const navGroups=[...document.querySelectorAll('.nav-group')];
const modeTabs=[...document.querySelectorAll('.mode-tab')];
const views=[...document.querySelectorAll('.view-panel')];
const brandViews=[...document.querySelectorAll('[data-brand-view]')];

function setActiveView(viewName, scroll = true){
  modeTabs.forEach(tab=>{
    const active=tab.dataset.view===viewName;
    tab.classList.toggle('is-active',active);
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
  });
  views.forEach(panel=>{
    const active=panel.id===(viewName==='profile'?'profile-view':'products-view');
    panel.hidden=!active;
    panel.classList.toggle('is-active',active);
  });
  navGroups.forEach(group=>{
    group.hidden=group.dataset.navView!==viewName;
  });
  brandViews.forEach(brand=>{
    brand.hidden=brand.dataset.brandView!==viewName;
  });
  document.body.dataset.activeView=viewName;
  if(nav) nav.classList.remove('open');
  if(toggle){
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent='☰';
  }
  if(scroll) window.scrollTo({top:0,behavior:'smooth'});
}

modeTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>setActiveView(tab.dataset.view));
  tab.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
      event.preventDefault();
      const direction=event.key==='ArrowRight'?1:-1;
      const next=modeTabs[(index+direction+modeTabs.length)%modeTabs.length];
      next.focus();
      next.click();
    }
  });
});

if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent='☰';
  }));
}

const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

const items=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),{threshold:.12});
  items.forEach(item=>observer.observe(item));
}else{
  items.forEach(item=>item.classList.add('visible'));
}

setActiveView('profile', false);


// Links from the profile area can switch directly to the Digital Products tab.
document.querySelectorAll('[data-open-products]').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    const productsTab=document.querySelector('[data-view="products"]');
    if(productsTab) productsTab.click();
  });
});
