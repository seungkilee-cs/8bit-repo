import shutil
import os

src = '/Users/lskm4/.gemini/antigravity/brain/60798bac-e04b-4710-ab2d-34b324c8b058/fire_emblem_avatar_1771665461051.png'
dest = '/Users/lskm4/Workspace/seungkilee-cs/websites/8bit-portfolio/public/anime_avatar.png'

log_path = '/Users/lskm4/Workspace/seungkilee-cs/websites/8bit-portfolio/copy_log.txt'

try:
    if os.path.exists(src):
        shutil.copy2(src, dest)
        if os.path.exists(dest):
            with open(log_path, 'w') as f:
                f.write('SUCCESS: Copied ' + src + ' to ' + dest)
        else:
            with open(log_path, 'w') as f:
                f.write('FAILED: Dest file missing after copy')
    else:
        with open(log_path, 'w') as f:
            f.write('FAILED: Source file not found: ' + src)
except Exception as e:
    with open(log_path, 'w') as f:
        f.write('ERROR: ' + str(e))
