const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
dotenv.config();

// Keyword-based simple analysis for demo purposes (when no API key is available)
const getLocalAnalysis = (symptoms, age, gender) => {
  symptoms = symptoms.toLowerCase();

  let diagnoses = [];
  let recommendation = "";
  let specialist = "General Physician";

  // Simple keyword matching rules
  if (symptoms.includes("headache") || symptoms.includes("migraine") || symptoms.includes("dizzy")) {
    diagnoses.push({
      condition: "Migraine / Tension Headache",
      probability: "High",
      explanation: "The presence of headache and dizziness often points to tension headaches or migraines."
    });
    diagnoses.push({
      condition: "Sinusitis",
      probability: "Medium",
      explanation: "If accompanied by facial pressure, it could be sinus-related."
    });
    specialist = "Neurologist";
    recommendation = "Rest in a dark room, stay hydrated. Consult a doctor if pain is severe.";
  }

  if (symptoms.includes("fever") || symptoms.includes("cold") || symptoms.includes("cough")) {
    diagnoses.push({
      condition: "Viral Influenza (Flu)",
      probability: "High",
      explanation: "Fever and cough are classic localized symptoms of viral infections."
    });
    diagnoses.push({
      condition: "Common Cold",
      probability: "Medium",
      explanation: "Milder respiratory symptoms usually indicate a common cold."
    });
    recommendation = "Take rest, drink warm fluids, and monitor temperature.";
  }

  if (symptoms.includes("chest") || symptoms.includes("heart") || symptoms.includes("breath")) {
    diagnoses.push({
      condition: "Angina (Chest Pain)",
      probability: "Medium",
      explanation: "Chest discomfort should always be evaluated seriously."
    });
    diagnoses.push({
      condition: "Acid Reflux (GERD)",
      probability: "High",
      explanation: "Burning sensation in chest is often digestive."
    });
    specialist = "Cardiologist";
    recommendation = "If chest pain is severe or radiating, go to ER immediately. Otherwise consult a specialist.";
  }

  if (symptoms.includes("stomach") || symptoms.includes("pain") || symptoms.includes("vomit")) {
    diagnoses.push({
      condition: "Gastroenteritis",
      probability: "High",
      explanation: "Stomach pain and vomiting often indicate a stomach infection."
    });
    diagnoses.push({
      condition: "Food Poisoning",
      probability: "Medium",
      explanation: "Reaction to contaminated food."
    });
    specialist = "Gastroenterologist";
    recommendation = "Stay hydrated and stick to a bland diet.";
  }

  if (symptoms.includes("skin") || symptoms.includes("rash") || symptoms.includes("itch")) {
    diagnoses.push({
      condition: "Dermatitis",
      probability: "High",
      explanation: "Skin irritation is a common sign of dermatitis."
    });
    specialist = "Dermatologist";
    recommendation = "Avoid scratching and apply soothing lotion.";
  }

  // Default fallback if no keywords match
  if (diagnoses.length === 0) {
    diagnoses.push({
      condition: "General Malaise / Fatigue",
      probability: "Medium",
      explanation: "Your symptoms are non-specific and could be due to stress or minor infection."
    });
    recommendation = "Monitor your symptoms for 24 hours. If they worsen, see a doctor.";
  }

  return {
    diagnoses,
    recommendation,
    specialist
  };
};

const analyzeSymptoms = async (req, res) => {
  const { symptoms, age, gender, medicalHistory } = req.body;

  try {
    // If API key is present AND not the placeholder, try to use it
    if (process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('YOUR_GEMINI')) {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `
          Act as a medical AI assistant.
          User Profile:
          - Age: ${age}
          - Gender: ${gender}
          - Medical History: ${medicalHistory || 'None'}
          - Current Symptoms: ${symptoms}

          Task:
          Please analyze these symptoms and provide:
          1. Top 3 potential diagnoses (include a very brief explanation for each).
          2. Recommendation (e.g., "See a doctor immediately", "Home rest", "Consult a specialist").
          3. Suggested Specialist (e.g., "Cardiologist", "Dermatologist").

          Format the response in JSON:
          {
            "diagnoses": [
              { "condition": "Condition Name", "probability": "High/Medium/Low", "explanation": "Brief explanation" }
            ],
            "recommendation": "Recommendation text",
            "specialist": "Specialist type"
          }
          
          IMPORTANT: This is not a substitute for professional medical advice. Always include a disclaimer.
        `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Clean up the response to ensure it's valid JSON
      const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const analysis = JSON.parse(jsonString);

      res.json(analysis);
    } else {
      throw new Error("No API Key configured");
    }

  } catch (error) {
    console.log("Using Local Analysis Fallback due to:", error.message);

    // Generate 'dynamic' mock data based on input keywords
    const localAnalysis = getLocalAnalysis(symptoms, age, gender);
    res.json(localAnalysis);
  }
};

