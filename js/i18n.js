// Versão em inglês do aluOS.
// O idioma vem de localStorage ("alu.lang"); na primeira visita segue o idioma do navegador.
// 1) Troca o conteúdo do data.js (perfil, projetos, cursos, quarto) pela versão em inglês.
// 2) Traduz os textos fixos da interface (menus, janelas, botões) por um dicionário.
// 3) Os sites do Kez(i)avana, os jogos e o terminal usam o dicionário de js/i18n-sites.js (ALU.i18nMais).
(function () {
  const ALU = (window.ALU = window.ALU || {});
  let lang = null;
  try { lang = localStorage.getItem("alu.lang"); } catch {}
  if (lang !== "pt" && lang !== "en") lang = /^pt/i.test(navigator.language || "pt") ? "pt" : "en";
  ALU.lang = lang;
  ALU.T = (pt, en) => (lang === "en" ? en : pt);
  ALU.setLang = (l) => { try { localStorage.setItem("alu.lang", l); } catch {} location.reload(); };
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  if (lang !== "en") return;

  // ---------- conteúdo (data.js) ----------
  const P = window.PERFIL;
  Object.assign(P, {
    cargo: "Software developer",
    local: "Brazil",
    bio: [
      "Hi! I'm Aluísio. I like building products end to end: from the interface people touch to the API and database behind it.",
      "In my projects you'll find sites with 3D, AI agents for customer support, headless CMS integrations and shops that talk straight through WhatsApp.",
    ],
  });
  window.SOBRE_LIGADIN = `I build backend systems with C#, .NET and ASP.NET Core: REST APIs, integrations and services that run in production.

## Experience
At Intervalor, I maintained and evolved .NET applications running in production for multiple enterprise clients:
- Built REST APIs and integrations in a microservices and middleware architecture, including integration with LLM APIs
- Improved performance with Redis caching and decoupled services with RabbitMQ for asynchronous processing
- Debugged production issues with Kibana and Grafana, reducing incident recurrence and resolution time
- Supported releases of containerized services on Docker and Kubernetes, and took part in code reviews

## Projects
Deskmate – open-source AI agent for IT service desks. ASP.NET Core, PostgreSQL, EF Core and React, with a custom agent loop, adapters for LLM providers (Gemini, Groq, Ollama) and service desks, unit-tested business rules and CI with GitHub Actions.

Low-cost wearable fall detection system for older adults (undergraduate thesis) – IoT belt with ESP32, BLE and MQTT. A Random Forest model detected 98.8% of falls with 95.3% specificity and sends real-time alerts.

## Education
Bachelor's in Computer Science – Universidade Paulista (UNIP)

Stack: C# · .NET · ASP.NET Core · REST APIs · PostgreSQL · Redis · EF Core · RabbitMQ · Docker · Kubernetes · Microservices · xUnit · GitHub Actions · React · TypeScript · LLM Integration`;
  const SK = {
    csharp: "The language I use on the back end with .NET and ASP.NET Core. Example in this portfolio: Contentstack Delivery App (Razor Pages, dependency injection, API consumption).",
    typescript: "JavaScript with types. I use it on the front end with React and Next.js and in Node APIs. Example in this portfolio: Mirav (Next.js 16 + three.js).",
    javascript: "The foundation of everything on the web. This whole operating system is plain JavaScript, no framework and no build step.",
    docker: "Containers to run APIs and databases the same way on any machine. Example in this portfolio: Mirav's Go API runs in Docker.",
    redis: "In-memory cache and data to keep APIs fast: sessions, queues and responses stored for a few seconds.",
    postgresql: "Relational database I use with migrations and SQL queries. Example in this portfolio: Mirav (PostgreSQL 16).",
  };
  (window.SKILLS || []).forEach((s) => { if (SK[s.id]) s.texto = SK[s.id]; });
  const CE = {
    claude101: [null, "Claude 101 course from Claude Academy (Anthropic)."],
    cyber: [null, "Introduction to cybersecurity, by Cisco Networking Academy."],
    efset: ["EF SET official certificate 55/100 (B2 Upper Intermediate)", "English level B2, score 55/100 on EF SET."],
    linux: [null, "Linux fundamentals, by TCM Security."],
    one: ["Beginner Programming Program T6 - ONE", "Beginner Programming Program, class 6 of the ONE program (Oracle Next Education)."],
  };
  (window.CERTIFICADOS || []).forEach((c) => { const t = CE[c.id]; if (t) { if (t[0]) c.nome = t[0]; c.detalhe = t[1]; } });
  const QT = {
    spotify: ["Left monitor · Spotify", "The soundtrack of everything I code. This is my playlist.", "Listen on Spotify"],
    leetcode: ["Right monitor · LeetCode", "Where I practice logic and algorithms, one problem at a time.", "See my LeetCode"],
    luminaria: ["Lamp · found it!", "Paper lamp. Almost nobody notices it, but it's what gives the room this color at night."],
    janela: ["Window · late afternoon", "The best time of the day. I live in Brazil and work remotely."],
  };
  ((window.QUARTO || {}).pontos || []).forEach((p) => { const t = QT[p.id]; if (t) { p.titulo = t[0]; p.texto = t[1]; if (t[2]) p.linkTexto = t[2]; } });
  // projetos: os campos do data.js em inglês (as legendas seguem a ordem de imagens)
  const PJ = {
    mirav: {
      tipo: "Course project", contexto: "Team project: the class created MiraV, a beauty-tech startup. I was the CTO and built the website and the API.",
      resumo: "Marketing site for VisaVision, MiraV's smart mirror.",
      problema: "In salons and barbershops, clients hesitate and skip a service because they can't picture the result. VisaVision shows the cut, color or beard on their own reflection before the appointment, and the site had to sell that idea to salon owners.",
      descricao: "Company site with an interactive mirror on the home page, product, about, contact and careers pages, plus a QR code screen for the big display. Contact and application forms go to a custom Go API, with validation, per-visitor rate limiting and anonymized IPs.",
      destaques: ["Interactive mirror on the home page: switch between cut, color, beard and aesthetics", "Miro, a pixel art robot that explains each section", "Light theme and navy dark theme, in Portuguese, English and Spanish", "Go API using only the standard library, with tests; site exported as static"],
      aprendizados: ["Writing a Go API without a framework, with hand-made rate limiting and CORS", "Deploying the static site on Cloudflare and the API in Docker, each on its own free tier", "Translating a whole site into three languages without duplicating pages"],
      legendas: ["Home with the interactive mirror and Miro", "Navy dark theme", "The five mirror shapes", "Careers, with 17 openings", "On a phone"],
    },
    tcc: {
      nome: "Cinto Inteligente · fall detection",
      tipo: "Team capstone (TCC)", contexto: "Final project for my Computer Science degree at UNIP (2026), advised by Prof. Marco Gomes. I was the researcher and writer, and presented the problem, the hypothesis and the AI pipeline.",
      resumo: "Wearable belt that detects falls in older adults with AI, estimates the room area and alerts on Telegram.",
      problema: "After a fall, what matters most is how long it takes for someone to notice. Panic buttons depend on the person who fell, GPS fails indoors and cameras invade privacy. The project aims for an automatic alert, with no camera and cheap parts (frugal innovation).",
      descricao: "The belt (ESP32-C3 with an MPU6050 accelerometer and an AD8232 ECG) sends readings at 100 Hz over Bluetooth to antennas, which forward them over MQTT. On the computer, a Streamlit dashboard builds 2.5 s windows, computes 8 motion features and runs a Random Forest trained on the public SisFall dataset. When it detects a fall, it estimates the room quadrant from the antennas' signal strength and sends an alert on Telegram.",
      destaques: ["Random Forest validated per volunteer: 98.8% of falls detected and 95.3% accuracy on normal activities", "Indoor location from the RSSI of 3 BLE antennas, with confidence and hysteresis", "Low-cost hardware in 3D-printed cases", "Automatic Telegram alert and history in SQLite"],
      aprendizados: ["Adapting a public dataset to our sensor (200 to 100 Hz, same ranges as the MPU6050)", "Validating per volunteer so the model doesn't memorize the people it was trained on", "Writing and documenting scientific work as a team, including what hasn't been proven yet"],
      legendas: ["Streamlit monitoring dashboard", "Fall alert on Telegram", "The belt assembled in its 3D-printed case", "Belt schematic: ESP32-C3, MPU6050, AD8232 and batteries", "Five-layer architecture", "Detector confusion matrix"],
      equipe: ["Aluísio Alves · research and writing", "Enzo Orlandi · embedded system", "Erick Carvalho · architecture and software", "Kayky Crespo · PO and management"],
    },
    doce: {
      tipo: "Client", contexto: "Site built for Ana Beatriz, a baker, and deployed on Vercel.",
      resumo: "Bakery showcase where the order ends up ready on WhatsApp.",
      problema: "Orders came in by message and each one needed the same questions: size, flavor, quantity, delivery. The site asks those questions up front and hands over a ready conversation, without changing the way Ana already sells.",
      descricao: "People browse the menu, build their order (quantity, flavor, customization) and finish by chatting with the baker on WhatsApp, with the message already written. No cart, login or payment: the site presents the work and hands over a ready conversation.",
      destaques: ["Data-driven menu: each product defines its own questions", "Quantity, single choice, multiple choice and free text fields", "wa.me link built from the modal's choices", "Tests with Vitest and Playwright"],
      aprendizados: ["Listening to the client and cutting what she didn't need (cart, login, payment)", "Making content editable by a non-programmer: contact and menu in two files", "Shipping and maintaining a site someone uses for work"],
      legendas: ["Home page", "Menu with category filter", "Building a cake order", "On a phone"],
    },
    deskmate: {
      tipo: "Personal project · in progress", contexto: "My idea, design and code, from scratch. Open source (MIT). The images are design mockups of v0.1, not the running app.",
      resumo: "Open-source AI agent that plugs into any service desk: it helps the end user and the analyst.",
      problema: "Many IT tickets are repeated questions (\"what's the status of my ticket?\", \"the VPN won't connect\"). Employees wait and analysts spend time on what a lookup would solve. Deskmate automates that for any company: self-hosted, free to run and pluggable into the service desk it already uses (GLPI, Jira, Zammad or an in-house system).",
      descricao: "A self-hostable, open-source (MIT) AI agent for IT service desks. The employee describes the problem in a chat; the agent sets the priority, looks for similar tickets and opens or follows up on the ticket. The analyst sees everything in a dashboard. The agent isn't tied to one system: it talks to an ITicketSystem interface, and each service desk gets an adapter. Work in progress, with the domain written first and covered by tests.",
      destaques: ["ASP.NET Core (.NET 10) back end rewritten from scratch, with domain rules tested in xUnit", "One adapter per service desk behind the ITicketSystem interface; GLPI comes first", "Swappable AI providers (Gemini, Groq and Ollama) behind IChatModel, plus a basic mode without AI", "Its own agent loop instead of a framework, so there is no hidden behavior"],
      aprendizados: ["Designing for contributors: CI, Conventional Commits and community files from day one", "Dependency inversion in practice: swap Gemini for Ollama or GLPI for Jira without touching the agent", "Planning a small v0.1 and saying no (YAGNI) to queues, Redis and microservices"],
      legendas: ["Mockup: employee chat", "Mockup: analyst console", "Mockup: sign in"],
    },
    servicedesk: {
      tipo: "Personal project", contexto: "Open source (MIT). The company and the tickets are fictional. The screenshots show basic mode, which works without an AI key.",
      resumo: "An AI agent for IT support: it checks tickets, prepares new ones and calls an analyst when needed.",
      problema: "Letting an AI change tickets directly is risky: it can open duplicates, get a deadline wrong or show someone else's ticket. Here the model understands the conversation, but tested code decides priority, deadlines, privacy and duplicates.",
      descricao: "The employee describes the problem in a chat, and the agent checks their tickets, searches the help center and prepares drafts. No ticket is opened in the chat until the person confirms. If the case is critical or the agent isn't confident, the conversation goes to an analyst; if a ticket is overdue, the agent offers that option. The analyst follows everything in a console, with the reason behind each decision. If Gemini fails, Groq takes over; if both are down, a rule-based basic mode keeps answering. Tickets can also be opened through a Google form.",
      destaques: ["Every reply has a \"why?\" that shows what the agent understood, what it did and its confidence", "The agent prepares a draft and the ticket is only opened after confirmation, with no duplicates from double clicks or retries", "A company's own ticket system can be plugged in through an HTTP API, with shared tests every connector must pass", "Google Forms with the ticket system failing on purpose: 100 out of 100 tickets opened and no duplicates (local test)"],
      aprendizados: ["Separating the AI's job (understanding the conversation) from the code's job (deciding the rules)", "Idempotency in practice: retrying a request after an outage without opening the ticket twice", "Evaluating an agent's decisions with scored cases, on top of regular tests"],
      legendas: ["Employee chat: an overdue ticket, with the option to call an analyst", "The \"why?\" panel, with the decision record", "Analyst console, with the handoff summary"],
    },
    pocketnpc: {
      tipo: "Personal project", contexto: "It started in the same game as Lume and became an open-source (MIT) package for Unity: the code, the model and the training phrases are free to use.",
      resumo: "A Unity package with an already trained AI for game characters: small, offline and not generative.",
      problema: "Players want to type anything to a character, but a generative model needs a server or a strong machine and can make lines up. Pocket NPC only finds out what the message is about: the answer is always a line the game's author wrote.",
      descricao: "The player types anything, the model recognizes the topic and the character answers with a line written by the game's author. It ships with 100 topics in English and Portuguese, slang and typos included. To teach it a new topic, you write about 30 phrases and train in seconds, inside Unity. The model is a logistic regression over words, word pairs and pieces of words, in a 7 MB file read by plain C#.",
      destaques: ["Works offline, with no server, no key and no graphics card", "Trained from scratch on 21,000 phrases written for it", "Messages the character didn't understand go to a list, and one click teaches them", "Out of 102 possible topics, it finds the right one in 63% (English) and 64% (Portuguese) of the messages from 40 invented players, none used in training"],
      aprendizados: ["A small, classic model is enough when the task is understanding, not writing", "Measuring on messages outside the training set and publishing what the model gets wrong too", "Packaging for other people: a ready sample, tested versions and tests that run without Unity"],
      legendas: ["Illustration with real answers from the Innkeeper sample: the topic the model read and its chance"],
      stack: ["C#", "Unity", "Logistic regression", "NLP", ".NET 8", "GitHub Actions"],
    },
    lume: {
      tipo: "Personal project", contexto: "Open playtest of Lume, the AI in a psychological horror game I'm making in Unity. The code is MIT; her lines, face and character are reserved.",
      resumo: "A page to chat with Lume, the AI from my game, and find out what she doesn't understand yet.",
      problema: "Whoever writes the training phrases can't guess how other people type. Before putting Lume in the game, I needed real people talking to her and saying when an answer made no sense.",
      descricao: "People chat with Lume in Portuguese or English and mark whether each answer made sense. A custom model, trained from scratch, finds the topic of the message in about a millisecond, and Lume answers with hand-written lines, with no LLM. E-mails and long numbers are erased before anything is saved, and a message can only be published if the person agreed.",
      destaques: ["Its own language model, in a single Python or C# file, free to use in other games and bots", "Lume remembers the conversation, changes expression and asks when she isn't sure", "No sign-up: names and network addresses are not stored", "If someone seems to be in crisis, she drops the character and shows where to find help"],
      aprendizados: ["Collecting conversations with consent and storing as little as possible", "Writing the server with little more than Python's standard library, with per-visitor rate limiting", "Using the answers that made no sense to teach the model again"],
      legendas: ["Conversation in Portuguese", "The same page in English", "On a phone"],
    },
    pedidos: {
      tipo: "Team assignment (APS)", contexto: "Assignment for the Distributed Systems Development course (Computer Science, 8th semester).",
      resumo: "Orders API in FastAPI with PostgreSQL and a React interface for customers and admins.",
      problema: "The assignment asked for an orders API with real persistence, running in containers and reproducible with a single command, plus a web interface that used it.",
      descricao: "The customer picks a product from the catalog and places the order; the admin area lists, filters and changes order statuses. The FastAPI API follows layers (API, Service, Repository), computes the total with Decimal and stores it in PostgreSQL with a schema versioned by Alembic. The built frontend is served by the API itself, so everything starts with docker compose up.",
      destaques: ["API → Service → Repository layers, with tested business rules", "Money as Decimal and NUMERIC, never float", "Alembic migrations that run on their own when the container starts", "Integration tests that only run on a database ending in _test"],
      aprendizados: ["Persistence that survives a container restart (volume and stateless API)", "Serving the SPA and the API from the same origin without the fallback swallowing API routes", "Splitting the work in a team with a closed scope and a tag for the delivered version"],
      legendas: ["Customer catalog", "Admin: overview", "Admin: order list with filters", "Page that explains the architecture"],
    },
    contentstack: {
      tipo: "Study", contexto: "Project to learn how to work with a headless CMS in .NET.",
      resumo: "ASP.NET Core app that renders content from a headless CMS.",
      problema: "With a headless CMS, writers publish content without waiting for a deploy. The app has to fetch that content and build the pages, with nothing hardcoded.",
      descricao: "Razor Pages app that consumes structured content from Contentstack through the Content Delivery API and renders it on the server. No content is hardcoded. The client is registered once through dependency injection, which keeps presentation separate from data access.",
      destaques: ["Content model with a reference (author) and a global field (SEO)", "Contentstack client injected via DI as a singleton", "Credentials kept out of the repo with User Secrets", "Server-side rendering in C#, with failures handled without breaking the page"],
      aprendizados: ["When to use a reference (shares data) and when to use a global field (shares schema)", "Dependency injection in ASP.NET Core and why the client is a singleton", "Keeping secrets out of Git from the very first commit"],
      legendas: [],
    },
  };
  (window.PROJETOS || []).forEach((p) => {
    const t = PJ[p.id]; if (!t) return;
    Object.assign(p, { resumo: t.resumo, descricao: t.descricao, destaques: t.destaques, problema: t.problema, aprendizados: t.aprendizados });
    if (t.nome) p.nome = t.nome;
    if (p.contexto) p.contexto = { tipo: t.tipo, texto: t.contexto };
    (p.imagens || []).forEach((im, i) => { if (t.legendas[i]) im.legenda = t.legendas[i]; });
    if (t.equipe) p.equipe = t.equipe;
    if (t.stack) p.stack = t.stack;
  });

  // ---------- interface ----------
  const D = {
    "Sobre mim": "About me", "Projetos": "Projects", "Contatos": "Contacts", "Skills": "Skills", "Painel de controle": "Control panel", "Lixeira": "Recycle bin",
    "↻ Reiniciar": "↻ Restart", "⏻ Desligar": "⏻ Shut down", "iniciar": "start", "Iniciar": "Start", "Iniciar pesquisa": "Start search", "Pesquisar": "Search",
    "Reiniciar": "Restart", "Desligar": "Shut down", "Nada encontrado.": "Nothing found.",
    "aluOS 2.0 — carregando": "aluOS 2.0 — loading", "verificando memória .............. ok": "checking memory ................. ok",
    "abrindo a savana (Kez(i)avana) ... ok": "opening the savanna (Kez(i)avana) ok", "carregando projetos (4) ........... ok": "loading projects (4) .............. ok",
    "alimentando o pato do Peep Studio . ok": "feeding the Peep Studio duck .... ok", "conectando ao MessagerTale ....... ok": "connecting to MessagerTale ....... ok",
    "clique para pular": "click to skip",
    "Arquivo": "File", "Editar": "Edit", "Exibir": "View", "Favoritos": "Favorites", "Ajuda": "Help", "Endereço": "Address", "Formatar": "Format",
    "Tarefas": "Tasks", "Outros locais": "Other places", "Clique duas vezes para abrir.": "Double-click to open.",
    "Minimizar": "Minimize", "Maximizar": "Maximize", "Fechar": "Close", "Voltar": "Back", "Avançar": "Forward", "Ir": "Go", "Pronto": "Done",
    "Papel de parede": "Wallpaper", "Tema": "Theme", "Cor das janelas": "Window color", "Sistema": "System", "Conquistas": "Achievements", "Noite": "Night", "Savana": "Savanna", "Estrada 57": "Road '57", "Céu Aero": "Aero sky",
    "aluOS 2.0 · pixel por pixel, em HTML, CSS e JavaScript.": "aluOS 2.0 · pixel by pixel, in HTML, CSS and JavaScript.",
    "4 itens · clique para espiar": "4 items · click to peek", "Esvaziar? Melhor não. Eles me ensinaram muito.": "Empty it? Better not. They taught me a lot.",
    "quarto_360.png - Visualizador 360°": "quarto_360.png - 360° Viewer", "sobre_mim.txt - Bloco de notas": "sobre_mim.txt - Notepad",
    "Monitor esquerdo": "Left monitor", "Monitor direito": "Right monitor", "Janela": "Window", "Luminária": "Lamp", "Carregando o quarto…": "Loading the room…",
    "Arraste para olhar em volta · role para aproximar · clique nos": "Drag to look around · scroll to zoom · click the",
    "Não consegui carregar o visualizador 3D. Verifique a conexão.": "Couldn't load the 3D viewer. Check your connection.",
    "Projeto": "Project", "Depurar": "Debug", "■ Parar": "■ Stop", "▶ Executar": "▶ Run", "GERENCIADOR DE SOLUÇÕES": "SOLUTION EXPLORER", "só leitura": "read-only",
    "+ arquivo": "+ file", "Criar": "Create", "Cancelar": "Cancel", "SAÍDA": "OUTPUT", "limpar": "clear", "ENTRADA (stdin) · uma linha por input()": "INPUT (stdin) · one line per input()",
    "Aluisio.cs · C# · só leitura": "Aluisio.cs · C# · read-only", "Executar (Ctrl+Enter)": "Run (Ctrl+Enter)", "Novo arquivo": "New file", "nome": "name",
    "Nome do arquivo": "File name", "Linguagem": "Language", "Apagar": "Delete", "Editor de código": "Code editor", "Limpar saída": "Clear output", "ex.: Ana": "e.g. Ana",
    "Início": "Home", "· Rede · Vagas · Mensagens ·": "· Network · Jobs · Messaging ·", "Eu": "Me", "500+ conexões (na savana)": "500+ connections (in the savanna)",
    "Sair da savana: abrir perfil real ↗": "Leave the savanna: open real profile ↗", "Mandar mensagem": "Message", "Sobre": "About", "Cursos": "Courses",
    "Competências": "Skills", "Licenças e certificações": "Licenses & certifications", "Experiência": "Experience", "Atividade": "Activity", "Abrir Kez(i)avana": "Open Kez(i)avana", "Abrir Terminal": "Open Terminal", "Abrir no Peep Studio": "Open in Peep Studio",
    "Abrir site": "Open site", "Ver no LigadIn": "See on LigadIn", "Ver no DogHub": "See on DogHub", "Abrir projeto": "Open project", "Ver código": "See code", "Descrição:": "Description:", "Destaques": "Highlights", "Stack": "Stack", "Emissor:": "Issuer:", "Tipo:": "Type:",
    "Geral": "General", "Organizar ícones": "Arrange icons", "Personalizar…": "Customize…", "Próximo papel de parede": "Next wallpaper", "em breve": "coming soon",
    "Agora é seguro desligar o computador.": "It's now safe to turn off your computer.", "(ou clique para ligar de novo)": "(or click to turn it back on)",
    "Status: online": "Status: online", "aluisio.dev acabou de entrar": "aluisio.dev just signed in", "tá por aí? 👀": "you there? 👀", "oiii": "hiii",
    "Zizi, o mascote do aluOS": "Zizi, the aluOS mascot", "Moro aqui na área de trabalho. Clique em mim se precisar de alguma coisa!": "I live here on the desktop. Click me if you need anything!",
    "Oi! Em que posso ajudar?": "Hi! How can I help?", "Me dá uma dica": "Give me a tip", "Conta uma piada": "Tell me a joke", "Bora jogar da velha": "Let's play tic-tac-toe",
    "Dança!": "Dance!", "Falar com o Aluísio": "Talk to Aluísio", "Vai descansar": "Go rest", "Outra!": "Another!", "Valeu": "Thanks", "Voltar! ⚔️": "I'm back! ⚔️", "Voltei! ⚔️": "I'm back! ⚔️",
    "Tá bom! Se sentir saudade, clique no meu ícone ao lado do relógio. 💤": "Okay! If you miss me, click my icon next to the clock. 💤",
    "Clique duas vezes numa pasta para abrir. Clássico.": "Double-click a folder to open it. Classic.",
    "O Peep Studio roda Python, JavaScript e C# de verdade. Crie um arquivo na pasta meus-codigos!": "Peep Studio runs real Python, JavaScript and C#. Create a file in the meus-codigos folder!",
    "No MessagerTale dá pra escrever o que quiser. E até ensinar frases novas.": "In MessagerTale you can type anything. You can even teach it new phrases.",
    "O quarto_360 dá pra girar com o mouse. Os monitores têm links.": "You can spin quarto_360 with the mouse. The monitors have links.",
    "A playlist inteira está no musikzify, lá no Kez(i)avana.": "The whole playlist is on musikzify, in Kez(i)avana.",
    "O Painel de controle mostra quantas conquistas você já achou.": "The Control panel shows how many achievements you've found.",
    "Dica secreta: o terminal conhece mais comandos do que o 'ajuda' mostra.": "Secret tip: the terminal knows more commands than 'help' shows.",
    "Me desafia no Jogo da velha do clicajogos. Eu não perco fácil. 😏": "Challenge me at tic-tac-toe on clicajogos. I don't lose easily. 😏",
    "Conquista desbloqueada": "Achievement unlocked", "Idioma": "Language",
    "Pesquise na savana ou digite um endereço": "Search the savanna or type an address",
  };
  const RX = [
    [/^C:\\Usuários\\Aluísio\\(.*)$/, (m, x) => "C:\\Users\\Aluísio\\" + (D[x] || x)],
    [/^(\d+) itens$/, (m, n) => n + " items"], [/^(\d+) objeto\(s\)$/, (m, n) => n + " object(s)"],
    [/^(\d+) de (\d+) encontradas$/, (m, a, b) => `${a} of ${b} found`],
    [/^Conquista desbloqueada · (.*)$/, (m, x) => "Achievement unlocked · " + x],
    [/^Propriedades de (.*)$/, (m, x) => "Properties of " + x],
  ];
  const tr = (t) => {
    const k = t.trim(); if (!k) return null;
    if (D[k]) return t.replace(k, D[k]);
    for (const [re, f] of RX) { const m = k.match(re); if (m) return t.replace(k, f(...m)); }
    return null;
  };
  // mais traduções (sites, jogos, terminal) chegam por aqui
  ALU.i18nMais = (dic, rx) => { Object.assign(D, dic || {}); (rx || []).forEach((r) => RX.push(r)); };
  // não traduz o que a pessoa ou o bot escrevem, nem código
  const PULA = ".chat-log,.peep-code,.src,script,style,.sms-log,.no-tr,.cc-msgs";
  function traduzir(raiz) {
    if (raiz.nodeType === 3) { if (raiz.parentElement && (raiz.parentElement.closest(PULA) || raiz.parentElement.tagName === "TEXTAREA")) return; const r = tr(raiz.nodeValue); if (r !== null && r !== raiz.nodeValue) raiz.nodeValue = r; return; }
    if (raiz.nodeType !== 1 || (raiz.closest && raiz.closest(PULA))) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: (n) => (n.nodeType === 1 && n.matches(PULA) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    let n = raiz;
    do {
      if (n.nodeType === 3) { if (n.parentElement && n.parentElement.tagName === "TEXTAREA") continue; const r = tr(n.nodeValue); if (r !== null && r !== n.nodeValue) n.nodeValue = r; }
      else for (const a of ["placeholder", "title", "aria-label"]) { const v = n.getAttribute(a); if (v) { const r = tr(v); if (r !== null && r !== v) n.setAttribute(a, r); } }
    } while ((n = w.nextNode()));
  }
  ALU.traduzir = traduzir;
  const obs = new MutationObserver((ms) => ms.forEach((m) => {
    if (m.type === "characterData") traduzir(m.target);
    else m.addedNodes.forEach(traduzir);
  }));
  const ligar = () => { traduzir(document.body); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) ligar(); else document.addEventListener("DOMContentLoaded", ligar);
  document.title = "aluOS · Aluísio's portfolio";
})();
