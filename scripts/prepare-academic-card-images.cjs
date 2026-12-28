// Pre-generate responsive copies of existing academic illustrations only.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp')
const names=['classroom','engineering','library','math','programming','science']
const root=path.join(__dirname,'../public/images/academic'),target=path.join(root,'cards-v1')
async function main(){
 fs.mkdirSync(target,{recursive:true})
 for(const name of names){
  const source=path.join(root,name+'.webp')
  for(const width of [320,480,768]){
   const out=path.join(target,name+'-'+width+'.webp')
   await sharp(source).resize({width,withoutEnlargement:true}).webp({quality:72}).toFile(out)
  }
 }
}
main().catch(e=>{console.error(e);process.exitCode=1})
