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

// Deterministic handling for short ingredient lists before Gemini intent classification.
const FOOD_WORDS = new Set("bread egg eggs milk curd yogurt yoghurt paneer cheese butter ghee oil rice dal lentil lentils atta flour roti chapati paratha poori poha oats vermicelli semiya suji rava besan chickpea chickpeas chana rajma beans bean peas matar potato potatoes aloo tomato tomatoes onion onions garlic ginger spinach palak carrot carrots cabbage cauliflower gobi capsicum pepper cucumber beetroot pumpkin lauki bhindi okra brinjal baingan eggplant broccoli corn mushroom mushrooms chicken fish prawns shrimp meat mutton tofu soy soya nuts almonds cashews peanuts seeds fruit banana apple mango papaya guava orange lemon coconut dates raisins jaggery sugar salt cumin jeera mustard turmeric haldi chili chilli coriander dhania mint pudina curry leaves herbs spices water stock broth wheat millet ragi jowar bajra quinoa pasta noodles macaroni honey".split(/\s+/));
const INGREDIENT_CONNECTORS = new Set("and with plus n some a an the of my have got ive i available ingredients ingredient use using make cook cooking recipe meal for breakfast lunch dinner snack snacks beverage drink please fresh raw boiled cooked roasted grilled steamed chopped sliced slice slices diced cup cups tbsp teaspoon teaspoons tablespoon tablespoons tsp grams gram g kg ml litre liter pinch handful pieces piece small medium large little few".split(/\s+/));
const CLEARLY_UNRELATED = /\b(joke|jokes|math|mathematics|solve|equation|coding|code|programming|weather|capital of|who is|when was|explain|translate|news|football|cricket|movie|song|poem)\b/i;
function isLikelyIngredientList(value) {
  const words = value.toLowerCase().match(/[a-z]+|\d+(?:\.\d+)?/g) || [];
  if (!words.length || words.length > 18 || CLEARLY_UNRELATED.test(value)) return false;
  return words.some(word => FOOD_WORDS.has(word)) && words.every(word => FOOD_WORDS.has(word) || INGREDIENT_CONNECTORS.has(word) || /^\d+(?:\.\d+)?$/.test(word));
}
function isExplicitFoodRequest(value) {
  if (CLEARLY_UNRELATED.test(value)) return false;
  const words = value.toLowerCase().match(/[a-z]+/g) || [];
  return words.some(word => FOOD_WORDS.has(word)) && /\b(i have|ive got|i got|available|ingredients|what can i make|what should i cook|what can i cook|can i make|how to make|how can i cook|what about|make .* with|cook .* with|recipe with|suggest|recommend)\b/i.test(value);
}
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
      contents: `${isLikelyIngredientList(ingredients) || isExplicitFoodRequest(ingredients) ? "The input has already been identified as a food/ingredient request. You MUST set intent to recipe and generate a recipe from the listed foods. Do not return intent other." : "Classify the message. If it is clearly about ingredients, food, cooking, meals, or a recipe, set intent recipe and generate a recipe. If it is clearly unrelated (such as jokes, maths, coding, or general knowledge), set intent other."} A short list of edible foods is always a recipe request, even with no verb or question. User message: ${ingredients.trim()}\nMeal type: ${mealType}. Use the named ingredients as the main ingredients; if only a few are supplied, add a small number of common pantry ingredients and clearly list them. Diet preference: ${dietPreference}. Respect this preference strictly. Make the meal practical and senior-friendly: simple steps, moderate seasoning, and soft/easy-to-chew texture where appropriate. Do not give medical treatment claims or medication advice. Return JSON matching the schema. Nutrition is an estimate, not a medical calculation.`,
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
    if (generated.intent === "other" && !isLikelyIngredientList(ingredients) && !isExplicitFoodRequest(ingredients)) {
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
