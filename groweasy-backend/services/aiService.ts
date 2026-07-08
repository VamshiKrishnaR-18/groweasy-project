import { GoogleGenAI, Type, type Schema } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

// Define the exact schema requested by the assignment
const crmRecordSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        created_at: { type: Type.STRING, description: "Lead creation date. Must be convertible using new Date()." },
        name: { type: Type.STRING, description: "Lead name" },
        email: { type: Type.STRING, description: "Primary email. If multiple, use first." },
        country_code: { type: Type.STRING, description: "Country code (e.g., +91)" },
        mobile_without_country_code: { type: Type.STRING, description: "Mobile number. If multiple, use first." },
        company: { type: Type.STRING, description: "Company name" },
        city: { type: Type.STRING, description: "City" },
        state: { type: Type.STRING, description: "State" },
        country: { type: Type.STRING, description: "Country" },
        lead_owner: { type: Type.STRING, description: "Lead owner email or name" },
        crm_status: { 
            type: Type.STRING, 
            description: "Must be exactly one of: GOOD_LEAD_FOLLOW_UP, DID_NOT_CONNECT, BAD_LEAD, SALE_DONE" 
        },
        crm_note: { type: Type.STRING, description: "Remarks, follow-ups, extra emails, or extra phone numbers." },
        data_source: { 
            type: Type.STRING, 
            description: "Must be exactly one of: leads_on_demand, meridian_tower, eden_park, varah_swamy, sarjapur_plots. Leave blank if unsure." 
        },
        possession_time: { type: Type.STRING, description: "Property possession time" },
        description: { type: Type.STRING, description: "Additional description" }
    },
};

const batchSchema: Schema = {
    type: Type.ARRAY,
    items: crmRecordSchema,
    description: "An array of formatted CRM records extracted from the raw CSV data."
};

const SYSTEM_INSTRUCTION = `
You are an expert data migration assistant. Your job is to extract lead information from messy, unstructured CSV data and map it to a strict CRM format.
Rules:
1. Extract as many matching fields as possible.
2. If multiple email addresses or phone numbers exist for a lead, put the first one in the primary field and append the rest into 'crm_note'.
3. Ensure 'created_at' is a valid date string.
4. If a record does NOT have an email AND does NOT have a mobile number, IGNORE IT entirely (do not include it in the output array).
5. 'crm_status' must STRICTLY be one of: GOOD_LEAD_FOLLOW_UP, DID_NOT_CONNECT, BAD_LEAD, SALE_DONE. You must intelligently infer the correct status from the raw data (e.g., 'wants demo' = GOOD_LEAD_FOLLOW_UP, 'not interested' = BAD_LEAD).
`;

export async function processBatchWithAI(rawRecords: any[]) {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: JSON.stringify(rawRecords),
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                responseMimeType: "application/json",
                responseSchema: batchSchema,
                temperature: 0.1, // Keep it low for deterministic data extraction
            }
        });

        if (response.text) {
            return JSON.parse(response.text);
        }
        return [];
    } catch (error) {
        console.error("AI Processing Error:", error);
        throw new Error("Failed to process batch with AI.");
    }
}