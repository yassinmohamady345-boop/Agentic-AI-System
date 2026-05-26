/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Chapter } from '../types';

export const eBookImages = {
  cover: '/src/assets/images/ebook_cover_1779817887966.png',
  architecture: '/src/assets/images/ai_architecture_1779817905689.png',
  team: '/src/assets/images/multi_agent_team_1779817922984.png',
};

export const chaptersData: Chapter[] = [
  {
    id: 1,
    title: "Introduction to AI Agents",
    subtitle: "What are they, and why are they changing the world?",
    icon: "Sparkles",
    sections: [
      {
        title: "The Dawn of the Agentic Era",
        content: [
          "Imagine a software program that doesn't just wait for your commands, but actively plans, works, and makes decisions to achieve your goals. This is not science fiction; this is an AI Agent.",
          "Traditionally, software followed strict lines of code: 'If the user clicks this, do that.' AI Agents break this mold. Powered by Large Language Models (LLMs), they can understand context, create action plans, use digital tools, and continuously learn from results."
        ],
        illustrationId: "cover"
      },
      {
        title: "Chatbots vs. AI Agents: The Big Shift",
        content: [
          "Many people confuse chatbots with AI agents. A standard chatbot (like basic ChatGPT) is passive: you write a prompt, it responds, and then it stops. It only moves when you push.",
          "An AI Agent is proactive and autonomous. It can split a large goal into multiple sub-tasks, execute them sequentially, self-correct if a mistake happens, and use external APIs to fetch live information or make spreadsheet entries without human intervention."
        ],
        diagram: {
          title: "Chatbot vs. AI Agent Capability Matrix",
          type: "comparison",
          comparisonRows: [
            {
              feature: "Autonomy",
              col1Label: "Traditional Chatbot",
              col1Value: "Low (Requires manual prompt for every reply)",
              col2Label: "AI Agent",
              col2Value: "High (Runs loops to achieve multi-step goals)"
            },
            {
              feature: "Tool Access",
              col1Label: "Traditional Chatbot",
              col1Value: "None or limited text output only",
              col2Label: "AI Agent",
              col2Value: "Full (Web browsing, API requests, database queries)"
            },
            {
              feature: "Planning System",
              col1Label: "Traditional Chatbot",
              col1Value: "Generates one-shot answers",
              col2Label: "AI Agent",
              col2Value: "Can self-reflect, plan ahead, and self-correct"
            },
            {
              feature: "Memory Integration",
              col1Label: "Traditional Chatbot",
              col1Value: "Single chat history window",
              col2Label: "AI Agent",
              col2Value: "Long-term VectorDB + short-term workspace memory"
            }
          ]
        }
      },
      {
        title: "Real-World Use Cases",
        content: [
          "AI agents are already hard at work in professional settings:",
          "• Customer Service: Agents don't just reply with FAQ texts. They check order tracking databases, process refunds, and notify courier services.",
          "• Market Research: An agent can read the top 50 articles on a trend, synthesize key takeaways, cross-reference pricing models, and save a PDF summary to Google Drive.",
          "• Software Development: Engineering agents can write code, run tests, read compiler errors, rewrite code until tests pass, and generate clean pull requests."
        ],
        callout: {
          type: "info",
          title: "The Agentic Mindset",
          text: "Think of an AI Agent as a digital employee. You define the goal, the boundaries, and the tools, and they handle the execution."
        }
      }
    ],
    actionableSteps: [
      { task: "Define 1 repetitive digital task in your life that you'd love an AI agent to automate.", description: "Look for tasks that involve moving data between apps or reading many web pages.", completed: false },
      { task: "Identify which tools (e.g., Slack, Email, Google Sheets) that task needs interaction with.", description: "Agents are highly effective when tools can be accessed through APIs.", completed: false }
    ],
    quiz: {
      question: "Which of the following is the defining characteristic of an AI Agent compared to a standard chatbot?",
      options: [
        "It can speak in multiple accents.",
        "It acts autonomously, planning and executing multi-step workflows using tools.",
        "It requires a prompt for every single sentence it writes.",
        "It runs exclusively on supercomputers."
      ],
      correctIndex: 1,
      explanation: "Autonomy, self-planning, and tool usage are what separate active AI Agents from passive text-based chatbots."
    }
  },
  {
    id: 2,
    title: "How AI Agents Work",
    subtitle: "Understanding the Core Anatomy of Smart Agents",
    icon: "Cpu",
    sections: [
      {
        title: "The 4 Core Pillars of an AI Agent",
        content: [
          "To build an agent, you must understand its anatomy. Every agent is built on four core pillars: the Brain (LLM), Memory (Context & Storage), Tools (APIs & Scripts), and Planning (Orchestration Loop).",
          "Working together, these four elements enable the agent to act logically, remember details, execute computations, and accomplish complex missions."
        ],
        illustrationId: "architecture"
      },
      {
        title: "Pillar 1: The Brain (LLM)",
        content: [
          "The Large Language Model is the central cognitive engine. It understands natural language, synthesizes context, and makes the decision of WHAT to do next.",
          "However, the Brain alone is blind and stateless. It doesn't know the exact time, it cannot browse the internet without a browser tool, and it forgets your name as soon as the API call is complete."
        ]
      },
      {
        title: "Pillars 2, 3 & 4: Memory, Tools, and Planning",
        content: [
          "• Memory: Short-term memory keeps track of current tasks. Long-term memory allows the agent to recall custom instructions or documents from yesterday.",
          "• Tools: Code editors, web search widgets, calculator utilities, or CRM portals that the agent can invoke whenever it needs action.",
          "• Planning: Techniques like ReAct (Reason + Act) where the agent thinks out loud ('Thought'), decides to use a tool ('Action'), analyzes the result ('Observation'), and repeats until finished."
        ],
        diagram: {
          title: "The AI Agent Cognitive Cycle (ReAct Flow)",
          type: "flow",
          nodes: [
            { id: "1", label: "User Input / Goal", type: "input", description: "Collects the prompt mission (e.g. Find weather in Paris)" },
            { id: "2", label: "Thought (Brain)", type: "brain", description: "The LLM plans what it needs (I need a weather tool)" },
            { id: "3", label: "Action (Tool)", type: "tool", description: "The agent executes the weather tool API callback" },
            { id: "4", label: "Observation (Memory)", type: "memory", description: "The agent reads the returned data (Rainy, 14 deg C)" },
            { id: "5", label: "Final Outcome", type: "output", description: "Sends human-friendly structured final summary" }
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
            { from: "4", to: "2", label: "Loop if more steps needed" },
            { from: "4", to: "5", label: "Goal satisfied" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Map your repetitive task to the 4 Pillars.", description: "Draw a simple diagram with the Brain, the Tools needed, the Memory required, and the Planning system.", completed: false }
    ],
    quiz: {
      question: "What does the ReAct framework stand for in agent development?",
      options: [
        "Reacting immediately to keyboard clicks.",
        "Reasoning and Acting sequentially within an execution loop.",
        "Re-indexing active database tables.",
        "Requesting Action from human supervisors."
      ],
      correctIndex: 1,
      explanation: "ReAct stands for Reason and Act, a foundational prompt/code pattern where Agents toggle between thinking (reasoning) and executing (acting with tools)."
    }
  },
  {
    id: 3,
    title: "AI Agent Architecture",
    subtitle: "From Solo Builders to Collaborative Teams",
    icon: "Network",
    sections: [
      {
        title: "Single-Agent Systems",
        content: [
          "A Single-Agent system features a solo agent armed with a set of tools. For example, a research assistant equipped with Google Search and a PDF Reader.",
          "Single agents are fast and great for focused, linear tasks. However, when loaded with too many conflicting tools and responsibilities, they can easily get confused, enter loops, or lose track of their primary objective."
        ]
      },
      {
        title: "Multi-Agent Systems: Delegation and Collaboration",
        content: [
          "To solve highly complex problems, we group agents into multi-agent systems.",
          "In a multi-agent layout, tasks are divided among specialized agents who communicate, review each other's work, and collaborate. You might have one agent optimized for Web Copywriting, a second for Editor Review, and a third for Web Deployment."
        ],
        illustrationId: "team"
      },
      {
        title: "Agent Loops and Workflows",
        content: [
          "Workflows can follow defined topologies:",
          "• Linear (Sequential): Agent A does research, passes to Agent B to write draft, passes to Agent C to post.",
          "• Hierarchical: A Manager Agent reviews tasks, distributes sub-tasks to Specialist Agents, and aggregates the results.",
          "• Collaborative: General chat-room design where agents discuss and build components iteratively."
        ],
        diagram: {
          title: "Hierarchical Multi-Agent Architecture",
          type: "flow",
          nodes: [
            { id: "mgr", label: "Manager Agent", type: "system", description: "Plans project and delegates to specialists" },
            { id: "sp1", label: "Researcher Agent", type: "step", description: "Searches websites and gathers source text" },
            { id: "sp2", label: "Writer Agent", type: "step", description: "Generates beautiful markdown articles" },
            { id: "sp3", label: "Fact-Checker Agent", type: "step", description: "Ensures no hallucinations or bad code" }
          ],
          edges: [
            { from: "mgr", to: "sp1", label: "Assigns Search" },
            { from: "sp1", to: "mgr", label: "Returns Facts" },
            { from: "mgr", to: "sp2", label: "Assigns Drafting" },
            { from: "sp2", to: "mgr", label: "Returns Draft" },
            { from: "mgr", to: "sp3", label: "Assigns Validation" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Sketch a flowchart of a 3-Agent team for an online newsletter.", description: "Think of roles: Content Planner, Head Writer, and Proofreader.", completed: false }
    ],
    quiz: {
      question: "What is a main advantage of Hierarchical Multi-Agent architectures?",
      options: [
        "They make the system run much slower.",
        "They stop the need for LLM API keys.",
        "They separate complex duties, preventing a single LLM from getting overloaded.",
        "Interactive screens operate automatically."
      ],
      correctIndex: 2,
      explanation: "By decomposing a large problem, specialized specialists handle narrow scripts flawlessly, guided by a coordinator manager."
    }
  },
  {
    id: 4,
    title: "Best Tools for Building AI Agents",
    subtitle: "Your High-Power Software Tooling Sandbox",
    icon: "Wrench",
    sections: [
      {
        title: "Selecting Your Tech Stack",
        content: [
          "Building agents doesn't require starting from scratch. Elegant libraries handle agent loops, memory management, and tool routing for you.",
          "Whether you prefer Python coding, JavaScript development, or visual drag-and-drop orchestration, there is a legendary tool optimized for your needs."
        ]
      },
      {
        title: "Comparing the Giants of Agent Tooling",
        content: [
          "Let's review the top open-source frameworks for implementing agents today:",
          "• LangChain: The ultimate, robust sandbox. Contains libraries for connecting any LLM to vector databases, prompt buffers, and external APIs.",
          "• CrewAI: Designed with a clean, role-playing structure. You define 'Agents' (with roles/goals), 'Tasks', and 'Crews' in clean Python syntax.",
          "• AutoGen: Built by Microsoft. Exceptional for conversational, customizable multi-agent chat environments."
        ],
        diagram: {
          title: "Framework Comparison Grid",
          type: "comparison",
          comparisonRows: [
            {
              feature: "LangChain",
              col1Label: "Primary Language",
              col1Value: "Python & TypeScript",
              col2Label: "Optimal For",
              col2Value: "Granular control over LLM pipelines and RAG architectures"
            },
            {
              feature: "CrewAI",
              col1Label: "Primary Language",
              col1Value: "Python",
              col2Label: "Optimal For",
              col2Value: "Role-playing multi-agent teamwork and human-in-the-loop workflows"
            },
            {
              feature: "AutoGen",
              col1Label: "Primary Language",
              col1Value: "Python & .NET",
              col2Label: "Optimal For",
              col2Value: "Autonomously conversational agents with dynamic group communication"
            },
            {
              feature: "Flowise",
              col1Label: "Primary Language",
              col1Value: "No-Code Flow",
              col2Label: "Optimal For",
              col2Value: "Rapid drag-and-drop prototyping and UI integration"
            }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Pick one framework based on your programming comfort level.", description: "Choose Flowise if you prefer visual interfaces, or CrewAI if you love Python.", completed: false }
    ],
    quiz: {
      question: "Which of these frameworks utilizes a highly structured 'role-playing' mental model for setting up agents?",
      options: [
        "Traditional SQL",
        "React.js",
        "CrewAI",
        "Express Server"
      ],
      correctIndex: 2,
      explanation: "CrewAI operates natively on role, goal, backstory, and agency task delegation parameters."
    }
  },
  {
    id: 5,
    title: "APIs and Automation",
    subtitle: "Connecting Your Agent to the Real Digital World",
    icon: "Cpu",
    sections: [
      {
        title: "How Agents Interact with the Web",
        content: [
          "Without APIs, an AI agent is locked inside a clean room: highly intelligent, but completely isolated. APIs (Application Programming Interfaces) are the doors and windows.",
          "An API allows the agent to issue web requests to external software. For example, 'Create a row under Column A' in Google Sheets, or 'Send this customer response' inside Slack."
        ]
      },
      {
        title: "Webhooks: Real-Time Listening Ears",
        content: [
          "While APIs allow an agent to run an action, Webhooks allow external applications to wake the agent up.",
          "For example, when a customer pays for an item on Stripe, Stripe fires a webhook payload to your agent. The agent wakes up, parses the buyer's email, drafts a personalized greeting, and sends it automatically."
        ],
        diagram: {
          title: "Real-time Webhook & API Trigger Loop",
          type: "flow",
          nodes: [
            { id: "e1", label: "External Event (Stripe Payment)", type: "input", description: "Customer places order" },
            { id: "e2", label: "Webhook Listener", type: "system", description: "Listens for POST payload" },
            { id: "e3", label: "Agent Processing", type: "brain", description: "Triggers agent cognition Loop" },
            { id: "e4", label: "API Action (Slack/Email)", type: "output", description: "Notifies manager or sends product access link" }
          ],
          edges: [
            { from: "e1", to: "e2" },
            { from: "e2", to: "e3" },
            { from: "e3", to: "e4" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Look up your favorite app (e.g. Spotify, Notion) to see if they offer a developer API.", description: "Most modern apps have a 'Developers' portal with API keys.", completed: false }
    ],
    quiz: {
      question: "What is the key difference between an API Request and a Webhook?",
      options: [
        "APIs operate on databases while Webhooks operate on plain text files.",
        "API calls are actions initiated by your app; Webhooks are real-time alerts pushed to your app when events happen.",
        "Webhooks only run on mobile phones.",
        "There is no difference between them."
      ],
      correctIndex: 1,
      explanation: "APIs let you pull data or cause actions; Webhooks let other apps push notifications to you instantly."
    }
  },
  {
    id: 6,
    title: "Build Your First AI Agent",
    subtitle: "A step-by-step programming tutorial",
    icon: "Terminal",
    sections: [
      {
        title: "Step 1: Preparing Your Machine",
        content: [
          "Ready to write your first line of agent code? We will use Python due to its ease of reading and rich package support.",
          "First, ensure you have Python installed. You can download it from python.org. Check your installation by typing `python --version` in your terminal."
        ]
      },
      {
        title: "Step 2: Securing Your API Keys",
        content: [
          "To use the LLM backend (the brain), you need an API key. For this example, we'll write a simple Python script to fetch a custom weather forecast and format a summary newsletter draft.",
          "Keep your API keys completely private. Avoid hardcoding them directly into your python files. Instead, use environment files (`.env`)."
        ]
      },
      {
        title: "The Python Script: A complete custom agent",
        content: [
          "Write the code below into a file named `agent.py`. Install the required package with pip: `pip install google-genai dotenv`."
        ],
        code: {
          language: "python",
          filename: "agent.py",
          code: `import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

# 1. Load context environment variables
load_dotenv()

# 2. Setup the client safely
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in environment!")

client = genai.Client(api_key=api_key)

# 3. Define a real-world tool for our agent
def get_mock_stock_price(ticker: str) -> str:
    """Fetches the latest mock stock price for a given ticker symbol."""
    ticker_upper = ticker.upper()
    if ticker_upper == "GOOG":
        return "$182.50 (+1.2%)"
    elif ticker_upper == "AAPL":
        return "$191.20 (-0.5%)"
    else:
        return "$100.00 (Neutral)"

# 4. Initialize agent loop with tools
print("🚀 Starting Stock Analyzer Agent...")
response = client.models.generate_content(
    model='gemini-2.5-flash',
    contents='Give me a brief news script explaining the current stock price of GOOG.',
    config=types.GenerateContentConfig(
        tools=[get_mock_stock_price],
        temperature=0.3
    )
)

print("\\n📊 Agent Draft Result:\\n")
print(response.text)
`
        }
      }
    ],
    actionableSteps: [
      { task: "Create 'agent.py' and compile it with Python.", description: "Observe how the agent automatically calls the Python helper function for 'GOOG' data.", completed: false }
    ],
    quiz: {
      question: "Why does the agent call 'get_mock_stock_price' inside the script?",
      options: [
        "Because of plain hardcoded if-statements in Python.",
        "The Gemini system detects the user's intent to check a ticker, resolves to call the tool, and parses the returned observation.",
        "It was precompiled into a static string.",
        "The computer calls it at random."
      ],
      correctIndex: 1,
      explanation: "Function calling allows the LLM to decide dynamically which tool matches your prompt context, executes it, and weaves the real outputs into the text reply."
    }
  },
  {
    id: 7,
    title: "Adding Memory to AI Agents",
    subtitle: "Giving Your Agent Past Memory Recall",
    icon: "Database",
    sections: [
      {
        title: "Types of Agent Memory",
        content: [
          "An agent with no memory is like a goldfish: it suffers from short-term memory loss. We classify agent memory into two main categories: Short-Term Memory and Long-Term Memory.",
          "Short-term memory stores the conversation details during a single chat session. Long-term memory allows the agent to recall your business preferences, past projects, or standard templates across months of operation."
        ]
      },
      {
        title: "Vector Databases and RAG Systems",
        content: [
          "How do we feed large user manuals to an agent with limited brain storage (context window limits)? We use RAG (Retrieval-Augmented Generation).",
          "We cut documents into small paragraphs, convert them into mathematical vectors (called embeddings), and store them in a Vector Database (like Pinecone, Chroma, or pgvector). When a user asks a question, the vector DB retrieves relevant segments, and prefixes them to the context."
        ],
        diagram: {
          title: "Retrieval-Augmented Generation (RAG) Memory Flow",
          type: "flow",
          nodes: [
            { id: "r1", label: "User Search Question", type: "input", description: "How do I return product X?" },
            { id: "r2", label: "Vector Search", type: "system", description: "Calculates similarity match with handbook vectors" },
            { id: "r3", label: "Retrieved Text Segments", type: "memory", description: "Returns 'Sec 3: Returns allowed within 30 days'" },
            { id: "r4", label: "Brain Synthesis (LLM)", type: "brain", description: "Assembles info and drafts customer friendly answer" },
            { id: "r5", label: "Final Sent Response", type: "output", description: "You can return your item within 30 days..." }
          ],
          edges: [
            { from: "r1", to: "r2" },
            { from: "r2", to: "r3" },
            { from: "r3", to: "r4" },
            { from: "r4", to: "r5" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Search for Pinecone, Chroma, or Weaviate.", description: "Look at how they host embeddings in cloud grids.", completed: false }
    ],
    quiz: {
      question: "What does RAG stand for, and why is it important?",
      options: [
        "Rapid Action Grid; accelerates CPU speed.",
        "Random Access Graph; handles nested links.",
        "Retrieval-Augmented Generation; searches relevant document text to feed the LLM accurate context.",
        "Route Allocation Gateway; secures communication."
      ],
      correctIndex: 2,
      explanation: "RAG lets you fetch contextually perfect data segments matching the prompt and present them to the LLM to produce verified, hallucination-free answers."
    }
  },
  {
    id: 8,
    title: "Multi-Agent AI Systems",
    subtitle: "Coordination, Teamwork, and Task Routing",
    icon: "Users2",
    sections: [
      {
        title: "Designing Joint Forces",
        content: [
          "Building complex programs like marketing campaigns or full newsletters takes a multi-agent assembly system.",
          "Instead of having one general agent write and review, we separate duties cleanly, maintaining peak state focus."
        ]
      },
      {
        title: "Task Delegation Dynamics",
        content: [
          "Specialist agents are managed by a central supervisor (or pre-defined chain pathways). For example, a content designer generates a table, passing it to an analyst to spot metrics, passing it to a draft writer."
        ],
        callout: {
          type: "tip",
          title: "Best Practice: Clear Handshakes",
          text: "When passing information between agents, enforce strict markdown templates. It guarantees the downstream agent can parse the input correctly."
        }
      }
    ],
    actionableSteps: [
      { task: "Complete the delegation quiz.", description: "Identify which agent roles are needed to write a code library.", completed: false }
    ],
    quiz: {
      question: "How do multi-agent systems coordinate work?",
      options: [
        "They use shared context buffers, markdown files, or structured JSON models.",
        "They call human phone support.",
        "They operate in physical rooms.",
        "They randomly guess who does what."
      ],
      correctIndex: 0,
      explanation: "Agents communicate through text, sharing feedback and outputs in standard formats (like JSON) that other agents parse and use directly."
    }
  },
  {
    id: 9,
    title: "No-Code AI Agents",
    subtitle: "Build Sophisticated Workflows Visual First",
    icon: "Smile",
    sections: [
      {
        title: "No-Code Platforms Rise",
        content: [
          "What if you don't know Python? No problem! Modern visual systems like Flowise, Zapier, and Make.com make agent creation easy.",
          "You can drag block nodes, attach tools, set LLM temperatures, link databases, and deploy a webhook in minutes."
        ]
      },
      {
        title: "The Drag-and-Drop Mindset",
        content: [
          "No-code doesn't mean developer-free logic. You still need to understand APIs, conditional steps, vector schemas, and prompt structure.",
          "It accelerates prototyping and saves you from debugging syntax errors like misplaced commas or incorrect Python indentations."
        ],
        diagram: {
          title: "Visual No-Code Build Loop",
          type: "flow",
          nodes: [
            { id: "n1", label: "Webhook Trigger (Form Submit)", type: "input", description: "Runs on new feedback row" },
            { id: "n2", label: "Flowise Agent Block", type: "brain", description: "Processes inputs using Gemini node" },
            { id: "n3", label: "Email Node (Gmail API)", type: "output", description: "Dispatches customized answer email" }
          ],
          edges: [
            { from: "n1", to: "n2" },
            { from: "n2", to: "n3" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Try Flowise or Make.com templates.", description: "Explore ready-made connection lines to experience visual logic flow.", completed: false }
    ],
    quiz: {
      question: "What is the biggest advantage of visual no-code systems?",
      options: [
        "They don't require internet.",
        "They allow rapid visual workflow building and integration without writing code.",
        "They are completely free of hosting fees.",
        "They only compile in assembly code."
      ],
      correctIndex: 1,
      explanation: "No-code platforms hide syntax details, helping you build and connect systems rapidly using drag-and-drop elements."
    }
  },
  {
    id: 10,
    title: "Prompt Engineering",
    subtitle: "Mastering the Art of Directing Digital Minds",
    icon: "ClipboardSignature",
    sections: [
      {
        title: "Structuring the Perfect Prompt",
        content: [
          "The biggest leverage points in AI agent performance are its system instructions.",
          "A weak prompt yields sloppy, unpredictable responses. A strong prompt provides strict guidelines, clear formatting, and standard rules for error handling."
        ]
      },
      {
        title: "Drafting Effective Instructions",
        content: [
          "Always include these elements in your agent's system prompt:",
          "1. Role & Identity: 'You are a Senior SEO Content Editor...'",
          "2. Exact Goal: 'Your objective is to review articles for tone and key terms...'",
          "3. Constrains/Rules: 'Never invent facts, output exactly in JSON, do not write greetings...'",
          "4. Execution Plan: 'Step-by-step: First check title, then read content, then score.'"
        ],
        diagram: {
          title: "Prompt Anatomy Checklist",
          type: "comparison",
          comparisonRows: [
            {
              feature: "Poor Prompt Style",
              col1Label: "Example",
              col1Value: "Write a good tweet about AI Agents.",
              col2Label: "Outcome",
              col2Value: "Generic, self-praising text with random emojis"
            },
            {
              feature: "Expert Prompt Style",
              col1Label: "Example",
              col1Value: "Role: Twitter Tech Analyst. Target: Professional learners. Task: Summarize CRM Webhooks in 140 letters. Constraint: No jargon, write in active voice.",
              col2Label: "Outcome",
              col2Value: "Sharp, targeted, and engaging post that drives clicks"
            }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Rewrite a prompt using the 4-part structure.", description: "Include Role, Goal, Constraints, and Step-by-step logic.", completed: false }
    ],
    quiz: {
      question: "Which component is most important in a strong system prompt?",
      options: [
        "A highly dramatic tone.",
        "Clear task constraints and explicit format rules.",
        "Exclusively using uppercase letters.",
        "Replying with greetings."
      ],
      correctIndex: 1,
      explanation: "Defining explicit formatting rules and task constraints keeps your agent's work consistent and predictable."
    }
  },
  {
    id: 11,
    title: "AI Agents for Business",
    subtitle: "Deploying Autonomous Teams for Exponential Value",
    icon: "Briefcase",
    sections: [
      {
        title: "Where Business Value Lives",
        content: [
          "AI agents are ready to transform business operations. For example, in customer outreach, custom lead-generation agents can search LinkedIn, draft tailored introduction emails, and schedule them in your CRM automatically.",
          "In digital marketing, an agent team can analyze seasonal search volumes, draft blog articles, choose SEO target terms, and post drafts directly to CMS systems like WordPress."
        ]
      },
      {
        title: "Automated Lead Funnel illustration",
        content: [
          "Let's visualize a modern Customer Support sorting funnel:"
        ],
        diagram: {
          title: "Automated Lead & Support Routing Funnel",
          type: "flow",
          nodes: [
            { id: "f1", label: "Inbound Support Email", type: "input", description: "Customer sends question" },
            { id: "f2", label: "Sentiment Analyzer Agent", type: "brain", description: "Checks mood: Happy, Mad, Neutral" },
            { id: "f3", label: "Angry Lead Router", type: "system", description: "Notifies team in Slack instantly" },
            { id: "f4", label: "Auto FAQ Responder", type: "output", description: "Emails draft solution link automatically" }
          ],
          edges: [
            { from: "f1", to: "f2" },
            { from: "f2", to: "f3", label: "Mad/Urgent" },
            { from: "f2", to: "f4", label: "Simple question" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Outline a support workflow for your business or project.", description: "Look for quick wins like auto-categorizing tickets.", completed: false }
    ],
    quiz: {
      question: "How can businesses reduce manual triage using agents?",
      options: [
        "By replacing the database with text files.",
        "By letting the agent auto-categorize tickets by priority and route urgent cases to humans.",
        "By closing support channels completely.",
        "By typing reviews manually."
      ],
      correctIndex: 1,
      explanation: "Classifying issues by intent and emotion keeps your team focused on urgent cases while routine questions are resolved automatically."
    }
  },
  {
    id: 12,
    title: "Monetizing AI Agents",
    subtitle: "Turning Your Technical Skills into Income Streams",
    icon: "DollarSign",
    sections: [
      {
        title: "The AI Automation Agency (AAA) Boom",
        content: [
          "There is high demand for AI automation. Small and medium businesses know they need to integrate AI, but they don't have the time or technical expertise to build it themselves.",
          "This presents an incredible opportunity for you to launch an AI Automation Agency (AAA). You can design, build, and maintain custom agent workflows for corporate clients."
        ]
      },
      {
        title: "4 Paths to Monetization",
        content: [
          "• AAA (Services): Charge a setup fee ($2k-$10k) and a monthly retainer ($500-$2k) to maintain business workflows for local companies.",
          "• Micro-SaaS: Target a niche problem and build a simple visual agent wrapper. Charge a monthly subscription.",
          "• Digital Templates: Sell custom system prompts, make.com scenarios, or Flowise configurations on platforms like Gumroad.",
          "• Freelance: Offer agent deployment services on marketplaces like Upwork and Fiverr."
        ]
      }
    ],
    actionableSteps: [
      { task: "Identify 1 small local business that would benefit from automations.", description: "Think of local accountants, roofers, or real estate brokers.", completed: false }
    ],
    quiz: {
      question: "What is an 'AI Automation Agency' (AAA)?",
      options: [
        "A company that manufactures hardware computer parts.",
        "A service business that designs and implements AI workflow solutions for other companies.",
        "A legal agency monitoring AI laws.",
        "A game studio development house."
      ],
      correctIndex: 1,
      explanation: "An AAA helps businesses automate repetitive document work, data entries, and communications using modern AI API tools."
    }
  },
  {
    id: 13,
    title: "Advanced AI Concepts",
    subtitle: "Exploring Orchestration, State Machines, and Custom Evaluators",
    icon: "Award",
    sections: [
      {
        title: "Beyond Simple ReAct Loops",
        content: [
          "As you build larger agent systems, simple prompts will eventually fall short. You will need advanced control systems.",
          "This includes State Machines (where agents transition between explicit operational phases), Custom Evaluator loops, and Self-Reflection frameworks (where an executive agent grades code worksheets)."
        ]
      },
      {
        title: "State Machine Layouts",
        content: [
          "State machines prevent agents from going off-track. Instead of giving an agent full freedom, you restrict its available options based on its current state (e.g., 'Writing State' can only move to 'Review State')."
        ],
        diagram: {
          title: "Deterministic Agent State Transitions",
          type: "flow",
          nodes: [
            { id: "s1", label: "State: Initialize", type: "system", description: "Collects files" },
            { id: "s2", label: "State: Code Generator", type: "brain", description: "Writes Python modules" },
            { id: "s3", label: "State: Code Tester", type: "tool", description: "Executes unit scripts" },
            { id: "s4", label: "State: Human Feedback", type: "output", description: "Checks output with user before deploy" }
          ],
          edges: [
            { from: "s1", to: "s2" },
            { from: "s2", to: "s3" },
            { from: "s3", to: "s2", label: "If Tests Fail" },
            { from: "s3", to: "s4", label: "If Tests Pass" }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Draw a state-machine with 4 distinct phases for editing an article.", description: "Phases: Outline, Draft, Review, Publish.", completed: false }
    ],
    quiz: {
      question: "What is the primary benefit of a State Machine in agent routing?",
      options: [
        "It eliminates the need for APIs.",
        "It provides structure and constraints, making complex agent runs predictable.",
        "It saves files directly into memory.",
        "It speeds up internet browsing speeds."
      ],
      correctIndex: 1,
      explanation: "Restricting an agent's paths and instructions based on explicit states prevents it from getting lost in infinite reasoning loops."
    }
  },
  {
    id: 14,
    title: "Common Mistakes",
    subtitle: "Troubleshooting Guide for New Creators",
    icon: "ShieldAlert",
    sections: [
      {
        title: "The Pitfalls of Agent Development",
        content: [
          "Building agents is highly rewarding, but beginners often fall into common traps. Recognizing these early will save you time and prevent high API bills.",
          "Let's cover the three most common agent mistakes and how to solve them:"
        ]
      },
      {
        title: "Mistake 1: Infinite Loops & Runaway Cost",
        content: [
          "If an agent encounters a minor file error or gets confused, it may continuously search, fail, and retry forever, generating thousands of API requests.",
          "• Solution: Always set a hard limit on iterations (e.g. `max_loops = 5`). If the goal isn't achieved in 5 cycles, pause the agent and ask for human assistance."
        ]
      },
      {
        title: "Mistakes 2 & 3: Exposure of Keys & Overloading Tools",
        content: [
          "• Exposed Keys: Standard React codebases exposed to browsers can easily be scraped. Always secure your API keys on the server backend.",
          "• Too Many Tools: Equipping an agent with 30 tools slows it down and lowers accuracy. Instead, give each agent 3–5 highly specific tools and delegate tasks."
        ],
        diagram: {
          title: "Developer Best Practices vs Dangerous Mistakes",
          type: "comparison",
          comparisonRows: [
            {
              feature: "Max Loops Security",
              col1Label: "Beginner Trap",
              col1Value: "Infinite recursion loops resulting in high API charges",
              col2Label: "Production Guardbook",
              col2Value: "max_iterations=5 parameter; terminates safely if stuck"
            },
            {
              feature: "Tool Allocation",
              col1Label: "Beginner Trap",
              col1Value: "One agent with 15 complex tools gets confused easily",
              col2Label: "Production Guardbook",
              col2Value: "Divide work among 3 specialized agents, each with 2 tools"
            },
            {
              feature: "API Key Security",
              col1Label: "Beginner Trap",
              col1Value: "Keys hardcoded into public client files",
              col2Label: "Production Guardbook",
              col2Value: "Load from secure .env on a server backend"
            }
          ]
        }
      }
    ],
    actionableSteps: [
      { task: "Add loop counters to your Python scripts.", description: "Ensure your loop checks if index > threshold and stops automatically.", completed: false }
    ],
    quiz: {
      question: "What is the best way to safeguard against high API charges during agent tests?",
      options: [
        "Delete your dev environment.",
        "Never use tools in scripts.",
        "Set strict max iteration counters inside the execution logic.",
        "Run tests only at midnight."
      ],
      correctIndex: 2,
      explanation: "Enforcing a maximum iteration limit (like 5 loops) ensures stuck agents stop safely instead of generating runaway API charges."
    }
  },
  {
    id: 15,
    title: "Final AI Agent Project",
    subtitle: "The Complete CRM Business Assistant System",
    icon: "Rocket",
    sections: [
      {
        title: "Project Scope and Architecture Overview",
        content: [
          "To complete your journey, you will build a complete, highly practical project: a CRM Business Assistant.",
          "This modular full-stack application includes an interactive client dashboard, a server backend, Google Calendar scheduling tools, and a customer intake portal."
        ]
      },
      {
        title: "The Project System Flowchart",
        content: [
          "Here is how information flows through the completed Business Assistant system:"
        ],
        diagram: {
          title: "Complete Business Assistant System Architecture",
          type: "flow",
          nodes: [
            { id: "p1", label: "User Lead Form", type: "input", description: "Form receives name, query, and value size" },
            { id: "p2", label: "Express server API", type: "system", description: "Receives data payload" },
            { id: "p3", label: "Intelligence Agent", type: "brain", description: "Calculates priority and drafts intro reply" },
            { id: "p4", label: "Notion & Slack integrations", type: "output", description: "Database logged and sales channel notified" }
          ],
          edges: [
            { from: "p1", to: "p2" },
            { from: "p2", to: "p3" },
            { from: "p3", to: "p4" }
          ]
        }
      },
      {
        title: "Sample Project Script",
        content: [
          "Below is the complete Express server endpoint to run the priority router:"
        ],
        code: {
          language: "javascript",
          filename: "server_crm.js",
          code: `const express = require('express');
const app = express();
app.use(express.json());

// Intake endpoint for customer leads
app.post('/api/leads', async (req, res) => {
  const { name, email, request } = req.body;
  
  console.log(\`Received lead from \${name} (\${email})\`);
  
  // Predict priority based on keywords
  let priority = "Normal";
  if (request.toLowerCase().includes("budget") || request.toLowerCase().includes("urgent")) {
    priority = "High";
  }
  
  // Log inside CRM DB
  res.status(200).json({
    status: "Lead logged successfully",
    estimatedPriority: priority,
    recommendedNextStep: "Send scheduling link"
  });
});

app.listen(3000, () => console.log('CRM intake active on port 3000'));
`
        }
      }
    ],
    actionableSteps: [
      { task: "Deploy the CRM server block onto your personal machine.", description: "Send a mock JSON payload to verify the routing behavior.", completed: false }
    ],
    quiz: {
      question: "Which component coordinates CRM logic in this project?",
      options: [
        "A static document script.",
        "Express server API endpoints connected to the client application.",
        "An image file drawer.",
        "Third-party spreadsheets only."
      ],
      correctIndex: 1,
      explanation: "The Express API accepts leads, routes them through priority logic, and logs them in CRM databases automatically."
    }
  }
];

export const bonusSection = {
  title: "Bonus Section & Learning Resources",
  subtitle: "Take your skills even further",
  tools: [
    { name: "n8n.io", category: "No-Code Workflows", value: "Excellent choice for self-hosted visual API nodes." },
    { name: "LangGraph", category: "Developer Orchestrators", value: "Build robust, cyclic agent workflows with state control." },
    { name: "Phidata", category: "Agent Core", value: "Great for building agents with structured information returns." },
    { name: "LlamaIndex", category: "Vector databases & RAG", value: "Excellent framework for connecting structured external databases to LLMs." }
  ],
  communities: [
    { name: "CrewAI Discord", desc: "Active community with tens of thousands of members building real-world automation teams." },
    { name: "LangChain Community Discord", desc: "Great place to discuss code integrations, prompts, and vector pipelines." },
    { name: "Reddit r/LanguageTechnology", desc: "Scientific discussions, new research alerts, and system architecture deep-dives." }
  ],
  trends: [
    { trend: "Agentic Mesh", details: "Autonomous agent teams communicating using standardized JSON schemas without human coordination." },
    { trend: "Edge AI Agents", details: "Agents running on local desktops or phones, preventing cloud subscription costs." },
    { trend: "Hardware Interceptors", details: "Physical computer systems controlled directly by AI cursor operators." }
  ]
};

export const endingSection = {
  title: "Congratulations on Your Graduation!",
  subtitle: "Build. Automate. Scale.",
  content: [
    "You have successfully navigated from zero to agent master. We covered the foundational 4 pillars of AI Agents, studied single and multi-agent systems, wrote a functioning Python agent script, and understood vector databases, RAG structures, and no-code automation nodes.",
    "The agent revolution is just beginning. By mastering these concepts, you now hold the keys to automating repetitive manual workflows and designing next-generation business tools.",
    "The world is built by people who take action. Pick a repetitive problem, build an agentic model, and start scaling today! 🚀"
  ],
  actionPlan: [
    { step: "1. Build Your Core Script", detail: "Write a small 50-line Python or visual Flowise agent that reads an API and summarizes findings." },
    { step: "2. Connect 1 Live CRM/API Node", detail: "Connect the script to Notion, Gmail, or Slack to experience real-world interaction." },
    { step: "3. Join a Community Creator Hub", detail: "Share your agent's progress, collaborate, and learn from other creators." }
  ],
  certification: {
    recipientName: "AI Explorer",
    issueDate: "May 2026",
    credentialId: "AGENTIC-GRAD-2026-99"
  }
};
