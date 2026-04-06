const fs = require('fs');

async function generateSpeech() {
  const apiKey = 'sk_013ba48fea25be5750b69a38c77bbd808e4c39fddf31c0b6';
  // Default Voice ID: Rachel (21m00Tcm4TlvDq8ikWAM)
  const voiceId = '21m00Tcm4TlvDq8ikWAM'; 
  
  const text = `Слышали про биткоин, но не понимаете, как он работает? Представьте себе прозрачный стеклянный сейф, внутри которого лежит золото. Сейф стоит на площади, и миллионы людей одновременно видят, сколько там золота, и кто кому его передает. 

В цифровом мире этот сейф — и есть Блокчейн. Это гигантская электронная записная книжка, которую невозможно подделать или взломать. Почему? Потому что её копии хранятся на миллионах компьютеров по всему миру. Если кто-то попытается изменить запись у себя, остальные компьютеры просто отвергнут подделку.

Биткоин — это первая и самая известная валюта, которая живет внутри этой записной книжки. Ему не нужны банки, директора или правительство. Вы переводите деньги напрямую в любую точку планеты, почти мгновенно и с минимальными комиссиями. Блокчейн — это доверие без посредников, а биткоин — это ваши цифровые деньги, которые принадлежат только вам. Добро пожаловать в финансовое будущее!`;

  try {
    const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + voiceId, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error('API Error: ' + response.status + ' ' + errorText);
    }

    const buffer = await response.arrayBuffer();
    fs.writeFileSync('public/voiceover.mp3', Buffer.from(buffer));
    console.log('Successfully saved to public/voiceover.mp3');
  } catch (error) {
    console.error('Error:', error);
  }
}

generateSpeech();
