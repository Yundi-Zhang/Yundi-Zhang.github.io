const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const git = 'https://github.com/Yundi-Zhang/';
const doi = 'https://doi.org/';
const publications = [
  [2026, 'No Image, No Problem: End-to-End Multi-Task Cardiac Analysis from Undersampled k-Space', 'MICCAI STACOM Workshop', 'first', 'https://papers.miccai.org/miccai-2026-sat/STACOM_004.html', 'k-MTR', 'Oral presentation'],
  [2026, 'KIMRA: K-space–Image Multimodal Representation Alignment for Comprehensive Cardiac Analysis', 'ISMRM abstract', 'first', 'https://echo.ismrm.org/abstracts/view/ea295991-7364-4328-9c39-86daa538822d', null, 'Oral presentation'],
  [2026, 'Addressing Benchmarking Gaps in Large Language Models for Health and Medicine with Dynamic Red-Teaming', 'Nature Health', 'co', doi+'10.1038/s44360-026-00152-8'],
  [2026, 'Opportunistic Cardiac Health Assessment: Estimating Phenotypes from Localizer MRI Through Multi-modal Representations', 'MICCAI', 'co', doi+'10.1007/978-3-032-38260-3_38'],
  [2026, 'What Makes a Good Medical Image Tokenizer? Rethinking Reconstruction and Generation in Medical Image Tokenization', 'WACV', 'co', 'https://arxiv.org/abs/2609.24691'],
  [2025, 'Towards Cardiac MRI Foundation Models: Comprehensive Visual-Tabular Representations for Whole-Heart Assessment and Beyond', 'Medical Image Analysis', 'first', doi+'10.1016/j.media.2025.103756','ViTa','Best Paper Award nominee, MICCAI special issue'],
  [2025, 'Unsupervised Whole-Heart Function Assessment', 'ISMRM abstract', 'first', 'https://arxiv.org/abs/2511.05587', null, 'Oral presentation'],
  [2025, 'Whole-Body Representation Learning for Competing Preclinical Disease Risk Assessment', 'MICCAI Workshop on Applications of Medical Artificial Intelligence', 'co', doi+'10.1007/978-3-032-09569-5_19'],
  [2025, 'AI-Driven Preclinical Disease Risk Assessment Using Imaging in UK Biobank', 'npj Digital Medicine', 'co', doi+'10.1038/s41746-025-01771-3'],
  [2025, 'Reconstruct or Generate: Exploring the Spectrum of Generative Modeling for Cardiac MRI', 'MICCAI Workshop on Deep Generative Models', 'co',doi+'10.1007/978-3-032-05472-2_26'],
  [2025, 'Does DINOv3 Set a New Medical Vision Standard?', 'arXiv preprint', 'co', 'https://arxiv.org/abs/2509.06467'],
  [2024, 'Whole Heart 3D+T Representation Learning Through Sparse 2D Cardiac MR Images', 'MICCAI', 'first', 'https://papers.miccai.org/miccai-2024/847-Paper1466.html','WholeHeartRL','Oral presentation · Shortlisted for the Best Paper and Young Scientist Award'],
  [2024, 'Direct Cardiac Segmentation from Undersampled k-Space Using Transformers', 'IEEE ISBI', 'first', doi+'10.1109/ISBI56570.2024.10635282','DiSK'],
  [2024, 'Reconstruction-Free Segmentation from Undersampled k-Space Using Transformers', 'ISMRM abstract', 'first', 'https://arxiv.org/abs/2511.03762', null, 'Oral presentation']
];
function links(pub){
 const [,title,venue,,url,repo]=pub;
 const label=venue==='ISMRM abstract'?'Abstract':'Paper';
 return '<div class="actions"><a href="'+url+'" aria-label="Read '+label.toLowerCase()+', '+title+'">'+label+'</a>'+(repo?'<a href="'+git+repo+'" aria-label="Code for '+title+'">Code</a>':'')+'</div>';
}
function listPapers(type){
 one('#papers').innerHTML = publications.filter(p=>type==='all'||p[3]===type).map(p=>{
 const [year,title,venue,role,url,,note]=p;
 return '<div class="pubrow"><span>'+year+'</span><div><a class="paper" href="'+url+'">'+title+'</a><div class="meta">'+venue+' · '+(role==='first'?'First author':'Co-author')+(note?' · <b>'+note+'</b>':'')+'</div></div>'+links(p)+'</div>';
 }).join('');
}
listPapers('all');
all('[data-filter]').forEach(button=>button.onclick=()=>{
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button));
 listPapers(button.dataset.filter);
});
const stories = {
 vita:['Multimodal learning','ViTa',
  '<p>Can one model learn how the heart moves and what those movements mean for an individual patient?</p><p>I pretrained a masked autoencoder on 4D cardiac MRI from 42,000 UK Biobank participants. I then used contrastive learning to align the scans with patient information, including physiological measurements and lifestyle factors.</p><p>The same pretrained encoder could be fine-tuned for regression, classification, and segmentation using images alone. Across five disease classification tasks, mean AUROC was 0.785, compared with 0.627 for an image-only ResNet-50.</p>'+links(publications.find(p=>p[5]==='ViTa'))],
 kmtr:['Frequency-domain learning','k-MTR',
  '<p>MRI scanners collect signals in a frequency domain called k-space. A conventional workflow reconstructs an image before a model can analyze anatomy. I studied what a model could learn directly from sparse measurements.</p><p>We simulated undersampling from cardiac MRI scans, then aligned the representations of sparse signals with those of fully sampled images. At inference, the model can predict cardiac function, classify disease, and segment anatomy without reconstructing the scan.</p><p>With 25% of the simulated measurements, the model achieved higher AUROC than a Vision Transformer using fully sampled images on all three disease classification tasks.</p>'+links(publications.find(p=>p[5]==='k-MTR'))],
 agents:['AI for science','AI for reproducibility',
  '<p>When new health records become available, do previously published associations still hold?</p><p>I built a multi-agent system that maps published methods to updated data, prepares an analysis plan, generates and runs statistical code, and produces figures and reports. Researchers can step in to review decisions along the way.</p><p>The work covers more than 110,000 analyses across over 300 papers. My focus is how reliably agents can reproduce associations between diseases and traits in electronic health records.</p><div class="actions"><a href="mailto:yundi.zhang@outlook.com?subject=Research%20on%20reproducibility">Discuss this project</a></div>'],
 credits:['About this site','Image credits',
  '<p>The example four-chamber scan is <a href="https://commons.wikimedia.org/wiki/File:4CH_cine_infarct.gif">4CH cine infarct.gif</a> by Doregan, via Wikimedia Commons. The video and its still frame are adapted from this file and shared under the same <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> license. The original GIF was converted to MP4 and cropped for display. The scan illustrates cardiac motion and is independent of the research datasets.</p><p>The blue heart, frequency pattern and network are AI-generated illustrations. They do not show measured data or research results.</p><p>Portrait from <a href="https://aim-lab.io/author/yundi-zhang/">Yundi Zhang’s TUM research profile</a>. Typography uses <a href="assets/dm-license.txt">DM Sans</a>.</p>']
};
const modal=one('#detail');
all('[data-topic]').forEach(el=>el.onclick=()=>{
 const [type,title,body]=stories[el.dataset.topic];
 one('#story').innerHTML='<div class="eyebrow">'+type+'</div><h2 id="detailtitle">'+title+'</h2>'+body;
 one('#cine').pause();modal.showModal();modal.scrollTop=0;
});
modal.addEventListener('click',e=>{
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
const movie=one('#cine'), play=one('.play');
function playerUI(){
 const isOn=!movie.paused;
 play.setAttribute('aria-label',(isOn?'Pause':'Play')+' example cardiac MRI');
 play.setAttribute('aria-pressed',isOn);
 play.querySelector('path').setAttribute('d',isOn?'M5 4H10V20H5ZM14 4H19V20H14Z':'M6 3L21 12 6 21Z');
}
movie.onplay=movie.onpause=playerUI;
play.onclick=async()=>{
 if(!movie.paused){movie.pause();return}
 try{await movie.play()}catch{window.location.href='https://commons.wikimedia.org/wiki/File:4CH_cine_infarct.gif'}
};
new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)movie.pause()}).observe(movie);
const menu=one('.menu'), nav=one('nav');
function navState(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 menu.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
menu.onclick=()=>navState(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))navState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){navState(false);menu.focus()}});
const anchors=all('nav a');
function locate(){
 let visible=anchors.filter(a=>one(a.hash).getBoundingClientRect().top<=window.innerHeight*.3).pop()||anchors[0];
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8)visible=anchors.at(-1);
 for(const a of anchors){if(a===visible)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
window.addEventListener('scroll',locate,{passive:true});window.addEventListener('resize',locate);locate();
one('#copyemail').onclick=async()=>{
 const address=one('.email a'),status=one('.email span');
 try{
  await navigator.clipboard.writeText(address.textContent);
  status.textContent='Copied';
 }catch{
  const range=document.createRange();range.selectNodeContents(address);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent='Email selected';
 }setTimeout(()=>status.textContent='',2600);
};
