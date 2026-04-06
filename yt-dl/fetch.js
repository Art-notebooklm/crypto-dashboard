const { YoutubeTranscript } = require('youtube-transcript');
const fs = require('fs');

async function downloadTranscript(videoId) {
    try {
        const transcript = await YoutubeTranscript.fetchTranscript(videoId);
        let textLines = [];
        let curLine = '';
        // Make the text readable by grouping short fragments
        transcript.forEach(item => {
            // Replace newlines and clean up
            const cleanedText = item.text.replace(/\n/g, ' ').replace(/\s+/g, ' ');
            curLine += cleanedText + ' ';
            // Create paragraphs approx every 200 characters ending with a sentence break
            if (curLine.length > 200 && (curLine.includes('. ') || curLine.includes('? ') || curLine.includes('! '))) {
                textLines.push(curLine.trim());
                curLine = '';
            }
        });
        if (curLine) textLines.push(curLine.trim());
        
        const finalText = textLines.join('\n\n');
        fs.writeFileSync('transcript_' + videoId + '.txt', finalText, 'utf-8');
        console.log('TRANSCRIPT_SUCCESS: Saved ' + textLines.length + ' paragraphs.');
    } catch (e) {
        console.error('Error fetching transcript:', e);
    }
}

downloadTranscript('Hqi482m2rig');
