const { GoogleGenAI } = require("@google/genai");
const dotenv = require("dotenv");

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error("❌ GEMINI_API_KEY is not set in environment variables");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

/**
 * Generate a short, hashtag-rich caption for an image
 * @param {string} base64ImageFile - Base64-encoded image string
 * @returns {Promise<string>} Caption text
 */
async function generateCaption(base64ImageFile) {
  try {
    const contents = [
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64ImageFile,
        },
      },
      { text: "Caption this image." },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents,
      config: {
        systemInstruction: `
          You are an expert in generating captions for images.
          Output a single short caption.
          Use relevant hashtags and emojis.
          Caption should feel like a post, not a comment.
        `,
      },
    });

    return response.text;
  } catch (err) {
    console.error("❌ Error generating caption:", err.message);
    throw new Error("Failed to generate caption. Please try again later.");
  }
}

module.exports = generateCaption;
