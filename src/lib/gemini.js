export async function getAIInsight(apiKey, dashboardData) {
  if (!apiKey) return "Please configure your Gemini API Key to get smart insights.";

  const prompt = `
    You are a restaurant manager assistant. Based on this data: ${JSON.stringify(dashboardData)}
    Provide 3 short, actionable insights for the staff in Vietnamese.
    Keep it friendly and professional.
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Error connecting to AI. Please check your API key.";
  }
}
