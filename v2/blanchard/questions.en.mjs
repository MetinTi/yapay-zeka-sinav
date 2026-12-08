// Blanchard Türkiye (December 9, 2026) 10-question assessment (English mirror).
// Keep question IDs, option order and canonical answer indices aligned with questions.mjs.
export const EXAM_VERSION = 'blanchard-ai-awareness-202612-v2';
export const DURATION_SECONDS = 10 * 60;

export const questions = [
  {
    "id": "web-006",
    "sourceId": "web-006",
    "topic": "Machine learning types",
    "text": "What are the three main types of machine learning?",
    "options": [
      "Supervised, Unsupervised, and Reinforcement Learning",
      "Fast, Medium, and Slow Learning",
      "Artificial, Natural, and Hybrid Learning",
      "Single-layer, Multi-layer, and Deep Learning"
    ],
    "correct": 0,
    "explanation": "The three core types of machine learning are Supervised, Unsupervised, and Reinforcement Learning.",
    "outcome": "Identifies supervised, unsupervised, and reinforcement learning as the three main types."
  },
  {
    "id": "v2-token",
    "sourceId": "v2-token",
    "topic": "Tokenization",
    "text": "What does a \"token\" mean for an LLM?",
    "options": [
      "Always a complete single word",
      "The user's authentication password",
      "The score measuring the model's accuracy",
      "Units such as words, word parts, or punctuation that the model processes"
    ],
    "correct": 3,
    "explanation": "A token is not always a full word; subwords, spaces, and punctuation can also be tokens.",
    "outcome": "Recognizes that LLMs process text by breaking it into token units."
  },
  {
    "id": "v2-embedding",
    "sourceId": "v2-embedding",
    "topic": "Embeddings",
    "text": "What is the purpose of an embedding when working with text?",
    "options": [
      "Sorting every word in a document alphabetically",
      "Representing text as a numerical vector that can be used for similarity comparisons",
      "Proving that a document is factually accurate",
      "Translating text only into another language"
    ],
    "correct": 1,
    "explanation": "Embeddings are numerical semantic representations that support similarity search; they do not guarantee factual accuracy.",
    "outcome": "Connects embeddings with numerical semantic similarity representations."
  },
  {
    "id": "v2-rag",
    "sourceId": "v2-rag",
    "topic": "Vector databases and RAG",
    "text": "In a RAG system working with company documents, what is the primary contribution of a vector database?",
    "options": [
      "Finding semantically relevant document chunks to provide as context to the model",
      "Guaranteeing that every answer from the model is 100% correct",
      "Retraining the model on all documents for every single question",
      "Making document access permissions unnecessary"
    ],
    "correct": 0,
    "explanation": "Vector search retrieves relevant passages for the prompt context; access control and human verification remain necessary.",
    "outcome": "Explains the role of vector search in retrieving approved company context for RAG."
  },
  {
    "id": "v2-hallucination",
    "sourceId": "v2-hallucination",
    "topic": "Verification and hallucinations",
    "text": "An AI model gave you a statistic for a report along with a source link. What should you do?",
    "options": [
      "Accept the statistic as accurate because a link is provided",
      "Ask the same model three times and take the majority answer",
      "Open the source and verify the figure, date, and whether it actually supports the claim",
      "Label it \"AI\" and include it as-is"
    ],
    "correct": 2,
    "explanation": "Models can fabricate statistics and citations. Always verify what the source actually says.",
    "outcome": "Applies source verification to counter AI hallucination risks."
  },
  {
    "id": "v2-privacy",
    "sourceId": "v2-privacy",
    "topic": "Data privacy and responsibility",
    "text": "You are about to analyze a file containing customer data with AI. What is the right first step?",
    "options": [
      "Check your organization's approved tools and data policy, and use only necessary, properly sanitized data",
      "Upload the file to any free tool on your personal account",
      "Assume renaming the file is enough for anonymization",
      "Add more personal details to the prompt for better output"
    ],
    "correct": 0,
    "explanation": "Data classification, company policy, and approved tools come first; unnecessary sensitive data must not be shared.",
    "outcome": "Prepares data safely in line with corporate privacy policies and tool permissions."
  },
  {
    "id": "v2-prompt",
    "sourceId": "v2-prompt",
    "topic": "Few-shot prompting",
    "text": "In prompt engineering, what does the \"few-shot\" approach mean?",
    "options": [
      "Including one or a few sample input-output examples inside the prompt to guide tone and format",
      "Sending the same question to multiple AI models at once and picking the shortest reply",
      "Limiting the prompt to only a few words so the model responds faster",
      "Retraining the model from scratch on all historical company documents"
    ],
    "correct": 0,
    "explanation": "Few-shot prompting gives the model concrete examples inside the prompt so it follows the expected structure and style far more consistently.",
    "outcome": "Recognizes few-shot prompting as guiding model output structure through concrete examples."
  },
  {
    "id": "v2-automation",
    "sourceId": "v2-automation",
    "topic": "n8n and automation",
    "text": "In an n8n workflow, AI drafts replies to customer emails. What is the best initial workflow design?",
    "options": [
      "Automatically send every reply without review",
      "Show only successful runs without logging errors",
      "Generate a draft, obtain human review/approval, then send and log the outcome",
      "Loop the same email back into the model to self-approve"
    ],
    "correct": 2,
    "explanation": "Trigger, draft, human approval gate, delivery, and logging keep external-facing automations safe and auditable.",
    "outcome": "Applies human-in-the-loop approval gates in automated workflows."
  },
  {
    "id": "web-040",
    "sourceId": "web-040",
    "topic": "Components of NLP",
    "text": "Which of the following is NOT one of the core components of Natural Language Processing (NLP)?",
    "options": [
      "Natural Language Understanding (NLU)",
      "Natural Language Generation (NLG)",
      "Speech Synthesis",
      "Image Processing"
    ],
    "correct": 3,
    "explanation": "Core NLP components are NLU, NLG, speech recognition, and speech synthesis. Image processing belongs to Computer Vision.",
    "outcome": "Distinguishes core NLP components from Computer Vision tasks."
  },
  {
    "id": "web-056",
    "sourceId": "web-056",
    "topic": "Supervised learning scenario",
    "text": "A bank's loan approval system wants an algorithm that learns whether an applicant poses a fraud risk using historical customer records labeled as risky or non-risky. Which learning approach is most suitable?",
    "options": [
      "Reinforcement Learning",
      "Unsupervised Learning",
      "Deep Reinforcement Learning",
      "Supervised Learning"
    ],
    "correct": 3,
    "explanation": "Training a predictive model on historically labeled examples (risky/non-risky) is a direct application of Supervised Learning.",
    "outcome": "Matches labeled historical risk prediction scenarios with supervised learning."
  }
];

export function scoreAnswers(answers) {
  let correct = 0, wrong = 0, empty = 0;
  for (const question of questions) {
    const answer = answers[question.id];
    if (!Number.isInteger(answer) || answer < 0 || answer >= question.options.length) empty++;
    else if (answer === question.correct) correct++;
    else wrong++;
  }
  return {score: correct * 10, correct, wrong, empty};
}