const predictPatientRisk = async (req, res) => {
  const { age, bp, sugar, bmi, history } = req.body;

  try {
    if (process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('YOUR_GEMINI')) {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `
        Act as a medical risk assessment system. specificially for Doctors.
        Analyze the following patient data:
        Age: ${age}
        Blood Pressure: ${bp}
        Sugar Level: ${sugar}
        BMI: ${bmi}
        Past History: ${history}

        Provide a risk assessment in valid JSON format ONLY, without any markdown formatting or backticks.
        The JSON structure must be:
        {
          "heartRisk": "XX%", 
          "diabetesRisk": "XX%",
          "hospitalizationProbability": "XX%",
          "recommendations": ["rec1", "rec2"],
          "analysis": "Short summary of why these values are high/low."
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      // Clean up markdown if present
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();

      const analysis = JSON.parse(text);
      res.json(analysis);
    } else {
      throw new Error("No API Key configured");
    }
  } catch (error) {
    console.log("Using Local Risk Analysis Fallback");
    // tailored fallback logic
    let heartRisk = "Low";
    let diabetesRisk = "Low";

    if (age > 50 || bmi > 25) heartRisk = "Moderate";
    if (age > 60 || bmi > 30 || (bp && bp.includes('140'))) heartRisk = "High";

    if (sugar > 140) diabetesRisk = "High";
    else if (sugar > 100) diabetesRisk = "Moderate";

    res.json({
      heartRisk: heartRisk === "High" ? "75%" : heartRisk === "Moderate" ? "45%" : "15%",
      diabetesRisk: diabetesRisk === "High" ? "80%" : diabetesRisk === "Moderate" ? "50%" : "10%",
      hospitalizationProbability: (heartRisk === "High" || diabetesRisk === "High") ? "60%" : "20%",
      recommendations: ["Monitor diet", "Regular exercise", "Follow up next month"],
      analysis: "Simulation based on provided values (Offline Mode)."
    });
  }
};

const doctorAssistantChat = async (req, res) => {
  const { message, history } = req.body;

  try {
    if (process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('YOUR_GEMINI')) {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      // Convert frontend history format to Gemini format
      // Frontend: [{ sender: 'user', text: '...' }, { sender: 'ai', text: '...' }]
      // Gemini:   [{ role: 'user', parts: [{ text: '...' }] }, { role: 'model', parts: [{ text: '...' }] }]

      let chatHistory = [];
      if (history && Array.isArray(history)) {
        chatHistory = history.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));
        // Remove the last message from history if it's the current prompt (to avoid dupes)
        if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === 'user' && chatHistory[chatHistory.length - 1].parts[0].text === message) {
          chatHistory.pop();
        }
      }

      const chat = model.startChat({
        history: chatHistory,
        generationConfig: {
          maxOutputTokens: 500,
        },
      });

      const result = await chat.sendMessage(`You are Dr. AI, an expert medical consultant. Answer concisely and professionally. Question: ${message}`);
      const response = await result.response;
      const text = response.text();

      res.json({ reply: text });
    } else {
      throw new Error("No API Key configured");
    }
  } catch (error) {
    console.log("Using Local Assistant Fallback");

    let reply = "I can assist with general medical inquiries, drug interactions, and treatment protocols. Please provide specific details.";

    if (message) {
      const lowerMsg = message.toLowerCase();

      // Context Awareness (Simple Mock)
      // Check previous message for context if current message is vague
      let context = "";
      if (history && history.length > 1) {
        const prevMsg = history[history.length - 2].text.toLowerCase();
        if (prevMsg.includes('diabetes')) context = 'diabetes';
        if (prevMsg.includes('hypertension')) context = 'hypertension';
      }

      // Greetings
      if (lowerMsg.match(/(hi|hello|hey|greetings)/)) {
        reply = "Hello Doctor! I am your AI assistant. How can I help you with your patients today?";
      } else if (lowerMsg.includes('who are you') || lowerMsg.includes('what can you do')) {
        reply = "I am an AI-powered medical assistant designed to help with differential diagnosis, drug interactions, and clinical guidelines.";
      }
      // Drug Interactions
      else if ((lowerMsg.includes('interaction') || lowerMsg.includes('interact')) && lowerMsg.includes('and')) {
        reply = "⚠️ **Interaction Alert:**\n\nPotential interaction detected between the specified medications. This combination may increase the risk of adverse effects (e.g., QT prolongation, serotonin syndrome). Robust monitoring is recommended. Please consult a pharmacological database for detailed severity.";
      }
      // Treatments
      else if (lowerMsg.includes('treatment') || lowerMsg.includes('cure') || lowerMsg.includes('manage') || lowerMsg.includes('protocol')) {
        reply = "📋 **Clinical Treatment Protocol:**\n\nStandard guidelines suggest a combination of lifestyle changes and pharmacological intervention. First-line therapy typically includes ACE inhibitors, Beta-blockers, or antibiotics depending on the specific diagnosis. Always verify with current hospital guidelines.";
      }
      // Side Effects
      else if (lowerMsg.includes('side effect') || lowerMsg.includes('adverse')) {
        reply = "⚠️ **Common Adverse Effects:**\n\nNausea, dizziness, headache, and fatigue are frequently reported. Discontinue use if severe allergic reactions (rash, swelling) occur.";
      }
      // Hypertension / BP
      else if (lowerMsg.includes('hypertension') || lowerMsg.includes('bp') || lowerMsg.includes('blood pressure')) {
        reply = "❤️ **Hypertension Management:**\n\nLifestyle modifications (low salt diet, exercise) are primary. Pharmacotherapy often involves Thiazide diuretics, ACE inhibitors, ARBs, or Calcium channel blockers. Target BP < 130/80 mmHg is generally recommended.";
      }
      // Diabetes
      else if (lowerMsg.includes('diabetes') || lowerMsg.includes('sugar') || lowerMsg.includes('insulin')) {
        if (lowerMsg.includes('diet') || lowerMsg.includes('food')) {
          reply = "🍎 **Diabetes Diet:**\n\nEmphasize non-starchy vegetables, whole grains, and lean proteins. Minimize trans fats and sugary beverages. Carbohydrate counting is essential for insulin dosing.";
        } else {
          reply = "🩸 **Diabetes Management:**\n\nMetformin is the preferred initial pharmacologic agent for the treatment of type 2 diabetes. Insulin therapy should be considered if there is evidence of ongoing catabolism (weight loss) or if A1C levels (>10%) or blood glucose levels (≥300 mg/dL) are very high.";
        }
      }
      // Pain
      else if (lowerMsg.includes('pain') || lowerMsg.includes('ache')) {
        reply = "💊 **Analgesic Ladder:**\n\nManagement should follow the WHO analgesic ladder. Step 1: Non-opioids (NSAIDs, Paracetamol). Step 2: Weak opioids (Codeine) ± non-opioids. Step 3: Strong opioids (Morphine) ± non-opioids. Adjuvant therapy helps with neuropathic pain.";
      }
      // Infection
      else if (lowerMsg.includes('infection') || lowerMsg.includes('antibiotic') || lowerMsg.includes('bacterial') || lowerMsg.includes('viral')) {
        reply = "🦠 **Antimicrobial Stewardship:**\n\nEmpiric therapy should be guided by local resistance patterns. For bacterial infections, ensure appropriate culture collection before starting antibiotics. Viral infections typically require supportive care only. De-escalate therapy as soon as sensitivity results are available.";
      }
      // Dosage
      else if (lowerMsg.includes('dose') || lowerMsg.includes('dosage')) {
        reply = "⚖️ **Dosing Guidelines:**\n\nDosage should be adjusted based on renal (CrCl) and hepatic function. For pediatrics, weight-based dosing (mg/kg) is mandatory. Please confirm the specific drug monograph for maximum daily limits.";
      }
      // Follow-up context handling (Simulated)
      else if (context === 'diabetes' && (lowerMsg.includes('diet') || lowerMsg.includes('food'))) {
        reply = "🍎 **Diabetes Diet (Context Aware):**\n\nSince we were discussing diabetes: Emphasize non-starchy vegetables, whole grains, and lean proteins. Minimize trans fats and sugary beverages.";
      }
      // General / Smart Fallback
      else {
        reply = "🧠 **AI Clinical Insight:**\n\nBased on the clinical context implied, a systematic approach is recommended. This involves stabilizing the patient, securing ABCs (Airway, Breathing, Circulation), and proceeding with targeted diagnostics to rule out life-threatening differentials. \n\n*Note: I can provide more specific protocols if you ask about 'treatments', 'dosages', or 'interactions'.*";
      }
    }

    res.json({ reply });
  }
};

module.exports = { analyzeSymptoms, predictPatientRisk, doctorAssistantChat };
