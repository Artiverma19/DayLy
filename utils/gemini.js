import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const PER_REQUEST_TIMEOUT_MS = 15000;

let aiClient = null;

function getAiClient() {
    if (aiClient) return aiClient;
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (!apiKey) {
        throw new Error('Gemini API key missing. Set GEMINI_API_KEY or GOOGLE_API_KEY in your environment.');
    }
    aiClient = new GoogleGenAI({ apiKey });
    return aiClient;
}

// Prefer fast, available models and fall back automatically on transient/capacity errors (e.g. 503).
const DEFAULT_MODELS = [
    'gemini-3.5-flash-lite',
    'gemini-3.6-flash',
    'gemini-4-hydrogen',
    'gemini-flash-lite-latest',
    'gemini-3.1-flash-lite',
];

function getCandidateModels() {
    const configured = process.env.GEMINI_MODEL?.trim();
    return [...new Set(configured ? [configured, ...DEFAULT_MODELS] : DEFAULT_MODELS)];
}

/**
 * Generates text using Gemini with per-attempt timeouts and automatic fallback
 * across candidate models when a model is overloaded or stalls.
 */
export async function generateText(contents) {
    const models = getCandidateModels();
    let lastError = null;

    const ai = getAiClient();

    for (const model of models) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents,
                config: {
                    abortSignal: AbortSignal.timeout(PER_REQUEST_TIMEOUT_MS),
                },
            });
            const text = response?.text?.trim() || '';
            if (text) {
                return { text, model };
            }
            lastError = new Error(`Model ${model} returned an empty response.`);
        } catch (error) {
            lastError = error;
            const status = error?.status;
            console.warn(`Gemini model "${model}" failed (${status ?? 'unknown'}): ${error?.message || error}`);

            // Fail fast on auth/permission errors.
            if (status === 401 || status === 403) {
                throw error;
            }
        }
    }

    throw lastError || new Error('All Gemini models failed to generate a response.');
}
