const fs = require('fs');
const src = '/Users/lskm4/.gemini/antigravity/brain/60798bac-e04b-4710-ab2d-34b324c8b058/fire_emblem_avatar_1771665461051.png';
const dest = '/Users/lskm4/Workspace/seungkilee-cs/websites/8bit-portfolio/public/anime_avatar.png';
const log = '/Users/lskm4/Workspace/seungkilee-cs/websites/8bit-portfolio/copy_log.txt';

try {
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        fs.writeFileSync(log, 'SUCCESS: Copied ' + src);
    } else {
        fs.writeFileSync(log, 'FAILED: Source missing');
    }
} catch (e) {
    fs.writeFileSync(log, 'ERROR: ' + e.message);
}
