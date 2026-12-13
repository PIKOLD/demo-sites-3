"""Rebuild the public HTML snapshots from index.html and the studio route table.
Requires Python, playwright and an installed Edge (or Playwright Chromium).
Run from the project directory after changing content, scripts or navigation.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
import re

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

def render():
    server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
    Thread(target=server.serve_forever, daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}/'
    errors=[]
    results={}
    with sync_playwright() as p:
        try:
            browser=p.chromium.launch(channel='msedge')
        except Exception:
            browser=p.chromium.launch()
        tab=browser.new_page(reduced_motion='reduce')
        tab.on('pageerror',lambda e:errors.append(str(e)))
        tab.goto(origin)
        routes=tab.evaluate('Object.keys(paths)')
        for name in routes:
            source=tab.evaluate("""name=>{
              travel(name)
              const node=document.documentElement.cloneNode(true)
              node.querySelector('body').classList.remove('past')
              node.querySelector('header').classList.remove('scrolled')
              node.querySelectorAll('.promo-tag,#welcome,#nt-ask,#nt-assistant').forEach(el=>el.remove())
              node.querySelectorAll('#directory,#inside').forEach(el=>el.replaceChildren())
              node.querySelectorAll('dialog').forEach(el=>el.removeAttribute('open'))
              node.querySelectorAll('canvas').forEach(el=>{el.removeAttribute('width');el.removeAttribute('height')})
              node.querySelectorAll('.inview').forEach(el=>el.classList.remove('inview'))
              node.querySelectorAll('[autofocus]').forEach(el=>el.removeAttribute('autofocus'))
              node.querySelector('base').setAttribute('href',name?'../'.repeat(name.split('/').length):'./')
              if(node.querySelectorAll('h1').length!==1)throw new Error(name+' missing H1')
              return '<!doctype html>\\n'+node.outerHTML
            }""",name)
            if origin in source or 'localhost:' in source or '[object Object]' in source:
                raise ValueError('Invalid route '+name)
            results[name]=re.sub(r'\n+</body>', '\n\n</body>', source)
        browser.close()
    server.shutdown()
    if errors: raise RuntimeError(errors)
    for name,source in results.items():
        dest=Path(name)/'index.html'
        dest.parent.mkdir(exist_ok=True,parents=True)
        dest.write_text(source.rstrip()+'\n','utf8')
    root='https://pikold.github.io/demo-sites-3/natalia-trus-studio/'
    Path('sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+root+(k+'/' if k else '')+'</loc></url>\n' for k in routes)+'</urlset>\n','utf8')
    fallback=results[''].replace('<base href="./">','<base href="/demo-sites-3/natalia-trus-studio/">')
    Path('404.html').write_text(fallback.rstrip()+'\n','utf8')
    print('Rendered', len(results), 'routes')

if __name__=='__main__':
    render()
