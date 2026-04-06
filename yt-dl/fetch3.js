const ytdl = require('ytdl-core');

async function getTranscripts() {
    try {
        const info = await ytdl.getInfo('Hqi482m2rig');
        const tracks = info.player_response.captions.playerCaptionsTracklistRenderer.captionTracks;
        if (tracks && tracks.length) {
            console.log("Found captions!");
            const url = tracks[0].baseUrl;
            const res = await fetch(url);
            const text = await res.text();
            console.log(text.substring(0, 500));
            const fs = require('fs');
            fs.writeFileSync('transcript_raw.xml', text);
            console.log("Raw saved.");
        } else {
            console.log("No caption tracks found.");
        }
    } catch (e) {
        console.error(e);
    }
}
getTranscripts();
