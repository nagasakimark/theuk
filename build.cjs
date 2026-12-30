const fs=require('fs'),bundle=require('esbuild').buildSync({entryPoints:['atlas.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
const html=fs.readFileSync('template.html','utf8').replace('<script src="atlas.js"></script>',()=>'<script>'+bundle+'</script>')
fs.writeFileSync('index.html',html+'<!--'+fs.readFileSync('THREE-LICENSE.txt','utf8')+'-->')

