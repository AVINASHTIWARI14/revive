import "dotenv/config";
import express from "express";
import { GoogleGenAI } from "@google/genai";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { all } from "./db.js";

const app = express();
const port = Number(process.env.PORT || 4000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));

app.post("/api/recipes/from-ingredients", async (req, res) => {
  try {
    const { ingredients, mealType, dietPreference = "all" } = req.body || {};
    if (typeof ingredients !== "string" || !ingredients.trim()) {
      return res.status(400).json({ error: "Please enter the ingredients you have." });
    }
    if (!["breakfast", "lunch", "dinner", "snacks", "beverage"].includes(mealType)) {
      return res.status(400).json({ error: "Invalid meal type." });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "Gemini API key is missing. Add GEMINI_API_KEY to your local .env file and restart the server." });
    }
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `First classify the user's message. A bare list or short phrase of food items/ingredients MUST be classified as intent "recipe", even if it has no verb, no question, or only two items (for example "bread and eggs", "potato onion", "rice, dal", "paneer"). If the message names one or more edible ingredients or foods that could be cooked into a meal, set intent to "recipe" and create one practical Indian ${mealType} recipe using those items as the available ingredients. Do not reject an ingredient list because it is short or lacks context. Classify as intent "other" only when the message is clearly unrelated to food or cooking (for example "tell me a joke", a maths problem, coding help, or general knowledge question).
Diet preference: ${dietPreference}. Respect this preference strictly. If there are not enough ingredients, suggest only a few common additions and clearly list them.
For recipes, make the meal suitable as a general, senior-friendly option: simple steps, moderate seasoning, soft/easy-to-chew texture where appropriate. Do not give medical treatment claims or medication advice.
Return JSON matching the schema. Nutrition is an estimate, not a medical calculation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            intent: { type: "STRING", enum: ["recipe", "other"] },
            title: { type: "STRING" },
            subtitle: { type: "STRING" },
            portion: { type: "STRING" },
            calories: { type: "INTEGER" },
            protein: { type: "NUMBER" },
            carbs: { type: "NUMBER" },
            fat: { type: "NUMBER" },
            diet: { type: "STRING", enum: ["veg", "egg", "nonveg"] },
            ingredients: { type: "ARRAY", items: { type: "STRING" } },
            steps: { type: "ARRAY", items: { type: "STRING" } }
          },
          required: ["intent"]
        }
      }
    });
    const generated = JSON.parse(response.text);
    if (generated.intent === "other") {
      return res.json({ message: "What are we cooking today? Tell me what ingredients you have, and I’ll help you make something delicious." });
    }
    if (generated.intent !== "recipe" || !generated.title || !Array.isArray(generated.ingredients) || !Array.isArray(generated.steps)) {
      throw new Error("Gemini returned an incomplete recipe.");
    }
    const recipe = {
      id: "ai-" + mealType + "-" + Date.now(),
      title: generated.title,
      subtitle: generated.subtitle || "AI-generated meal",
      portion: generated.portion || "1 serving",
      calories: Number(generated.calories) || 0,
      protein: Number(generated.protein) || 0,
      carbs: Number(generated.carbs) || 0,
      fat: Number(generated.fat) || 0,
      diet: generated.diet || "veg",
      image: "",
      recipe: { ingredients: generated.ingredients, steps: generated.steps }
    };
    res.json({ recipe });
  } catch (error) {
    console.error("Gemini recipe generation failed:", error);
    res.status(502).json({ error: "Recipe generation failed. Check your API key or try again." });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "REVIVE", database: "connected" });
});

app.get("/api/feed", (_req, res) => {
  const items = all(
    "SELECT id, title, body, category, created_at AS createdAt FROM feed_items ORDER BY created_at DESC"
  );
  res.json({ items });
});

app.get("/api/dashboard", (_req, res) => {
  const metrics = all(
    "SELECT label, value, unit, recorded_at AS recordedAt FROM dashboard_metrics ORDER BY recorded_at DESC"
  );
  res.json({ metrics });
});

if (process.env.NODE_ENV === "production") {
  const distPath = path.resolve(__dirname, "../dist");
  app.use(express.static(distPath));
  app.get("*", (_req, res) => res.sendFile(path.join(distPath, "index.html")));
}

app.listen(port, () => {
  console.log(`REVIVE API running at http://localhost:${port}`);
});
