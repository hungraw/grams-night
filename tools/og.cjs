// Renders site/og.png and site/r/0..7.png, plus a share page per score with its own preview image
const fs=require('fs'),path=require('path');
const p=require(require('child_process').execSync('npm root -g').toString().trim()+'/puppeteer-core');
const site=path.join(__dirname,'..','site'),url='file://'+path.join(__dirname,'og.html'),SITE='https://who-is-at-the-door.pages.dev';
(async()=>{const b=await p.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files']});const g=await b.newPage();
await g.setViewport({width:1200,height:630});fs.mkdirSync(path.join(site,'r'),{recursive:true});
const shot=async(q,out)=>{await g.goto(url+q,{waitUntil:'networkidle0'});await g.evaluate(()=>document.fonts.ready);await g.screenshot({path:out});};
await shot('',path.join(site,'og.png'));
for(let n=0;n<=7;n++){await shot('?n='+n,path.join(site,'r',n+'.png'));
fs.writeFileSync(path.join(site,'r',n+'.html'),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Grandma June checked ${n} of 7 visitors</title>
<meta property="og:title" content="Grandma June checked ${n} of 7 visitors. Who's at your door?"><meta property="og:description" content="A short game about scams that wear family faces.">
<meta property="og:image" content="${SITE}/r/${n}.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE}/r/${n}.png">
<meta http-equiv="refresh" content="0; url=/"></head><body><a href="/">Play</a></body></html>`);}
await b.close()})();
