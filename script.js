var projects = [
 {title:"CleanSheet Soccer",tag:"INCISIV VR Goalkeeping Game",
    img:"assets/cleansheetsoccer.png",video:"qTPPjXdeBdE",
    text:
    [
        "CleanSheet Soccer was the first project I worked on at INCISIV, creating a Mixed Reality experience allowing users to place the action of the game right inside their own living room.",
        "Other major work I took on was creating a Firebase backend solution to manage player data, a roll out of IAP bundles to ehance the user experience, supporting real-time mutliplayer games with voice chat, performance and gameplay updates to support newer headsets, and porting the game to both Sony PSVR2 and PICO."
    ],
    meta:{Role:"Developer, Lead Developer",Platforms:"Meta Quest, Sony PSVR2, PICO",Engine:"Unity",Year:"2023"}},
 {title:"CleanSheet Pro",tag:"INCISIV VR Goalkeeping Training Tool",
    img:"assets/cleansheetpro.png",video:"a3lkFn1hzeQ",
    text:
    [
        "CleanSheet Pro was built as a bespoke training tool for serious goalkeepers. All of the interaction and game logic was rebuilt from scratch, adding new game modes designed to strenghten specific skills.", 
        "As the lead on this project I planned out the development process with the team, took on concepting the new game modes, rapid prototyping, and working with pro goalkeepers and coaches to get feedback on early demos. With performance data being a key piece of this training tool, I also redesigned the backend for better data handling and security."
    ],
    meta:{Role:"Lead Developer",Platforms:"Meta Quest",Engine:"Unity",Year:"2025"}},
 {title:"CleanSheet 2",tag:"INCISIV VR Goalkeeping Sequel",
    img:"assets/cleansheet2.png",video:"i2JzJ2odCaw",
    text:
    [
        "CleanSheet 2 was built off the back of the Pro version, originally redesigned, optimised, and released on Sony PSVR2, with a follow up launch on Meta Quest.", 
        "The team focused on player engagement in this release, creating complex career modes, league rankings, custom training plans, and interactive coaches."
    ],
    meta:{Role:"Lead Developer",Platforms:"Meta Quest, Sony PSVR2",Engine:"Unity",Year:"2026"}},
 {title:"DodgeCraft",tag:"INCISIV VR Fitness Game",
    img:"assets/dodgecraft.png",video:"wcj26f9dY58",
    text:
    [
        "DodgeCraft was created as a fitness app, giving full body workout between both game modes, encouraging the players to move in their physical space. This provided another opportunity to incorperate Mixed Reality as a safety feature to allow players the confidence to move in the game without worrying about objects in their surroundings.",
        "As my first major project I took on as the lead developer, I planned out the development process for the team, designed the game modes, difficulty progression, player interaction, managed performance optimisation, and lead the testing and QA process."
    ],
    meta:{Role:"Lead Developer",Platforms:"Meta Quest, Sony PSVR2",Engine:"Unity",Year:"2024"}},
 {title:"NeuroFit",tag:"INCISIV VR Cognitive Research Tool",
    img:"assets/neurofitlabs.png",video:"nLrKTH0GE4Q",
    text:
    [
        "NeuroFit was built on top of years of research work done by INCISIV. Towards the end of 2026 it was decided to make this work available as a research tool for universities, as well as a consumer version for people to train with at home.", 
        "I took on adapting the previously clinically designed test suit, building short but captivating game loops. We worked closely with users of different abilities to ensure the application would be fit for a wide range of individuals"
    ],
    meta:{Role:"Lead Developer",Platforms:"Meta Quest",Engine:"Unity",Year:"2026"}},
 {title:"Factory Digital Twin",tag:"KTP Project at Queen's University Belfast",
    img:"assets/digitaltwin.png",video:"S6UubcNstOg",
    text:
    [
        "I was awarded this position competitively following my masters course, and spearhead digital twin research for precast concrete manufacturing quality control as part of a joint venture between Queen's University Belfast and an industrial partner. The aim of the project was to enhance their QA process and defect detection.", 
        "During this project I recreated the entire factory floor and equipment from a point cloud scan, took continuous real-time data feeds from computer vision and deep learning monitoring pipelines, and used it to visualise the live process in both VR and desktop appliations."
    ],
    meta:{Role:"Solo Developer",Platforms:"Meta Quest, Windows Desktop App",Engine:"Unity",Year:"2023"}},
 {title:"Mixed Reality Drumming",tag:"Dissertation Project at Queen's University Belfast",
    img:"assets/drumworks.png",video:"V1GHptghmQI",
    text:
    [
        "For my dissertation project I explored early versions of Mixed Reality & hand tracking on the Meta Quest, and used the project as a chance to explore a solution to learning the drums at home given space and noise issues.",
        "This was my first expeience in game development. Over the course of the 3 month project I upskilled in C#, the Unity Editor workflow, creating FBX models in Blender, performance testing and building for Android. Through rapid iterations I built out an application that allows users to place virtual drums in their own homes. Utilising the Meta Passthrough API and controller free hand tracking, it allowed the user to map the virutal drums to physical objects, enhancing sensory feedback.",
    ],
    meta:{Role:"Solo Developer",Platforms:"Meta Quest",Engine:"Unity",Year:"2022"}},
 {title:"Snap Spectacles",tag:"Personal Project on Spectacles",
    img:"assets/spectaclesdemo.png",video:"iZvOHmi2d40",
    text:
    [
        "At INCISIV we got access to a developer kit model of the Snap Spectacles AR glasses with the plan to develop on them in the future. I took the opportunity to upskill in TypeScript, JavaScript, and the Lens Studio software by building a simple interaction project.", 
        "The aim of this was to familiarise myself with how the object interaction works and feels in Augmented Reality glasses, and how experiences can be anchored around  a user in their physical space."
    ],
    meta:{Role:"Solo Developer",Platforms:"Snap Spectacles",Engine:"Lens Studio",Year:"2025"}}
];

