import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Headphones, Play, Pause, Square, SkipBack, SkipForward, Bookmark, Volume2 } from "lucide-react";
import SectionHeader from "../../components/shared/SectionHeader";
import books from "../../data/audiobooks/trilogy.json";

const KEY = "hg-audiobook-progress-v2";
const speeds = [0.75, 0.9, 1, 1.15, 1.25, 1.5];
const mediaRoot = `${import.meta.env.BASE_URL}audiobooks/book-one`;
const allTracks = books.flatMap(book => book.chapters.map(chapter => {
  const illustrated = book.number === 1 && chapter.number >= 1 && chapter.number <= 14;
  const name = `Chapter-${String(chapter.number).padStart(2, "0")}`;
  return { ...chapter, book, audioUrl: illustrated ? `${mediaRoot}/audio/${name}.mp3?v=signature-v1` : chapter.audioUrl,
    artwork: illustrated ? `${mediaRoot}/artwork/${name}.jpg` : book.cover, illustrated, fileName: `${name}.mp3` };
}));
function clock(value) {
  const total = Math.max(0, Math.floor(Number(value) || 0));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}
const button = "inline-flex items-center justify-center gap-2 rounded-sm border border-primary/30 px-3 py-2 text-sm hover:bg-primary/10 disabled:opacity-40 disabled:cursor-not-allowed";
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(KEY) || "null") || {}; } catch { return {}; }
}
function splitText(text) {
  // Short utterances help prevent browser speech engines from stalling on long chapters.
  const chunks = [];
  for (const paragraph of text.split(/\n\s*\n/)) {
    let part = "";
    for (const word of paragraph.trim().split(/\s+/)) {
      if (!word) continue;
      if (part && (part.length + word.length + 1 > 180 || (part.length >= 65 && /[.!?][”"']?$/.test(part)))) {
        chunks.push(part); part = "";
      }
      part += (part ? " " : "") + word;
    }
    if (part) chunks.push(part);
  }
  return chunks;
}
export default function Audiobook() {
  const saved = useMemo(loadProgress, []);
  const initial = allTracks.find(t => t.id === saved.id) || allTracks[0];
  const [track, setTrack] = useState(initial);
  const [bookId, setBookId] = useState(initial.book.id);
  const [position, setPosition] = useState(Number.isInteger(saved.position) ? Math.max(0, saved.position) : 0);
  const [seconds, setSeconds] = useState(Math.max(0, Number(saved.seconds) || 0));
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(speeds.includes(saved.rate) ? saved.rate : 1);
  const [voiceURI, setVoiceURI] = useState(saved.voiceURI || "");
  const [voices, setVoices] = useState([]);
  const [volume, setVolume] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");
  const [showText, setShowText] = useState(false);
  const audioRef = useRef(null);
  const autoPlayNext = useRef(false);
  const utteranceRef = useRef(null);
  const generation = useRef(0);
  const positionRef = useRef(position);
  const chunks = useMemo(() => splitText(`${track.title}.\n\n${track.text}`), [track]);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const selectedBook = books.find(b => b.id === bookId) || books[0];
  const recorded = Boolean(track.audioUrl);
  const index = allTracks.findIndex(t => t.id === track.id);
  const pos = Math.min(position, chunks.length);
  const progress = Math.round(pos / Math.max(1, chunks.length) * 100);
  const estimate = Math.max(1, Math.round(track.wordCount / (150 * rate)));
  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const update = () => setVoices(synth.getVoices().filter(v => v.lang.toLowerCase().startsWith("en")));
    update(); synth.addEventListener("voiceschanged", update);
    return () => { synth.removeEventListener("voiceschanged", update); generation.current++; synth.cancel(); utteranceRef.current = null; };
  }, [supported]);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({id: track.id, position: pos, seconds, rate, voiceURI})); } catch { /* storage may be disabled */ }
  }, [track.id, pos, seconds, rate, voiceURI]);
  function halt() {
    generation.current++;
    if (supported) window.speechSynthesis.cancel();
    utteranceRef.current = null;
    audioRef.current?.pause();
    setPlaying(false);
  }
  function selectTrack(next, autoplay = false) {
    if (!next) return;
    if (next.id === track.id) return;
    halt(); autoPlayNext.current = autoplay && Boolean(next.audioUrl);
    setTrack(next); setBookId(next.book.id); positionRef.current = 0;
    setPosition(0); setSeconds(0); setDuration(0); setNotice("");
  }
  function skipSeconds(delta) {
    const a = audioRef.current;
    if (a && Number.isFinite(a.duration)) a.currentTime = Math.min(a.duration, Math.max(0, a.currentTime + delta));
  }
  function recordedEnded() {
    setPlaying(false);
    const next = allTracks[index + 1];
    if (next?.book.id === track.book.id && next.audioUrl) selectTrack(next, true);
    else setNotice("Book complete. Choose another chapter or book to continue.");
  }
  function speakAt(start) {
    if (!supported) { setNotice("Narration is unavailable in this browser. Try Chrome or Edge, or use recorded audio when available."); return; }
    halt(); setNotice("");
    const token = generation.current;
    const synth = window.speechSynthesis;
    const voice = synth.getVoices().find(v => v.voiceURI === voiceURI);
    function next(i) {
      if (token !== generation.current) return;
      if (i >= chunks.length) { positionRef.current = chunks.length; setPosition(chunks.length); setPlaying(false); setNotice("Chapter complete. Select Next to continue."); utteranceRef.current = null; return; }
      positionRef.current = i; setPosition(i);
      const u = new SpeechSynthesisUtterance(chunks[i]);
      u.lang = voice?.lang || "en-US"; if (voice) u.voice = voice;
      u.rate = rate; u.volume = volume;
      u.onend = () => { if (token === generation.current) next(i + 1); };
      u.onerror = e => { if (token !== generation.current) return; setPlaying(false); setNotice(`Narration stopped (${e.error || "speech error"}). Press Play to retry, or choose another voice.`); };
      utteranceRef.current = u; synth.speak(u);
    }
    setPlaying(true); next(start >= chunks.length ? 0 : start);
  }
  function changeSetting(setter, value) { if (playing && !recorded) halt(); setter(value); }
  function seek(i) { halt(); const next = Math.max(0, Math.min(chunks.length - 1, i)); positionRef.current = next; setPosition(next); setNotice(""); }
  function restart() { if (recorded) { halt(); if (audioRef.current) audioRef.current.currentTime = 0; setSeconds(0); } else seek(0); }
  return (
    <div className="space-y-6 pb-12">
      <SectionHeader eyebrow="Heavens Gates Audio Library" title="The Audiobook Experience" subtitle="Experience the original trilogy, featuring the Author's Voice Edition of Book One." />
      <div className="grid gap-3 sm:grid-cols-3">
        {books.map(book => (
          <button key={book.id} onClick={() => setBookId(book.id)} aria-pressed={book.id === bookId} className={`flex items-center gap-3 rounded-sm border p-3 text-left bg-card ${book.id === bookId ? "border-primary" : "border-border"}`}>
            <img src={book.cover} alt={`${book.title} cover`} className="h-24 w-16 object-contain shrink-0" />
            <div><p className="text-xs text-primary uppercase tracking-widest">Book {book.number}</p><h2 className="font-heading font-bold">{book.title}</h2><p className="text-xs text-muted-foreground mt-1">{book.chapters.filter(c => c.number > 0).length} chapters · {book.number === 1 ? "Author's Voice Edition" : "Browser narration"}</p></div>
          </button>
        ))}
      </div>
      <section className="rounded-sm border border-primary/30 bg-gradient-to-br from-card via-secondary/40 to-card p-4 md:p-6 space-y-4">
                {track.illustrated && (
          <div className="rounded-sm border border-primary/40 bg-primary/5 p-4 text-center space-y-2">
            <p className="text-xs uppercase tracking-widest text-primary">
              Heavens Gates Chronicles - Book One
            </p>
            <h2 className="font-heading text-2xl text-primary">
              Author&apos;s Voice Edition
            </h2>
            <p className="text-sm font-medium">
              Written by Robert Leon Geter II
            </p>
            <p className="text-xs text-muted-foreground">
              Narrated using the author&apos;s own AI-recreated voice.
            </p>
            <p className="text-xs text-primary">
              14 Illustrated Chapters | Original Story | Personal Voice
            </p>
          </div>
        )}
        {track.illustrated && (
          <figure className="mx-auto max-w-sm space-y-2 text-center">
            <a href={track.artwork} target="_blank" rel="noreferrer" aria-label="Open full chapter artwork">
              <img key={track.id} src={track.artwork} alt={`Illustration for ${track.title}`} className="mx-auto max-h-[560px] w-full object-contain rounded-sm border border-primary/30" />
            </a>
            <figcaption className="text-xs text-primary uppercase tracking-widest">Chapter {String(track.number).padStart(2,"0")} of 14 · Tap artwork to enlarge</figcaption>
          </figure>
        )}
        <div className="flex gap-4 items-start">
          {!track.illustrated && <img src={track.book.cover} alt="" className="w-20 sm:w-28 object-contain rounded-sm" />}
          <div className="flex-1 min-w-0"><p className="flex items-center gap-2 text-primary text-xs uppercase tracking-widest"><Headphones className="w-4 h-4" /> Selected chapter</p><h2 className="font-heading text-xl mt-2">{track.title}</h2><p className="text-sm text-muted-foreground mt-1">{track.book.title} · {track.illustrated ? "Author's Voice Edition" : recorded ? "Recorded narration" : "Browser narration"}</p><p className="text-xs text-muted-foreground mt-2">{track.wordCount.toLocaleString()} words · {recorded && duration ? `${clock(duration)} recorded audio` : `approx. ${estimate} min at selected speed`}</p></div>
        </div>
        {recorded ? (
          <>
            <audio key={track.id} ref={audioRef} controls preload="metadata" className="w-full" src={track.audioUrl}
              onLoadedMetadata={e => {
                const a = e.currentTarget; a.playbackRate = rate; a.volume = volume;
                setDuration(Number.isFinite(a.duration) ? a.duration : 0);
                if (seconds > 0 && seconds < a.duration) a.currentTime = seconds;
                if (autoPlayNext.current) {
                  autoPlayNext.current = false;
                  a.play().catch(() => setNotice("Press Play to continue listening."));
                }
              }}
              onTimeUpdate={e => setSeconds(e.currentTarget.currentTime)}
              onPlay={() => { setPlaying(true); setNotice(""); }} onPause={() => setPlaying(false)}
              onEnded={recordedEnded} onError={() => { autoPlayNext.current = false; setPlaying(false); setNotice("Recorded audio could not be loaded. Check the chapter audio URL."); }} />
            <p className="text-xs text-muted-foreground">{clock(seconds)} / {clock(duration)} · Listening position is saved on this device.</p>
            <div className="flex flex-wrap gap-2">
              <button className={button} onClick={() => skipSeconds(-15)}>−15 sec</button>
              <button className={button} onClick={() => skipSeconds(15)}>+15 sec</button>
              {track.illustrated && <a className={button} href={track.audioUrl} download={track.fileName}>Download chapter MP3</a>}
              {track.illustrated && (
                <button
                  type="button"
                  className={button}
                  disabled
                  title="Complete audiobook downloads require approved access."
                >
                  Download Author&apos;s Voice Edition (ZIP) — Access Required
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 flex-wrap">
              <button className={button} disabled={index <= 0} onClick={() => selectTrack(allTracks[index-1])}><SkipBack className="w-4 h-4" /> Previous</button>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary text-primary-foreground disabled:opacity-40" disabled={!supported} onClick={() => playing ? halt() : speakAt(pos)}>{playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}{playing ? "Pause" : pos >= chunks.length ? "Replay" : pos > 0 ? "Resume" : "Play"}</button>
              <button className={button} onClick={halt}><Square className="w-4 h-4" /> Stop</button>
              <button className={button} disabled={index >= allTracks.length-1} onClick={() => selectTrack(allTracks[index+1])}>Next <SkipForward className="w-4 h-4" /></button>
            </div>
            <label className="block text-xs text-muted-foreground">Chapter position · {progress}%
              <input className="w-full accent-yellow-600 mt-2" type="range" min="0" max={Math.max(0,chunks.length-1)} value={Math.min(pos,chunks.length-1)} onChange={e => seek(Number(e.target.value))} aria-label="Narration segment" />
            </label>
            <p className="text-xs text-muted-foreground">Pause resumes at the start of the current narration segment. Progress is saved on this browser.</p>
            {!supported && <p className="text-sm text-muted-foreground">Browser narration is not supported here. Try Chrome or Edge.</p>}
          </>
        )}
        {recorded && <div className="flex gap-2"><button className={button} disabled={index<=0 || allTracks[index-1]?.book.id !== track.book.id} onClick={() => selectTrack(allTracks[index-1], playing)}>Previous</button><button className={button} disabled={index>=allTracks.length-1 || allTracks[index+1]?.book.id !== track.book.id} onClick={() => selectTrack(allTracks[index+1], playing)}>Next</button></div>}
        <div className="grid gap-3 sm:grid-cols-3">
          {!recorded && <label className="text-xs text-muted-foreground">Narrator voice<select className="mt-1 block w-full rounded-sm bg-background border border-border p-2 text-foreground" value={voiceURI} onChange={e => changeSetting(setVoiceURI,e.target.value)}><option value="">Browser default</option>{voices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}</select></label>}
          <label className="text-xs text-muted-foreground">Playback speed<select className="mt-1 block w-full rounded-sm bg-background border border-border p-2 text-foreground" value={rate} onChange={e => {const v=Number(e.target.value); changeSetting(setRate,v); if(audioRef.current) audioRef.current.playbackRate=v;}}>{speeds.map(s => <option key={s} value={s}>{s}x</option>)}</select></label>
          <label className="text-xs text-muted-foreground flex flex-col gap-2"><span className="flex gap-1 items-center"><Volume2 className="w-3 h-3" /> Volume</span><input type="range" min="0" max="1" step="0.05" value={volume} onChange={e => { const v=Number(e.target.value); changeSetting(setVolume,v); if(audioRef.current) audioRef.current.volume=v; }} /></label>
        </div>
        <div className="flex gap-2 flex-wrap"><button className={button} onClick={restart}>Restart chapter</button><button className={button} onClick={() => setShowText(v=>!v)}>{showText ? "Hide manuscript" : "Read along"}</button><Link className={button} to="/books"><BookOpen className="w-4 h-4" /> Book Library</Link></div>
        <p className="flex items-center gap-2 text-xs text-muted-foreground"><Bookmark className="w-4 h-4" /> Listening position saved on this device.</p>
        {notice && <p role="status" className="text-sm text-primary">{notice}</p>}
        {showText && <div className="max-h-80 overflow-y-auto rounded border border-border p-4 whitespace-pre-wrap font-prose leading-relaxed text-sm">{track.text}</div>}
      </section>
      <section className="space-y-3"><div className="flex items-center justify-between gap-2"><h2 className="font-heading text-lg">{selectedBook.title}</h2><a href={selectedBook.pdf} target="_blank" rel="noreferrer" className="text-xs text-primary">Open original PDF</a></div>
        {selectedBook.chapters.map(chapter => <button key={chapter.id} onClick={() => selectTrack(allTracks.find(t=>t.id===chapter.id))} aria-pressed={track.id===chapter.id} className={`flex items-center gap-3 w-full rounded-sm border p-3 text-left bg-card hover:border-primary/40 ${track.id===chapter.id ? "border-primary" : "border-border/50"}`}><span className="text-primary text-xs font-heading w-8 shrink-0">{chapter.number || "Intro"}</span>{selectedBook.number === 1 && <img loading="lazy" src={`${mediaRoot}/artwork/Chapter-${String(chapter.number).padStart(2,"0")}.jpg`} alt="" className="h-14 w-10 object-contain rounded-sm shrink-0" />}<span className="flex-1 text-sm font-medium">{chapter.title}</span><span className="text-xs text-muted-foreground">{selectedBook.number === 1 ? "MP3" : `~${Math.max(1,Math.round(chapter.wordCount/(150*rate)))} min`}</span><Headphones className="w-4 h-4 text-primary shrink-0" /></button>)}
      </section>
      <p className="text-xs text-muted-foreground">Original manuscripts © 2026 Robert Leon Geter II. Book One features AI-recreated narration in the author's own voice and individual chapter illustrations. Narration generated using <a href="https://huggingface.co/kyutai/pocket-tts" target="_blank" rel="noreferrer" className="text-primary underline">Kyutai Pocket TTS</a> (model licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className="text-primary underline">CC BY 4.0</a>). Books Two and Three use browser narration; voices vary by device.</p>
    </div>
  );
}
