const { getSubtitles } = require('youtube-captions-scraper');
const fs = require('fs');

async function main() {
    try {
        const captions = await getSubtitles({
            videoID: 'Hqi482m2rig',
            lang: 'en'
        });
        
        let textLines = [];
        let curLine = '';
        
        captions.forEach(item => {
            const text = item.text.replace(/\n/g, ' ').replace(/\s+/g, ' ');
            curLine += text + ' ';
            if (curLine.length > 250 && (curLine.includes('. ') || curLine.includes('? ') || curLine.includes('! '))) {
                textLines.push(curLine.trim());
                curLine = '';
            }
        });
        if (curLine) textLines.push(curLine.trim());
        
        const finalText = textLines.join('\n\n');
        fs.writeFileSync('transcript_Hqi482m2rig.txt', finalText, 'utf-8');
        console.log('TRANSCRIPT_SUCCESS: Saved ' + textLines.length + ' paragraphs.');
    } catch (e) {
        console.error('Error fetching captions:', e);
    }
}
main();
