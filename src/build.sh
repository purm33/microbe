npx esbuild entry.js --bundle --minify --format=iife --legal-comments=inline --outfile=o.js 2>&1|tail -3
node -e "const f=require('fs');const j=f.readFileSync('o.js','utf8').replace(/<\/script/g,'<\\\\/script');f.writeFileSync('../index.html',f.readFileSync('page.html','utf8').replace('/*APP*/',()=>j))"
rm -f o.js
