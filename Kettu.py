from pathlib import Path
import json, webbrowser
root=Path(__file__).resolve().parent
tracks={d:[p.name for p in (root/d).glob('*') if p.is_file() and p.suffix.lower()=='.mp3'] for d in ('music','radio')}
(root/'local.js').write_text('window.LOCAL33='+json.dumps(tracks)+';',encoding='utf-8')
if __name__=='__main__':webbrowser.open((root/'index.html').as_uri())
