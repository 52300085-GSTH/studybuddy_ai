import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

// Define the response schema for structured output
const analysisSchema = {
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
          topic: { type: SchemaType.STRING, description: "The syllabus topic that is missing or lacking" },
          missingReason: { type: SchemaType.STRING, description: "Why it's considered a gap" },
          priority: { type: SchemaType.STRING, enum: ["High", "Medium", "Low"], description: "Urgency of studying this" },
        },
        required: ["topic", "missingReason", "priority"],
      },
    },
    coveredTopics: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          topic: { type: SchemaType.STRING, description: "The topic found in both" },
          sourceReference: { type: SchemaType.STRING, description: "Where in the material this is found (e.g. Slide 5)" },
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
          tasks: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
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
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
    },
  });

  const prompt = `
    You are an expert Educational Auditor. Your task is to compare the provided SYLLABUS with the STUDY MATERIALS (extracted text from slides/notes).
    
    SYLLABUS CONTENT:
    ${syllabus}
    
    STUDY MATERIALS CONTENT:
    ${materials}
    
    INSTRUCTIONS:
    1. Identify topics in the Syllabus that are NOT mentioned or only briefly touched upon in the Study Materials.
    2. Calculate a coverage percentage based on the number of key learning objectives from the Syllabus that are fully explained in the Materials.
    3. For missing items, provide a clear reason and set a priority level.
    4. Create a 7-day study timeline to bridge these gaps.
    5. STRICT RULE: Only use information from the provided Materials. Do not use your external knowledge to fill the gaps.
    
    Return the result in the specified JSON format.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    return JSON.parse(response.text());
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error("Failed to analyze knowledge gaps");
  }
}
