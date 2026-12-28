const assert=require('node:assert/strict'),sharp=require('sharp'),fs=require('node:fs'),path=require('node:path')
async function main(){
 const root='public/images/academic'
 let original=0;const totals={320:0,480:0,768:0}
 for(const name of ['classroom','engineering','library','math','programming','science']){
  const source=fs.statSync(path.join(root,name+'.webp')).size;original+=source
  for(const width of [320,480,768]){
   const file=path.join(root,'cards-v1',name+'-'+width+'.webp'),size=fs.statSync(file).size,meta=await sharp(file).metadata()
   assert.equal(meta.width,width);assert.equal(meta.format,'webp');assert.ok(size<source)
   totals[width]+=size
  }
 }
 assert.ok(totals[480]<original*0.5)
 const img=fs.readFileSync('components/cms/AcademicCardImage.tsx','utf8')
 assert.match(img,/srcSet=/);assert.match(img,/loading="lazy"/);assert.match(img,/known.has\(name\)/)
 console.log(JSON.stringify({originalBytes:original,variantBytes:totals,reduction480:Math.round(100*(1-totals[480]/original))}))
 console.log('PASS: 18 versioned academic images; all smaller than originals at the expected widths.')
}
main().catch(e=>{console.error(e);process.exitCode=1})
