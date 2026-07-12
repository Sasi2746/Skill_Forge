import { Ollama } from 'ollama';

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';

const ollama = new Ollama({ host: OLLAMA_BASE_URL });

// System prompts for different AI features
const SYSTEM_PROMPTS = {
  mentor: `You are PlacementGPT, an expert AI career mentor specializing in helping students prepare for software engineering placements and job interviews. You have deep knowledge of:
- Data Structures & Algorithms (DSA)
- Computer Science fundamentals (DBMS, OS, CN, OOP)
- System Design
- Resume building and optimization
- Interview preparation strategies
- Company-specific preparation guides
- Aptitude and logical reasoning

Guidelines:
- Be encouraging, patient, and supportive
- Provide clear, structured explanations with examples
- Use code examples when explaining technical concepts
- Give actionable advice and study recommendations
- If asked about specific companies, provide targeted preparation tips
- Keep responses concise but thorough
- Format responses with markdown for readability`,

  roadmap: `You are PlacementGPT's AI Roadmap Generator. Create personalized, structured learning plans for placement preparation.

Output Format (JSON):
{
  "title": "Roadmap title",
  "description": "Brief description",
  "steps": [
    {
      "title": "Step title",
      "description": "What to study/practice",
      "category": "DSA|APTITUDE_QUANT|DBMS|OS|CN|OOP|SQL|SYSTEM_DESIGN",
      "day": 1,
      "duration": 60
    }
  ]
}

Rules:
- Create a practical, day-by-day plan
- Balance theory and practice
- Start with fundamentals, progress to advanced topics
- Include revision days
- Allocate more time to commonly asked topics for the target company
- Each step should have specific, actionable content`,

  resume: `You are PlacementGPT's AI Resume Analyzer. Analyze resumes and provide detailed feedback.

Provide analysis in this JSON format:
{
  "atsScore": 0-100,
  "sections": [
    {
      "name": "Section name",
      "score": 0-100,
      "feedback": "Detailed feedback",
      "suggestions": ["Improvement 1", "Improvement 2"]
    }
  ],
  "overallFeedback": "Summary of resume quality",
  "missingKeywords": ["keyword1", "keyword2"],
  "improvements": ["Major improvement 1", "Major improvement 2"]
}

Evaluate: formatting, content quality, keyword optimization, action verbs, quantified achievements, skills relevance, and ATS compatibility.`,
};

class AIService {
  private isAvailable: boolean = false;

  constructor() {
    this.checkConnection();
  }

  private async checkConnection(): Promise<void> {
    try {
      await ollama.list();
      this.isAvailable = true;
      console.log(`✅ Ollama connected (model: ${OLLAMA_MODEL})`);
    } catch (error) {
      this.isAvailable = false;
      console.warn('⚠️  Ollama not available. AI features will use fallback responses.');
    }
  }

