import { GoogleGenerativeAI, SchemaType, Schema } from "@google/generative-ai"; // Thêm Schema vào đây

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

// Cách sửa 1: Thêm ": Schema" để ép kiểu toàn bộ object này tuân thủ đúng chuẩn của thư viện
const analysisSchema: Schema = {
  description: "Knowledge gap analysis between syllabus and materials",
  type: SchemaType.OBJECT,
  properties: {
    coveragePercentage: {
      type: SchemaType.NUMBER,
      description: "Overall percentage of syllabus covered by the materials (0-100)",
    },
    summary: {
      type: SchemaType.STRING,
      description: "A brief summary of the alignment",
    },
    gaps: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          topic: { type: SchemaType.STRING, description: "The syllabus topic that is missing" },
          missingReason: { type: SchemaType.STRING, description: "Why it's considered a gap" },
          priority: { type: SchemaType.STRING, description: "Urgency level" },
        },
        required: ["topic", "missingReason", "priority"],
      },
    },
    coveredTopics: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          topic: { type: SchemaType.STRING },
          sourceReference: { type: SchemaType.STRING },
        },
        required: ["topic", "sourceReference"],
      },
    },
    suggestedTimeline: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          day: { type: SchemaType.NUMBER },
          tasks: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING }
          },
        },
        required: ["day", "tasks"],
      },
    }
  },
  required: ["coveragePercentage", "summary", "gaps", "coveredTopics", "suggestedTimeline"],
};

export async function analyzeKnowledgeGaps(syllabus: string, materials: string) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = "Compare the syllabus and materials..."; // Giữ nguyên prompt của bạn

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    return JSON.parse(result.response.text());
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error("Failed to analyze knowledge gaps");
  }
}