import { GoogleGenAI } from "@google/genai";
import type { Match } from '../types';

// Initialize the Google Gemini AI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMatchSummary = async (match: Match): Promise<string> => {
  const { homeTeam, awayTeam, homeScore, awayScore, status } = match;

  const prompt = `Provide a brief, engaging summary for a soccer match.
  Match Details:
  - Home Team: ${homeTeam.name}
  - Away Team: ${awayTeam.name}
  - Final Score: ${homeTeam.name} ${homeScore} - ${awayScore} ${awayTeam.name}
  - Status: ${status}

  Generate a summary of the match, highlighting key moments or the overall narrative. If the match is not finished, speculate on what might happen. The summary should be in a journalistic style. Use markdown for emphasis, like **bolding** key player names or scores.`;

  try {
    // Generate content using the Gemini Flash model for a basic text task.
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    // Extract the generated text directly from the response object.
    return response.text;
  } catch (error) {
    console.error("Error generating match summary:", error);
    return "Could not generate a summary for this match at the moment.";
  }
};