var grid = document.getElementById('grid');
var detail = document.getElementById('detail');
var work=document.getElementById('work');
var closeBtn = document.getElementById('close');
var tiles=[];
var current=-1;
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

projects.forEach(function(p,i){
  var b = document.createElement('button');
  b.type='button';
  b.className='tile';
  b.setAttribute('aria-label',p.title+' – open project details');
  b.innerHTML='<div class="thumb"><img alt="" src="'+(p.img||art(p.hue))+'"><span class="more"><span class="more-text">Click for more</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg></span></div><h3></h3><small></small>';
  b.querySelector('h3').textContent = p.title;
  b.querySelector('small').textContent = p.tag;
  b.addEventListener('click',function(){openProject(i)});
  grid.appendChild(b);tiles.push(b);
});

function fill(p){
  document.getElementById('d-title').textContent = p.title;
  document.getElementById('d-tag').textContent = p.tag;
  var v = document.getElementById('d-video');
  v.innerHTML = '';
  if(p.video){
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(p.video);
    f.title = p.title+' video';
    f.allowFullscreen=true;
    f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    v.appendChild(f);
  }else v.textContent = 'Add a YouTube video ID for this project in the projects list.';

  document.getElementById('d-text').innerHTML = p.text.map(function(t){return '<p>'+t+'</p>'}).join('');
  document.getElementById('d-meta').innerHTML = Object.keys(p.meta).map(function(k){return '<dt>'+k+'</dt><dd>'+p.meta[k]+'</dd>'}).join('');
}

function swap(fn,fromEl,toEl){
  if(!document.startViewTransition||reduce){fn(); return Promise.resolve()}
  fromEl.style.viewTransitionName = 'proj';
  var t = document.startViewTransition(function(){fromEl.style.viewTransitionName = ''; toEl.style.viewTransitionName='proj';fn()});
  return t.finished.catch(function(){}).then(function(){toEl.style.viewTransitionName = ''});
}

function openProject(i){
  current=i;fill(projects[i]);
  swap(function(){grid.style.display='none';detail.classList.add('open')},tiles[i].querySelector('.thumb'),detail).then(function(){closeBtn.focus({preventScroll:true})});
  work.scrollIntoView({block:'start'});
}

function closeProject(){
  if(current<0) return;
  var i = current;current=-1;
  swap(function(){detail.classList.remove('open');grid.style.display=''},detail,tiles[i].querySelector('.thumb')).then(function(){tiles[i].focus({preventScroll:true})});
  document.getElementById('d-video').innerHTML='';
}
closeBtn.addEventListener('click',closeProject);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeProject()});
document.addEventListener('pointerdown', function (e) {
  if (current < 0 || e.target === document.documentElement) return;
  if (!detail.contains(e.target)) closeProject();
});

var links = document.querySelectorAll('nav a');
function mark(name){links.forEach(function(a){a.removeAttribute('aria-current')});
var m = {about:0,work:1,contact:2};links[m[name]].setAttribute('aria-current','true')}
function onScroll(){
  var y = scrollY+120;
  var pick = 'about';
  if(y>=work.offsetTop) pick = 'work';
  if(y>=document.getElementById('contact').offsetTop||innerHeight+scrollY>=document.body.scrollHeight-4) pick = 'contact';
  mark(pick);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();