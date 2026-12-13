(function(){
  var library=Array.isArray(window.STORY_LIBRARY)?window.STORY_LIBRARY.filter(function(story){return story&&story.published!==false&&story.slug&&story.title;}):[];
  var grid=document.getElementById('stories-grid');
  var count=document.getElementById('story-count');
  var empty=document.getElementById('story-empty');
  var pagination=document.getElementById('story-pagination');
  var storyView=document.getElementById('story-view');
  var pageHead=document.getElementById('story-page-head');
  var pageSize=9;

  function el(tag,className,text){
    var node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined&&text!==null)node.textContent=text;
    return node;
  }
  function safe(value){return typeof value==='string'?value:''}
  function decodeRoutePart(value){try{return decodeURIComponent(value||'')}catch(error){return value||''}}
  function storyRouteParams(){
    var params=new URLSearchParams(window.location.search);
    var parts=window.location.pathname.split('/').filter(Boolean);
    if(parts[0]==='stories'&&parts[1]){
      params.set('story',decodeRoutePart(parts[1]));
      if(parts[2])params.set('episode',decodeRoutePart(parts[2]));else params.delete('episode');
    }
    return params;
  }
  function setStoryCanonical(story,episode){
    var path='/stories/'+encodeURIComponent(story.slug)+(episode?'/'+encodeURIComponent(episode.slug):'');
    var url=window.location.origin+path;
    var canonical=document.querySelector('link[rel="canonical"]');
    if(canonical)canonical.href=url;
    var ogUrl=document.querySelector('meta[property="og:url"]');
    if(ogUrl)ogUrl.content=url;
  }
  function link(href,className,text){
    var node=el('a',className,text);
    node.href=href;
    return node;
  }
  function storyHref(story){return '/stories/'+encodeURIComponent(story.slug)}
  function episodeHref(story,episode){return storyHref(story)+'/'+encodeURIComponent(episode.slug)}
  function coverHue(slug){
    var value=0;
    for(var i=0;i<slug.length;i++)value=(value*31+slug.charCodeAt(i))%360;
    return value;
  }
  function makeCover(story,index){
    var cover=el('span','story-cover');
    cover.setAttribute('aria-hidden','true');
    cover.style.setProperty('--cover-hue',coverHue(story.slug));
    cover.appendChild(el('span','story-cover-number',String(index+1).padStart(2,'0')));
    cover.appendChild(el('span','story-cover-mark',safe(story.coverLabel)||safe(story.genre)||'STORY'));
    return cover;
  }
  function makeStoryCard(story,index){
    var card=link(storyHref(story),'story-card');
    var cover=makeCover(story,index);
    var body=el('span','story-card-body');
    var meta=el('span','story-card-meta');
    meta.appendChild(el('span','eyebrow',safe(story.genre)||'Story series'));
    meta.appendChild(el('span','story-episode-count',(Array.isArray(story.episodes)?story.episodes.length:0)+' episodes'));
    body.appendChild(meta);
    body.appendChild(el('span','story-card-title',safe(story.title)));
    body.appendChild(el('span','story-card-summary',safe(story.summary)));
    body.appendChild(el('span','story-card-action','Open the story →'));
    card.appendChild(cover);card.appendChild(body);
    card.setAttribute('aria-label',safe(story.title)+' — '+((Array.isArray(story.episodes)?story.episodes.length:0)+' episodes'));
    return card;
  }
  function renderPagination(page,totalPages){
    if(!pagination)return;
    pagination.replaceChildren();
    pagination.hidden=totalPages<=1;
    if(totalPages<=1)return;
    var prev=el('button','page-button story-page-button','← Previous');
    prev.type='button';prev.disabled=page<=1;
    prev.addEventListener('click',function(){setPage(page-1)});
    var next=el('button','page-button story-page-button','Next →');
    next.type='button';next.disabled=page>=totalPages;
    next.addEventListener('click',function(){setPage(page+1)});
    pagination.appendChild(prev);
    pagination.appendChild(el('span','story-page-status','Page '+page+' of '+totalPages));
    pagination.appendChild(next);
  }
  function currentPage(){
    var value=parseInt(new URLSearchParams(window.location.search).get('page')||'1',10);
    return Number.isFinite(value)&&value>0?value:1;
  }
  function setPage(page){
    var url=new URL(window.location.href);
    if(page<=1)url.searchParams.delete('page');else url.searchParams.set('page',String(page));
    window.history.pushState({},'',url);
    renderListing();
    if(grid)grid.scrollIntoView({block:'start',behavior:'smooth'});
  }
  function renderListing(){
    if(!grid)return;
    var totalPages=Math.max(1,Math.ceil(library.length/pageSize));
    var page=Math.min(currentPage(),totalPages);
    var start=(page-1)*pageSize;
    grid.replaceChildren();
    library.slice(start,start+pageSize).forEach(function(story,index){grid.appendChild(makeStoryCard(story,start+index))});
    if(count)count.textContent=library.length?('Showing '+(start+1)+'–'+Math.min(start+pageSize,library.length)+' of '+library.length+' stories'):'';
    if(empty)empty.hidden=library.length>0;
    grid.hidden=library.length===0;
    renderPagination(page,totalPages);
  }
  function addStoryMeta(head,story,label){
    head.appendChild(el('p','eyebrow',label+(story.genre?' · '+safe(story.genre):'')));
    head.appendChild(el('h1','',safe(story.title)));
    head.appendChild(el('p','page-lede',safe(story.summary)));
  }
  function makeEpisodeCard(story,episode,index){
    var card=link(episodeHref(story,episode),'episode-card');
    var top=el('span','episode-card-top');
    top.appendChild(el('span','episode-number','EPISODE '+String(index+1).padStart(2,'0')));
    if(episode.readingMinutes)top.appendChild(el('span','episode-read-time',episode.readingMinutes+' min read'));
    card.appendChild(top);
    card.appendChild(el('span','episode-card-title',safe(episode.title)||('Episode '+(index+1))));
    card.appendChild(el('span','episode-card-summary',safe(episode.summary)));
    card.appendChild(el('span','story-card-action','Read episode →'));
    card.setAttribute('aria-label','Episode '+(index+1)+': '+safe(episode.title));
    return card;
  }
  function appendBlocks(container,blocks){
    if(!Array.isArray(blocks))return;
    blocks.forEach(function(block){
      if(!block||typeof block.text!=='string')return;
      var node;
      if(block.type==='heading')node=el('h2','',block.text);
      else if(block.type==='quote'){node=el('blockquote','',block.text)}
      else node=el('p','',block.text);
      container.appendChild(node);
    });
  }
  function renderStory(){
    if(!storyView)return;
    var params=storyRouteParams();
    var slug=params.get('story')||'';
    var episodeSlug=params.get('episode')||'';
    var story=library.find(function(item){return item.slug===slug});
    if(story)setStoryCanonical(story,null);
    storyView.replaceChildren();
    if(!story){
      pageHead.hidden=true;
      var missing=el('section','story-empty');
      missing.appendChild(el('p','eyebrow','Story unavailable'));
      missing.appendChild(el('h1','', 'This story is not available.'));
      missing.appendChild(el('p','', 'Choose a story from the library to see its episodes.'));
      missing.appendChild(link('/stories','page-button','Browse stories'));
      storyView.appendChild(missing);
      document.title='Story unavailable | Satya Prasad';
      return;
    }
    pageHead.hidden=true;
    var episodes=Array.isArray(story.episodes)?story.episodes.filter(function(item){return item&&item.slug;}):[];
    var header=el('header','story-detail-head');
    if(!episodeSlug){
      addStoryMeta(header,story,'Story series');
      var detail=el('p','story-detail-facts',episodes.length+' '+(episodes.length===1?'episode':'episodes')+(story.updated?' · Updated '+safe(story.updated):''));
      header.appendChild(detail);
      storyView.appendChild(header);
      var section=el('section','episode-section');
      var sectionHead=el('div','story-section-head');
      var title=el('div','');
      title.appendChild(el('p','eyebrow','Start at the beginning'));
      title.appendChild(el('h2','','Episodes'));
      sectionHead.appendChild(title);
      section.appendChild(sectionHead);
      if(!episodes.length){
        var note=el('div','story-empty');
        note.appendChild(el('p','', 'Episodes for this story will appear here.'));
        section.appendChild(note);
      }else{
        var episodeGrid=el('div','episode-grid');
        episodes.forEach(function(item,index){episodeGrid.appendChild(makeEpisodeCard(story,item,index))});
        section.appendChild(episodeGrid);
      }
      storyView.appendChild(section);
      document.title=safe(story.title)+' | Stories | Satya Prasad';
      return;
    }
    var episodeIndex=episodes.findIndex(function(item){return item.slug===episodeSlug});
    var episode=episodes[episodeIndex];
    if(!episode){
      pageHead.hidden=true;
      var absent=el('section','story-empty');
      absent.appendChild(el('p','eyebrow','Episode unavailable'));
      absent.appendChild(el('h1','', 'This episode is not available.'));
      absent.appendChild(link(storyHref(story),'page-button','View all episodes'));
      storyView.appendChild(absent);
      document.title='Episode unavailable | Satya Prasad';
      return;
    }
    setStoryCanonical(story,episode);
    var episodeLabel='Episode '+String(episodeIndex+1).padStart(2,'0');
    header.appendChild(el('p','eyebrow',safe(story.title)+' · '+episodeLabel));
    header.appendChild(el('h1','',safe(episode.title)||episodeLabel));
    header.appendChild(el('p','page-lede',safe(episode.summary)));
    if(episode.readingMinutes)header.appendChild(el('p','article-by',episode.readingMinutes+' minute read'));
    storyView.appendChild(header);
    var article=el('article','episode-article');
    appendBlocks(article,episode.content);
    storyView.appendChild(article);
    var nav=el('nav','episode-nav');
    nav.setAttribute('aria-label','Episode navigation');
    nav.appendChild(link(storyHref(story),'episode-back','← All episodes'));
    var step=el('div','episode-step');
    if(episodeIndex>0)step.appendChild(link(episodeHref(story,episodes[episodeIndex-1]),'episode-step-link','← Previous episode'));
    if(episodeIndex<episodes.length-1)step.appendChild(link(episodeHref(story,episodes[episodeIndex+1]),'episode-step-link','Next episode →'));
    nav.appendChild(step);
    storyView.appendChild(nav);
    document.title=safe(episode.title)+' | '+safe(story.title)+' | Satya Prasad';
  }

  if(grid){
    renderListing();
    window.addEventListener('popstate',renderListing);
  }
  if(storyView)renderStory();
})();