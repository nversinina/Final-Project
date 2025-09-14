const {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
} = require("@google/generative-ai");

const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash-exp",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
};


export const GenerateTopicsAIModel = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                { text: "Prepare for hurricane season : :As you are Local Disaster Preparedness and Response expert\n    - User wants to learn about the topic\n    - Generate 5-7 Topic titles for exploration (Short)\n    - Make sure it is related to description\n    - Output will be ARRAY of STRING in JASON FORMAT only\n    - Do not add any plain text in output," },
            ],
        },
        {
            role: "model",
            parts: [
                { text: "```json\n{\n  \"course_titles\": [\n    \"Before the Storm: Season Prep & Mindset\",\n    \"Watchful Waiting & When a Storm is Forecasted\",\n    \"Storm Watch: 48 Hours Out\",\n    \"Storm Warning: 24 Hours Out\",\n    \"During the Storm: Stay Safe & Alert\",\n    \"Immediate Aftermath: First 72 Hours\",\n    \"Recovery & Resilience: Long-Term Planning\"\n  ]\n}\n```\n" },
            ],
        },
    ],
});

export const GenerateCourseAIModel = model.startChat({
    generationConfig,
    history: [

    ],
});