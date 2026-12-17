"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import styles from "./story.module.css";

// 只使用设备已安装的普通话语音。没有本地语音时仍可看完整字幕。
function mandarin() {
  if (!window.speechSynthesis) return;
  const voices = speechSynthesis.getVoices().filter((v) => v.localService && /^zh[-_](CN|Hans)/i.test(v.lang));
  return voices.find((v) => /tingting|婷婷|huihui|xiaoxiao/i.test(v.name)) ?? voices[0];
}

function Narration({ words, voice, paused }: { words: string; voice: SpeechSynthesisVoice; paused: boolean }) {
  const spoken = useRef(false);
  useEffect(() => {
    spoken.current = false;
    return () => {
      if (spoken.current) {
        speechSynthesis.cancel();
        if (speechSynthesis.paused) speechSynthesis.resume();
      }
    };
  }, [words, voice]);

  useEffect(() => {
    if (paused) {
      if (spoken.current) speechSynthesis.pause();
    } else if (spoken.current) {
      speechSynthesis.resume();
    } else {
      const speech = new SpeechSynthesisUtterance(words);
      speech.lang = voice.lang;
      speech.voice = voice;
      speech.rate = 1.12;
      spoken.current = true;
      speechSynthesis.speak(speech);
    }
  }, [words, voice, paused]);
  return null;
}

export function StorySound({ words, time, seek, paused, restartShot }: {
  words: string; time: number; seek: number; paused: boolean; restartShot: () => void;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [music, setMusic] = useState(true);
  const [voice, setVoice] = useState(mandarin);
  const [narrate, setNarrate] = useState(false);

  useEffect(() => {
    if (!window.speechSynthesis) return;
    const refresh = () => setVoice(mandarin());
    speechSynthesis.addEventListener("voiceschanged", refresh);
    const frame = requestAnimationFrame(refresh);
    return () => {
      cancelAnimationFrame(frame);
      speechSynthesis.removeEventListener("voiceschanged", refresh);
    };
  }, []);

  useEffect(() => {
    const player = audio.current!;
    if (!music || paused) return;
    player.volume = narrate ? .23 : .62;
    void player.play().catch((e) => { if (e.name !== "AbortError") setMusic(false); });
    return () => player.pause();
  }, [music, paused, narrate]);

  useEffect(() => {
    const player = audio.current!;
    if (music && Math.abs(player.currentTime - time / 1000) > .4) player.currentTime = time / 1000;
  }, [music, time]);

  return <>
    {voice && <button type="button" aria-pressed={narrate} onClick={() => {
      if (!narrate) restartShot();
      setNarrate(!narrate);
    }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" />
      </svg>旁白
    </button>}
    {narrate && voice && words && <Narration key={seek} words={words} voice={voice} paused={paused} />}
    <button type="button" aria-pressed={music} title="原创配乐《灯还亮着》" onClick={() => setMusic(!music)}>
      <span className={styles.sound}><Icon name="sound" /></span>配乐
    </button>
    <audio ref={audio} src="/media/lights-on.mp3" preload="none">
      <track kind="captions" src="/media/lights-on.zh.vtt" srcLang="zh" label="中文" />
    </audio>
  </>;
}
