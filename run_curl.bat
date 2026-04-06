@echo off
curl.exe -x http://6gkgp1:St3syv@209.127.25.253:8000 -H "xi-api-key: sk_013ba48fea25be5750b69a38c77bbd808e4c39fddf31c0b6" -H "Content-Type: application/json" -X POST "https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM" -d @payload.json -o "c:\Users\Infratec\Desktop\Projects\Test\public\voiceover.mp3"
echo Done.
