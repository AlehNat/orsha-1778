set -e; cd "$(dirname "$0")/.."
npx esbuild src/main.js --bundle --minify --format=esm --loader:.jpg=dataurl --loader:.webp=dataurl --outfile=/tmp/orsha_b.js --log-level=warning
node -e 'const f=require("fs");let j=f.readFileSync("/tmp/orsha_b.js","utf8").replace(/<\/script/gi,"<\\/script");f.writeFileSync("orsha-1778.html",f.readFileSync("src/page.html","utf8").replace("/*JS*/",()=>j))'
cp orsha-1778.html index.html; ls -la index.html
