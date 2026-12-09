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
      contents: `Create one practical Indian ${mealType} recipe using these available ingredients: ${ingredients.trim()}.
Diet preference: ${dietPreference}. Respect this preference strictly. If there are not enough ingredients, suggest only a few common additions and clearly list them.
Make it suitable as a general, senior-friendly meal: simple steps, moderate seasoning, soft/easy-to-chew texture where appropriate. Do not give medical treatment claims or medication advice.
Return only a recipe matching the required JSON schema. Nutrition is an estimate, not a medical calculation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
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
          required: ["title", "subtitle", "portion", "calories", "protein", "carbs", "fat", "diet", "ingredients", "steps"]
        }
      }
    });
    const generated = JSON.parse(response.text);
    if (!generated.title || !Array.isArray(generated.ingredients) || !Array.isArray(generated.steps)) {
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
