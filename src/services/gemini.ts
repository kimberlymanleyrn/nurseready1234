const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateCarePlan = async (diagnosis: string, patientInfo: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a comprehensive nursing care plan for a patient with the following diagnosis: ${diagnosis}. 
    Patient Context: ${patientInfo}.
    Include:
    1. Nursing Diagnosis (NANDA-I)
    2. Expected Outcomes (NOC)
    3. Nursing Interventions (NIC) with Rationales
    4. Evaluation criteria.
    Format as clean Markdown.`,
  });
  return response.text;
};

export const generateDrugCard = async (medication: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a professional nursing drug card for: ${medication}.
    Include:
    - Classification
    - Mechanism of Action
    - Indications
    - Contraindications
    - Side Effects/Adverse Reactions
    - Nursing Considerations (Assessment, Implementation, Teaching)
    - High-alert status if applicable.
    Format as clean Markdown.`,
  });
  return response.text;
};

export const generateNCLEXQuestion = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate one NCLEX-style multiple-choice question about ${topic}. 
    Include:
    - The question stem
    - 4 options (A, B, C, D)
    - The correct answer
    - A detailed rationale for the correct answer and why others are incorrect.
    Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          correctAnswer: { type: Type.STRING },
          rationale: { type: Type.STRING }
        },
        required: ["question", "options", "correctAnswer", "rationale"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateScenario = async (specialty: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a clinical nursing scenario for a ${specialty} setting. 
    The scenario should present a patient situation, vital signs, and a critical change or decision point.
    Ask the user: "What is your priority nursing action?"
    Format as clean Markdown.`,
  });
  return response.text;
};

export const generateConceptMap = async (condition: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a structured concept map outline for: ${condition}.
    Include:
    - Pathophysiology
    - Risk Factors
    - Clinical Manifestations
    - Nursing Interventions
    - Potential Complications.
    Format as a structured Markdown list that can be easily read.`,
  });
  return response.text;
};

export const generateCareerAdvice = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Provide professional nursing career advice regarding: ${topic}. 
    Focus on resume tips, interview preparation, or specialty selection.
    Format as clean Markdown.`,
  });
  return response.text;
};
