/* =========================================================
   SITE CONTENT: edit this file to update your portfolio.
   No HTML knowledge needed. Save and refresh the page.
   ========================================================= */

window.SITE_DATA = {
  /* ---------------- PROJECTS ----------------
     image:    path to a screenshot, e.g. "assets/images/project1.png"
               (leave "" to show a gradient card with the icon)
     imageFit: "contain" for charts/diagrams that shouldn't be cropped
     category: used for the filter buttons
  */
  projects: [
    {
      title: "Bookstore Enterprise REST API",
      description: "Production-ready inventory API with JWT authentication, Redis caching, advanced search filters and one-command Docker Compose deployment.",
      category: "Backend",
      tags: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Redis", "JWT", "Docker"],
      github: "https://github.com/sahilpadghamod/Bookstore_api",
      image: "",
      icon: "📚"
    },
    {
      title: "Nova Voice Assistant",
      description: "Hands-free desktop assistant that runs local OS commands by voice and falls back to Google Gemini for open-ended questions.",
      category: "AI",
      tags: ["Python 3.12", "Gemini API", "SpeechRecognition", "pywin32"],
      github: "https://github.com/sahilpadghamod/Voice_Assistance-application",
      image: "",
      icon: "🎙️"
    },
    {
      title: "Sales Data Analysis Tool",
      description: "Reads sales data from CSV, aggregates revenue per category with Pandas and exports a high-resolution chart report.",
      category: "Data",
      tags: ["Pandas", "Matplotlib", "CSV"],
      github: "https://github.com/sahilpadghamod/Data-Analysis-on-CSV-Files",
      image: "assets/images/sales-chart.png",
      imageFit: "contain",
      icon: "📊"
    },
    {
      title: "News Headlines Web Scraper",
      description: "Scrapes the latest headlines from BBC News, removes duplicates and saves a clean numbered list to a file.",
      category: "Automation",
      tags: ["Requests", "BeautifulSoup", "Web Scraping"],
      github: "https://github.com/sahilpadghamod/Web-Scraper-for-News-Headlines-using-python",
      image: "assets/images/scraper.png",
      icon: "📰"
    },
    {
      title: "REST API with Flask",
      description: "A clean CRUD REST API for managing users, with proper status codes, validation and JSON error handling.",
      category: "Backend",
      tags: ["Flask", "REST", "JSON"],
      github: "https://github.com/sahilpadghamod/Build-a-REST-API-with-Flask",
      image: "",
      icon: "🧩"
    },
    {
      title: "CRM Ticket Module",
      description: "A support-ticket module for a CRM, letting teams create, track and manage customer tickets in a web interface.",
      category: "Web",
      tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
      github: "https://github.com/sahilpadghamod/Laravel-CRM-Ticket-Module",
      image: "",
      icon: "🎫"
    },
    {
      title: "To-Do List App",
      description: "Terminal app to view, add and remove daily tasks, with tasks saved to a file between sessions.",
      category: "CLI",
      tags: ["Python", "File I/O"],
      github: "https://github.com/sahilpadghamod/TO-DO-List-application-using-Python",
      image: "assets/images/todo.png",
      icon: "✅"
    },
    {
      title: "Command-Line Calculator",
      description: "A chained calculator where each result carries into the next operation, with clear and quit commands.",
      category: "CLI",
      tags: ["Python", "CLI"],
      github: "https://github.com/sahilpadghamod/calculator_using_python",
      image: "assets/images/calculator.png",
      icon: "🧮"
    },
    {
      title: "Who Wants to Be a Millionaire",
      description: "A quiz game inspired by the TV show, with 11 rising prize levels and multiple-choice questions.",
      category: "CLI",
      tags: ["Python", "Game"],
      github: "https://github.com/sahilpadghamod/WHO-WANTS-TO-BE-THE-MILLIONAIRE-GAME",
      image: "",
      icon: "💰"
    }
  ],

  /* ---------------- YOUTUBE CHANNELS ---------------- */
  channels: [
    {
      name: "History Lens",
      handle: "@worldhistorylenshindi",
      url: "https://www.youtube.com/@worldhistorylenshindi",
      initials: "HL",
      description: "The history of every nation, from great wars to untold stories, in simple, engaging Hindi."
    },
    {
      name: "History Saved",
      handle: "@HistorySaved",
      url: "https://www.youtube.com/@HistorySaved",
      initials: "HS",
      description: "Empires, legends and corporate wars, told in crisp 2D anime-style storytelling in Hindi."
    }
  ],

  /* ---------------- LONG-FORM VIDEOS ----------------
     youtubeId: the part after "watch?v=" in a YouTube link.
     The video with featured: true is shown large at the top.
  */
  videos: [
    {
      youtubeId: "qnf457YZe-Y",
      title: "History of Russia: Rise of the Russian Empire & Beyond",
      description: "From the first Rus' princes to tsars, revolution and the modern Russian state.",
      channel: "History Lens",
      tools: ["Hindi", "20 min"],
      featured: true
    },
    {
      youtubeId: "Bv96teXknVw",
      title: "भारत का 5,000 साल का इतिहास | History of India",
      description: "Five thousand years of Indian history in one sweeping story.",
      channel: "History Lens",
      tools: ["Hindi", "33 min"]
    },
    {
      youtubeId: "Y4unWWtbDNg",
      title: "East India Company Ne Poore India Ko Ghulam Kaise Banaya?",
      description: "How a trading company ended up ruling an entire subcontinent.",
      channel: "History Saved",
      tools: ["Hindi", "7 min"]
    },
    {
      youtubeId: "s3fxmstwKZ0",
      title: "From Persia to Khamenei: How Iran Changed Forever",
      description: "The story of Iran, from ancient Persian empires to the Islamic Republic.",
      channel: "History Lens",
      tools: ["Hindi", "30 min"]
    },
    {
      youtubeId: "sISwysHMISw",
      title: "China vs USA: Who is the Real Superpower?",
      description: "How China rose to challenge America, and what the rivalry looks like today.",
      channel: "History Lens",
      tools: ["Hindi", "41 min"]
    },
    {
      youtubeId: "kjDld-K7STo",
      title: "Vietnam War Explained | कैसे वियतनाम ने अमेरिका को हराया?",
      description: "How Vietnam defeated the world's most powerful military.",
      channel: "History Lens",
      tools: ["Hindi", "24 min"]
    }
  ],

  /* ---------------- SHORTS ----------------
     youtubeId: the part after "/shorts/" in a Shorts link.
  */
  shorts: [
    { youtubeId: "Y6QjU099Pyw", title: "Harappa Civilization: Part 1", channel: "History Lens" },
    { youtubeId: "0o55r0MWVxE", title: "Jab Ek Cold Drink Company Ne Khareed Li Duniya Ki 6th Sabse Badi Navy!", channel: "History Saved" },
    { youtubeId: "ib4-vtctIzs", title: "Alexander: The Unstoppable Conqueror", channel: "History Lens" },
    { youtubeId: "lL0vlLEJNK8", title: "Shivaji Maharaj | History of India", channel: "History Lens" },
    { youtubeId: "TJWue_zywYM", title: "Samrat Ashoka | History of India", channel: "History Lens" },
    { youtubeId: "SPAUZa9Q8II", title: "Chanakya: Mastermind of the Maurya Empire", channel: "History Lens" },
    { youtubeId: "6NJ5rbeidxU", title: "How a trading company created a private army and ruled India", channel: "History Saved" },
    { youtubeId: "MT7IeFENU-s", title: "The Pharaoh's Erasable Hieroglyph", channel: "History Saved" }
  ],

  /* ---------------- SKILLS ---------------- */
  skills: [
    {
      title: "Python & Backend",
      icon: "🐍",
      size: "large",
      items: ["Python 3.12", "FastAPI", "Flask", "SQLAlchemy", "Pydantic v2", "REST APIs", "JWT Auth", "Uvicorn"]
    },
    {
      title: "Databases",
      icon: "🗄️",
      items: ["PostgreSQL", "MySQL", "SQLite", "Redis"]
    },
    {
      title: "AI Video Tools",
      icon: "🎬",
      size: "large",
      items: ["Google Flow", "Gemini AI Pro", "ElevenLabs", "CapCut", "ChatGPT", "Claude", "NotebookLM"]
    },
    {
      title: "Data & Automation",
      icon: "⚙️",
      items: ["Pandas", "Matplotlib", "BeautifulSoup", "Requests", "Gemini API"]
    },
    {
      title: "Dev Tools",
      icon: "🛠️",
      items: ["Git & GitHub", "Docker", "Postman", "VS Code"]
    },
    {
      title: "Web",
      icon: "🌐",
      items: ["HTML & CSS", "JavaScript", "PHP", "Laravel"]
    },
    {
      title: "Storytelling",
      icon: "📜",
      items: ["Research", "Scriptwriting", "Hindi voiceover", "2D animation", "YouTube Shorts"]
    }
  ],

  /* ---------------- SERVICES ---------------- */
  services: [
    {
      icon: "🐍",
      title: "Backend & APIs",
      description: "Fast, secure REST APIs with FastAPI or Flask, with authentication, databases and Docker."
    },
    {
      icon: "⚙️",
      title: "Automation",
      description: "Python scripts, scrapers and data tools that save you hours of repetitive work."
    },
    {
      icon: "🎬",
      title: "AI Video Production",
      description: "AI-animated explainer and history videos, from research and script to voice and edit."
    },
    {
      icon: "📈",
      title: "YouTube Content",
      description: "Long-form videos and Shorts for faceless channels, made end to end with AI tools."
    }
  ],

  /* ---------------- BLOG ----------------
     link: URL to the post (Medium, Hashnode, Dev.to, or your own page)
  */
  blog: [
    {
      title: "How I make AI-animated history videos",
      excerpt: "My workflow with Google Flow, Gemini, ElevenLabs and CapCut, from research to final edit.",
      date: "Coming soon",
      tag: "AI Video",
      link: "#"
    },
    {
      title: "Building a production-ready API with FastAPI",
      excerpt: "Lessons from my Bookstore API: JWT auth, Redis caching, PostgreSQL and Docker Compose.",
      date: "Coming soon",
      tag: "Python",
      link: "#"
    },
    {
      title: "What I learned in a 45-day Python internship",
      excerpt: "A new project every few days. Here's what shipping fast taught me about writing Python.",
      date: "Coming soon",
      tag: "Career",
      link: "#"
    }
  ]
};
