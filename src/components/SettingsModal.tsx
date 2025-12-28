"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getUserSettings, saveUserSettings, UserSettings } from "@/lib/userSettings";

export default function SettingsModal() {
  const stored = typeof window !== "undefined" ? getUserSettings() : null;
  const [open, setOpen] = useState(false);
  const [apiKey, setApiKey] = useState(stored?.apiKey ?? "");
  const [baseURL, setBaseURL] = useState(stored?.baseURL ?? "");
  const [modelName, setModelName] = useState(stored?.modelName ?? "");
  const [imageProvider, setImageProvider] = useState<"openai" | "pollinations">(stored?.imageProvider ?? "openai");

  function onSave() {
    const s: UserSettings = {
      apiKey: apiKey.trim(),
      baseURL: baseURL.trim(),
      modelName: modelName.trim(),
      imageProvider,
    };
    saveUserSettings(s);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10">
          Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-black/60 text-white backdrop-blur-xl border-white/20">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/80">API Key</Label>
            <Input value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-..." className="bg-white/10 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-white/80">Base URL</Label>
            <Input value={baseURL} onChange={(e) => setBaseURL(e.target.value)} placeholder="https://api.deepseek.com/v1" className="bg-white/10 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-white/80">Model Name</Label>
            <Input value={modelName} onChange={(e) => setModelName(e.target.value)} placeholder="deepseek-chat / gpt-5 / ..." className="bg-white/10 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-white/80">Image Provider</Label>
            <Select value={imageProvider} onValueChange={(v) => setImageProvider(v === "pollinations" ? "pollinations" : "openai")}>
              <SelectTrigger className="bg-white/10 text-white">
                <SelectValue placeholder="openai" />
              </SelectTrigger>
              <SelectContent className="bg-black/80 text-white">
                <SelectItem value="openai">OpenAI (DALL·E 3)</SelectItem>
                <SelectItem value="pollinations">Pollinations (Free)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="pt-2">
            <Button onClick={onSave} className="rounded-full bg-cyan-500/80 text-black hover:bg-cyan-400">Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
