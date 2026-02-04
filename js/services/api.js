/**
 * services/api.js
 * Handles interactions with Cerebras and Gemini APIs.
 * Injects system prompts and handles provider failover.
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPTS } from '../config.js';

export const ApiService = {

    Cerebras: {
        connect: async (apiKey) => {
            try {
                // Use default for connection test
                const model = 'llama-3.3-70b';
                const response = await fetch('https://api.cerebras.ai/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`
                    },
                    body: JSON.stringify({
                        model: model,
                        messages: [{ role: 'user', content: 'Connection Test' }],
                        max_tokens: 5
                    })
                });

                if (!response.ok) {
                    throw new Error(`Cerebras API connection failed: ${response.statusText}`);
                }
                return true;
            } catch (error) {
                console.error('Cerebras connection error:', error);
                throw error;
            }
        },

        call: async (prompt, apiKey, context = 'chatbot', model = 'llama-3.3-70b') => {
            const systemInstruction = `${SYSTEM_PROMPTS.DEFAULT}\n\nTask Context: ${SYSTEM_PROMPTS.MODES[context] || ''}`;

            try {
                const response = await fetch('https://api.cerebras.ai/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`,
                        'User-Agent': 'Study-Buddy/2.0'
                    },
                    body: JSON.stringify({
                        model: model,
                        messages: [
                            { role: 'system', content: systemInstruction },
                            { role: 'user', content: prompt }
                        ],
                        temperature: 0.7,
                        max_tokens: 4000,
                        stream: false
                    })
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.error?.message || `Cerebras API error: ${response.statusText}`);
                }

                const data = await response.json();
                return data.choices[0].message.content;
            } catch (error) {
                console.error('Cerebras API call error:', error);
                throw error;
            }
        }
    },

    Gemini: {
        connect: async (apiKey) => {
            try {
                const testGenAI = new GoogleGenerativeAI(apiKey);
                const model = testGenAI.getGenerativeModel({ model: "gemini-1.5-flash" });
                await model.generateContent("Connection Test");
                return true;
            } catch (error) {
                console.error('Gemini connection error:', error);
                throw error;
            }
        },

        call: async (prompt, apiKey, context = 'chatbot') => {
            try {
                const genAI = new GoogleGenerativeAI(apiKey);
                const systemInstruction = `${SYSTEM_PROMPTS.DEFAULT}\n\nTask Context: ${SYSTEM_PROMPTS.MODES[context] || ''}`;

                // Gemini 1.5 Flash supports system instructions via systemInstruction param or prepended text
                const model = genAI.getGenerativeModel({
                    model: "gemini-1.5-flash",
                    systemInstruction: systemInstruction
                });

                const result = await model.generateContent(prompt);
                const response = await result.response;
                return response.text();
            } catch (error) {
                console.error('Gemini API call error:', error);
                throw error;
            }
        }
    }
};
