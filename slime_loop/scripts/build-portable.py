"""Generate a single-file version with the same game sources, without module-file restrictions."""
from pathlib import Path
import re,base64
root=Path(__file__).resolve().parents[1];out=root/'portable';out.mkdir(exist_ok=True)
(root/'qa').mkdir(exist_ok=True)
sources=['endings','storage','engine','pixels','scene','audio','main']
code=[]
for name in sources:
 text=(root/'js'/f'{name}.js').read_text()
 text=re.sub(r'^import .*;\n','',text,flags=re.M)
 text=re.sub(r'^export ','',text,flags=re.M)
 code.append(text)
script='\n'.join(code).replace('</script','<\\/script')
css=(root/'style.css').read_text()
font=base64.b64encode((root/'assets/fonts/rpg-jp.woff').read_bytes()).decode()
css=css.replace('assets/fonts/rpg-jp.woff','data:font/woff;base64,'+font)
license_text=(root/'assets/fonts/OFL.txt').read_text()
css='/* Embedded DotGothic16 font license:\n'+license_text+'\n*/\n'+css
html=(root/'index.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="style.css[^\"]*">','<style>\n'+css+'\n</style>',html)
html=re.sub(r'  <script type="module" src="js/main.js[^\"]*"></script>\n','',html)
icon=base64.b64encode((root/'assets/icon.svg').read_bytes()).decode()
html=html.replace('href="assets/icon.svg"',f'href="data:image/svg+xml;base64,{icon}"')
for asset in ('slime','hero','vest'):
 image=base64.b64encode((root/'assets'/f'{asset}.webp').read_bytes()).decode()
 html=html.replace(f'src="assets/{asset}.webp"',f'src="data:image/webp;base64,{image}"')
html=html.replace('</body>','<script>\n'+script+'\n</script>\n</body>')
(out/'スライムが現れた.html').write_text(html)
privacy=(root/'privacy.html').read_text().replace('href="index.html"','href="スライムが現れた.html"')
privacy=re.sub(r'<link rel="stylesheet" href="style.css[^\"]*">','<style>\n'+css+'\n</style>',privacy)
(out/'privacy.html').write_text(privacy)
(out/'font-license.txt').write_text(license_text)
(out/'遊び方.txt').write_text('スライムが現れた\n\n「スライムが現れた.html」をブラウザで開いてください。\n「たたかう」→「〇げる」にひらがな一文字を入力→「実行」。見つけた結末は図鑑で振り返れます。\n初回は音ありです。最初の操作から再生し、右上のボタンで音を切り替えられます。\n\n端末やブラウザによってはローカルファイルの実行・記録の保存が制限されます。公開版をご利用ください。\nhttps://asobeatapps-ops.github.io/slime_loop/\n\n共有は投稿画面を開く操作です。自動投稿しません。\n')
(root/'qa/portable-script.js').write_text(script)
print('Built single-file game and privacy page in portable/.')
