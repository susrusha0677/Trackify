import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY || 'dummy-key';
const openai = new OpenAI({ apiKey });

export const analyzeResume = async (resumeText, jobDescription) => {
  try {
    // Return mock data for testing if real key is not provided
    if (apiKey === 'dummy-key' || apiKey === 'sk-your-openai-api-key') {
      console.log('🤖 Using mock AI response (dummy key detected)...');
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return {
        suggestions: [
          { type: 'add', text: 'Add your experience with React.js and modern frontend frameworks to better match the JD.' },
          { type: 'improve', text: 'Quantify the impact of your previous projects. Use metrics like "increased performance by 20%".' },
          { type: 'missing', text: 'The job requires experience with System Design. Consider adding a project that highlights this.' },
          { type: 'add', text: 'Include keywords related to Agile methodologies, as mentioned in the job description.' }
        ],
        matchScore: 78,
        keywords: ['React.js', 'System Design', 'Agile', 'Performance Optimization', 'CI/CD']
      };
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an expert resume coach and recruiter with 15+ years of experience. 
Analyze the resume against the job description and return a JSON object with exactly this structure:
{
  "suggestions": [
    { "type": "add", "text": "specific suggestion text" },
    { "type": "improve", "text": "specific suggestion text" },
    { "type": "missing", "text": "specific suggestion text" }
  ],
  "matchScore": 72,
  "keywords": ["keyword1", "keyword2"]
}

Rules:
- "type" must be one of: "add" (something to add), "improve" (something to enhance), "missing" (critical gap)
- Provide 5-8 specific, actionable suggestions
- matchScore should be 0-100 based on how well the resume matches
- keywords should list 5-10 important keywords from the JD missing from the resume
- Respond ONLY with valid JSON, no markdown, no explanation`,
        },
        {
          role: 'user',
          content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTION:\n${jobDescription}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content.trim();
    
    // Try to parse JSON, handle potential markdown wrapping
    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      // Try extracting JSON from markdown code block
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[1].trim());
      } else {
        throw new Error('Failed to parse AI response as JSON');
      }
    }

    return parsed;
  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
};
