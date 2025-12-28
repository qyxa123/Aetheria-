"use server";
import OpenAI from "openai";
export type UserSettings = {
  apiKey: string;
  baseURL: string;
  modelName: string;
  imageProvider?: "openai" | "pollinations";
};

export type AnalysisResult = {
  psychology: string;
  symbolism: string;
  art_style: string;
  vibe_check: string;
  dalle_prompt: string;
};

export type GenerationResult = {
  analysis: AnalysisResult;
  imageBase64: string | null;
  imageUrl?: string | null;
  imageError?: string;
  provider?: string;
  model?: string;
};

function getClientFromSettings(s: UserSettings) {
  const baseURL = String(s.baseURL || "https://api.deepseek.com/v1").replace(/\)+$/, "");
  const apiKey = s.apiKey;
  return new OpenAI({ apiKey, baseURL });
}

export async function analyzeAndGenerate(inputText: string, settings?: UserSettings, artPreset?: string): Promise<GenerationResult> {
  console.log("DEBUG: Action Started");

  try {
    const s: UserSettings = {
      apiKey: settings?.apiKey || "",
      baseURL: settings?.baseURL || "",
      modelName: settings?.modelName || "gpt-5",
      imageProvider: settings?.imageProvider || "openai",
    };
    if (!s.apiKey) {
      throw new Error("Missing API Key in Settings");
    }
    const client = getClientFromSettings(s);
    const model = s.modelName || "gpt-5";
    const systemPrompt =
      "你是精通中英文的梦境心理分析师、象征学家与生成式艺术提示工程师。请严格输出 JSON 对象，字段为 psychology、symbolism、art_style、vibe_check、dalle_prompt。" +
      "风格需要包含镜头、构图与艺术方向；vibe_check 精炼表达情绪氛围。只输出 JSON，不要额外文本。\n" +
      "You are a bilingual expert dream psychoanalyst, symbolist, and generative art prompt engineer. " +
      "Return ONLY a valid JSON object with keys: psychology, symbolism, art_style, vibe_check, dalle_prompt. " +
      "Art style should suggest camera, lens, composition, and genre; vibe_check must be concise. Output JSON only." +
      (artPreset ? `\nStyle preference: ${artPreset}.` : "");

    let jsonText: string | undefined;
    try {
      const r = await client.responses.create({
        model,
        input: [
          { role: "system", content: [{ type: "input_text", text: systemPrompt }] },
          { role: "user", content: [{ type: "input_text", text: inputText }] },
        ],
      });
      jsonText = (r as { output_text?: string }).output_text;
    } catch {
      const c = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: inputText },
        ],
        temperature: 0,
      });
      jsonText = c.choices?.[0]?.message?.content ?? "";
    }

    let analysis: AnalysisResult;
    try {
      analysis = JSON.parse(jsonText as string) as AnalysisResult;
    } catch {
      analysis = {
        psychology: "Unable to parse analysis.",
        symbolism: "N/A",
        art_style: "N/A",
        vibe_check: "N/A",
        dalle_prompt:
          "A contemplative abstract visualization of aspirations in electric cyan and violet glow, cinematic, square composition.",
      };
    }

    let imageBase64: string | null = null;
    let imageUrl: string | null = null;
    let imageError: string | undefined;

    const imageProvider = String(s.imageProvider || "openai").toLowerCase();
    if (imageProvider === "pollinations") {
      try {
        const prompt = encodeURIComponent(analysis.dalle_prompt);
        imageUrl = `https://image.pollinations.ai/prompt/${prompt}?size=1024`;
      } catch (err) {
        imageError = err instanceof Error ? err.message : "Pollinations image failed";
      }
    } else {
      try {
        const imageClient = new OpenAI({
          apiKey: settings?.apiKey || s.apiKey,
          baseURL: "https://api.openai.com/v1",
        });
        const img = await imageClient.images.generate({
          model: "dall-e-3",
          prompt: analysis.dalle_prompt,
          n: 1,
          size: "1024x1024",
          response_format: "b64_json",
          style: "vivid",
        });
        imageBase64 = img.data?.[0]?.b64_json ?? null;
      } catch (err) {
        imageError =
          err instanceof Error ? err.message : "Image generation failed";
        if (!imageBase64) {
          try {
            const prompt = encodeURIComponent(analysis.dalle_prompt);
            imageUrl = `https://image.pollinations.ai/prompt/${prompt}?size=1024`;
          } catch {}
        }
      }
    }

    return {
      analysis,
      imageBase64,
      imageUrl,
      imageError,
      provider: "Custom",
      model,
    };
  } catch (error) {
    return {
      analysis: {
        psychology: "Analysis failed.",
        symbolism: "N/A",
        art_style: "N/A",
        vibe_check: "N/A",
        dalle_prompt:
          "A serene yet mysterious vision in deep charcoal with violet glow and electric cyan.",
      },
      imageBase64: null,
      imageUrl: null,
      imageError:
        error instanceof Error ? error.message : "Unknown error",
      provider: "Custom",
      model: settings?.modelName || "unknown",
    };
  }
}
