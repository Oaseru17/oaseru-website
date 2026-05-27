interface TocItem {
  id: string;
  label: string;
}

interface BlogContent {
  emoji: string;
  toc: TocItem[];
  html: string;
}

const blogContentSeries: Record<string, BlogContent> = {
  'hooks-and-loops-automation-glue': {
    emoji: '\uD83E\uDE9D',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'what-are-hooks', label: 'What Are Hooks?' },
      { id: 'hook-pre-session', label: 'Hook 1: PreSession' },
      { id: 'hook-post-task', label: 'Hook 2: PostTask' },
      { id: 'hook-post-tool-use', label: 'Hook 3: PostToolUse' },
      { id: 'hook-post-approval', label: 'Hook 4: PostApproval' },
      { id: 'setting-up-hooks', label: 'How to Set Up Hooks' },
      { id: 'bottom-line', label: 'Bottom Line' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Automation Glue for AI Agents</h2>
<p>Most people think of AI agents as a single prompt that generates code. But generating code is the easy part. The hard part is everything around it: loading context, enforcing quality, gating destructive actions, and capturing what was learned so the next session is better than the last.</p>

<p>That is what hooks do. They are the invisible glue that turns a one-shot AI session into a repeatable, self-improving workflow. Without hooks, every session starts from scratch. With hooks, every session builds on the last one.</p>

<div class="highlight">
<p>Hooks are what separate a developer who uses AI from a developer who has built an AI-powered engineering system.</p>
</div>

<h2 id="what-are-hooks">What Are Hooks?</h2>
<p>A hook is code that runs automatically at a specific trigger point in the agent lifecycle. You do not call hooks manually. They fire when a particular event occurs:</p>

<ul>
<li><strong>Before a session starts</strong>: load context, check pending work, set up the environment.</li>
<li><strong>After a task completes</strong>: run quality checks, enforce review rules, validate output.</li>
<li><strong>When a tool is called</strong>: gate destructive actions, log tool usage, inject permissions.</li>
<li><strong>After confirmation or approval</strong>: capture learnings, update documentation, close the feedback loop.</li>
</ul>

<p>Hooks are not unique to AI. If you have used Git hooks (pre-commit, post-merge), CI/CD pipelines, or middleware in Express.js, you already understand the concept. The difference is that AI agent hooks operate at a higher level: they govern an entire autonomous workflow, not just a single command.</p>

<h2 id="hook-pre-session">Hook 1: PreSession, Loading the Right Context</h2>
<p>The PreSession hook fires before the agent begins any work. Its job is to make sure the agent starts with the right context, not a blank slate.</p>

<p>What a PreSession hook typically does:</p>

<ul>
<li>Loads the orchestration skill or planner skill relevant to the current project.</li>
<li>Checks for pending work: are there open tickets, unfinished tasks, or blocked items?</li>
<li>Reads the project state file to understand what was done in previous sessions.</li>
<li>Sets environment variables or configuration that the agent will need.</li>
</ul>

<p>Without a PreSession hook, you start every session by manually explaining context. With one, the agent picks up where it left off. This is the difference between a tool and a system.</p>

<div class="highlight">
<p>The best PreSession hook makes the agent feel like it has memory, even though every session is stateless.</p>
</div>

<h2 id="hook-post-task">Hook 2: PostTask, Enforcing Quality at the Gate</h2>
<p>The PostTask hook fires after the agent finishes a unit of work. This is where quality enforcement happens automatically, without you having to remember to check.</p>

<p>The most important rule a PostTask hook enforces:</p>

<div class="highlight">
<p>The reviewer must not be the implementer.</p>
</div>

<p>This principle applies to human teams and it applies to AI agents. If the same model instance that wrote the code also reviews the code, you get confirmation bias, not quality assurance. The PostTask hook can:</p>

<ul>
<li>Route the output to a separate review agent or a different model entirely.</li>
<li>Run automated checks: linting, type checking, test execution.</li>
<li>Verify that acceptance criteria from the spec have been met.</li>
<li>Block the task from moving to "done" until review passes.</li>
</ul>

<p>This is how you prevent the most common failure mode of AI-assisted development: code that looks correct but was never actually validated by an independent eye.</p>

<h2 id="hook-post-tool-use">Hook 3: PostToolUse, The Permission Gate</h2>
<p>The PostToolUse hook fires every time the agent calls a tool. This is your permission gate for destructive or sensitive actions.</p>

<p>Consider what an AI agent can do with tool access: it can delete files, run shell commands, push to Git, modify databases, and call external APIs. Not all of these actions should happen without oversight.</p>

<p>A PostToolUse hook can:</p>

<ul>
<li>Block destructive actions (force push, hard reset, file deletion) unless explicitly approved.</li>
<li>Require human confirmation for actions that affect production systems.</li>
<li>Log every tool call for audit trails.</li>
<li>Inject safety checks, for example preventing commits that contain secrets or credentials.</li>
</ul>

<p>This is human-in-the-loop by automation. You do not need to watch every action the agent takes. You define the rules once, and the hook enforces them every time. The agent operates freely within safe boundaries, and you only get pulled in when something crosses a threshold.</p>

<div class="highlight">
<p>PostToolUse hooks let you give the agent autonomy without giving it unchecked power.</p>
</div>

<h2 id="hook-post-approval">Hook 4: PostApproval, Closing the Learning Loop</h2>
<p>The PostApproval hook fires after you approve a completed task. This is the most underrated hook because it is what makes your system self-improving.</p>

<p>What a PostApproval hook does:</p>

<ul>
<li>Captures learnings from the session back into CLAUDE.md, knowledge files, or project documentation.</li>
<li>Updates the project state so the next session knows what was accomplished.</li>
<li>Records API quirks, configuration gotchas, or pitfalls encountered during implementation.</li>
<li>Logs architecture decisions that were made and why.</li>
</ul>

<p>Without this hook, every useful insight discovered during a session is lost when the session ends. With it, your system accumulates institutional knowledge automatically. The tenth session is smarter than the first. The hundredth session has a deep knowledge base that no single developer could maintain manually.</p>

<p>This is self-learning by default. You do not need to remember to document what happened. The hook does it for you, every time, without exception.</p>

<h2 id="setting-up-hooks">How to Set Up Hooks</h2>
<p>Hooks are configured in two places:</p>

<p><strong>1. The settings file:</strong> <code>.claude/settings.json</code> defines which hooks are active and what triggers them. This is where you declare the hook type (PreSession, PostTask, PostToolUse, PostApproval) and point to the script that runs.</p>

<p><strong>2. The hooks directory:</strong> <code>hooks/</code> contains the actual shell scripts or executables that run when a hook fires. Each script receives context about the current event: what tool was called, what task completed, what was approved.</p>

<p>A typical hooks directory looks like this:</p>

<ul>
<li><code>hooks/pre-session.sh</code>: loads skill, checks pending work, sets context.</li>
<li><code>hooks/post-task.sh</code>: runs quality checks, routes to reviewer.</li>
<li><code>hooks/post-tool-use.sh</code>: gates destructive actions, logs tool calls.</li>
<li><code>hooks/post-approval.sh</code>: captures learnings, updates project state.</li>
</ul>

<p>The scripts are simple. Most are under 50 lines of bash. The power comes from the fact that they run automatically, consistently, and without human intervention. You write them once and they enforce your workflow forever.</p>

<h2 id="bottom-line">Bottom Line</h2>
<p>Hooks are what Level 5 (Harness Builder) looks like in practice. At Level 5, you are not just using AI to write code. You have built a system where AI operates within defined boundaries, enforces quality automatically, gates dangerous actions, and learns from every session.</p>

<div class="highlight">
<p>The four hooks (PreSession, PostTask, PostToolUse, PostApproval) are the minimum viable automation layer for any serious AI-assisted engineering workflow.</p>
</div>

<p>Without hooks, you are supervising every step. With hooks, the system supervises itself and only pulls you in when it matters. That is the difference between using AI and building with AI.</p>
`,
  },

  'orchestration-patterns-ai-agents': {
    emoji: '\uD83C\uDFBC',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'sequential-chain', label: '1. Sequential Chain' },
      { id: 'parallel-fan-out', label: '2. Parallel Fan-Out' },
      { id: 'supervisor-dispatch', label: '3. Supervisor / Dispatch' },
      { id: 'multi-model', label: '4. Multi-Model' },
      { id: 'feedback-loop', label: '5. Feedback Loop' },
      { id: 'reviewer-not-implementer', label: 'The Reviewer Does Not Equal the Implementer' },
      { id: 'gas-town', label: 'Gas Town: Level 9 in Practice' },
      { id: 'conclusion', label: 'Choosing the Right Pattern' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">From Solo to Swarm</h2>
<p>A single AI agent can write a function, fix a bug, or generate a test. But real engineering work is not a single task. It is a chain of tasks with dependencies, reviews, rollbacks, and parallel workstreams. Once you move beyond one-shot prompts, you need orchestration: a way to coordinate multiple agents working together.</p>

<p>There are five core orchestration patterns. Each solves a different problem, and the best systems combine several of them. Understanding these patterns is the difference between running one agent at a time and running a coordinated engineering team of agents.</p>

<h2 id="sequential-chain">1. Sequential Chain (A then B then C)</h2>
<p>The simplest pattern. One agent finishes, the next one starts. Output from step A becomes input for step B.</p>

<p><strong>How it works:</strong></p>

<ul>
<li>Agent A writes the implementation.</li>
<li>Agent B writes tests for that implementation.</li>
<li>Agent C reviews both and produces a summary.</li>
</ul>

<p><strong>When to use it:</strong></p>

<ul>
<li>Tasks with strict dependencies, where each step needs the previous step's output.</li>
<li>Simple workflows where order matters more than speed.</li>
<li>When you need predictability and easy debugging.</li>
</ul>

<p><strong>Limitation:</strong> It is slow. If Agent A takes 10 minutes, Agent B waits 10 minutes before it can start. Total time is the sum of all steps.</p>

<h2 id="parallel-fan-out">2. Parallel Fan-Out (Multiple Agents Simultaneously)</h2>
<p>Multiple agents work on independent tasks at the same time. A coordinator dispatches work and merges the results when all agents finish.</p>

<p><strong>How it works:</strong></p>

<ul>
<li>Coordinator breaks the work into independent units.</li>
<li>Agent A implements feature X. Agent B implements feature Y. Agent C writes documentation.</li>
<li>When all finish, the coordinator merges results and resolves conflicts.</li>
</ul>

<p><strong>When to use it:</strong></p>

<ul>
<li>Tasks that are independent, with no shared state or dependencies between them.</li>
<li>Large workloads that benefit from parallelism.</li>
<li>When total time matters more than individual task complexity.</li>
</ul>

<p><strong>Limitation:</strong> Merge conflicts. If Agent A and Agent B both modify the same file, the coordinator must resolve the conflict. This requires good task decomposition upfront.</p>

<div class="highlight">
<p>Parallel fan-out cuts total time from the sum of all tasks to the duration of the longest single task.</p>
</div>

<h2 id="supervisor-dispatch">3. Supervisor / Dispatch (Orchestrator Delegates to Specialists)</h2>
<p>A central orchestrator agent reads the task, decides which specialist agent should handle it, and delegates. The orchestrator does not do the work itself; it routes.</p>

<p><strong>How it works:</strong></p>

<ul>
<li>The orchestrator receives a ticket or task.</li>
<li>It reads the skill target, analyses the requirements, and selects the right specialist (backend agent, test agent, infrastructure agent, etc.).</li>
<li>The specialist executes the task and reports back.</li>
<li>The orchestrator decides the next step: another specialist, a review, or completion.</li>
</ul>

<p><strong>When to use it:</strong></p>

<ul>
<li>Complex projects with many domains (backend, frontend, testing, infrastructure).</li>
<li>When different tasks require different expertise or context.</li>
<li>When you want a single point of coordination.</li>
</ul>

<p><strong>Limitation:</strong> The orchestrator becomes a bottleneck if it is too slow or makes poor routing decisions. The quality of the system depends on how well the orchestrator understands the task.</p>

<h2 id="multi-model">4. Multi-Model (Different Models for Different Jobs)</h2>
<p>Not all AI models are equal. Some are better at implementation, some at research, some at review. The multi-model pattern uses the right model for each job.</p>

<p><strong>How it works:</strong></p>

<ul>
<li>Opus handles complex implementation: architecture decisions, multi-file changes, nuanced requirements.</li>
<li>Gemini handles research: scanning documentation, summarising large codebases, finding references.</li>
<li>Codex handles review: checking code quality, catching bugs, verifying test coverage.</li>
<li>A lightweight model handles simple tasks: formatting, boilerplate, repetitive changes.</li>
</ul>

<p><strong>When to use it:</strong></p>

<ul>
<li>When cost matters, because using an expensive model for everything is wasteful.</li>
<li>When different tasks have different quality requirements.</li>
<li>When you want to optimise for speed on simple tasks and depth on complex ones.</li>
</ul>

<p><strong>Limitation:</strong> Handoff between models requires clear context transfer. Each model has different capabilities and failure modes, so the orchestrator needs to know which model fits which task.</p>

<h2 id="feedback-loop">5. Feedback Loop (Build, Test, Fix, Re-test)</h2>
<p>The agent builds something, tests it, analyses the failure, fixes the code, and tests again. This loop continues until the task passes or a retry limit is reached.</p>

<p><strong>How it works:</strong></p>

<ul>
<li>Agent writes the implementation.</li>
<li>Agent runs the test suite.</li>
<li>If tests fail, the agent reads the error output, diagnoses the issue, and fixes the code.</li>
<li>Agent re-runs the tests.</li>
<li>Loop continues until all tests pass or the maximum iteration count is reached.</li>
</ul>

<p><strong>When to use it:</strong></p>

<ul>
<li>Any task with automated validation: unit tests, type checking, linting, integration tests.</li>
<li>When you want the agent to self-correct without human intervention.</li>
<li>Autonomous iteration on well-defined problems.</li>
</ul>

<p><strong>Limitation:</strong> Without a retry limit, the agent can loop forever on a problem it cannot solve. Always set a maximum iteration count and escalate to a human when the limit is reached.</p>

<h2 id="reviewer-not-implementer">The Reviewer Does Not Equal the Implementer</h2>
<p>This is the single most important principle in agent orchestration, and it applies regardless of which pattern you use:</p>

<div class="highlight">
<p>Never let the same model instance implement AND evaluate its own work.</p>
</div>

<p>When the same agent writes the code and reviews the code, it suffers from confirmation bias. It believes its own output is correct because it generated it. This is the same reason human teams separate code authors from code reviewers.</p>

<p>In practice, this means:</p>

<ul>
<li>The implementing agent and the reviewing agent should be different instances, different models, or at minimum different sessions with fresh context.</li>
<li>The reviewer should have access to the spec and acceptance criteria, not just the code diff.</li>
<li>The reviewer should be able to reject work and send it back for revision.</li>
</ul>

<p>This is not overhead. It is the quality gate that prevents subtle bugs, missed requirements, and slowly degrading code quality from compounding across tasks.</p>

<h2 id="gas-town">Gas Town: Level 9 in Practice</h2>
<p>To see what advanced orchestration looks like at scale, look at Gas Town, Steve Yegge's system for running 20-30 parallel Claude Code instances as a coordinated engineering team.</p>

<p>Gas Town uses a hierarchy inspired by Mad Max: Fury Road:</p>

<ul>
<li><strong>The Mayor</strong>: the top-level orchestrator. Reads the project plan, breaks work into tasks, assigns agents, and manages the overall workflow.</li>
<li><strong>Polecats</strong>: the specialist worker agents. Each Polecat works on a specific task in its own Git worktree, isolated from other agents.</li>
<li><strong>The Witness</strong>: the quality reviewer. Reviews completed work from Polecats, runs tests, checks against specs, and approves or rejects.</li>
<li><strong>The Deacon</strong>: handles documentation, changelog updates, and project state management.</li>
<li><strong>The Refinery</strong>: the merge coordinator. Takes approved work from multiple Polecats and merges it into the main branch, resolving conflicts.</li>
</ul>

<p><strong>Key infrastructure decisions in Gas Town:</strong></p>

<ul>
<li><strong>Git worktrees</strong>: each Polecat works in its own worktree, so agents never conflict on file locks or staging areas. This is what makes true parallelism possible.</li>
<li><strong>Beads</strong>: a lightweight issue tracker that the Mayor uses to assign and track work across agents. Each bead is a task with status, assignee, and dependencies.</li>
<li><strong>Separation of concerns</strong>: the Mayor never writes code. Polecats never review their own work. The Witness never implements. Each role has a single responsibility.</li>
</ul>

<p>Gas Town represents frontier territory in AI agent orchestration. It combines parallel fan-out, supervisor/dispatch, multi-model routing, and feedback loops into a single coherent system. This is what Level 9 looks like: a fully autonomous engineering team where human involvement is strategic, not operational.</p>

<h2 id="conclusion">Choosing the Right Pattern</h2>
<p>Most real systems combine multiple patterns:</p>

<ul>
<li>A supervisor dispatches tasks to specialists (pattern 3).</li>
<li>Independent tasks run in parallel (pattern 2).</li>
<li>Each specialist uses a feedback loop to self-correct (pattern 5).</li>
<li>Different models handle different task types (pattern 4).</li>
<li>Sequential chains handle tasks with strict dependencies (pattern 1).</li>
</ul>

<p>Start with the simplest pattern that solves your problem. Add complexity only when you hit a real limitation. A sequential chain that works reliably is better than a parallel swarm that fails unpredictably.</p>

<div class="highlight">
<p>The pattern you choose matters less than the principle you enforce: the reviewer is never the implementer, and every agent operates within defined boundaries.</p>
</div>
`,
  },

  'mcp-connections-guide': {
    emoji: '\uD83D\uDD0C',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'what-is-mcp', label: 'What MCP Is' },
      { id: 'three-primitives', label: 'The Three Primitives' },
      { id: 'setting-up-mcp', label: 'Setting Up MCP' },
      { id: 'common-servers', label: 'Common MCP Servers' },
      { id: 'roadmap-2026', label: 'The 2026 MCP Roadmap' },
      { id: 'token-efficiency', label: 'Token Efficiency Consideration' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">Connecting Your AI Agent to Everything</h2>
<p>An AI agent that can only read and write files is limited. The real power comes when the agent can interact with databases, browsers, APIs, messaging platforms, and external services. But every integration used to require custom code: a different library, a different authentication flow, a different data format.</p>

<p>MCP, the Model Context Protocol, changes this. It is a single, open standard that lets any AI agent connect to any external service through a consistent interface.</p>

<div class="highlight">
<p>Think of MCP as USB-C for AI. One protocol, any device.</p>
</div>

<h2 id="what-is-mcp">What MCP Is</h2>
<p>MCP is an open specification originally created by Anthropic in November 2024, now governed by the Linux Foundation and the Agentic AI Foundation. It defines how AI agents discover, connect to, and interact with external tools and data sources.</p>

<p>The architecture has three components:</p>

<ul>
<li><strong>Host</strong>: the application that runs the AI model (Claude Code, an IDE plugin, a custom agent framework).</li>
<li><strong>Client</strong>: the MCP client inside the host that manages connections to MCP servers.</li>
<li><strong>Server</strong>: the MCP server that exposes tools, resources, and prompts from an external service (a database, GitHub, Slack, a browser, etc.).</li>
</ul>

<p>The host creates one client per server. Each client maintains a stateful session with its server. The servers can run locally (as a subprocess) or remotely (over HTTP).</p>

<p>This separation means the AI model never directly touches external services. It requests actions through the MCP client, which routes them to the appropriate server. This creates a clean boundary for security, logging, and permission control.</p>

<h2 id="three-primitives">The Three Primitives</h2>
<p>MCP defines three core primitives that cover everything an AI agent needs from an external service:</p>

<p><strong>1. Resources: Data the AI Reads</strong></p>
<p>Resources are read-only data sources. They let the agent pull in context without executing any action. Examples include:</p>

<ul>
<li>A database query result.</li>
<li>The contents of a file or directory.</li>
<li>A configuration document.</li>
<li>The current state of a deployment.</li>
</ul>

<p>Resources are declared by the server and discovered by the client. The agent can request a resource by URI, and the server returns structured data.</p>

<p><strong>2. Tools: Functions the AI Calls</strong></p>
<p>Tools are executable actions. They let the agent do things: create a pull request, send a message, run a database migration, click a button in a browser. Examples include:</p>

<ul>
<li><code>github_create_pr</code>: creates a pull request on GitHub.</li>
<li><code>slack_send_message</code>: sends a message to a Slack channel.</li>
<li><code>browser_navigate</code>: opens a URL in a headless browser.</li>
<li><code>db_execute_query</code>: runs a SQL query against a database.</li>
</ul>

<p>Each tool has a defined schema (name, description, input parameters, output format). The agent reads the schema to understand what the tool does and how to call it.</p>

<p><strong>3. Prompts: Behaviour Templates</strong></p>
<p>Prompts are pre-defined templates that shape how the agent behaves in specific contexts. They are like reusable system prompts that a server can provide. Examples include:</p>

<ul>
<li>A code review prompt that instructs the agent to check for security vulnerabilities.</li>
<li>A database analysis prompt that structures how the agent explores schema.</li>
<li>A debugging prompt that walks the agent through a systematic diagnostic flow.</li>
</ul>

<p>Prompts are the least commonly used primitive today, but they become powerful in enterprise settings where consistent agent behaviour across teams is important.</p>

<h2 id="setting-up-mcp">Setting Up MCP</h2>
<p>MCP servers are configured in your agent's settings file. For Claude Code, this is <code>~/.claude.json</code> or the project-level <code>.claude/settings.json</code>.</p>

<p>Each MCP server entry defines:</p>

<ul>
<li>The server name (how you reference it).</li>
<li>The transport type: <code>stdio</code> (local subprocess) or <code>streamable HTTP</code> (remote server).</li>
<li>The command to launch it (for stdio) or the URL to connect to (for HTTP).</li>
<li>Any environment variables or arguments the server needs.</li>
</ul>

<p><strong>Transport types:</strong></p>

<ul>
<li><strong>stdio</strong>: the MCP server runs as a local process. The host communicates via stdin/stdout. This is the simplest setup and works well for local tools like filesystem access, Git, or local databases.</li>
<li><strong>Streamable HTTP</strong>: the MCP server runs remotely. The host communicates over HTTP with server-sent events for streaming. This is used for cloud services, shared team servers, or remote APIs.</li>
</ul>

<p>Most developers start with stdio servers for local tooling and graduate to HTTP servers when they need shared or remote services.</p>

<h2 id="common-servers">Common MCP Servers</h2>
<p>The MCP ecosystem has grown rapidly. Here are the most commonly used servers:</p>

<ul>
<li><strong>Database servers</strong>: PostgreSQL, MySQL, SQLite, MongoDB. Let the agent query, inspect schema, and (with permission) write data.</li>
<li><strong>Filesystem server</strong>: provides controlled access to local files and directories with configurable permissions.</li>
<li><strong>GitHub server</strong>: full GitHub API access: issues, pull requests, reviews, actions, releases.</li>
<li><strong>Slack server</strong>: read and send messages, manage channels, search conversation history.</li>
<li><strong>Playwright server</strong>: full browser automation: navigate, click, fill forms, take screenshots, extract content.</li>
</ul>

<p>There are also servers for Jira, Linear, Notion, Google Drive, AWS, Kubernetes, and dozens of other services. The list grows weekly as the ecosystem matures.</p>

<h2 id="roadmap-2026">The 2026 MCP Roadmap</h2>
<p>MCP is still early. The 2026 roadmap focuses on four areas:</p>

<p><strong>1. Transport Scalability</strong></p>
<p>Current stdio transport works well for single-agent setups but does not scale to multi-agent systems. The roadmap includes improved connection pooling, reconnection handling, and support for high-throughput agent swarms.</p>

<p><strong>2. Agent-to-Agent Communication</strong></p>
<p>Today, MCP connects agents to services. The next step is connecting agents to other agents. This enables patterns like supervisor/dispatch and parallel fan-out natively within the MCP protocol, without custom orchestration code.</p>

<p><strong>3. Governance Maturation</strong></p>
<p>As MCP moves from Anthropic stewardship to the Linux Foundation, governance processes are formalizing: RFC processes, specification versioning, compliance testing, and certification programmes for MCP server implementations.</p>

<p><strong>4. Enterprise Readiness</strong></p>
<p>Enterprise adoption requires features like fine-grained access control, audit logging, rate limiting, secret management, and compliance with SOC 2 and similar frameworks. These are actively being developed.</p>

<h2 id="token-efficiency">Token Efficiency Consideration</h2>
<p>There is a practical cost to MCP that is rarely discussed: token usage. Every MCP server injects its tool schemas into the conversation context on every turn. If you have five MCP servers with 10 tools each, that is 50 tool schemas loaded into context before the agent even reads your prompt.</p>

<p>This matters because:</p>

<ul>
<li>Tokens cost money. Injecting hundreds of tool schemas every turn adds up quickly.</li>
<li>Context windows are finite. Tool schemas compete for space with your actual code, specs, and conversation history.</li>
<li>More tools create decision fatigue for the model. With 50 tools available, the model spends more time deciding which tool to use.</li>
</ul>

<p><strong>Alternatives to consider:</strong></p>

<ul>
<li><strong>CLI tools as wrappers</strong>: instead of a Playwright MCP server, use a CLI tool that the agent calls via bash. The tool schema is simpler and does not inject into every turn.</li>
<li><strong>Agent-browser CLI</strong>: some teams use a dedicated CLI for browser automation instead of the Playwright MCP, reducing token overhead while keeping full browser capability.</li>
<li><strong>Selective server loading</strong>: only enable MCP servers that are relevant to the current task. Do not load the Slack server when you are writing backend code.</li>
</ul>

<div class="highlight">
<p>MCP is powerful, but every MCP server you add has a token cost. Be intentional about which servers you enable for each workflow.</p>
</div>

<h2 id="conclusion">Conclusion</h2>
<p>MCP is the infrastructure layer that turns AI agents from isolated code generators into connected systems that can interact with the real world. The protocol is simple (three primitives), the setup is straightforward (a JSON config file and a server), and the ecosystem is growing fast.</p>

<p>Start with one or two MCP servers for tools you already use (GitHub, your database). Add more only when you have a clear need. And always keep token efficiency in mind: the best MCP setup is the one that gives your agent exactly the tools it needs, nothing more.</p>
`,
  },

  'improving-your-workflow-with-ai': {
    emoji: '\uD83D\uDEE0\uFE0F',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'step-1-document', label: 'Step 1: Document What You Do Today' },
      { id: 'step-2-identify', label: 'Step 2: Identify What AI Can Handle' },
      { id: 'step-3-handoffs', label: 'Step 3: Map the Handoff Points' },
      { id: 'step-4-build', label: 'Step 4: Build the Agent Around YOUR Workflow' },
      { id: 'real-examples', label: 'Real Examples' },
      { id: 'conclusion', label: 'The Rule' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Personal Framework</h2>
<p>Most advice about AI workflows starts with the tool. "Use this prompt." "Try this agent." "Install this MCP server." The problem is that tools change every month, but your workflow is yours. If you build around a tool, you rebuild every time the tool changes. If you build around your workflow, the tools become interchangeable.</p>

<p>This is a framework for improving your own workflow with AI. It is not about any specific tool. It is about understanding what you do, where AI fits, and how to build the automation around your actual process.</p>

<div class="highlight">
<p>The goal is not to replace your workflow with AI. The goal is to keep your workflow and let AI handle the parts that do not require your judgment.</p>
</div>

<h2 id="step-1-document">Step 1: Document What You Do Today</h2>
<p>Before you automate anything, write down what you actually do. Not what you think you should do. Not what the process document says. What you actually do, step by step, when you sit down to work.</p>

<p>Be specific. If your workflow for implementing a feature looks like this, write it down exactly:</p>

<ul>
<li>Read the ticket and acceptance criteria.</li>
<li>Check the existing codebase for related patterns.</li>
<li>Create a branch.</li>
<li>Write the implementation.</li>
<li>Write tests.</li>
<li>Run tests locally.</li>
<li>Fix failing tests.</li>
<li>Write the PR description.</li>
<li>Create the PR.</li>
<li>Respond to review comments.</li>
<li>Merge after approval.</li>
</ul>

<p>Do the same for every workflow you repeat: bug fixing, code review, documentation, release process, on-call debugging. The more specific you are, the more clearly you will see where AI fits and where it does not.</p>

<p>Most people skip this step because it feels obvious. But writing it down reveals steps you forgot you were doing, steps that take longer than you thought, and steps that are purely mechanical.</p>

<h2 id="step-2-identify">Step 2: Identify What AI Can Handle</h2>
<p>Go through each step in your documented workflow and mark it with one of two labels: "I do this" or "AI can do this."</p>

<p><strong>AI is good at:</strong></p>

<ul>
<li>Boilerplate code: scaffolding, repeated patterns, standard implementations.</li>
<li>Writing tests: unit tests, edge case generation, test data creation.</li>
<li>Documentation: PR descriptions, code comments, API docs, changelogs.</li>
<li>Code review checklists: catching common issues, style violations, missing error handling.</li>
<li>Research: finding relevant code, scanning documentation, summarising large files.</li>
<li>Repetitive edits: renaming across files, updating imports, migrating patterns.</li>
</ul>

<p><strong>AI is not yet reliable at:</strong></p>

<ul>
<li>Architecture decisions: choosing between approaches requires business context AI does not have.</li>
<li>Ambiguous requirements: when the spec is vague, AI guesses instead of asking for clarification.</li>
<li>Business context: understanding why a feature matters, who uses it, what the trade-offs mean.</li>
<li>Cross-system reasoning: understanding how a change in one service affects another service three hops away.</li>
<li>Judgment calls: when to cut scope, when to push back on requirements, when to ship despite imperfection.</li>
</ul>

<p>The dividing line is simple: if the step requires context that only you have, you do it. If the step can be defined clearly enough that a junior developer could follow instructions to complete it, AI can do it.</p>

<div class="highlight">
<p>The question is not "Can AI do this?" The question is "Can I define this clearly enough that AI will do it correctly?"</p>
</div>

<h2 id="step-3-handoffs">Step 3: Map the Handoff Points</h2>
<p>Now you know which steps you do and which steps AI handles. The next step is defining the boundaries, the handoff points where control passes between you and the agent.</p>

<p>A handoff point is any moment where:</p>

<ul>
<li>You give the agent a task and it starts working.</li>
<li>The agent finishes and you review the output.</li>
<li>The agent needs a decision it cannot make alone.</li>
<li>You need to provide context that the agent does not have.</li>
</ul>

<p>Handoff points are where hooks live. Each handoff is an opportunity for automation:</p>

<ul>
<li>Before the agent starts, a PreSession hook loads context so you do not have to explain it manually.</li>
<li>When the agent finishes, a PostTask hook runs quality checks so you do not review obvious issues.</li>
<li>When the agent calls a dangerous tool, a PostToolUse hook gates the action so you only intervene when it matters.</li>
<li>When you approve the work, a PostApproval hook captures learnings so the next session is better.</li>
</ul>

<p>The cleaner your handoff points, the smoother the workflow. If you find yourself constantly interrupting the agent mid-task to provide context, the handoff point is in the wrong place. Move it earlier; give the agent the context before it starts.</p>

<h2 id="step-4-build">Step 4: Build the Agent Around YOUR Workflow</h2>
<p>Now you have your documented workflow, the AI-suitable steps identified, and the handoff points mapped. The final step is encoding this into your agent configuration.</p>

<p>The tools for this are:</p>

<ul>
<li><strong>CLAUDE.md</strong>: your project instructions. This is where you encode decisions, conventions, and constraints that the agent must follow. It is the "how we do things here" document.</li>
<li><strong>Skills</strong>: specialist configurations for specific task types. A backend skill knows your service architecture. A test skill knows your testing patterns. A planner skill knows your ticket format.</li>
<li><strong>Hooks</strong>: the automation that runs at handoff points. PreSession loads context. PostTask enforces quality. PostToolUse gates actions. PostApproval captures learnings.</li>
<li><strong>MCP servers</strong>: the connections to external tools. GitHub for PRs. Database for queries. Browser for testing. Slack for notifications.</li>
</ul>

<p>The critical insight is: build this around YOUR process. Do not adopt someone else's workflow because it looks impressive. If your workflow is different from the popular AI dev workflow on Twitter, that is fine. The best system is the one that matches how you actually work, not how someone else works.</p>

<div class="highlight">
<p>Your workflow is your competitive advantage. AI accelerates it. It does not replace it.</p>
</div>

<h2 id="real-examples">Real Examples</h2>
<p><strong>Work workflow (engineering tasks):</strong></p>

<p>In a typical implementation workflow, the handoff points look like this:</p>

<ul>
<li>You read the ticket and make architecture decisions (human step).</li>
<li>You hand the spec to the agent with clear acceptance criteria (handoff).</li>
<li>The agent implements, writes tests, and creates a PR (AI steps).</li>
<li>A review agent (different instance) checks the work (AI step with separation of concerns).</li>
<li>You review the PR and approve or request changes (human step).</li>
<li>The agent captures learnings from the session (automated via hook).</li>
</ul>

<p><strong>Content workflow (writing, documentation):</strong></p>

<p>The handoff points are completely different:</p>

<ul>
<li>You decide what to write about and outline the key points (human step).</li>
<li>You hand the outline to the agent with tone, audience, and format instructions (handoff).</li>
<li>The agent produces a first draft (AI step).</li>
<li>You edit for voice, accuracy, and nuance (human step).</li>
<li>The agent formats, creates metadata, and publishes (AI steps).</li>
</ul>

<p>The workflows are completely different, but the framework is the same: document, identify, map handoffs, build.</p>

<h2 id="conclusion">The Rule</h2>
<p>The rule is simple, and the order matters:</p>

<div class="highlight">
<p>Document first. Standardise second. Automate third.</p>
</div>

<p>If you automate before you standardise, you automate chaos. If you standardise before you document, you standardise assumptions. If you document first, you see clearly what to standardise. If you standardise clearly, you know exactly what to automate.</p>

<p>This framework is not about any specific AI tool. Tools will change. Models will improve. New capabilities will appear. But your workflow (the way you think about problems, the order in which you work, the handoff points where your judgment matters) is yours. Build around it, and every new tool becomes an upgrade, not a disruption.</p>
`,
  },

  'back-to-waterfall-requirements': {
    emoji: '\uD83D\uDCCB',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'what-agile-skipped', label: 'What Agile Skipped' },
      { id: 'requirements-document', label: 'What the Requirements Document Should Contain' },
      { id: 'comparison', label: 'The Comparison' },
      { id: 'persona-concept', label: 'The Persona Concept' },
      { id: 'conclusion', label: 'Bottom Line' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">Why Old-School Requirements Matter More Than Ever</h2>
<p>This is a controversial take, and I am fine with that. For the past 20 years, the software industry has been running away from waterfall. "Move fast." "Iterate." "Ship and learn." And for human teams, that approach works. Humans can fill gaps. Humans can infer intent from a vague user story. Humans can walk over to a product manager and ask, "What did you actually mean by this?"</p>

<p>AI agents cannot do any of that.</p>

<div class="highlight">
<p>Agile optimised for human adaptability. AI agents need the thing agile threw away: detailed, upfront requirements.</p>
</div>

<p>The discipline that waterfall demanded (writing out every requirement, every edge case, every user flow before writing a single line of code) turns out to be exactly what AI agents need to produce reliable output. We did not go backwards. The context changed.</p>

<h2 id="what-agile-skipped">What Agile Skipped</h2>
<p>In most agile teams, the unit of work is a user story. A typical user story looks like this:</p>

<div class="highlight">
<p>"As a user, I want to reset my password so that I can regain access to my account."</p>
</div>

<p>One sentence. A human developer reads this and fills in dozens of implicit decisions:</p>

<ul>
<li>What happens if the email does not exist in the system?</li>
<li>How long is the reset token valid?</li>
<li>What happens if the user clicks the link after it expires?</li>
<li>Can the user reset their password if their account is locked?</li>
<li>What does the success screen look like?</li>
<li>What does the error screen look like?</li>
<li>Is there a rate limit on reset requests?</li>
<li>Does the user receive a confirmation email after successful reset?</li>
</ul>

<p>A developer resolves these questions through experience, conversation, and common sense. They ask a product manager. They check how similar features work in the app. They make reasonable assumptions.</p>

<p>An AI agent does none of this. It reads the user story literally. If the story says "reset password," the agent implements a password reset. Everything that is not explicitly stated gets guessed. And AI guesses are not like human guesses; they are confident, syntactically correct, and often subtly wrong.</p>

<p>The result: code that looks right, passes a superficial review, and breaks in production because an edge case was never specified.</p>

<h2 id="requirements-document">What the Requirements Document Should Contain</h2>
<p>A requirements document for AI-assisted development needs to be explicit about everything a human developer would figure out implicitly. At minimum, it should include:</p>

<p><strong>1. The Happy Path</strong></p>
<p>The primary flow from start to finish. Step by step, with every screen, every input, every response defined. No ambiguity.</p>

<p><strong>2. The Error Paths</strong></p>
<p>Every way the happy path can fail. Invalid input, expired tokens, network errors, permission failures, rate limits, duplicate submissions. Each error path needs its own defined behaviour: what error message appears, what status code returns, what the user sees.</p>

<p><strong>3. User Flows and Decision Trees</strong></p>
<p>If the feature has conditional logic (user is logged in vs. not, user is admin vs. regular, user is on mobile vs. desktop), each branch needs its own documented flow. Draw decision trees. Make the branches explicit.</p>

<p><strong>4. Personas</strong></p>
<p>Who is using this feature? A first-time user behaves differently from a power user. An admin has different needs than a regular user. Define the personas and describe how each one interacts with the feature. This gives the AI context for making decisions that user stories leave implicit.</p>

<p><strong>5. Edge Cases</strong></p>
<p>What happens at the boundaries? Empty strings, extremely long inputs, special characters, concurrent requests, race conditions, timezone differences. List them. For each one, define the expected behaviour.</p>

<p><strong>6. Validation Rules</strong></p>
<p>Every input field needs explicit validation: minimum length, maximum length, allowed characters, format requirements, uniqueness constraints, relationship to other fields.</p>

<h2 id="comparison">The Comparison</h2>

<table>
<thead>
<tr>
<th>Aspect</th>
<th>Agile User Story</th>
<th>Functional Requirements Spec</th>
</tr>
</thead>
<tbody>
<tr>
<td>Length</td>
<td>1-2 sentences</td>
<td>Multiple pages</td>
</tr>
<tr>
<td>Happy path</td>
<td>Implied</td>
<td>Explicitly documented step by step</td>
</tr>
<tr>
<td>Error paths</td>
<td>Rarely mentioned</td>
<td>Every failure mode documented</td>
</tr>
<tr>
<td>Edge cases</td>
<td>Discovered during development</td>
<td>Listed upfront with expected behaviour</td>
</tr>
<tr>
<td>Personas</td>
<td>Generic "As a user"</td>
<td>Named personas with specific contexts</td>
</tr>
<tr>
<td>Validation rules</td>
<td>Left to developer judgment</td>
<td>Explicit for every input</td>
</tr>
<tr>
<td>Decision logic</td>
<td>Implicit</td>
<td>Decision trees with all branches</td>
</tr>
<tr>
<td>Acceptance criteria</td>
<td>Brief bullet points</td>
<td>Detailed, testable conditions</td>
</tr>
<tr>
<td>Works for humans</td>
<td>Yes (humans fill gaps)</td>
<td>Yes</td>
</tr>
<tr>
<td>Works for AI agents</td>
<td>No (AI guesses at gaps)</td>
<td>Yes (AI has complete information)</td>
</tr>
</tbody>
</table>

<h2 id="persona-concept">The Persona Concept</h2>
<p>Personas deserve special attention because they fundamentally change how an AI agent makes decisions.</p>

<p>Consider a simple feature: "display a dashboard." Without a persona, the AI produces a generic dashboard. With personas, the AI makes different decisions for each one:</p>

<p><strong>James, backend engineer, power user:</strong></p>

<ul>
<li>Wants dense information, minimal whitespace.</li>
<li>Prefers raw data over visualisations.</li>
<li>Expects keyboard shortcuts and advanced filters.</li>
<li>Tolerates complexity in exchange for power.</li>
</ul>

<p><strong>Sarah, first-time user, non-technical:</strong></p>

<ul>
<li>Needs clear labels and explanations for every metric.</li>
<li>Expects a guided onboarding flow.</li>
<li>Prefers visual charts over data tables.</li>
<li>Needs obvious navigation and help indicators.</li>
</ul>

<p>The same feature, but the implementation decisions are completely different. Without personas in the spec, the AI has no basis for these decisions. It defaults to a generic middle ground that satisfies nobody.</p>

<p>Personas give the AI the context that human developers get from sitting in the same room as their users, watching how people interact with the product, and absorbing years of domain knowledge. The AI does not have that experience. Personas are the next best thing.</p>

<h2 id="conclusion">Bottom Line</h2>
<p>This is not about going back to waterfall as a project management methodology. Nobody is suggesting six-month planning cycles with gate reviews and change control boards. The cadence stays agile. The iteration stays fast.</p>

<p>What changes is the quality of input to the AI agent. Vague input produces vague output. Detailed input produces precise output. This has always been true for software engineering; the better the requirements, the better the implementation. But with human developers, "good enough" requirements were often good enough because humans compensated.</p>

<div class="highlight">
<p>AI does not compensate. It does not iterate like humans. It does not ask clarifying questions. It does not fill gaps with experience. It needs the detail upfront.</p>
</div>

<p>The irony is that the discipline waterfall demanded, and that agile discarded as "too slow," is exactly what makes AI-assisted development fast and reliable. Write the requirements properly, and the agent builds it correctly the first time. Skip the requirements, and you spend more time fixing the agent's guesses than you saved by not writing them.</p>
`,
  },

  'spec-driven-development-ai': {
    emoji: '\uD83D\uDCDD',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'what-spec-contains', label: 'What a Spec Contains' },
      { id: 'planner-agent', label: 'The Planner Agent Workflow' },
      { id: 'spec-format', label: 'The GitHub Spec Format' },
      { id: 'full-flow', label: 'The Full Flow' },
      { id: 'why-this-matters', label: 'Why This Matters' },
      { id: 'conclusion', label: 'The Rule' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">Why AI Needs Better Requirements Than Humans</h2>
<p>The previous article made the case that detailed requirements matter more than ever when working with AI agents. This article takes the next step: how to turn those requirements into specs that agents can execute precisely, and how to build a workflow where specs are the central artefact.</p>

<p>Spec-driven development is not new. What is new is that AI agents make it essential rather than optional. With human developers, a rough spec and a conversation could produce good results. With AI agents, the spec IS the conversation. There is nothing else.</p>

<div class="highlight">
<p>The spec is the single source of truth for the agent. Everything the agent does traces back to what the spec says. Everything the spec omits, the agent guesses.</p>
</div>

<h2 id="what-spec-contains">What a Spec Contains</h2>
<p>A spec for AI-assisted development is more detailed than a typical technical design document. It must contain everything the agent needs to make correct decisions without human intervention. At minimum:</p>

<p><strong>1. Functional Requirements</strong></p>
<p>What the system should do. Written as specific, testable statements. Not "the user should be able to log in" but "the login endpoint accepts email and password, validates against the user store, returns a JWT with a 24-hour expiry on success, and returns a 401 with error code AUTH_INVALID_CREDENTIALS on failure."</p>

<p><strong>2. Technical Constraints</strong></p>
<p>The boundaries the agent must operate within. Language, framework, architecture patterns, naming conventions, file structure, dependency rules. If the project uses Express.js, not NestJS, the spec says so. If exports go at the bottom of the file, the spec says so. If there is a specific error handling pattern, the spec includes an example.</p>

<p><strong>3. File Structure</strong></p>
<p>Where the code should go. Which files to create, which files to modify, which directories to use. The agent should not have to guess where a new service lives or what to name a test file. The spec maps the implementation to the codebase.</p>

<p><strong>4. Testing Requirements</strong></p>
<p>What tests to write and what they should cover. Unit tests for which functions. Integration tests for which flows. Expected test patterns (describe/it blocks, mock patterns, assertion style). Minimum coverage expectations.</p>

<p><strong>5. Acceptance Criteria</strong></p>
<p>The conditions that must be true when the work is complete. These are not vague bullet points. They are specific, verifiable statements that a review agent can check mechanically:</p>

<ul>
<li>All existing tests pass.</li>
<li>New tests cover the happy path and all documented error paths.</li>
<li>No lint errors.</li>
<li>Type checking passes.</li>
<li>The implementation follows the project's coding conventions.</li>
<li>The PR description includes a summary of changes and testing instructions.</li>
</ul>

<p><strong>6. Persona Context</strong></p>
<p>Who this feature is for and how they will use it. Personas give the agent the judgment context that humans get from experience. Without persona context, the agent makes generic decisions. With it, the agent makes decisions appropriate for the actual user.</p>

<h2 id="planner-agent">The Planner Agent Workflow</h2>
<p>Writing detailed specs is time-consuming if you do it manually. This is where the planner agent comes in. The planner is a dedicated agent (or skill) whose only job is to read requirements and produce specs. It does not write code. It does not run tests. It plans.</p>

<p>The separation of concerns is critical:</p>

<ul>
<li><strong>The planner reads requirements and writes specs.</strong> It understands the project architecture, the coding conventions, the file structure, and the ticket format. It produces a spec that is ready for execution.</li>
<li><strong>You review the spec.</strong> This is the human checkpoint. You verify that the planner understood the requirements correctly, that the technical approach is sound, and that no edge cases were missed.</li>
<li><strong>The builder agent executes from the spec.</strong> The builder reads the spec and implements exactly what it says. It does not interpret vague requirements. It does not make architecture decisions. It follows the spec.</li>
</ul>

<p>This separation prevents a common failure mode: the same agent interpreting vague requirements AND implementing them. When one agent does both, mistakes in interpretation become mistakes in implementation, and they are much harder to catch.</p>

<div class="highlight">
<p>The planner agent's output is the spec. The builder agent's input is the spec. Your job is the review in between.</p>
</div>

<h2 id="spec-format">The GitHub Spec Format</h2>
<p>For teams that use GitHub (or similar platforms) for project management, the spec can live directly in the issue or ticket. Here is a format that works well for AI-assisted development:</p>

<p><strong>Title</strong></p>
<p>A concise, descriptive title that includes the domain and action. Not "Fix login" but "Auth: Handle expired JWT refresh with graceful session extension."</p>

<p><strong>Description</strong></p>
<p>The context paragraph. Why this work matters, what problem it solves, and what the expected outcome is. This is for human reviewers, not the agent, but it helps the agent understand priority and intent.</p>

<p><strong>Acceptance Criteria</strong></p>
<p>A numbered list of specific, testable conditions. Each criterion should be verifiable without subjective judgment. "The code is clean" is not an acceptance criterion. "All functions have JSDoc comments with parameter descriptions" is.</p>

<p><strong>Technical Approach</strong></p>
<p>The implementation plan. Which files to create or modify. Which patterns to follow. Which existing code to reference. Which dependencies to use (or avoid). This section is the agent's roadmap.</p>

<p><strong>Testing Requirements</strong></p>
<p>What tests to write, what patterns to follow, what coverage to achieve. Include example test structures if the project has an established pattern.</p>

<h2 id="full-flow">The Full Flow</h2>
<p>When you put requirements, specs, agents, and hooks together, you get a complete development workflow:</p>

<p><strong>1. Requirements are airtight.</strong></p>
<p>Detailed functional requirements with happy paths, error paths, personas, edge cases, and validation rules. No ambiguity. No gaps for the agent to fill with guesses.</p>

<p><strong>2. The spec is agent-ready.</strong></p>
<p>The planner agent (or a human) translates requirements into a spec with functional requirements, technical constraints, file structure, testing requirements, acceptance criteria, and persona context. You review and approve.</p>

<p><strong>3. The builder agent executes.</strong></p>
<p>The builder reads the spec and implements. It writes code, writes tests, creates the PR. It follows the spec precisely because the spec is precise.</p>

<p><strong>4. Hooks enforce the quality gate.</strong></p>
<p>PostTask hooks run automated checks. A review agent (different from the builder) validates the implementation against the acceptance criteria. PostToolUse hooks gate destructive actions. The work does not move forward until quality checks pass.</p>

<p><strong>5. Learnings compound.</strong></p>
<p>PostApproval hooks capture what was learned: configuration quirks, API behaviour, architecture decisions, pitfalls encountered. This knowledge feeds back into the system. The next spec is better informed. The next build is more accurate.</p>

<div class="highlight">
<p>Requirements airtight. Spec agent-ready. Build agent executes. Hooks quality gate. Learnings compound. This is the full cycle.</p>
</div>

<h2 id="why-this-matters">Why This Matters</h2>
<p>The relationship between spec quality and output quality is not linear; it is exponential.</p>

<ul>
<li><strong>Vague spec = vague result.</strong> The agent fills gaps with assumptions. Some assumptions are wrong. You spend time debugging, correcting, and re-running. Net time saved: minimal.</li>
<li><strong>Decent spec = decent result.</strong> The agent gets the main flow right but misses edge cases. You catch issues in review. Net time saved: moderate.</li>
<li><strong>Airtight spec = precise result.</strong> The agent builds exactly what was specified. Tests pass. Edge cases are covered. The PR is ready for merge with minimal review. Net time saved: significant.</li>
</ul>

<p>The shift happens at Levels 4 and 5 of AI-assisted development. At Level 4, you start writing specs intentionally. At Level 5, you have a planner agent that produces specs from requirements, hooks that enforce quality, and a learning loop that makes every cycle better.</p>

<p>Below Level 4, most developers are prompting ad hoc, writing a description of what they want and hoping the agent figures it out. This works for simple tasks but breaks down for anything with complexity, edge cases, or multi-file changes.</p>

<h2 id="conclusion">The Rule</h2>
<p>The order is non-negotiable:</p>

<div class="highlight">
<p>Requirements first. Spec second. Build third.</p>
</div>

<p>Skip the requirements, and the spec is incomplete. Skip the spec, and the build is unpredictable. Follow the order, and you get a system where AI agents produce reliable, high-quality output consistently.</p>

<p>This is not about adding process for the sake of process. It is about recognising that AI agents are extremely capable executors but poor interpreters. They will build exactly what you tell them to build. The question is whether what you told them is what you actually wanted.</p>

<p>Write it down. Make it specific. Let the agent execute. That is spec-driven development.</p>
`,
  },
};

export default blogContentSeries;
