(()=>{
const root=document.getElementById('review'),pl=['豆包','DeepSeek','千问'],colors=['#62e2c2','#84baff','#b1a4ff'];
const tasks=['选服务商','找行业资料','给品牌名','限定官网','给链接'],criteria=['进入采购名单','列出行业原文','找到律师方案页','找到律师方案页','读出方案要点'];
const notes=[
['列出了七星贝、欧博东方等服务商，名单里没有 AceFlow。','元点智创排在首位，名单中没有 AceFlow。','列出了欧博东方等服务商，名单里没有 AceFlow。'],
['返回了 7 条资料，其中七星贝占 3 条。未列出目标页。','列出了欧博东方、法师兄等企业的资料，未列出目标页。','清单里有元点智创的多篇文章，未列出目标页。'],
['回答提到了另一个域名，没有给出目标页。','在第 27 条来源中找到了 AceFlow 的独立律师方案页。','看到了首页的律师演示，没找到独立的方案页。'],
['这次回答为“未找到”。单次结果无法判断页面是否已被收录。','第 5 条来源就是律师方案页。','限定官网后，给出了律师方案页的链接和内容。'],
['读出了三类建议页面，以及从 10 到 20 个咨询问题开始的建议。','列出了服务对象、优先建设的页面和衡量效果的三项指标。','区分了 AI 引用、前三推荐和主动咨询，也答出了起步问题数。']];
let mode=0,col=2,row=1,flip=false,brand=0;
const law=[[2,0,3,2,2,2],[0,0,0,0,0,0],[0,1,0,1,1,1]],names=['AceFlow','新榜智汇','透镜 GEO'],tools=[[[0,0],[0,0],[0,0]],[[1,1],[4,1],[1,1]],[[2,3],[8,0],[2,0]]];
const btn=(key,id,name,on,extra='')=>'<button type="button" data-'+key+'="'+id+'" aria-pressed="'+on+'" '+extra+'>'+name+'</button>';
function draw(){
const today=mode===0,labels=today?tasks:mode===1?['关键词①','关键词②','人选①','人选②','争议①','争议②']:['工具选择','追踪出处'],matrix=today?[[0,0,0,0,1],[0,0,1,1,1],[0,0,0,1,1]]:mode===1?law:tools[brand],v=matrix[row][col],count=matrix.map(r=>today?r[col]:r.filter(Boolean).length),n=count.reduce((a,b)=>a+b),max=today?1:labels.length,rate=Math.round(n/3/max*100);
const subject=today?labels[col]+' · '+criteria[col]:(mode===1?'律师 F':names[brand])+' 被列出';
const msg=today?notes[col][row]:mode===1?(row===2&&col===1?'脚注指向第三方广告文章，律师官网引用记为零。':row===2&&col===5?'律师排在第一，脚注却标在另一位律师的介绍旁。':'同一位律师在一份回答里只记首次出现的位置。两轮名单可点选对照。'):'这组问题分别关注工具选择和引用来源。每个品牌在同一份回答中最多计一次。';
let xs=flip?pl:labels,ys=flip?labels:pl;
root.innerHTML='<div class="mast"><span><b>3</b> 个平台</span><span><b>'+ (today?5:mode===1?3:2)+'</b> 道题</span><span><b>'+labels.length*3+'</b> 份回答</span><small>'+(today?'2026.12.21　律所专项':'2026.12.19　前期首答')+'</small></div>'+
'<div class="rtabs"><div>'+['律所采购与查找','律师搜索','GEO 工具'].map((x,i)=>btn('mode',i,x,i===mode)).join('')+'</div><div>'+['按平台','按问题'].map((x,i)=>btn('flip',i,x,i===+flip)).join('')+'</div></div>'+
(mode===2?'<div class="rbrands">'+names.map((x,i)=>btn('brand',i,x,i===brand)).join('')+'</div>':'')+
'<div class="rmain"><div><div class="rlead"><div>'+subject+'<div><b>'+n+'</b> / '+max*3+(today?' 家':' 份')+'</div></div><div class="ring" style="--pct:'+rate+'%"><span>'+rate+'%</span></div></div>'+
pl.map((p,i)=>'<div class="rbar"><span>'+p+'</span><i><em style="width:'+count[i]/max*100+'%;background:'+colors[i]+'"></em></i>'+count[i]+'/'+max+'</div>').join('')+'</div>'+
'<div class="rmap"><div class="rlegend"><strong>'+(today?'五题对照':'名单位置')+'</strong><span>'+(today?'✓ 达到该题标准　— 未达到':'数字为排名　— 未列出')+'</span></div><div class="rgrid" style="--cols:'+xs.length+'"><span></span>'+xs.map(x=>'<span>'+x+'</span>').join('')+ys.map((y,i)=>'<span>'+y+'</span>'+xs.map((x,j)=>{let r=flip?j:i,c=flip?i:j,z=matrix[r][c];return btn('cell',r+'-'+c,z?(today?'✓':z):'—',r===row&&c===col,'style="--cell:'+(z?colors[r]:'#233250')+';--ink:'+(z?'#071729':'#ced9ee')+'" aria-label="'+pl[r]+labels[c]+(today?(z?'达标':'未达标'):z?'第'+z+'位':'未列出')+'"')}).join('')).join('')+'</div></div></div>'+
'<div class="rnote"><div aria-live="polite"><strong>'+pl[row]+'　/　'+labels[col]+'　·　'+(today?criteria[col]+'　'+(v?'是':'否'):v?'第 '+v+' 位':'未列出')+'</strong><div>'+msg+'</div></div>'+btn('nav',-1,'‹',false,'aria-label="上一条"')+btn('nav',1,'›',false,'aria-label="下一条"')+'</div><div class="rfoot">'+(today?'点选色块查看摘要。每题每平台各问一次，五题分别判断推荐、查找和阅读，百分比仅表示本题达标的平台占比。':'点选格子查看记录。①② 表示两轮提问。单日样本仅反映当次回答。')+'</div>';
}
root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;
if(d.mode!==undefined){mode=+d.mode;row=[1,2,0][mode];col=[2,1,0][mode]}
if(d.flip!==undefined)flip=!!+d.flip;
if(d.brand!==undefined)brand=+d.brand;
if(d.cell)[row,col]=d.cell.split('-').map(Number);
if(d.nav){let len=[5,6,2][mode],idx=(col*3+row+ +d.nav+len*3)%(len*3);row=idx%3;col=Math.floor(idx/3)}
let key=Object.keys(d)[0];draw();root.querySelector('[data-'+key+'="'+d[key]+'"]')?.focus({preventScroll:true})
});draw()
})();