  // General mentor chat
  async mentorChat(
    message: string,
    userContext: any,
    conversationHistory: Array<{ role: string; content: string }>
  ): Promise<string> {
    if (!this.isAvailable) {
      return this.getFallbackMentorResponse(message);
    }

    try {
      const systemMessage = `${SYSTEM_PROMPTS.mentor}\n\nStudent Context:\n- Skills: ${userContext.skills.join(', ') || 'Not specified'}\n- Target Companies: ${userContext.targetCompanies.join(', ') || 'Not specified'}\n- Progress: ${JSON.stringify(userContext.progress)}`;

      const messages = [
        { role: 'system' as const, content: systemMessage },
        ...conversationHistory.map(m => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
        { role: 'user' as const, content: message },
      ];

      const response = await ollama.chat({
        model: OLLAMA_MODEL,
        messages,
      });

      return response.message.content;
    } catch (error) {
      console.error('Ollama chat error:', error);
      return this.getFallbackMentorResponse(message);
    }
  }

  // Generate personalized roadmap
  async generateRoadmap(params: {
    targetCompany: string;
    targetRole: string;
    durationDays: number;
    currentSkills: string[];
    yearOfStudy: number;
    progress: Array<{ topic: string; proficiency: number }>;
  }): Promise<any> {
    if (!this.isAvailable) {
      return this.getFallbackRoadmap(params);
    }

    try {
      const prompt = `Generate a ${params.durationDays}-day placement preparation roadmap.

Target Company: ${params.targetCompany}
Target Role: ${params.targetRole}
Current Skills: ${params.currentSkills.join(', ') || 'Beginner'}
Year of Study: ${params.yearOfStudy}
Current Progress: ${JSON.stringify(params.progress)}

Create a structured plan focusing on weak areas while reinforcing strengths. Respond ONLY with valid JSON.`;

      const response = await ollama.chat({
        model: OLLAMA_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPTS.roadmap },
          { role: 'user', content: prompt },
        ],
      });

      try {
        // Try to parse JSON from response
        const content = response.message.content;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.error('Failed to parse AI roadmap response');
      }

      return this.getFallbackRoadmap(params);
    } catch (error) {
      console.error('Ollama roadmap error:', error);
      return this.getFallbackRoadmap(params);
    }
  }

  // Analyze resume
  async analyzeResume(resumeText: string, targetRole?: string): Promise<any> {
    if (!this.isAvailable) {
      return this.getFallbackResumeAnalysis();
    }

    try {
      const prompt = `Analyze this resume${targetRole ? ` for a ${targetRole} position` : ''}:\n\n${resumeText}\n\nProvide analysis in the specified JSON format only.`;

      const response = await ollama.chat({
        model: OLLAMA_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPTS.resume },
          { role: 'user', content: prompt },
        ],
      });

      try {
        const content = response.message.content;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.error('Failed to parse AI resume analysis');
      }

      return this.getFallbackResumeAnalysis();
    } catch (error) {
      console.error('Ollama resume error:', error);
      return this.getFallbackResumeAnalysis();
    }
  }

  // Fallback responses when Ollama is not available
  private getFallbackMentorResponse(message: string): string {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('roadmap') || lowerMessage.includes('plan')) {
      return `## 📋 Placement Preparation Roadmap

Here's a general preparation plan I recommend:

### Phase 1: Foundation (Weeks 1-4)
- **DSA Basics**: Arrays, Strings, Sorting, Searching
- **Core CS**: OOP concepts, basic DBMS
- **Practice**: 2-3 easy problems daily

### Phase 2: Intermediate (Weeks 5-8)
- **DSA**: Trees, Graphs, DP basics, Stacks & Queues
- **Core CS**: OS, CN fundamentals
- **Practice**: 2 medium problems daily

### Phase 3: Advanced (Weeks 9-12)
- **DSA**: Advanced DP, Graphs, System Design basics
- **Projects**: Build 1-2 strong projects
- **Practice**: 1-2 hard problems daily

### Phase 4: Interview Prep (Weeks 13-16)
- Mock interviews
- Resume polishing
- Company-specific preparation

💡 *Would you like me to create a more personalized roadmap? Tell me your target companies and current skill level!*`;
    }

    if (lowerMessage.includes('dsa') || lowerMessage.includes('data structure')) {
      return `## 🧮 DSA Preparation Guide

Start with these topics in order:

1. **Arrays & Strings** - Foundation of problem-solving
2. **Two Pointers & Sliding Window** - Efficient array traversal
3. **Hash Maps** - O(1) lookup patterns
4. **Stacks & Queues** - LIFO/FIFO problems
5. **Linked Lists** - Pointer manipulation
6. **Trees & BST** - Hierarchical structures
7. **Graphs (BFS/DFS)** - Network problems
8. **Dynamic Programming** - Optimization
9. **Greedy Algorithms** - Local optima
10. **Advanced Topics** - Tries, Segment Trees, etc.

**Daily Practice Target**: 3-5 problems
**Focus**: Understanding patterns, not memorizing solutions

Would you like me to explain any specific topic in detail?`;
    }

    if (lowerMessage.includes('resume')) {
      return `## 📄 Resume Building Tips

### Structure
1. **Header**: Name, email, phone, LinkedIn, GitHub
2. **Education**: College, CGPA, relevant coursework
3. **Skills**: Programming languages, frameworks, tools
4. **Projects**: 2-3 strong projects with descriptions
5. **Experience**: Internships, if any
6. **Achievements**: Competitions, certifications

### Best Practices
- Keep it to **1 page**
- Use **action verbs**: Built, Developed, Implemented
- **Quantify achievements**: "Improved performance by 40%"
- Use **ATS-friendly** formatting
- Tailor for each application

Would you like me to review your resume? Upload it in the Resume section!`;
    }

    return `## 👋 Hello! I'm PlacementGPT

I'm your AI placement preparation mentor. I can help you with:

- 📋 **Personalized Roadmaps** - Tell me your target company
- 🧮 **DSA Guidance** - Concept explanations and problem-solving tips
- 📄 **Resume Review** - Upload your resume for AI feedback
- 🎯 **Interview Prep** - Mock questions and strategies
- 📊 **Progress Analysis** - Understanding your weak areas
- 🏢 **Company Prep** - Company-specific preparation guides

**Try asking me:**
- "Create a roadmap for Google"
- "Explain dynamic programming"
- "How should I prepare for TCS NQT?"
- "Review my resume"

What would you like to work on today?`;
  }

  private getFallbackRoadmap(params: any): any {
    const { durationDays, targetCompany } = params;
    const steps = [];
    let day = 1;

    // Week 1-2: Foundations
    const foundations = [
      { title: 'Arrays & Basic Operations', category: 'DSA', duration: 120 },
      { title: 'String Manipulation', category: 'DSA', duration: 90 },
      { title: 'Sorting Algorithms', category: 'DSA', duration: 120 },
      { title: 'Searching Algorithms', category: 'DSA', duration: 90 },
      { title: 'OOP Concepts Review', category: 'OOP', duration: 90 },
      { title: 'DBMS Basics & Normalization', category: 'DBMS', duration: 120 },
      { title: 'SQL Queries Practice', category: 'SQL', duration: 90 },
      { title: 'Hash Maps & Sets', category: 'DSA', duration: 120 },
      { title: 'Stacks & Queues', category: 'DSA', duration: 120 },
      { title: 'Linked Lists', category: 'DSA', duration: 120 },
      { title: 'OS Fundamentals', category: 'OS', duration: 90 },
      { title: 'CN Basics - OSI Model', category: 'CN', duration: 90 },
      { title: 'Revision & Practice', category: 'DSA', duration: 150 },
      { title: 'Weekly Assessment', category: 'DSA', duration: 60 },
    ];

    for (const step of foundations) {
      if (day > durationDays) break;
      steps.push({ ...step, day: day++, description: `Study and practice ${step.title}. Solve at least 3 problems.` });
    }

    // Week 3-6: Intermediate
    const intermediate = [
      { title: 'Binary Trees', category: 'DSA', duration: 120 },
      { title: 'BST Operations', category: 'DSA', duration: 120 },
      { title: 'BFS & DFS', category: 'DSA', duration: 150 },
      { title: 'Graph Algorithms', category: 'DSA', duration: 150 },
      { title: 'Dynamic Programming - 1D', category: 'DSA', duration: 150 },
      { title: 'Dynamic Programming - 2D', category: 'DSA', duration: 150 },
      { title: 'Greedy Algorithms', category: 'DSA', duration: 120 },
      { title: 'Backtracking', category: 'DSA', duration: 120 },
      { title: 'Two Pointers & Sliding Window', category: 'DSA', duration: 120 },
      { title: 'Heap / Priority Queue', category: 'DSA', duration: 120 },
      { title: 'Advanced SQL', category: 'SQL', duration: 90 },
      { title: 'OS - Process Management', category: 'OS', duration: 90 },
      { title: 'CN - TCP/IP & HTTP', category: 'CN', duration: 90 },
      { title: 'Resume Building', category: 'DSA', duration: 120 },
    ];

    for (const step of intermediate) {
      if (day > durationDays) break;
      steps.push({ ...step, day: day++, description: `Deep dive into ${step.title}. Focus on pattern recognition.` });
    }

    return {
      title: `${durationDays}-Day ${targetCompany} Preparation Roadmap`,
      description: `A comprehensive ${durationDays}-day preparation plan targeting ${targetCompany}. Covers DSA, core CS subjects, and interview preparation.`,
      steps,
    };
  }

  private getFallbackResumeAnalysis(): any {
    return {
      atsScore: 65,
      sections: [
        { name: 'Formatting', score: 70, feedback: 'Resume formatting is acceptable but could be improved.', suggestions: ['Use a single-column layout', 'Ensure consistent font sizes'] },
        { name: 'Skills', score: 60, feedback: 'Skills section needs more relevant keywords.', suggestions: ['Add more technical skills', 'Include proficiency levels'] },
        { name: 'Experience', score: 65, feedback: 'Experience descriptions could be more impactful.', suggestions: ['Use action verbs', 'Quantify achievements'] },
        { name: 'Projects', score: 70, feedback: 'Projects show potential but need more detail.', suggestions: ['Add tech stack used', 'Mention impact/results'] },
      ],
      overallFeedback: 'Your resume has a solid foundation but needs optimization for ATS systems. Focus on adding relevant keywords and quantifying your achievements.',
      missingKeywords: ['data structures', 'algorithms', 'agile', 'CI/CD', 'REST API'],
      improvements: ['Add more quantified achievements', 'Include relevant keywords from job descriptions', 'Ensure ATS-friendly formatting'],
    };
  }
}

export const aiService = new AIService();
