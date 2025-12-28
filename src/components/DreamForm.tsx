"use client";
import { useEffect, useRef, useState } from "react";
import { analyzeAndGenerate } from "@/app/actions/analyze";
import ParticleLoader from "./ParticleLoader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toPng } from "html-to-image";
import { motion } from "framer-motion";
import NextImage from "next/image";
import SettingsModal from "./SettingsModal";
import { getUserSettings, UserSettings } from "@/lib/userSettings";
import type { AnalysisResult } from "@/app/actions/analyze";

export default function DreamForm() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<{
    psychology: string;
    symbolism: string;
    art_style: string;
    vibe_check: string;
  } | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [provider, setProvider] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(null);
  const [stylePreset, setStylePreset] = useState<string>(""); 
  const [history, setHistory] = useState<Array<{ analysis: AnalysisResult; imageBase64?: string | null; imageUrl?: string | null }>>([]);
  const [ambientOn, setAmbientOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientNodeRef = useRef<OscillatorNode | null>(null);
  const [loaderMessage, setLoaderMessage] = useState<string>("Shaping Dreamscape...");
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading) return;
    setLoaderMessage("Analyzing Psyche...");
    const t1 = setTimeout(() => setLoaderMessage("Painting Dreamscape..."), 1200);
    const t2 = setTimeout(() => setLoaderMessage("Finalizing Aura..."), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [loading]);

  useEffect(() => {
    return () => {
      if (ambientNodeRef.current) {
        ambientNodeRef.current.stop();
        ambientNodeRef.current.disconnect();
        ambientNodeRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  function startAmbient(vibe: string) {
    if (!ambientOn) return;
    try {
      if (!audioCtxRef.current) {
        const maybeWebkit = (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        const Ctor = (window.AudioContext || maybeWebkit) as typeof AudioContext;
        audioCtxRef.current = new Ctor();
      }
      const ctx = audioCtxRef.current!;
      if (ambientNodeRef.current) {
        ambientNodeRef.current.stop();
        ambientNodeRef.current.disconnect();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const base = /calm|serene|peace/i.test(vibe) ? 220 : /mysterious|dark|ominous/i.test(vibe) ? 110 : 300;
      osc.type = "sine";
      osc.frequency.value = base;
      gain.gain.value = 0.02;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      ambientNodeRef.current = osc;
    } catch {}
  }

  async function onSubmit() {
    if (input.trim().length < 4) {
      setError("Please write at least a short sentence.");
      return;
    }
    setError(null);
    setLoading(true);
    setAnalysis(null);
    setImageBase64(null);
    setImageUrl(null);
    try {
      const s = getUserSettings() as UserSettings | null;
      if (!s || !s.apiKey || !s.baseURL || !s.modelName) {
        throw new Error("Please configure Settings first.");
      }
      const data = await analyzeAndGenerate(input.trim(), s, stylePreset || undefined);
      setAnalysis(data.analysis);
      if (data.imageBase64) setImageBase64(data.imageBase64);
      if (data.imageUrl) setImageUrl(data.imageUrl);
      if (!data.imageBase64 && !data.imageUrl && data.imageError) {
        setError(data.imageError);
      } else {
        setError(null);
      }
      if (data.provider) setProvider(data.provider);
      if (data.model) setModel(data.model);
      try {
        const item = { analysis: data.analysis, imageBase64: data.imageBase64, imageUrl: data.imageUrl };
        const raw = localStorage.getItem("aetheria_history_v2");
        const arr = raw ? JSON.parse(raw) : [];
        arr.unshift(item);
        localStorage.setItem("aetheria_history_v2", JSON.stringify(arr.slice(0, 20)));
        setHistory(arr.slice(0, 20));
      } catch {}
      try {
        startAmbient(data.analysis.vibe_check);
      } catch {}
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  async function onDownload() {
    if (!resultRef.current) return;
    try {
      const dataUrl = await toPng(resultRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#0A0A0A",
      });
      const link = document.createElement("a");
      link.download = "aetheria.png";
      link.href = dataUrl;
      link.click();
    } catch {
      setError("Failed to export image.");
    }
  }

  return (
    <div className="w-full">
      <Card className="border border-white/10 bg-white/5 text-white backdrop-blur-xl dark:bg-black/40">
        <CardHeader>
          <CardTitle className="font-serif text-3xl tracking-tight text-cyan-300">
            Aetheria v2
          </CardTitle>
          {provider && (
            <div className="mt-2 text-sm text-white/70">
              <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-300 ring-1 ring-cyan-500/30">
                Powered by {provider}{model ? ` — ${model}` : ""}
              </span>
            </div>
          )}
          <div className="mt-4">
            <SettingsModal />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write your dream or goal in a single, cinematic paragraph..."
            className="min-h-[160px] resize-y bg-white/10 text-white placeholder:text-white/50"
          />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="text-sm text-white/70">Art Style Preset</div>
              <select
                value={stylePreset}
                onChange={(e) => setStylePreset(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white"
              >
                <option value="">None</option>
                <option value="Cyberpunk neon, high contrast, rain-soaked city">Cyberpunk</option>
                <option value="Whimsical Ghibli, soft pastels, nature scenes">Ghibli</option>
                <option value="Oil painting, rich impasto, classical composition">Oil Painting</option>
                <option value="Surrealism, dream logic, floating forms">Surrealism</option>
                <option value="Minimalist sketch, monochrome lines, negative space">Minimalist Sketch</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 p-3 text-white">
                <input
                  type="checkbox"
                  checked={ambientOn}
                  onChange={(e) => {
                    setAmbientOn(e.target.checked);
                    if (!e.target.checked) {
                      if (ambientNodeRef.current) {
                        ambientNodeRef.current.stop();
                        ambientNodeRef.current.disconnect();
                        ambientNodeRef.current = null;
                      }
                    }
                  }}
                />
                <span className="text-sm">Ambient Soundtrack</span>
              </label>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={onSubmit}
              className="rounded-full bg-cyan-500/80 text-black hover:bg-cyan-400"
            >
              Visualize
            </Button>
            <Button
              variant="outline"
              onClick={onDownload}
              className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10"
            >
              Export PNG
            </Button>
          </div>
          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}
        </CardContent>
      </Card>

      <motion.div
        ref={resultRef}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-cyan-500/5 p-6 text-white backdrop-blur-xl"
      >
        {loading ? (
          <div className="flex w-full items-center justify-center py-16">
            <ParticleLoader active message={loaderMessage} />
          </div>
        ) : (
          <>
            {analysis && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="order-2 md:order-1">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                      <h3 className="font-serif text-xl text-violet-300">Psychology</h3>
                      <p className="mt-2 text-sm text-white/80">{analysis.psychology}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                      <h3 className="font-serif text-xl text-violet-300">Symbolism</h3>
                      <p className="mt-2 text-sm text-white/80">{analysis.symbolism}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                      <h3 className="font-serif text-xl text-violet-300">Art Style</h3>
                      <p className="mt-2 text-sm text-white/80">{analysis.art_style}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                      <h3 className="font-serif text-xl text-violet-300">Vibe Check</h3>
                      <p className="mt-2 text-sm text-white/80">{analysis.vibe_check}</p>
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                    {imageBase64 ? (
                      <motion.div
                        className="relative h-full w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                      >
                        <NextImage
                          src={`data:image/png;base64,${imageBase64}`}
                          alt="Aetheria Visual"
                          fill
                          sizes="100vw"
                          className="object-cover"
                          unoptimized
                          priority
                        />
                      </motion.div>
                    ) : imageUrl ? (
                      <motion.div
                        className="relative h-full w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                      >
                        <NextImage
                          src={imageUrl}
                          alt="Aetheria Visual"
                          fill
                          sizes="100vw"
                          className="object-cover"
                          unoptimized
                          priority
                        />
                      </motion.div>
                    ) : (
                      <div className="flex h-full items-center justify-center text-white/50">
                        No image
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </motion.div>
      <div className="mt-8">
        <h2 className="font-serif text-2xl text-white">Dream Gallery</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {history.map((h, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-black/40 p-2">
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-white/10 bg-black/20">
                {h.imageBase64 ? (
                  <NextImage
                    src={`data:image/png;base64,${h.imageBase64}`}
                    alt="History"
                    fill
                    sizes="50vw"
                    className="object-cover"
                    unoptimized
                    priority={idx < 4}
                  />
                ) : h.imageUrl ? (
                  <NextImage
                    src={h.imageUrl}
                    alt="History"
                    fill
                    sizes="50vw"
                    className="object-cover"
                    unoptimized
                    priority={idx < 4}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-white/50">No image</div>
                )}
              </div>
              <div className="mt-2 px-2 pb-2">
                <p className="line-clamp-2 text-xs text-white/70">{h.analysis?.vibe_check}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
