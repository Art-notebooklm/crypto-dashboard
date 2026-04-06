const fs = require('fs');

const chunks = [
  "Слышали про биткоин, но не понимаете, как он работает? Представьте себе прозрачный стеклянный сейф, внутри которого лежит золото.",
  "Сейф стоит на площади, и миллионы людей одновременно видят, сколько там золота, и кто кому его передает.",
  "В цифровом мире этот сейф — и есть Блокчейн. Это гигантская электронная записная книжка, которую невозможно подделать или взломать.",
  "Почему? Потому что её копии хранятся на миллионах компьютеров по всему миру.",
  "Если кто-то попытается изменить запись у себя, остальные компьютеры просто отвергнут подделку.",
  "Биткоин — это первая и самая известная валюта, которая живет внутри этой записной книжки.",
  "Ему не нужны банки, директора или правительство. Вы переводите деньги напрямую в любую точку планеты,",
  "почти мгновенно и с минимальными комиссиями. Блокчейн — это доверие без посредников,",
  "а биткоин — это ваши цифровые деньги, которые принадлежат только вам. Добро пожаловать в финансовое будущее!"
];

async function generateTTS() {
  console.log("Starting free TTS generation...");
  let finalBuffer = Buffer.alloc(0);

  for (let i = 0; i < chunks.length; i++) {
    const text = encodeURIComponent(chunks[i]);
    const url = 'https://translate.google.com/translate_tts?ie=UTF-8&q=' + text + '&tl=ru&client=tw-ob';
    
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP error " + res.status);
      const arrayBuf = await res.arrayBuffer();
      finalBuffer = Buffer.concat([finalBuffer, Buffer.from(arrayBuf)]);
      console.log("Downloaded chunk " + (i + 1) + "/" + chunks.length);
    } catch (err) {
      console.error("Error on chunk " + i + ": ", err.message);
    }
  }

  fs.writeFileSync('./public/voiceover.mp3', finalBuffer);
  console.log("Done! MP3 saved to ./public/voiceover.mp3");
}

generateTTS();
