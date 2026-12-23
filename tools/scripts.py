import glob,os,runpy
V={os.path.basename(os.path.dirname(f)):runpy.run_path(f)['L'] for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)),'episodes/*/lines.py')))}
