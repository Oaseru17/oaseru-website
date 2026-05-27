interface TocItem {
  id: string;
  label: string;
}

interface BlogContent {
  emoji: string;
  toc: TocItem[];
  html: string;
}

const blogContent: Record<string, BlogContent> = {
  'state-of-edge-ai-on-mobile': {
    emoji: '📱',
    toc: [
      { id: 'shipping', label: "What's Shipping" },
      { id: 'edge-vs-cloud', label: 'Edge vs Cloud' },
      { id: 'use-cases', label: 'What We Use It For' },
      { id: 'why-now', label: 'Why Now' },
      { id: 'mac-minis', label: 'The Mac Mini Run' },
      { id: 'cloud-bill', label: 'The Cloud Bill' },
      { id: 'become', label: 'What It Could Become' },
      { id: 'next', label: 'Coming Next' },
    ],
    html: `
<div class="highlight">
<p>"I have always seen mobile devices as the closest man has come to truly integrating technology into his way of life."</p>
</div>

<p>That conviction has shaped everything I think about technology. We sleep with our phones, navigate by them, photograph our lives through them, pay with them, find each other through them. No other piece of computing has burrowed this deep into human routine. And now, quietly, that same device is becoming intelligent on its own terms. Edge AI on mobile is no longer a research demo. In May 2026, with Apple about to take the WWDC stage and Google just back from I/O, roughly two billion phones around the world ship with a usable on-device language model. Apple Foundation Models on iOS 26. Gemini Nano on Android. Open-weights models from Hugging Face running through PocketPal and Off Grid for anyone who wants to bring their own. This is the introductory post in a series, a working overview of where mobile edge AI actually is, what people are doing with it, and where this is heading.</p>

<h2 id="shipping">What's actually shipping</h2>
<p>Apple's Foundation Models framework shipped with iOS 26 in September 2025: a roughly 3-billion-parameter language model, 2-bit quantisation-aware training, KV-cache sharing across blocks, exposed to developers through Swift. Same model that powers Apple Intelligence: Writing Tools, notification summaries, live translation across 13 languages, Genmoji.</p>
<p>On Android, Google's Gemini Nano v3 is the equivalent, currently shipping on Pixel 10 and Galaxy S26. Nano 4, built on the new open-weights Gemma 4 family, entered AICore Developer Preview in April 2026 with up to 4× faster performance and 60% better battery efficiency than its predecessor. Samsung Galaxy AI layers proactive features on top. Qualcomm calls the Snapdragon 8 Elite Gen 5 the first "agentic NPU." MediaTek's Dimensity 9500 became the first mobile silicon to support BitNet 1.58-bit quantisation in hardware.</p>
<p>Underneath all of this sits a quietly powerful third layer: open-weights models from Hugging Face running locally through free apps like PocketPal AI, Off Grid, and Google AI Edge Gallery. Gemma 3 4B, Qwen3 4B, Phi-4-mini, SmolLM3, Llama 3.2. Any of them downloadable in GGUF format and running at 15-25 tokens per second on flagship hardware. The gap between Apple's polished first-party framework and a free open-source app loading a Hugging Face model is smaller than the marketing suggests.</p>

<h2 id="edge-vs-cloud">Edge vs cloud: where the line is now</h2>
<p>Cloud AI made the last decade. It still wins for anything that needs frontier reasoning, broad world knowledge, or long multi-turn conversations. GPT-5.5, Claude Opus 4.7, Gemini 3 live in data centres for a reason. But on a defined set of tasks, the trade-off has flipped. Edge AI now wins on latency (under 20ms to first token vs 200-500ms cloud round-trip), on privacy (data never leaves the device), on cost (zero per-query inference for the developer, zero rate limits for the user), and on availability (works on aeroplanes, in tunnels, in countries where your cloud provider is blocked).</p>
<p>The honest framing isn't "cloud vs edge." It's a routing decision per request. Apple's Private Cloud Compute and Google's Gemini Pro fallback both exist because the right architecture is hybrid: keep on-device by default, escalate to the cloud only when the local model genuinely can't do the job. The apps that win the next two years will be the ones that make that routing decision invisibly well.</p>

<h2 id="use-cases">What we're actually using it for</h2>
<p>Strip away the announcements and shipped use cases fall into seven patterns:</p>
<ul>
<li><strong>Summarise.</strong> Notifications, emails, voice memos, screenshots, articles.</li>
<li><strong>Translate.</strong> Text, phone calls, in-person conversations, live captions.</li>
<li><strong>Rewrite and proofread.</strong> Writing Tools, Magic Compose, smart reply.</li>
<li><strong>Extract and classify.</strong> Mail categorisation, screenshot indexing, photo tagging.</li>
<li><strong>Transcribe.</strong> Voice memos, calls, meetings.</li>
<li><strong>Suggest.</strong> Smart replies, todo parsing, journal prompts.</li>
<li><strong>Generate images.</strong> Genmoji, Magic Editor, on-device Stable Diffusion.</li>
</ul>
<p>What's not on the list: nobody ships a general-purpose chatbot on-device. That's the negative space that defines the category. On-device models are engines for focused tasks. Apple is explicit in its developer documentation: don't use Foundation Models for code generation, math, or factual Q&A. The shipping pattern matches the model size.</p>

<h2 id="why-now">Why this is happening now</h2>
<p>Five forces are pushing the industry edgeward simultaneously.</p>
<ul>
<li><strong>Latency.</strong> Cloud round-trips add 200-500ms before the first token; on-device generates in under 20ms. For AR, real-time translation, voice assistants, that's the difference between magical and broken.</li>
<li><strong>Privacy.</strong> Data that never leaves the device cannot be breached, logged, or subpoenaed. For health, finance, and personal content this is now a regulatory requirement in much of Europe.</li>
<li><strong>Cost.</strong> Cloud inference at consumer scale destroys margins on free-tier features. On-device shifts that cost to hardware the user already owns.</li>
<li><strong>Availability.</strong> Offline-by-default is a feature, not a degradation. Aeroplane mode no longer means dumb mode.</li>
<li><strong>True personalisation.</strong> A cloud model is the same instance for every user on Earth. The personalisation it offers is a workaround: a long prompt, a context window, a RAG index over your data, all reconstructed every session. An on-device model can actually become yours. It can absorb your preferences, writing style, and domain vocabulary into its weights, through LoRA adapters today and full test-time training tomorrow, with none of that data ever leaving the device. Personalisation in the cloud is a feature. Personalisation on the edge is a property of the model itself.</li>
</ul>

<h2 id="mac-minis">It's not just phones. There's a run on Mac minis</h2>
<p>If you want a single concrete signal of where edge AI is heading, watch what's happening to the Mac mini. In February 2026, a surge in the local AI assistant OpenClaw triggered an actual supply shortage of M4 Mac minis. Tech outlets called the device "the hardware of choice for the decentralised AI movement." A $600 box, drawing 30-40 watts, sitting silently on a shelf, running a 24/7 personal AI agent. Always on. No subscription. No cloud round-trip.</p>
<p>The numbers behind the run make sense. A four-node M4 Pro cluster costs $6,000 in hardware and $15 a month in electricity. It runs Llama 3.1 70B and Qwen2.5 locally, replacing roughly $500 a month of cloud inference for a small agency. A single M4 Pro with 48GB unified memory at around $2,000 is what the community has converged on as the "sweet spot" for serious local LLM work. Apple's unified memory architecture turns out to be unusually well-suited to language models, because LLM inference is memory-bandwidth bound and unified memory eliminates the VRAM bottleneck that cripples consumer GPUs at the same price point.</p>
<p>Phones are the most intimate edge device. Macs are the most powerful edge device individuals own outright. The same shift is showing up on both.</p>

<h2 id="cloud-bill">And the cloud bill is real</h2>
<p>Cloud AI feels free at the $20 tier, until you tally what most active users are actually paying. ChatGPT Plus: $20/month. Claude Pro: $20/month. Google AI Pro: $19.99/month. The standard tier has converged at exactly $20 across providers. Power users are running two or three of these in parallel. The $1,320-a-year stack is a real and common pattern in 2026. Above that, OpenAI's Pro tier is $200/month, Claude Max sits at $100-$200/month, Google AI Ultra at $99.99-$200/month. These are not enterprise prices. These are individual humans paying them.</p>
<p>And the prices you see are heavily subsidised. Frontier cloud AI in 2026 is a money-losing business across the industry. OpenAI, Anthropic, and Google are all running at substantial losses, funded by venture capital and strategic investment rather than unit economics. Reporting in early 2026 around Anthropic's Claude Code Max plan made the dynamic concrete: a viral Forbes piece claimed each heavy user could consume up to $5,000 of compute against a $200 subscription. The debunk, led by Martin Alderson and widely circulated, sharpened rather than softened the picture: that $5,000 figure conflated retail API pricing with actual inference cost, and comparable open-weight models on OpenRouter run at roughly one-tenth of frontier API rates while remaining profitable. So the true cost was closer to ~$500 per heavy user, a ~$300/month loss on the extreme tail. The honest version of the story isn't that any single provider is uniquely losing money. It's that the entire frontier API category prices at roughly 10× actual inference cost, while burning cash on training and research above that.</p>
<p>What the markup means for anyone building on top: you pay it. Cursor, the AI coding tool, pays retail API rates for every token its users burn. For heavy users, $5,000/month is a plausible real number. Which is why Cursor is now openly building its own Composer model family on open-source DeepSeek, Kimi, and Qwen. The economics of building consumer AI features on top of someone else's API are punishing once you cross a certain scale, and the response, for serious builders, is to move off the API and onto models you control. That is, in part, what edge AI is.</p>
<p>A consumer-facing AI feature with 50,000 active users sending a few queries a day is a five-figure monthly cloud bill before you've shipped a single piece of revenue. Those bills exist against subsidised provider prices. When the subsidies stop, the bills get worse. On-device inference doesn't get worse; it stays at zero. That's not a small structural advantage. It's the difference between a feature you can give everyone and a feature you have to gate.</p>
<div class="highlight">
<p>Qualcomm CEO Cristiano Amon, at Davos this year: "whoever has presence on the edge is going to win. The edge is where the humans are."</p>
</div>

<h2 id="become">What this could become</h2>
<p>Look at what cloud AI did to work in the last three years. Drafting, summarising, translating, coding, research, customer support. Every knowledge-work category has been quietly restructured. Whole job descriptions look different now. Whole tools have been replaced by a chat window and a model behind it.</p>
<p>Now imagine that same disruption happening on a device that's already on your person sixteen hours a day. Models powerful enough to draft, plan, summarise, and reason without ever leaving your phone. No round-trip. No bill. No privacy negotiation. And, this is the part most people miss, an open layer between apps that lets them all talk to the same local model with shared context.</p>
<p>Today every app on your phone is an island. Your messages app doesn't know what your calendar knows. Your calendar doesn't know what your notes app knows. Your fitness app doesn't know about the meeting you just scheduled that conflicts with your run. The model on the device has every reason to know all of it. It's on the same hardware, with the user's permission, behind the same privacy boundary. What it needs is an interoperability layer: a standard way for apps to expose context and tools to the local model, the way MCP exposes tools to cloud models today. When that layer arrives, the phone stops being a launcher for thirty disconnected apps and starts behaving like a single intelligent surface that knows you, holds your context, and acts across applications on your behalf. Privately, locally, instantly.</p>
<p>That's the trajectory worth paying attention to. Not bigger models in bigger data centres. Smaller, faster, more personal intelligence on the device you already trust with the rest of your life.</p>
<p>The next wave of intelligence will be unlocked by truly edge-driven smartphones. When AI becomes a layer that apps sit on, share data with on-device, and that personalises and trains for you, by you.</p>

<h2 id="next">What's coming next in this series</h2>
<p>This post is the orientation. The next piece goes into the engineering reality: why memory bandwidth (not compute) is the real bottleneck on phones, what edge AI actually costs in battery, heat, and accuracy, and what to build first as a developer. By the end of the series we'll be designing apps that assume the cloud is optional.</p>
<div class="highlight">
<p><strong>Next in the series:</strong> <a href="/blog/edge-ai-on-mobile-trade-offs">Edge AI on Mobile: The Honest Trade-offs</a> — what on-device AI really costs in battery, heat, and accuracy.</p>
</div>
`,
  },
  'edge-ai-on-mobile-trade-offs': {
    emoji: '🔋',
    toc: [
      { id: 'hardware', label: 'The Hardware Reality' },
      { id: 'costs', label: 'The Three Costs' },
      { id: 'silicon', label: 'Next-Gen Silicon' },
      { id: 'build', label: 'What to Build Monday' },
      { id: 'reading', label: 'Further Reading' },
    ],
    html: `
<div class="highlight">
<p>Part 2 of the Edge AI on iOS series. Start with Part 1: <a href="/blog/state-of-edge-ai-on-mobile">The State of Edge AI on Mobile Devices</a>.</p>
</div>

<p><em>What it actually costs in battery, heat, and accuracy.</em></p>

<p>The single most-misunderstood truth in mobile AI is that the bottleneck isn't compute. It's memory bandwidth. Flagship phones in 2026 ship neural processors in the ~100 TOPS class, comparable to a 2017 data-centre GPU. What they don't have is the 2-3 TB/s memory bandwidth a real GPU enjoys. Your phone, whether it's an iPhone 17 Pro, a Galaxy S26 Ultra, or a Pixel 10, has 50-90 GB/s. A 30-50× gap. This single constraint shapes everything else about edge AI on mobile.</p>

<h2 id="hardware">The hardware reality</h2>
<div class="highlight">
<p>As Meta's Vikas Chandra put it in his 2026 State of the Union on on-device LLMs: "decode is memory-bound; you load the entire model weights for each token generated, so the compute units sit idle waiting for memory."</p>
</div>
<p>This is why 4-bit quantisation gives you 4× the throughput, not just 4× the storage savings. It's why 2-bit and 1.58-bit are now competitive. And it's why small, specialised, quantised models often beat bigger, more capable ones on the same phone. The smaller one finishes.</p>

<h3 id="silicon-table">Flagship mobile silicon, mid-2026</h3>
<table>
<thead>
<tr><th>Chip</th><th>Process</th><th>NPU peak</th><th>On-device claim</th></tr>
</thead>
<tbody>
<tr><td>Apple A19 Pro (iPhone 17 Pro)</td><td>TSMC N3P</td><td>16-core Neural Engine + GPU Neural Accelerators</td><td>MacBook-level AI performance; native mxfp4</td></tr>
<tr><td>Snapdragon 8 Elite Gen 5</td><td>TSMC N3P</td><td>Hexagon NPU, ~80-100 TOPS, +37% gen-on-gen</td><td>First agentic NPU; up to 220 tok/s referenced</td></tr>
<tr><td>MediaTek Dimensity 9500</td><td>TSMC N3P</td><td>NPU 990, BitNet 1.58-bit, compute-in-memory</td><td>128K context; on-device 4K image generation</td></tr>
<tr><td>Google Tensor G5 (Pixel 10)</td><td>TSMC 3nm</td><td>4th-gen TPU, +60% vs G4</td><td>Hosts Matryoshka-nested Gemini Nano (2B in 4B)</td></tr>
<tr><td>Samsung Exynos 2600</td><td>Samsung 2nm GAA</td><td>32,768 MACs, +113% NPU vs Exynos 2500</td><td>First commercial 2nm mobile SoC; native ExecuTorch</td></tr>
</tbody>
</table>

<h2 id="costs">The three costs</h2>
<p>On-device AI trades three currencies that don't exist in the cloud version of the same question: watts, degrees, and benchmark points. Skipping these costs is the giveaway that someone hasn't actually shipped with the tech.</p>

<h3 id="battery">Battery</h3>
<p>Apple's own numbers say enabling Apple Intelligence on the iPhone 16 series adds 0.4-0.9% to daily drain. Almost imperceptible, because the Foundation Model only spins up reactively. But measure sustained inference and the picture changes. Greenspector's independent September 2025 benchmarks found that continuous local LLM inference drains a phone battery 12-15× faster than idle. Gaming-level power draw, not browsing-level. The bright spot is the new generation of tiny specialised models: Google's Gemma 3 270M, INT4-quantised, handled 25 conversations on 0.75% of battery on a Pixel 9 Pro. Three orders of magnitude cheaper than running a 7B model.</p>

<h3 id="heat">Heat</h3>
<p>A peer-reviewed 2026 study measuring sustained-load LLM inference on flagship phones reported that the iPhone 16 Pro loses nearly half its throughput within two iterations of back-to-back generation, and the Galaxy S24 Ultra hits a hard OS-enforced GPU frequency floor that terminates inference entirely. Published tokens-per-second benchmarks are almost always cold-start figures. The number you actually experience after the third or fourth long generation can be 40-60% lower on flagships and an order of magnitude lower on mid-range phones. Phones have terrible heat dissipation by physics.</p>

<h3 id="accuracy">Accuracy</h3>
<p>A top-tier on-device model in May 2026 (Apple's Foundation Models 3B, Gemma 3 4B, Qwen3 4B, Phi-4-mini) performs roughly at the level of GPT-3.5 Turbo from late 2023 on standard benchmarks. Useful for bounded tasks. Not GPT-5.5. Failure modes that show up in practice: weak world knowledge, brittle multi-step reasoning, noisy long-context retrieval, and tool-use that maxes out at single-tool calls. Apple's own developer guidance is the most honest line in the category: don't use Foundation Models for code, math, or factual Q&A. Match the model to the task. Route to the cloud when you can't.</p>

<h3 id="cost-summary">Cost summary</h3>
<table>
<thead>
<tr><th>Cost</th><th>Magnitude in real terms</th><th>Mitigation</th></tr>
</thead>
<tbody>
<tr><td><strong>Battery</strong></td><td>12-15× faster drain under sustained inference; ~0.5% daily drain in triggered-only use</td><td>Smaller models, bursty inference, caching</td></tr>
<tr><td><strong>Heat</strong></td><td>iPhone 16 Pro loses ~50% throughput by 2nd sustained iteration; S24 Ultra can throttle to zero</td><td>Benchmark warm, prefer NPU, pause-and-resume</td></tr>
<tr><td><strong>Accuracy</strong></td><td>GPT-3.5-era benchmark quality; fails on world knowledge, multi-step reasoning, complex tool use</td><td>Match model to task, constrain output, hybrid fallback</td></tr>
</tbody>
</table>

<h2 id="silicon">What the next silicon generation is rumoured to change</h2>
<p>WWDC 2026 lands in two weeks; Apple's September event is still four months out. But the chip leaks have been remarkably consistent across multiple analysts, and the direction they point is exactly the one this post predicts. If the rumours hold, the next generation of mobile silicon is being engineered for the bandwidth problem, not the compute problem.</p>
<p>The A20 Pro, expected in the iPhone 18 Pro and the rumoured foldable iPhone in September 2026, is reported to move to TSMC's 2nm (N2) process, with roughly 15% better performance and 30% better efficiency over the A19 Pro. The detail that matters most for edge AI is packaging. According to GF Securities analyst Jeff Pu, the A20 Pro will use TSMC's Wafer-Level Multi-Chip Module (WMCM) technology, which integrates RAM directly onto the same wafer as the CPU, GPU, and Neural Engine, before the chips are even cut. The processor and memory sit in closer physical proximity than ever before. Memory bandwidth goes up. Latency goes down. The Neural Engine waits less for memory. This is the single most important rumoured change for on-device AI in 2026, because it directly attacks the bottleneck this post is built around.</p>
<p>On the Android side, Qualcomm's Snapdragon 8 Elite Gen 6 (expected at Snapdragon Summit, September 2026) is reportedly splitting into a standard and Pro variant. Both are expected on TSMC's 2nm process with a new 2+3+3 CPU layout. The Pro adds LPDDR6 memory support (vs LPDDR5X on the standard) and an Adreno 850 GPU. The current Elite Gen 5 already claims 220 tokens per second of on-device LLM throughput; Gen 6 is expected to push that further with more efficient NPU silicon, though Qualcomm has been quieter than Apple on the AI-specific gains.</p>
<p>Three patterns are worth noticing across these leaks. First, every flagship vendor is on 2nm in 2026; the process node race has converged. Second, the actual differentiator is now packaging and memory architecture (WMCM for Apple, LPDDR6 for Qualcomm's Pro), not transistor count. Third, none of the leaked specs mention dramatic increases in raw TOPS. The industry has internalised what Chandra wrote in January: TOPS isn't the bottleneck. The race is now for memory bandwidth, thermal headroom, and efficient packaging. Which means if you're designing apps for late-2026 and 2027 phones, you should assume the bandwidth gap to data-centre GPUs narrows meaningfully (though it doesn't close), and the sustainable token-per-second number on a flagship phone goes up by maybe 1.5-2× rather than 10×.</p>
<p>Worth flagging: all of this is leak-grade, not announcement-grade. The next two months will clarify a lot, starting with WWDC.</p>

<h2 id="build">What to build on Monday</h2>
<p>Three patterns are worth building today. First, on-device structured extraction: turn freeform user text into typed records using Apple's @Generable on iOS or Gemini Nano's structured output on Android. Second, hybrid routing: use the cloud only when the task genuinely needs it. Third, treat LoRA adapters as your long-term personalisation play; that's where the next two years of differentiation lives.</p>
<div class="highlight">
<p>If you take one practical action from this post, make it this: install PocketPal AI, download Gemma 3 4B Q4 from Hugging Face, and try it offline for a day. You'll feel the shift this series is about.</p>
</div>
<p>WWDC 2026 lands in just under two weeks. Apple will almost certainly announce something material. But the thesis underneath these two posts is older and stronger than any keynote: memory bandwidth, small models, hybrid architectures, privacy as construction rather than promise. Those don't shift in a year. Next post in the series: hands-on with Apple's Foundation Models framework, end to end.</p>

<h2 id="reading">Further reading</h2>
<p>If this post is your starting point, these are the six pieces that go deeper. Each one repays the time.</p>
<ul>
<li><strong>Vikas Chandra &amp; Raghuraman Krishnamoorthi — On-Device LLMs: State of the Union, 2026</strong> (Meta AI Research, January 2026). The definitive technical reference. Memory bandwidth as the real bottleneck, the full quantisation Pareto, why MoE is hard on phones.</li>
<li><strong>Martin Alderson — No, it doesn't cost Anthropic $5k per Claude Code user</strong> (March 2026). The clearest dissection of frontier API economics on the public internet. Where the 10× markup comes from and why builders are walking away.</li>
<li><strong>Apple Machine Learning Research — Apple Intelligence Foundation Language Models Tech Report 2025</strong> (July 2025, <a href="https://arxiv.org/abs/2507.13575" target="_blank" rel="noopener">arXiv:2507.13575</a>). The architecture paper for the model now shipping on hundreds of millions of devices. KV-cache sharing, 2-bit QAT, the two-block design.</li>
<li><strong>Simon Willison's local-llms archive</strong> (<a href="https://simonwillison.net/tags/local-llms" target="_blank" rel="noopener">simonwillison.net/tags/local-llms</a>). The most consistent practitioner voice on running models locally. Run-it-yourself energy, year after year.</li>
<li><strong>Greenspector — What is the environmental impact of local AI on our smartphones?</strong> (September 2025). The independent battery benchmarks that ground the 12-15× drain figure. Real measurements on real phones.</li>
<li><strong>Anna Tong — Cursor Goes to War for AI Coding Dominance</strong> (Forbes, March 2026). The original article that triggered the $5,000 debate. Context for why Cursor is building its own model family.</li>
</ul>
<div class="highlight">
<p>And if you want the single shortest case for edge AI, the closing line of Chandra's piece does it in fifteen words: "Phones didn't become GPUs. The field learned to treat memory bandwidth, not compute, as the binding constraint."</p>
</div>
`,
  },
  'developers-rights': {
    emoji: '\u2696\uFE0F',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'ownership', label: '1. The Right to Ownership' },
      { id: 'culture', label: '2. The Right to a Good Working Culture' },
      { id: 'why', label: '3. The Right to Ask "Why?"' },
      { id: 'growth', label: '4. The Right to Growth' },
      { id: 'one-on-ones', label: '5. The Right to One-on-Ones' },
      { id: 'clarity', label: '6. The Right to Clarity & Context' },
      { id: 'not-ready', label: '7. The Right to Say "This Is Not Ready"' },
      { id: 'conclusion', label: 'Closing Thoughts' },
    ],
    html: `
<p>In many organisations, software engineers sit at the end of the business process, the final stop in a long chain of decisions, documents, opinions, and shifting priorities. By the time work reaches engineering, most of the business context has already been filtered down, diluted, or lost completely. Engineers are expected to "implement", not question. Deliver, not challenge. Build, not participate.</p>

<div class="highlight">
<p>Result: no sense of ownership. Clearly, the system is broken.</p>
</div>

<p>The truth is simple: engineering is not the last step. It is the foundation of the product.</p>

<p>Everything the business imagines becomes real only through the decisions engineers make. This includes the architecture they choose, the trade-offs they accept, the assumptions they inherit, and the deadlines they work hard to meet.</p>

<p>Still, in many teams, engineers have limited influence, unclear requirements, missing context, and a work culture that expects them to figure things out alone. Senior engineers, staff engineers, and tech leads may get closer to the business, but the core team members doing daily work often struggle with low visibility and little empowerment.</p>

<h2 id="ownership">1. The Right to Ownership</h2>
<p>Ownership is the difference between "I'm assigned this task" and "I'm responsible for this outcome."</p>

<p>In high-performing teams, software engineers are not just doers; they are co-architects of the product experience.</p>

<p>A software engineer with ownership:</p>

<ul>
<li>Understands the real problem, not just the ticket title.</li>
<li>Shapes the solution instead of blindly executing it.</li>
<li>Participates early in planning, where the right decisions are made.</li>
<li>Earns accountability because they have genuine influence.</li>
</ul>

<p>Ownership is about respect: respect for expertise, judgment, and craftsmanship. When a software engineer knows the purpose behind their work and are trusted to make decisions, they build better systems, avoid unnecessary complexity, and help the business move faster over time.</p>

<p>Without ownership, teams become silent implementers. With ownership, they become partners who elevate the entire product.</p>

<h2 id="culture">2. The Right to a Good Working Culture</h2>
<p>Technical excellence cannot happen in a toxic culture. A strong engineering culture is the foundation on which every agile team stands.</p>

<p>Software engineers have the right to:</p>

<ul>
<li>Raise concerns early without fear. Whether it's technical risk or product misalignment, engineers should be heard.</li>
<li>Space for deep work. The best solutions come from focused, uninterrupted thinking, not from constant switching between tasks.</li>
<li>Protection from burnout. A sustainable pace is not optional. It is essential for long-term productivity.</li>
<li>Collaboration across roles. Product, design, and engineering should work together as respected partners, not in a hierarchy.</li>
<li>Respect for engineering craft. Testing, architecture, refactoring, and security are not extras. They are part of building real products.</li>
</ul>

<p>A good working culture is not a perk. It's how great engineering survives.</p>

<h2 id="why">3. The Right to Ask "Why?"</h2>
<p>If engineers cannot ask "why", the organisation is not agile. It becomes rigid, top-down, and inefficient.</p>

<p>Every engineer should be empowered to ask questions like:</p>

<ul>
<li>Why are we building this specific feature?</li>
<li>Why now, instead of something else?</li>
<li>Why is this the chosen approach?</li>
<li>Why do we believe this solves the user's problem?</li>
</ul>

<p>Asking 'why' is not about being difficult. It is about making sure everyone is aligned. It saves time, prevents wasted effort, and leads to better solutions. It helps engineers think strategically instead of just following orders.</p>

<p>When engineers deeply understand why, they deliver with sharper focus, propose smarter alternatives, and build systems that reflect the real needs of the business.</p>

<p>The right to "why" is a right to clarity and smooth delivery.</p>

<h2 id="growth">4. The Right to Growth</h2>
<p>Growth is one of the most overlooked aspects of engineering culture, and an engineer who feels like they belong to the firm, yet it is essential for retention, motivation, and long-term excellence.</p>

<p>Engineers have the right to:</p>

<ul>
<li>Clear, predictable promotion paths. What does senior mean? What does staff mean? What technical and leadership skills matter?</li>
<li>Constructive feedback. Feedback should help develop real skills, not just offer vague compliments or silent assumptions.</li>
<li>Opportunities to stretch. Whether it's leading a design, mentoring another engineer, or owning a subsystem, engineers should have room to expand.</li>
<li>Managers who support their evolution. Managers should be more than task managers. They should be career partners.</li>
</ul>

<p>Engineers grow fastest in environments where expectations are transparent and opportunities are intentional. Growth should always be intentional.</p>

<h2 id="one-on-ones">5. The Right to One-on-Ones</h2>
<p>One-on-ones are the heartbeat of a healthy engineering team. They are not just optional catch-ups. They are a core part of alignment, support, and personal development.</p>

<p>In a good one-on-one, engineers should:</p>

<ul>
<li>Raise concerns they can't share in larger groups.</li>
<li>Receive clarity on performance and expectations.</li>
<li>Align their goals with the team's roadmap.</li>
<li>Discuss workload, challenges, or team health.</li>
<li>Explore career growth, new opportunities, and long-term ambitions.</li>
</ul>

<p>If you remove one-on-ones, the whole team becomes weaker. Keeping one-on-ones strong helps engineers feel connected, supported, and valued.</p>

<h2 id="clarity">6. The Right to Clarity & Context</h2>
<p>Clarity is the biggest driver of productivity in engineering.</p>

<p>Software engineers must receive:</p>

<ul>
<li>Well-defined acceptance criteria, not just vague bullet points.</li>
<li>Complete UX and user flow documentation.</li>
<li>A clear understanding of the business rationale.</li>
<li>Dependencies and blockers identified upfront.</li>
<li>Edge cases, constraints, and success measures.</li>
</ul>

<p>When clarity is missing, a software engineer fills in the gaps themselves. This often leads to mismatched expectations, product rewrites, and missed deadlines.</p>

<p>When clarity is strong, engineers move with confidence. Roadmaps become predictable. Quality increases. Speed becomes sustainable.</p>

<div class="highlight">
<p>Velocity is not speed, clarity is speed.</p>
</div>

<h2 id="not-ready">7. The Right to Say "This Is Not Ready"</h2>
<p>This right is often the difference between high-quality teams and teams that constantly firefight.</p>

<p>Engineers must have the authority to say:</p>

<ul>
<li>"We need more detail."</li>
<li>"This user flow contradicts previous behaviour."</li>
<li>"This design is incomplete."</li>
<li>"These acceptance criteria are not testable."</li>
<li>"This feature has unresolved technical risks."</li>
</ul>

<p>This is not about being difficult. It is about protecting the team and the business from rework, confusion, and failure.</p>

<p>Allowing engineers to call out unready work:</p>

<ul>
<li>Prevents last-minute chaos.</li>
<li>Saves weeks of unnecessary rework.</li>
<li>Avoids misaligned expectations.</li>
<li>Ensures the product gets built right, not rushed.</li>
</ul>

<p>Great teams do not push half-ready work into sprints. They pause, refine, and then execute with discipline and precision.</p>

<h2 id="conclusion">Closing Thoughts</h2>
<p>Software engineers are not at the bottom of the delivery process.</p>

<p>They are the foundation of it all. Every decision, every user experience, every business outcome eventually runs through engineering hands.</p>

<p>If the foundation is weak, the whole product is at risk.</p>

<p>These rights are not demands. They are the minimum conditions needed for a world-class engineering team. They help create stronger teams, happier engineers, better collaboration, and more predictable roadmaps.</p>

<p>As the industry changes and expectations grow, the companies that succeed will be those that understand this simple truth:</p>
`,
  },

  '1500-minutes': {
    emoji: '\uD83D\uDCA1',
    toc: [
      { id: 'intro', label: 'The Moment That Changed Everything' },
      { id: 'interview', label: 'The Interview That Reshaped My Thinking' },
      { id: 'patterns', label: 'Patterns from 1,500 Minutes of Mentoring' },
      { id: 'clarity', label: 'The Power of Clarity' },
      { id: 'communication', label: 'Communication as an Engineering Skill' },
      { id: 'ownership', label: 'The Crisis of Ownership' },
      { id: 'emotional', label: 'The Emotional Journey' },
      { id: 'conclusion', label: 'The Deepest Truth' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Moment That Changed Everything</h2>
<p>In 2019, it was about 9:30 p.m. in a Lagos office. I was still at my desk, debugging a product. The room felt heavy, the way it does after hours of staring at a screen. I was focused on fixing another issue, trying to keep the product stable. The founder paced behind me, making comments, until he said something that shook me more than any bug ever had:</p>

<div class="highlight">
<p>"Developers are just tools."</p>
</div>

<p>I didn't respond or argue. I didn't even process it at the time. But that sentence stayed with me. I wasn't sure why it bothered me so much, but this year, after nearly 1,500 minutes of mentoring engineers, I finally understand its weight. It's not about being true or false, but about a mindset many people have about engineering, often without realizing it.</p>

<p>This year, mentoring showed me that engineers have talent, fear, potential, and blind spots. Many act like "tools" not by choice, but because no one has taught them to think differently.</p>

<h2 id="interview">The Interview That Reshaped My Thinking</h2>

<p>One of the memories that resurfaced the most this year came from one of my earliest interviews, with Joseph Taiwo Orilogbon, a man who unknowingly reshaped my entire approach to engineering. He asked me what seemed like the simplest question imaginable: "Can you check if a number is even or odd... in one line?" I had been writing code for years by then, so confidently, almost with a sense of pride, I wrote the exact same structure I had written countless times:</p>

<pre><code>if number % 2 == 0 {
    print("Even")
} else {
    print("Odd")
}</code></pre>

<p>I pushed my solution forward, expecting approval. Joseph looked at it, smiled kindly, and said, "No. Write that in a single line." In that moment, I froze. There was no reason for me to hesitate. I knew modulus and I understood conditions, but I hadn't trained myself to think beyond my usual habits. I was coding on autopilot. The answer he wanted was actually very simple:</p>

<pre><code>print(number % 2 == 0 ? "Even" : "Odd")</code></pre>

<p>The two-line version wasn't wrong or less readable. The real problem was that I had stopped being curious and pushing myself. I was coding out of habit, not with intention. This year, as I mentored engineers from all over, I saw that same gap between knowing and thinking happen again and again.</p>

<h2 id="patterns">Patterns from 1,500 Minutes of Mentoring</h2>

<p>After hundreds of mentoring sessions, I noticed some clear patterns. The engineers who struggled most didn't lack technical skills\u2014they lacked clarity. Many people asked questions not about code, but about direction: "What exactly is being asked here?", "What is the real problem?", "Why am I stuck?", "What am I missing?", "Why does this feel confusing?" Engineers often think the next framework or tutorial will help, but what they really need is the ability to see the problem clearly. I saw how powerful clarity is and how quickly it can turn frustration into progress. I also saw how rare it is. The people who grew the most this year weren't the ones who knew the most tools, but the ones who learned to think clearly.</p>

<h2 id="clarity">The Power of Clarity</h2>

<p>Along with clarity, another important skill stood out: communication. It's not about talking more or explaining everything, but about sharing your thoughts, organizing ideas, asking the right questions, and guiding discussions without overwhelming others. Communication isn't just a "soft" skill\u2014it's an engineering skill. A system is only as strong as its creators' clarity. This year, I saw engineers get promoted not for writing more code, but for expressing their thinking with precision and confidence. Communication became the bridge between talent and impact.</p>

<h2 id="communication">Communication as an Engineering Skill</h2>

<p>Then there was orchestration, a quiet skill that separates engineers who just do their tasks from those who create momentum. Orchestration isn't about management or authority. It's about influencing direction, guiding conversations, anticipating obstacles, bringing calm during confusion, and helping a group reach a clear outcome. Some of the most effective engineers I mentored didn't speak often, but when they did, everyone listened. They didn't force direction; they created it. They didn't lead loudly; they led with clarity. Orchestration is invisible leadership, and this year I saw how much this skill defines true senior engineers.</p>

<h2 id="ownership">The Crisis of Ownership</h2>

<p>But nothing stood out more in all 1,500 minutes than the crisis of ownership, even among senior engineers\u2014true, end-to-end ownership. This is where engineers struggle most, and where growth happens fastest once the mindset changes. Too many engineers have spent years limiting themselves to only "what the ticket says." I heard countless versions of:</p>

<div class="highlight">
<p>"It works on my machine."<br>
"This wasn't my part of the flow."<br>
"I followed the ticket exactly."<br>
"Product didn't give enough detail."<br>
"I don't know how the backend works."</p>
</div>

<p>These aren't signs of incompetence; they are signs of limited thinking. Engineers who work this way see themselves as just parts of a pipeline, only responsible for what's in front of them. But the best engineers (the ones who grow quickly and reliably) think differently. They see the whole system. They understand the flow from when a feature is first imagined to when a user interacts with it. They follow their work beyond the code. They open the app, test the flow, break it, and rebuild it. They ask deeper questions. They look at neighboring files. They read previous pull requests. They don't wait for permission to care about the bigger picture.</p>

<p>This year, I saw many engineers who had been stuck for years suddenly move forward as soon as they embraced ownership. They became more confident, creative, impactful, and valuable. They became the people others relied on. They became the ones with answers when things got chaotic. They became the memory of their teams, the knowledge banks who understood not just what was built, but why. They became pillars, engineers no company could easily replace.</p>

<h2 id="emotional">The Emotional Journey</h2>

<p>The emotional journey was just as powerful. Many mentorship conversations started with technical issues but ended with something deeper. People shared fears, insecurity, exhaustion, imposter syndrome, comparison anxiety, and the quiet worry that they weren't improving fast enough. I learned that behind every engineer is a person dealing with doubts, pressure, and expectations. No amount of syntax mastery can protect you from the emotional ups and downs of growth. But once engineers understood that thinking, not typing, is the core of the job, something changed. The panic faded. The fear eased. The path forward became clearer.</p>

<p>The engineers who grew the most this year weren't the ones chasing frameworks. They were the ones seeking understanding. They treated engineering as a craft, not a checklist. They stayed curious, asked deep questions, explored fundamentals, and challenged assumptions. They thought more than they typed. They took ownership of what they built, communicated clearly, guided direction, and cared. Because of that, they rose.</p>

<h2 id="conclusion">The Deepest Truth</h2>

<p>After nearly 1,500 minutes of mentoring this year, I found the deepest truth is simple: engineering has never been about code. It has always been about thinking. Keyboards, languages, tools, and frameworks are secondary. The real work is in how you reason, communicate, understand, anticipate, and connect the dots that others miss.</p>

<div class="highlight">
<p>Typing was never the job.<br>
Code was simply the medium.</p>
</div>

<p>The engineers who rise are those who think clearly, act with intention, communicate thoughtfully, and take deep responsibility. They see the product, not just the ticket; the user, not just the code; and the consequences, not just the requirements.</p>

<p>Mentoring has become one of the most meaningful parts of my journey. Through late-night calls, honest conversations, breakthroughs, and moments of reflection, I realized how fulfilling it is to help engineers find clarity, rebuild confidence, and reconnect to the craft of thinking. If you're on your engineering journey, whether building fundamentals, seeking clarity, aiming for senior roles, or just learning to think more deeply, I'm always open to help when I can. Growth is rarely a solo journey; our industry gets stronger when we learn, question, and rise together.</p>
`,
  },

  '10-levels-of-agentic-engineering': {
    emoji: '\uD83C\uDFAF',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'framework', label: 'The Framework' },
      { id: 'l0', label: 'L0: Terminal Tourist' },
      { id: 'l1', label: 'L1: Grounded' },
      { id: 'l2', label: 'L2: Connected' },
      { id: 'l3', label: 'L3: Skilled' },
      { id: 'l4', label: 'L4: Compounding Architect' },
      { id: 'l5', label: 'L5: Harness Builder' },
      { id: 'l6', label: 'L6: Pipeline Engineer' },
      { id: 'l7', label: 'L7: Multi-Agent Operator' },
      { id: 'l8', label: 'L8: Always On' },
      { id: 'l9', label: 'L9: Swarm Architect' },
      { id: 'how-to-use', label: 'How to Use This Framework' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">Where Are You on the Agentic Engineering Spectrum?</h2>
<p>AI-assisted coding is not new. But the gap between engineers who use AI as a search engine and those who orchestrate autonomous agent swarms is enormous and growing every week. Most engineers sit somewhere in the middle, unsure how to level up or even how to describe what "good" looks like.</p>

<p>This framework gives you a unified scale. Ten levels, from zero to nine, each with clear markers so you can honestly assess where you are and see exactly what the next step looks like.</p>

<div class="highlight">
<p>The goal is not to race to Level 9. The goal is to know where you stand, and to move one level at a time with intention.</p>
</div>

<h2 id="framework">The Framework</h2>
<p>Each level builds on the one before it. You cannot meaningfully operate at Level 5 without having the foundations of Levels 0 through 4 in place. The levels are cumulative, not alternative.</p>

<h2 id="l0">L0: Terminal Tourist</h2>
<p>You type prompts into an AI tool. You have no configuration, no context files, no custom instructions. Every conversation starts from scratch. You copy-paste code out of chat windows and hope it works.</p>

<ul>
<li>No rules file or context configuration</li>
<li>No memory between sessions</li>
<li>Manual copy-paste workflow</li>
<li>AI is a search engine replacement</li>
</ul>

<p>Most engineers start here. There is no shame in it, but there is no reason to stay.</p>

<h2 id="l1">L1: Grounded</h2>
<p>A rules file exists. You have told the AI about your stack, your standards, and your project structure. The AI now has baseline context before you type a single prompt.</p>

<ul>
<li>CLAUDE.md, .cursorrules, or copilot-instructions.md is configured</li>
<li>Stack, language, framework, and conventions are documented</li>
<li>Project structure is described</li>
<li>The AI produces relevant code on the first try more often</li>
</ul>

<div class="highlight">
<p>L1 is the single highest-leverage step. A 20-minute investment in a context file saves hours every week.</p>
</div>

<h2 id="l2">L2: Connected</h2>
<p>Your AI agent is connected to real data sources. MCP servers, database connections, API documentation, and live systems feed context into the agent automatically.</p>

<ul>
<li>MCP servers configured and pulling real data</li>
<li>Agent can query databases, read documentation, access GitHub</li>
<li>Context is dynamic, not just static files</li>
<li>The agent understands your actual system state, not just your description of it</li>
</ul>

<h2 id="l3">L3: Skilled</h2>
<p>You have three or more custom skills. These are repeatable, documented workflows that the agent can execute without re-explanation every time.</p>

<ul>
<li>3+ custom skills (SKILL.md files or equivalent)</li>
<li>Skills cover repeatable workflows: PR review, deployment, testing, documentation</li>
<li>Agent can execute multi-step tasks from a single command</li>
<li>Workflows are consistent and auditable</li>
</ul>

<h2 id="l4">L4: Compounding Architect</h2>
<p>You operate in a continuous loop: Plan, Delegate, Assess, Codify. Every task the agent completes feeds learnings back into the system, making the next task faster and better.</p>

<ul>
<li><strong>Plan:</strong> Break down work before delegating</li>
<li><strong>Delegate:</strong> Assign to the right agent or skill</li>
<li><strong>Assess:</strong> Review output, identify gaps</li>
<li><strong>Codify:</strong> Update context, skills, and knowledge with what you learned</li>
</ul>

<p>This is where the compounding effect begins. Your system gets smarter with every interaction.</p>

<h2 id="l5">L5: Harness Builder</h2>
<p>You have built automated feedback loops that create backpressure on the agent. Tests, linters, type checkers, and pre-commit hooks act as guardrails that force the agent to self-correct.</p>

<ul>
<li>Tests run automatically after agent generates code</li>
<li>Linters and formatters enforce standards without human review</li>
<li>Pre-commit hooks catch issues before they reach the repository</li>
<li>The agent iterates until the harness passes, not until it "looks right"</li>
</ul>

<div class="highlight">
<p>Backpressure is the key insight at L5. You are not reviewing the agent's work manually. You have built systems that do it for you.</p>
</div>

<h2 id="l6">L6: Pipeline Engineer</h2>
<p>The AI runs in headless mode. Scripts call the agent, not humans. CI pipelines trigger agent workflows. The agent is part of your infrastructure, not just your IDE.</p>

<ul>
<li>Headless / non-interactive mode configured</li>
<li>Scripts and CI jobs invoke the agent programmatically</li>
<li>Agent runs as part of deployment, testing, or review pipelines</li>
<li>Human involvement is supervisory, not operational</li>
</ul>

<h2 id="l7">L7: Multi-Agent Operator</h2>
<p>Multiple agents run in parallel, coordinated by an orchestrator. Different models handle different jobs based on their strengths and cost profiles.</p>

<ul>
<li>Parallel agents working on independent tasks simultaneously</li>
<li>Orchestrator coordinates task assignment and result collection</li>
<li>Different models for different jobs (reasoning vs coding vs reviewing)</li>
<li>Cost-aware routing: expensive models for planning, cheap models for execution</li>
</ul>

<h2 id="l8">L8: Always On</h2>
<p>Agents run without you. Cron jobs, background processes, and cloud VMs keep agents working around the clock. You wake up to completed tasks, PRs ready for review, and reports waiting in your inbox.</p>

<ul>
<li>Cron-triggered agent workflows</li>
<li>Background agents monitoring and responding to events</li>
<li>Cloud VMs running persistent agent processes</li>
<li>Asynchronous notification when work completes</li>
</ul>

<h2 id="l9">L9: Swarm Architect</h2>
<p>Agents manage other agents. The system creates, assigns, monitors, and retires agents dynamically. Direct coordination between agents replaces human orchestration.</p>

<ul>
<li>Agents spawn and manage sub-agents</li>
<li>Dynamic task decomposition and assignment</li>
<li>Agent-to-agent communication and coordination</li>
<li>Self-healing: failed agents are replaced automatically</li>
<li>Human role shifts from operator to architect</li>
</ul>

<h2 id="how-to-use">How to Use This Framework</h2>
<p>Be honest about your current level. Most engineers who think they are at L4 are actually at L1 or L2. That is fine. The framework is not a competition; it is a map.</p>

<p>Practical steps:</p>

<ul>
<li><strong>Assess yourself now.</strong> Read each level and identify where you genuinely operate today.</li>
<li><strong>Focus on the next level only.</strong> Do not try to jump from L1 to L6. Each level builds foundations the next level requires.</li>
<li><strong>Measure by output, not tooling.</strong> Having MCP configured does not make you L2 if you never use it. Levels are about practice, not installation.</li>
<li><strong>Reassess monthly.</strong> The field moves fast. What was L7 six months ago may be standard practice soon.</li>
</ul>

<div class="highlight">
<p>Take the full assessment at <a href="https://oaseru.dev/quiz" target="_blank" rel="noopener">oaseru.dev/quiz</a> to get your personalised level and recommendations.</p>
</div>

<h2 id="conclusion">Conclusion</h2>
<p>Agentic engineering is not a buzzword. It is a measurable skill set that determines how much leverage you get from AI tools. The difference between L0 and L9 is not intelligence or experience; it is deliberate investment in context, skills, automation, and architecture.</p>

<p>Start where you are. Move one level at a time. The compounding effects are real.</p>

<p><em>This framework draws on ideas from Bassim Eledath and the broader agentic engineering community.</em></p>
`,
  },

  'prompt-engineering-is-dead': {
    emoji: '\uD83D\uDC80',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'what-changed', label: 'What Changed' },
      { id: 'context-engineering', label: 'What Context Engineering Actually Looks Like' },
      { id: 'evidence', label: 'The Evidence' },
      { id: 'comparison', label: 'Prompt Engineering vs Context Engineering' },
      { id: 'what-to-do', label: 'What To Do About It' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The End of "You Are a Senior Developer..."</h2>
<p>For years, the dominant advice in AI-assisted development was to craft the perfect prompt. "You are a senior developer with 15 years of experience in React..." became a ritual, a cargo-cult incantation that engineers believed would unlock better output from language models.</p>

<p>It worked, for a while. When models were small, noisy, and easily confused, a well-crafted system prompt could meaningfully steer the output. But that era is over.</p>

<div class="highlight">
<p>Prompt engineering is dead. Context engineering is what matters now.</p>
</div>

<h2 id="what-changed">What Changed</h2>
<p>Three things shifted simultaneously, and together they made traditional prompt engineering largely irrelevant:</p>

<p><strong>1. Models got better at handling noisy context.</strong> Modern models (Claude Opus 4.6, GPT-5.4, Gemini 3.1) can process massive context windows and extract what matters. They no longer need you to carefully curate every token. They can handle ambiguity, filter noise, and focus on signal.</p>

<p><strong>2. Persistent context tools emerged.</strong> CLAUDE.md, .cursorrules, copilot-instructions.md, SKILL.md files, and MCP servers now provide structured, persistent context that survives across sessions. The model does not start from zero every time.</p>

<p><strong>3. Agentic workflows replaced single-shot prompts.</strong> When an AI agent can read your codebase, run tests, check linters, and iterate on its own output, the initial prompt matters far less than the environment it operates in. The system corrects itself.</p>

<h2 id="context-engineering">What Context Engineering Actually Looks Like</h2>
<p>Context engineering is the discipline of designing and maintaining the information environment that AI agents operate in. It has four components:</p>

<p><strong>System Instructions</strong></p>
<ul>
<li>CLAUDE.md, .cursorrules, or equivalent configuration files</li>
<li>Project conventions, coding standards, architectural decisions</li>
<li>What to do and what never to do</li>
</ul>

<p><strong>Memory</strong></p>
<ul>
<li>Persistent knowledge that accumulates across sessions</li>
<li>Learnings, gotchas, API quirks, past decisions</li>
<li>Auto-updated knowledge banks that grow with every task</li>
</ul>

<p><strong>External Data</strong></p>
<ul>
<li>MCP servers connecting to databases, APIs, documentation</li>
<li>Live system state, not stale descriptions</li>
<li>Real data feeding into real decisions</li>
</ul>

<p><strong>Tool Access</strong></p>
<ul>
<li>File system, terminal, browser, GitHub, Slack</li>
<li>The ability to act, not just advise</li>
<li>Feedback loops: tests, linters, type checkers that validate output</li>
</ul>

<h2 id="evidence">The Evidence</h2>
<p>This is not just opinion. A peer-reviewed study by Damon McMillan tested whether prompt complexity affects model output quality. The findings were clear:</p>

<ul>
<li><strong>Model selection matters more than prompt tweaking.</strong> Switching from a weaker model to a stronger model produced larger quality gains than any prompt optimisation on the weaker model.</li>
<li><strong>Format choice is negligible.</strong> Whether you use bullet points, numbered lists, or prose paragraphs, the output quality difference is statistically insignificant on modern models.</li>
<li><strong>Role-playing prompts ("You are an expert...") show diminishing returns.</strong> On the latest models, these prefixes add almost no measurable improvement.</li>
</ul>

<p>The implication is stark: the time engineers spend tweaking prompts would be better spent building context infrastructure.</p>

<h2 id="comparison">Prompt Engineering vs Context Engineering</h2>

<table>
<thead>
<tr>
<th>Dimension</th>
<th>Prompt Engineering</th>
<th>Context Engineering</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Focus</strong></td>
<td>Crafting the perfect input text</td>
<td>Designing the information environment</td>
</tr>
<tr>
<td><strong>Scope</strong></td>
<td>Single conversation</td>
<td>Across sessions, projects, teams</td>
</tr>
<tr>
<td><strong>Repeatability</strong></td>
<td>Low, depends on phrasing</td>
<td>High, encoded in files and systems</td>
</tr>
<tr>
<td><strong>Scalability</strong></td>
<td>Does not scale</td>
<td>Scales with team and codebase</td>
</tr>
<tr>
<td><strong>Analogy</strong></td>
<td>Writing a cover letter every time</td>
<td>Building a resume that works everywhere</td>
</tr>
<tr>
<td><strong>2026 trend</strong></td>
<td>Declining relevance</td>
<td>Rapidly increasing importance</td>
</tr>
<tr>
<td><strong>Production use</strong></td>
<td>Ad hoc, fragile</td>
<td>Systematic, durable</td>
</tr>
</tbody>
</table>

<h2 id="what-to-do">What To Do About It</h2>
<p>If you are still spending time perfecting prompts, here is how to redirect that energy:</p>

<p><strong>1. Create a context file today.</strong> Spend 20 minutes writing a CLAUDE.md (or equivalent) for your project. Document your stack, conventions, and constraints. This single file will outperform any prompt you have ever written.</p>

<p><strong>2. Stop role-playing.</strong> Remove "You are a senior developer..." from your workflows. Modern models do not need persona priming. They need project context.</p>

<p><strong>3. Invest in skills, not prompts.</strong> Build reusable SKILL.md files for your repeatable workflows. A skill that runs your deployment pipeline is worth a thousand carefully worded prompts.</p>

<p><strong>4. Connect your agent to real data.</strong> Set up MCP servers so your agent can access your database, your GitHub repos, your documentation. Real data beats described data every time.</p>

<p><strong>5. Build feedback loops.</strong> Tests, linters, and type checkers are more valuable than prompt refinement. They create backpressure that forces better output automatically.</p>

<h2 id="conclusion">Conclusion</h2>
<p>Prompt engineering was a necessary skill for a specific moment in AI history. That moment has passed. The engineers who will get the most from AI in 2026 and beyond are not the ones writing better prompts. They are the ones building better context.</p>

<div class="highlight">
<p>Stop optimising the question. Start optimising the environment.</p>
</div>
`,
  },

  'ai-models-and-pricing-2026': {
    emoji: '\uD83D\uDCB0',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'three-tiers', label: 'The Three Tiers' },
      { id: 'tier-1', label: 'Tier 1: Strategic Thinkers' },
      { id: 'tier-2', label: 'Tier 2: Implementation Builders' },
      { id: 'tier-3', label: 'Tier 3: Lightweight Runners' },
      { id: 'routing-pattern', label: 'The Three-Tier Routing Pattern' },
      { id: 'cost-reality', label: 'The Cost Reality' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">A Developer's Guide to AI Model Economics</h2>
<p>The AI model landscape in 2026 is crowded, expensive if misused, and confusing even for experienced developers. There are dozens of models, each with different pricing, capabilities, context windows, and speed profiles.</p>

<p>The mistake most developers make is using one model for everything. This is like using a sledgehammer for every task, from hanging a picture frame to demolishing a wall. It works, but it is wasteful and slow.</p>

<div class="highlight">
<p>The right model for the job is not always the most powerful one. It is the one that matches the task's complexity and your cost tolerance.</p>
</div>

<h2 id="three-tiers">The Three Tiers</h2>
<p>Every AI task in a development workflow falls into one of three tiers. Understanding these tiers is the foundation of cost-effective AI usage.</p>

<ul>
<li><strong>Tier 1: Strategic / Thinkers ($$$):</strong> 15% of tasks. Architecture, planning, complex reasoning.</li>
<li><strong>Tier 2: Implementation / Builders ($$):</strong> 55% of tasks. Code generation, refactoring, feature implementation.</li>
<li><strong>Tier 3: Lightweight / Runners ($):</strong> 30% of tasks. Formatting, simple edits, boilerplate, routine checks.</li>
</ul>

<h2 id="tier-1">Tier 1: Strategic Thinkers ($$$)</h2>
<p>These are the most capable and most expensive models. Use them for tasks that require deep reasoning, architectural planning, and complex multi-step analysis. They handle ambiguity well, can reason about trade-offs, and produce high-quality output on the first pass.</p>

<table>
<thead>
<tr>
<th>Role</th>
<th>Best Models</th>
<th>Why</th>
</tr>
</thead>
<tbody>
<tr>
<td>Architecture design</td>
<td>Claude Opus 4.6</td>
<td>Deep reasoning, long context, excellent at trade-off analysis</td>
</tr>
<tr>
<td>Complex planning</td>
<td>GPT-5.4 Pro</td>
<td>Strong multi-step reasoning, good at structured output</td>
</tr>
<tr>
<td>Security review</td>
<td>Gemini 3.1 Pro</td>
<td>Large context window, good at cross-referencing documentation</td>
</tr>
</tbody>
</table>

<p>Reserve Tier 1 models for tasks where quality on the first attempt matters more than cost. These models should handle approximately 15% of your total AI interactions.</p>

<h2 id="tier-2">Tier 2: Implementation Builders ($$)</h2>
<p>The workhorses. These models handle the bulk of day-to-day development: writing functions, implementing features, refactoring code, writing tests. They are fast, capable, and significantly cheaper than Tier 1.</p>

<table>
<thead>
<tr>
<th>Role</th>
<th>Best Models</th>
<th>Why</th>
</tr>
</thead>
<tbody>
<tr>
<td>Feature implementation</td>
<td>Claude Sonnet 4.6</td>
<td>Fast, accurate, excellent code quality</td>
</tr>
<tr>
<td>Code generation</td>
<td>Codex 5.3</td>
<td>Optimised for code, strong at multi-file changes</td>
</tr>
<tr>
<td>Refactoring</td>
<td>DeepSeek V3.2</td>
<td>Exceptional value at 1/50th the cost of top-tier models</td>
</tr>
</tbody>
</table>

<p>Tier 2 models should handle approximately 55% of your AI interactions. They are the default choice unless a task specifically requires Tier 1 reasoning or is simple enough for Tier 3.</p>

<h2 id="tier-3">Tier 3: Lightweight Runners ($)</h2>
<p>Fast, cheap, and good enough. These models handle simple, well-defined tasks where the overhead of a larger model is wasted. Formatting, boilerplate generation, simple transformations, and routine checks.</p>

<table>
<thead>
<tr>
<th>Role</th>
<th>Best Models</th>
<th>Why</th>
</tr>
</thead>
<tbody>
<tr>
<td>Boilerplate generation</td>
<td>Claude Haiku 4.5</td>
<td>Extremely fast, very low cost, sufficient quality for simple tasks</td>
</tr>
<tr>
<td>Formatting and linting</td>
<td>Gemini Flash</td>
<td>Near-instant response, handles structured transformations well</td>
</tr>
<tr>
<td>Routine code edits</td>
<td>DeepSeek V3.2</td>
<td>Capable enough for simple tasks at a fraction of the cost</td>
</tr>
</tbody>
</table>

<p>Tier 3 models should handle approximately 30% of your AI interactions. The key is recognising which tasks are genuinely simple and routing them accordingly.</p>

<h2 id="routing-pattern">The Three-Tier Routing Pattern</h2>
<p>The optimal setup routes tasks to the appropriate tier automatically. This is the three-tier routing pattern:</p>

<ul>
<li><strong>Planning and architecture requests</strong> go to Tier 1. These are infrequent but high-impact.</li>
<li><strong>Implementation and coding tasks</strong> go to Tier 2. This is the default for most development work.</li>
<li><strong>Simple edits and routine operations</strong> go to Tier 3. Fast, cheap, and sufficient.</li>
</ul>

<p>In practice, this means configuring your orchestrator or workflow to select models based on task type, not using one model for everything.</p>

<div class="highlight">
<p>A well-implemented three-tier routing system can reduce AI costs by 60-70% compared to using a single top-tier model for all tasks, with no measurable loss in output quality.</p>
</div>

<h2 id="cost-reality">The Cost Reality</h2>
<p>The price differences between tiers are not small. They are orders of magnitude:</p>

<ul>
<li>DeepSeek V3.2 operates at approximately <strong>1/50th the cost</strong> of Claude Opus 4.6 for comparable code generation tasks.</li>
<li>Claude Haiku 4.5 is roughly <strong>1/30th the cost</strong> of Claude Opus 4.6.</li>
<li>Using Tier 1 models for Tier 3 tasks is like hiring a principal engineer to rename variables.</li>
</ul>

<p>The engineers who manage AI costs well are not the ones who use cheap models everywhere. They are the ones who use the right model for each task.</p>

<h2 id="conclusion">Conclusion</h2>
<p>AI model pricing in 2026 rewards precision. Know your tiers, route your tasks accordingly, and measure the results. The most effective AI setups are not the most expensive ones. They are the ones where every model earns its cost.</p>
`,
  },

  'agentic-setup-for-claude': {
    emoji: '\uD83D\uDD27',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'layer-1', label: 'Layer 1: Context (CLAUDE.md)' },
      { id: 'layer-2', label: 'Layer 2: Skills (SKILL.md)' },
      { id: 'layer-3', label: 'Layer 3: Tools (MCP Servers)' },
      { id: 'putting-together', label: 'Putting It Together' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Three Layers of Agentic Claude</h2>
<p>Claude Code is not just an AI assistant. When configured properly, it becomes an autonomous agent that understands your project, executes complex workflows, and connects to your entire development infrastructure.</p>

<p>The difference between a basic Claude Code setup and a fully agentic one comes down to three layers:</p>

<ul>
<li><strong>Context</strong>: what the agent knows about your project</li>
<li><strong>Skills</strong>: what the agent can do repeatedly and reliably</li>
<li><strong>Tools</strong>: what external systems the agent can interact with</li>
</ul>

<p>Each layer multiplies the effectiveness of the others. Context without skills means the agent understands but cannot act. Skills without context means the agent can act but makes wrong decisions. Tools without either means raw capability with no direction.</p>

<h2 id="layer-1">Layer 1: Context (CLAUDE.md)</h2>
<p>CLAUDE.md is the foundation. It is a markdown file at the root of your project (or in ~/.claude/ for global instructions) that tells Claude everything it needs to know before you type a single prompt.</p>

<p><strong>What to include:</strong></p>

<ul>
<li>Tech stack and language versions</li>
<li>Coding conventions (export style, comment policy, naming patterns)</li>
<li>Architecture overview (monorepo structure, service boundaries)</li>
<li>What to never do (destructive git commands, specific anti-patterns)</li>
<li>Project-specific quirks and gotchas</li>
</ul>

<p><strong>What to avoid:</strong></p>

<ul>
<li>Do not exceed 100 lines. If you need more, split into separate files and reference them.</li>
<li>Do not repeat information the agent can discover from the codebase.</li>
<li>Do not include temporary instructions. CLAUDE.md is for durable project context.</li>
</ul>

<div class="highlight">
<p>Keep CLAUDE.md under 100 lines. It is a context file, not a novel. Every line should earn its place.</p>
</div>

<h2 id="layer-2">Layer 2: Skills (SKILL.md)</h2>
<p>Skills are reusable, documented workflows that the agent can execute from a single command. Each skill is a SKILL.md file with YAML frontmatter and markdown instructions.</p>

<p>A skill defines:</p>

<ul>
<li><strong>Name and description:</strong> What this skill does</li>
<li><strong>Trigger:</strong> How to invoke it (slash command, keyword)</li>
<li><strong>Instructions:</strong> Step-by-step execution plan</li>
<li><strong>Constraints:</strong> What the skill must and must not do</li>
</ul>

<p><strong>Example skills for a typical project:</strong></p>

<ul>
<li><strong>PR Review:</strong> Read the diff, check conventions, verify tests, post structured feedback</li>
<li><strong>Deploy:</strong> Run pre-deploy checks, build, push, verify health endpoint</li>
<li><strong>Documentation:</strong> Generate API docs from code, update changelog, verify links</li>
<li><strong>Audit:</strong> Check dependencies for vulnerabilities, verify security headers, scan for secrets</li>
</ul>

<p>The Agent Skills open standard means skills are portable. A SKILL.md written for Claude Code can inform workflows in other tools that adopt the standard.</p>

<h2 id="layer-3">Layer 3: Tools (MCP Servers)</h2>
<p>MCP (Model Context Protocol) servers connect Claude to external systems. They are configured in ~/.claude.json (or project-level .mcp.json) and expose three primitives:</p>

<ul>
<li><strong>Resources:</strong> Data the agent can read (database records, API responses, file contents)</li>
<li><strong>Tools:</strong> Actions the agent can take (create GitHub issue, send Slack message, run query)</li>
<li><strong>Prompts:</strong> Predefined interaction patterns (structured templates for common tasks)</li>
</ul>

<p><strong>Common MCP connections:</strong></p>

<ul>
<li><strong>Database:</strong> Query your database directly for real data during development</li>
<li><strong>File system:</strong> Read and write files beyond the project directory</li>
<li><strong>GitHub:</strong> Create PRs, read issues, check CI status, review comments</li>
<li><strong>Slack:</strong> Send notifications, read channel context, post updates</li>
<li><strong>Playwright:</strong> Control a browser for testing, screenshots, and verification</li>
</ul>

<h2 id="putting-together">Putting It Together</h2>
<p>When all three layers are configured, the agent transforms from a code suggestion tool into an autonomous development partner:</p>

<ul>
<li><strong>Context</strong> ensures every decision aligns with your project's conventions and architecture.</li>
<li><strong>Skills</strong> ensure complex workflows execute consistently without re-explanation.</li>
<li><strong>Tools</strong> ensure the agent can interact with real systems, not just generate text.</li>
</ul>

<p>A practical example: you type "deploy the auth service". The agent:</p>

<ol>
<li>Reads CLAUDE.md to understand the deployment conventions (Context)</li>
<li>Executes the deploy skill with pre-deploy checks and post-deploy verification (Skills)</li>
<li>Uses MCP to check GitHub CI status, push to the registry, and verify the health endpoint (Tools)</li>
</ol>

<p>No prompt engineering. No manual steps. The environment does the work.</p>

<h2 id="conclusion">Conclusion</h2>
<p>The agentic setup for Claude Code is not about finding the right prompt. It is about building the right environment. Context gives the agent knowledge. Skills give it capability. Tools give it reach. Together, they create a system that compounds in value with every task.</p>

<div class="highlight">
<p>Start with Layer 1 (CLAUDE.md). Add skills as you identify repeatable workflows. Connect tools as you need external system access. Each layer amplifies the others.</p>
</div>
`,
  },

  'agentic-setup-for-copilot': {
    emoji: '\uD83E\uDD16',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'context-copilot', label: 'Context in Copilot' },
      { id: 'skills-copilot', label: 'Skills in Copilot' },
      { id: 'tools-copilot', label: 'Tools in Copilot' },
      { id: 'differences', label: 'Key Differences from Claude Code' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Three-Layer Model Applied to GitHub Copilot</h2>
<p>GitHub Copilot has evolved far beyond inline code completion. With Copilot Chat, Copilot Workspace, and the expanding extension ecosystem, it now supports a genuinely agentic workflow. The same three-layer model (Context, Skills, Tools) applies, but the implementation details differ significantly.</p>

<p>This guide shows you how to build a fully agentic Copilot setup using the same framework.</p>

<h2 id="context-copilot">Context in Copilot</h2>
<p>Copilot draws context from three sources:</p>

<p><strong>.github/copilot-instructions.md</strong></p>
<ul>
<li>Repository-level instruction file, equivalent to CLAUDE.md</li>
<li>Defines coding conventions, architectural patterns, and project-specific rules</li>
<li>Automatically included in Copilot Chat context for the repository</li>
<li>Checked into version control, shared across the team</li>
</ul>

<p><strong>Per-user VS Code settings</strong></p>
<ul>
<li>Personal preferences configured in VS Code settings.json</li>
<li>Language-specific instructions, formatting preferences</li>
<li>Not shared with the team, purely personal context</li>
</ul>

<p><strong>Implicit context from open files</strong></p>
<ul>
<li>Copilot uses currently open files, recent edits, and cursor position as context</li>
<li>The more relevant files you have open, the better the suggestions</li>
<li>This is automatic but can be guided by intentionally opening reference files</li>
</ul>

<h2 id="skills-copilot">Skills in Copilot</h2>
<p>Copilot's skill layer works differently from Claude Code's SKILL.md approach:</p>

<p><strong>Copilot Extensions</strong></p>
<ul>
<li>Third-party and custom extensions that add capabilities to Copilot Chat</li>
<li>Invoked with @mention syntax (@extension-name)</li>
<li>Can access external APIs, databases, and services</li>
<li>Built as GitHub Apps with a conversational interface</li>
</ul>

<p><strong>Agent Skills Open Standard (SKILL.md)</strong></p>
<ul>
<li>The same SKILL.md format used by Claude Code</li>
<li>Portable skill definitions that work across tools adopting the standard</li>
<li>Copilot can read SKILL.md files as context to understand available workflows</li>
</ul>

<p><strong>Built-in slash commands</strong></p>
<ul>
<li><code>/fix</code>: Propose a fix for problems in the selected code</li>
<li><code>/explain</code>: Explain how the selected code works</li>
<li><code>/tests</code>: Generate unit tests for the selected code</li>
<li><code>/doc</code>: Add documentation comments</li>
</ul>

<h2 id="tools-copilot">Tools in Copilot</h2>
<p>Copilot's tool layer combines MCP support with deep GitHub integration:</p>

<p><strong>MCP Support</strong></p>
<ul>
<li>Copilot Chat supports MCP servers for connecting to external data sources</li>
<li>Configuration through VS Code settings</li>
<li>Same MCP protocol as Claude Code, enabling shared server configurations</li>
</ul>

<p><strong>Native GitHub Integrations</strong></p>
<ul>
<li><strong>Issues:</strong> Reference and create issues directly from Copilot Chat</li>
<li><strong>Pull Requests:</strong> Generate PR descriptions, review diffs, suggest changes</li>
<li><strong>Actions:</strong> Trigger and monitor CI/CD workflows</li>
<li><strong>Codespaces:</strong> Full development environment with Copilot integrated</li>
</ul>

<p>The native GitHub integration is Copilot's strongest differentiator. If your workflow is GitHub-centric, these integrations are seamless and require no additional configuration.</p>

<h2 id="differences">Key Differences from Claude Code</h2>

<table>
<thead>
<tr>
<th>Dimension</th>
<th>Claude Code</th>
<th>GitHub Copilot</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Context file</strong></td>
<td>CLAUDE.md</td>
<td>.github/copilot-instructions.md</td>
</tr>
<tr>
<td><strong>Skills</strong></td>
<td>SKILL.md files, slash commands</td>
<td>Extensions, SKILL.md, slash commands</td>
</tr>
<tr>
<td><strong>Tools</strong></td>
<td>MCP servers</td>
<td>MCP + native GitHub integrations</td>
</tr>
<tr>
<td><strong>Primary interface</strong></td>
<td>Terminal (CLI)</td>
<td>VS Code / IDE</td>
</tr>
<tr>
<td><strong>Headless mode</strong></td>
<td>Yes (scripts, CI, cron)</td>
<td>Limited (Copilot Workspace)</td>
</tr>
<tr>
<td><strong>Multi-agent</strong></td>
<td>Yes (parallel Task agents)</td>
<td>Not natively supported</td>
</tr>
</tbody>
</table>

<h2 id="conclusion">Conclusion</h2>
<p>Copilot's strength is its IDE integration and native GitHub connectivity. If your team lives in VS Code and GitHub, Copilot's agentic setup requires minimal configuration for maximum impact. The three-layer model applies equally, but the tool layer benefits from GitHub's ecosystem rather than relying entirely on MCP.</p>

<div class="highlight">
<p>Start with .github/copilot-instructions.md for context. Explore Copilot Extensions for skills. Leverage native GitHub integrations before adding MCP servers.</p>
</div>
`,
  },

  'agentic-setup-for-cursor': {
    emoji: '\u26A1',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'context-cursor', label: 'Context in Cursor' },
      { id: 'skills-cursor', label: 'Skills and Plan Mode' },
      { id: 'tools-cursor', label: 'Tools in Cursor' },
      { id: 'when-to-choose', label: 'When to Choose Cursor vs Claude Code' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Three-Layer Model Applied to Cursor</h2>
<p>Cursor occupies a unique position in the agentic IDE landscape. It is a VS Code fork that deeply integrates AI into every aspect of the editing experience, from inline completions to multi-file refactoring to autonomous plan execution.</p>

<p>The same three-layer model (Context, Skills, Tools) applies, but Cursor's implementation leans heavily on codebase indexing and visual editing capabilities that set it apart.</p>

<h2 id="context-cursor">Context in Cursor</h2>
<p>Cursor's context system is arguably the most sophisticated among current AI coding tools:</p>

<p><strong>.cursorrules or .cursor/rules/</strong></p>
<ul>
<li>Project-level rules file, equivalent to CLAUDE.md</li>
<li>Supports both a single .cursorrules file and a .cursor/rules/ directory for modular rules</li>
<li>Defines coding conventions, patterns, and project-specific instructions</li>
<li>Automatically loaded into every Cursor AI interaction</li>
</ul>

<p><strong>Codebase Indexing</strong></p>
<ul>
<li>Cursor indexes your entire codebase using embeddings</li>
<li>Semantic search across all files, not just open ones</li>
<li>The AI understands your project structure, function signatures, and type definitions automatically</li>
<li>No manual configuration required; indexing happens in the background</li>
</ul>

<p><strong>Semantic Search</strong></p>
<ul>
<li>@codebase directive searches semantically across your project</li>
<li>@file and @folder directives include specific context</li>
<li>@doc references external documentation</li>
<li>Context is precise and relevant, reducing noise</li>
</ul>

<div class="highlight">
<p>Cursor's automatic codebase indexing means it has strong baseline context even without a rules file. But adding .cursorrules still significantly improves output quality for conventions that cannot be inferred from code alone.</p>
</div>

<h2 id="skills-cursor">Skills and Plan Mode</h2>
<p>Cursor's skill layer centres on its Composer feature and emerging multi-agent capabilities:</p>

<p><strong>Composer (Multi-File Editing)</strong></p>
<ul>
<li>Cursor's Composer can plan and execute changes across multiple files simultaneously</li>
<li>Understands dependencies between files and makes coordinated edits</li>
<li>Shows a diff preview before applying changes</li>
<li>Effectively a built-in skill for large-scale refactoring</li>
</ul>

<p><strong>Cursor 2.0 and SKILL.md Support</strong></p>
<ul>
<li>Cursor 2.0 supports the Agent Skills open standard</li>
<li>SKILL.md files are read as context for workflow execution</li>
<li>Skills are portable between Cursor, Claude Code, and other tools adopting the standard</li>
</ul>

<p><strong>Multi-Agent (Up to 8 Parallel)</strong></p>
<ul>
<li>Cursor supports up to 8 parallel agent instances</li>
<li>Each agent can work on independent tasks simultaneously</li>
<li>Useful for large refactoring, test generation, and documentation tasks</li>
<li>Agents share the codebase index but operate independently</li>
</ul>

<h2 id="tools-cursor">Tools in Cursor</h2>
<p>Cursor's tool layer combines MCP support with several built-in capabilities:</p>

<p><strong>MCP Servers</strong></p>
<ul>
<li>Full MCP support for connecting to external systems</li>
<li>Configuration in Cursor settings</li>
<li>Same protocol as Claude Code, enabling shared MCP server definitions</li>
</ul>

<p><strong>Built-in Tools</strong></p>
<ul>
<li><strong>Terminal:</strong> Execute commands directly from the AI conversation</li>
<li><strong>Web search:</strong> Search the web for documentation and solutions</li>
<li><strong>Documentation lookup:</strong> @doc directive for referencing external docs</li>
<li><strong>Browser preview:</strong> Preview web applications within the editor</li>
<li><strong>Visual editor:</strong> WYSIWYG editing for supported file types</li>
</ul>

<h2 id="when-to-choose">When to Choose Cursor vs Claude Code</h2>
<p>Both tools are powerful, but they excel in different scenarios:</p>

<p><strong>Choose Cursor when:</strong></p>
<ul>
<li>You want a visual IDE experience with deep AI integration</li>
<li>Your work involves frequent multi-file refactoring</li>
<li>You value automatic codebase indexing and semantic search</li>
<li>Your team prefers a VS Code-like environment</li>
<li>You want parallel agents for large-scale code changes</li>
</ul>

<p><strong>Choose Claude Code when:</strong></p>
<ul>
<li>You need headless / CI-integrated agent workflows</li>
<li>Your workflow is terminal-first</li>
<li>You need multi-agent orchestration with custom routing</li>
<li>You want maximum control over agent behaviour through CLAUDE.md and skills</li>
<li>You are building automated pipelines (L6+ on the agentic scale)</li>
</ul>

<div class="highlight">
<p>Many engineers use both. Cursor for interactive development and visual editing. Claude Code for automation, CI, and headless workflows. They are complementary, not competing.</p>
</div>

<h2 id="conclusion">Conclusion</h2>
<p>Cursor's strength is its visual, integrated experience. Codebase indexing gives it strong baseline context. Composer gives it multi-file editing skills. MCP gives it tool access. For interactive development work, it is one of the most capable AI coding environments available.</p>
`,
  },

  'ai-self-learning-compounding-loop': {
    emoji: '\uD83D\uDD04',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'compounding-loop', label: 'The Compounding Loop' },
      { id: 'backpressure', label: 'Backpressure: The Self-Correction Mechanism' },
      { id: 'ralph-loop', label: 'The Ralph Loop' },
      { id: 'documentation-first', label: 'Why Documentation Must Come First' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">The Loop That Gets Smarter Every Iteration</h2>
<p>Most AI-assisted development is linear. You prompt, the AI responds, you use the output or discard it. Each interaction is independent. Nothing compounds. Nothing improves automatically.</p>

<p>But there is a different way to work with AI agents, a way where every task makes the system smarter, every failure teaches a lesson that is automatically captured, and every success creates a pattern that can be repeated without re-explanation.</p>

<div class="highlight">
<p>This is the compounding loop: Plan, Delegate, Assess, Codify. Each cycle leaves the system better than it found it.</p>
</div>

<h2 id="compounding-loop">The Compounding Loop</h2>
<p>The compounding loop, popularised by Kieran Klaassen, is a four-step cycle that transforms AI agent usage from linear to exponential:</p>

<p><strong>1. Plan</strong></p>
<p>Before delegating anything, break the task down. Define what success looks like. Identify which skills, tools, and context the agent will need. Planning is not overhead; it is the investment that makes everything else faster.</p>

<p><strong>2. Delegate</strong></p>
<p>Assign the task to the right agent or skill. Not every task needs the same model, the same approach, or the same level of autonomy. Delegation is about matching the task to the right capability.</p>

<p><strong>3. Assess</strong></p>
<p>Review the output. Did the agent meet the success criteria defined in the planning step? What worked? What failed? What was surprising? Assessment is not just quality control; it is data collection for the next step.</p>

<p><strong>4. Codify</strong></p>
<p>This is where the compounding happens. Take what you learned from the assessment and encode it back into the system. Update CLAUDE.md with new conventions. Create a SKILL.md for a workflow that worked well. Add a gotcha to the knowledge bank. Fix a constraint that was missing.</p>

<p>Every cycle through the loop leaves the system with better context, more skills, and fewer blind spots. The tenth task is dramatically faster than the first, not because you got better at prompting, but because the system got better at executing.</p>

<h2 id="backpressure">Backpressure: The Self-Correction Mechanism</h2>
<p>Backpressure is the concept that makes autonomous AI agents reliable. Without it, agents drift, hallucinate, and produce plausible-looking garbage. With it, agents self-correct.</p>

<p>Backpressure comes from hard constraints that the agent cannot bypass:</p>

<ul>
<li><strong>Type systems:</strong> TypeScript, Zod schemas, and strict type checking catch structural errors before they reach production.</li>
<li><strong>Tests:</strong> Unit tests, integration tests, and end-to-end tests define correct behaviour. The agent must produce code that passes them.</li>
<li><strong>Linters:</strong> ESLint, Prettier, and similar tools enforce formatting and convention compliance automatically.</li>
<li><strong>Pre-commit hooks:</strong> Gates that prevent non-compliant code from entering the repository.</li>
</ul>

<div class="highlight">
<p>The key insight: constraints are better than checklists. A checklist asks the agent to remember. A constraint forces the agent to comply. Type errors, test failures, and lint violations are not obstacles. They are the feedback loop that makes autonomous agents trustworthy.</p>
</div>

<p>When an agent generates code that fails the type checker, it does not need a human to tell it what went wrong. The error message is the feedback. The agent reads it, fixes the issue, and tries again. This is self-correction through backpressure.</p>

<h2 id="ralph-loop">The Ralph Loop</h2>
<p>The Ralph Loop takes the compounding loop concept to its logical extreme: a fully autonomous agent loop that runs repeatedly until a product requirement document (PRD) is complete.</p>

<p>How it works:</p>

<ol>
<li>A PRD defines the complete set of requirements for a feature or task.</li>
<li>An agent instance reads the PRD and works through each item.</li>
<li>When the instance finishes (or gets stuck), it writes its progress to a state file.</li>
<li>A fresh agent instance is spawned, reads the state file, and continues where the previous one left off.</li>
<li>This repeats until all PRD items are marked complete.</li>
</ol>

<p>The critical design choice: each iteration uses a <strong>fresh instance</strong>. This prevents context window pollution, avoids compounding hallucinations, and gives each iteration a clean start with only the essential state.</p>

<p>The Ralph Loop is not theoretical. It is how production-grade agent orchestrators handle long-running tasks that exceed a single context window.</p>

<h2 id="documentation-first">Why Documentation Must Come First</h2>
<p>The compounding loop only works if there is something to codify into. And backpressure only works if the constraints are documented and enforced. This leads to a fundamental principle:</p>

<p><strong>Document first. Standardise second. Automate third.</strong></p>

<ul>
<li><strong>Document first:</strong> Write down your conventions, architecture decisions, and workflows. This is CLAUDE.md, SKILL.md, and your knowledge bank. Without documentation, there is nothing for the agent to learn from or be constrained by.</li>
<li><strong>Standardise second:</strong> Turn documentation into enforceable standards. Linter rules, type schemas, test suites, and pre-commit hooks. Standards are documentation with teeth.</li>
<li><strong>Automate third:</strong> Only automate what is documented and standardised. Automating undocumented processes creates brittle, opaque systems. Automating standardised processes creates reliable, self-correcting systems.</li>
</ul>

<p>Most teams try to automate first and document later. This is backwards. The documentation is not the overhead; it is the foundation that makes automation possible and reliable.</p>

<h2 id="conclusion">Conclusion</h2>
<p>The compounding loop (Plan, Delegate, Assess, Codify) transforms AI agent usage from a series of independent interactions into a self-improving system. Backpressure through type systems, tests, and linters makes that system trustworthy. The Ralph Loop shows how far autonomy can go when the foundation is solid.</p>

<p>But none of it works without documentation. The engineers who get exponential value from AI agents are not the ones with the best prompts or the fastest models. They are the ones who invested in documenting their systems first, and then built automation on top of that foundation.</p>

<div class="highlight">
<p>Every task should leave the system smarter than it found it. That is the compounding loop. That is what changes everything.</p>
</div>
`,
  },

  'mobile-passkey-overview': {
    emoji: '\uD83D\uDD10',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'four-generations', label: 'The Four Generations of Mobile Authentication' },
      { id: 'opaque', label: 'OPAQUE (Preview)' },
      { id: 'passkeys-deep-dive', label: 'Passkeys: The Deep Mobile Technical Overview' },
      { id: 'terminology', label: 'Passkey Terminology' },
      { id: 'lifecycle', label: 'The Passkey Lifecycle' },
      { id: 'device-bound-vs-synced', label: 'Device-Bound vs Synced Passkeys' },
      { id: 'architectural', label: 'Architectural Considerations' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">From Passwords \u2192 OTPs \u2192 Passkeys \u2192 (and the Rise of OPAQUE)</h2>
<p>User authentication is essential for every digital product, but it is also the most outdated part of the mobile stack. Most systems still rely on the same idea we got from the early days of the web:</p>

<div class="highlight">
<p>"Give me a secret, and I'll check if it matches mine."</p>
</div>

<p>This model of passwords, OTPs, and shared secrets has been the standard for the past twenty years.</p>

<p>It's also the source of almost every major authentication breach in the last 20 years. But the world has changed. Today, smartphones act as hardware cryptographic devices with secure enclaves, biometric sensors, and encrypted key storage. Modern authentication should not rely on memorized strings. Instead, it should use the hardware that everyone already carries.</p>

<p>We are now entering the first true evolution of authentication in decades:</p>

<p>We are moving from using secrets to using cryptographic proof, thanks to passkeys and new password protocols like OPAQUE.</p>

<p>This article covers:</p>

<ol>
<li>The four generations of mobile authentication</li>
<li>A preview of OPAQUE</li>
<li>A deep technical dive into passkeys</li>
<li>A full breakdown of the registration and authentication lifecycle</li>
<li>Pitfalls to avoid and how to test passkeys correctly</li>
</ol>

<p>Let's begin with the basics.</p>

<h2 id="four-generations">1. The Four Generations of Mobile Authentication</h2>
<p>Most mobile authentication today falls into four categories:</p>

<h3>i. Password-Based Authentication (Legacy Era)</h3>
<p>Users enter a username and a password. The server stores a salted hash. This is still the most common method, but it is fundamentally insecure:</p>

<ul>
<li>Users reuse passwords</li>
<li>Databases leak</li>
<li>Credential-stuffing attacks work</li>
<li>Phishing still succeeds</li>
<li>Mobile users often paste passwords from insecure managers.</li>
</ul>

<h3>ii. OTP-Based Authentication (Layered Secrets)</h3>
<p>To "strengthen" passwords, apps added: Email OTP, SMS OTP, TOTP (Google Authenticator), Push approvals.</p>

<p>These steps add friction but do not fix the main weakness: You are still passing secrets around.</p>

<p>OTPs can be: Hijacked, Intercepted, SIM-swapped, Phished, Replayed.</p>

<h3>iii. Token-Based Authentication</h3>

<ul>
<li>OAuth / OpenID Connect</li>
<li>Magic links</li>
<li>JWT sessions</li>
<li>Hardware keys (YubiKey, smartcards)</li>
</ul>

<p>This is a big improvement for user experience and security, but it still depends on users getting and sending a token.</p>

<h3>iv. Cryptographic Authentication (Modern Era)</h3>
<p>This marks a major change in how authentication works:</p>

<ul>
<li>Passkeys (WebAuthn + FIDO2)</li>
<li>OPAQUE (modern password protocol)</li>
<li>Device-bound cryptographic keys</li>
<li>Hardware-backed authentication flows</li>
</ul>

<p>In this approach, no secret is ever sent over the network. Authentication is now based on cryptographic proof instead of comparing strings.</p>

<p>This is where mobile authentication has arrived.</p>

<h2 id="opaque">2. OPAQUE (Preview): Modern Passwords Without Password Risks</h2>
<p>Passwords will not go away overnight, especially for enterprises, regulated businesses, or older systems. This is where OPAQUE becomes important. OPAQUE is a next-generation password protocol that fixes the most dangerous flaw in password systems:</p>

<p>The password is never revealed to the server, and the server stores nothing that could be used to recover it. OPAQUE eliminates offline cracking, database hash leaks, and credential replay.</p>

<p>A detailed look at OPAQUE will be covered in another article. To see where mobile authentication is headed, we need to look at passkeys.</p>

<h2 id="passkeys-deep-dive">3. Passkeys: The Deep Mobile Technical Overview</h2>
<p>Passkeys use asymmetric cryptography stored in a smartphone's secure hardware instead of passwords.</p>

<p>A passkey =</p>

<ul>
<li>A private key stored in Secure Enclave (iOS) or StrongBox/TEE (Android)</li>
<li>A public key stored in your backend</li>
<li>A credentialId identifying the keypair</li>
<li>A set of metadata describing the authenticator</li>
</ul>

<p>During login, the device:</p>

<ol>
<li>Uses biometrics to unlock the private key</li>
<li>Signs a challenge from the server</li>
<li>Returns the signature</li>
<li>Server verifies using the stored public key.</li>
</ol>

<p>No password. No OTP. No shared secrets. No phishing. Passkeys are not just a user experience improvement. They are a completely new way to handle authentication.</p>

<h2 id="terminology">4. Passkey Terminology</h2>
<p>To design or troubleshoot passkeys, you must understand the cryptographic components.</p>

<h3>Credential ID (credentialId)</h3>
<ul>
<li>Random, opaque identifier generated by authenticator</li>
<li>Points to the private key in secure hardware</li>
<li>Stored on the backend</li>
<li>Not a secret</li>
</ul>

<h3>Public Key (publicKey)</h3>
<p>Used by your backend to verify signatures. Stored server-side. Usually ES256 (ECDSA P-256 + SHA-256).</p>

<h3>Challenge</h3>
<p>Random bytes (32+ bytes), Base64URL-encoded. Generated per request and used to prevent replays.</p>

<h3>RP ID</h3>
<p>The domain that credentials bind to. Passkeys cannot be used across RPs.</p>

<h3>authenticatorData</h3>
<p>Binary block containing RP ID Hash, Flags (UP, UV, AT), and signCount. This data is critical for verifying the authenticity and context of each authentication event.</p>

<h3>signCount</h3>
<p>Monotonically increasing value. Detects device cloning or replay attacks.</p>

<h2 id="lifecycle">5. The Passkey Lifecycle</h2>
<p>Passkeys operate through two main cryptographic steps:</p>

<ol>
<li>Registration (Credential Creation)</li>
<li>Authentication (Assertion / Login)</li>
</ol>

<p>Both require precise server-side verification.</p>

<h3>5.1 Registration \u2014 Creating a Passkey</h3>
<p>The goal: Create a keypair and link it to the user and the RP ID.</p>

<p>What the backend must check:</p>
<ul>
<li>Challenge matches the original</li>
<li>clientDataJSON.origin matches RP origin</li>
<li>RP ID hash matches your domain</li>
<li>Signature validates using the returned public key</li>
<li>Attestation (if used) is trusted</li>
<li>signCount captured</li>
</ul>

<h3>5.2 Authentication</h3>
<p>The goal: Prove possession of the private key.</p>

<p>What the backend must check:</p>
<ul>
<li>Challenge matches issued challenge</li>
<li>RP ID hash matches the expected RP</li>
<li>clientDataJSON.origin is allowed</li>
<li>Signature is valid</li>
<li>UP (user presence) required</li>
<li>UV (user verification) strongly recommended</li>
<li>signCount >= previous signCount</li>
</ul>

<h2 id="device-bound-vs-synced">6. Device-Bound vs Synced Passkeys</h2>
<p>Passkeys can work in two ways:</p>

<h3>Device-Bound</h3>
<ul>
<li>The private key never leaves the secure hardware</li>
<li>Maximum security</li>
<li>Good for enterprise, regulated apps</li>
</ul>

<h3>Synced</h3>
<ul>
<li>Private key is stored in encrypted form in iCloud Keychain (Apple) or Google Password Manager (Android)</li>
<li>Provides cross-device access</li>
<li>Still end-to-end encrypted</li>
<li>Still not accessible to platform vendors</li>
</ul>

<p>Both options are much more secure than using passwords and OTPs.</p>

<h2 id="architectural">8. Architectural Considerations for Mobile Passkey Support</h2>
<p>To run in production, a system needs:</p>

<h3>Credential Store</h3>
<ul>
<li>credential_id, public_key, algorithm, sign_count, authenticator type, user_id</li>
</ul>

<h3>Challenge System</h3>
<ul>
<li>Cryptographically secure, short-lived, one-time-use</li>
</ul>

<h3>WebAuthn Server Verification</h3>
<ul>
<li>clientDataJSON + authenticatorData parsing</li>
<li>RP ID hash check</li>
<li>Signature validation</li>
<li>signCount progression</li>
</ul>

<h3>Multi-Key Support</h3>
<p>A single user can have many passkeys on different devices.</p>

<h3>Revocation Mechanisms</h3>
<p>Users should be able to remove passkeys, reset credentials, and add device-bound keys.</p>

<h2 id="conclusion">Conclusion</h2>
<p>Mobile authentication is being redesigned from the ground up. We are moving away from shared secrets and weak OTP flows to hardware-backed cryptographic authentication, which removes many types of vulnerabilities.</p>

<p>Passkeys are the biggest step forward in authentication since OAuth was introduced. They make authentication:</p>

<ul>
<li>Unphishable</li>
<li>Frictionless</li>
<li>Cryptographically secure</li>
<li>Hardware-enforced</li>
<li>Cross-device seamless</li>
</ul>

<p>OPAQUE will update password-based systems, but passkeys are setting a new standard for mobile identity.</p>

<div class="highlight">
<p><strong>Bonus:</strong> If you're working in authentication or security engineering, you can test your passkeys for free here: <a href="https://webauthn.io/" target="_blank" rel="noopener">https://webauthn.io/</a></p>
</div>
`,
  },
  'agentic-skill-auditor': {
    emoji: '\uD83D\uDD0D',
    toc: [
      { id: 'intro', label: 'Introduction' },
      { id: 'what-it-does', label: 'What It Does' },
      { id: 'nine-categories', label: 'The 9 Categories' },
      { id: 'how-to-download', label: 'How to Download' },
      { id: 'how-to-use', label: 'How to Use It' },
      { id: 'what-you-get', label: 'What You Get' },
      { id: 'the-levels', label: 'The 10 Levels' },
      { id: 'web-quiz', label: 'Web Quiz' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    html: `
<h2 id="intro" style="margin-top: 0;">Stop Guessing. Audit Yourself.</h2>
<p>I wrote about the <a href="/blog/10-levels-of-agentic-engineering">10 Levels of Agentic Engineering</a> as a framework for understanding where you stand. The response was clear: people wanted a way to measure it, not just read about it.</p>

<p>So I built one. The Agentic Skill Auditor is an open-source AI agent skill that scans your machine and project, scores you across 9 weighted categories, and tells you exactly where you sit on the 0&ndash;900 scale.</p>

<div class="highlight">
<p>No self-assessment bias. No guessing. The auditor reads your actual configuration and gives you a score based on what it finds.</p>
</div>

<h2 id="what-it-does">What It Does</h2>
<p>The auditor is a bash script (<code>scan.sh</code>) that your AI agent runs. It inspects your file system for evidence of agentic engineering practices: context files, MCP servers, custom skills, memory systems, hooks, CI integrations, multi-agent configurations, background processes, and orchestration infrastructure.</p>

<p>It produces two outputs:</p>
<ul>
<li><strong>A visual report</strong> with coloured progress bars, score breakdowns, and level placement &mdash; designed for humans.</li>
<li><strong>Structured JSON</strong> embedded in the output &mdash; designed for your AI agent to consume and generate personalised recommendations.</li>
</ul>

<p>The dual output is intentional. You get the dashboard. Your agent gets the data to tell you what to do next.</p>

<h2 id="nine-categories">The 9 Categories</h2>
<p>Each category is weighted based on its impact on agentic maturity:</p>

<ul>
<li><strong>Context Setup (1.5x)</strong> &mdash; Rules files like CLAUDE.md, .cursorrules, copilot-instructions.md</li>
<li><strong>Tool Connections / MCP (1.0x)</strong> &mdash; Model Context Protocol servers pulling live data</li>
<li><strong>Skills &amp; Commands (1.0x)</strong> &mdash; Custom repeatable workflows in .claude/skills/ or equivalent</li>
<li><strong>Memory &amp; Compounding (1.0x)</strong> &mdash; Persistent knowledge across sessions</li>
<li><strong>Feedback Loops &amp; Hooks (1.5x)</strong> &mdash; Automated guardrails: linters, tests, AI hooks</li>
<li><strong>Pipeline / Headless (1.0x)</strong> &mdash; CI/CD integration and script-based agent invocation</li>
<li><strong>Multi-Agent / Multi-Model (1.0x)</strong> &mdash; Multiple AI tools with cost-aware routing</li>
<li><strong>Background / Always-On (0.5x)</strong> &mdash; Cron jobs and daemon processes</li>
<li><strong>Orchestration / Swarm (0.5x)</strong> &mdash; Agent-to-agent coordination</li>
</ul>

<p>Context Setup and Feedback Loops carry the highest weight because they have the highest leverage. A great context file saves hours every week. Automated hooks prevent entire categories of mistakes.</p>

<h2 id="how-to-download">How to Download</h2>
<p>The auditor is a public GitHub repository. You can either clone it or download the zip.</p>

<p><strong>Option 1: Git Clone</strong></p>
<pre><code>git clone https://github.com/Oaseru17/agentic-skill-auditor.git</code></pre>

<p><strong>Option 2: Download ZIP</strong></p>
<p>Download the zip directly from GitHub: <a href="https://github.com/Oaseru17/agentic-skill-auditor/archive/refs/heads/main.zip" target="_blank" rel="noopener">agentic-skill-auditor.zip</a>. Unzip it into your skills directory.</p>

<p>If you use Claude Code, place it in your skills directory:</p>

<pre><code># Navigate to your skills directory
cd ~/.claude/skills/

# Option A: Clone
git clone https://github.com/Oaseru17/agentic-skill-auditor.git

# Option B: Download and unzip
curl -L -o auditor.zip https://github.com/Oaseru17/agentic-skill-auditor/archive/refs/heads/main.zip
unzip auditor.zip &amp;&amp; mv agentic-skill-auditor-main agentic-skill-auditor
rm auditor.zip</code></pre>

<p>That is it. No npm install, no dependencies, no build step. The auditor is a self-contained bash script with a knowledge file.</p>

<p><strong>Requirements:</strong></p>
<ul>
<li>Bash 3.2+ (default on macOS and Linux)</li>
<li>Python 3 (for JSON processing)</li>
<li>curl (optional)</li>
</ul>

<h2 id="how-to-use">How to Use It</h2>
<p>Once cloned, ask your AI agent to run the audit. You can phrase it however feels natural:</p>

<ul>
<li><em>&ldquo;Audit my agentic workflow on this project&rdquo;</em></li>
<li><em>&ldquo;Scan my agentic engineering setup&rdquo;</em></li>
<li><em>&ldquo;Run the agentic skill auditor&rdquo;</em></li>
<li><em>&ldquo;Use /agentic-skill-auditor to check my setup&rdquo;</em></li>
</ul>

<p>The agent will execute <code>scan.sh</code>, read the structured JSON output, and deliver a tailored report with specific recommendations based on your detected tools and current level.</p>

<div class="highlight">
<p>The auditor detects 11 AI tools automatically: Claude Code, Cursor, GitHub Copilot, Windsurf, Aider, OpenAI Codex CLI, Cline, Continue.dev, Amazon Q Developer, Tabnine, and Supermaven.</p>
</div>

<p>Recommendations are personalised. If you use Cursor, you get Cursor-specific next steps. If you use Claude Code, you get Claude Code-specific guidance. The auditor does not give generic advice.</p>

<h2 id="what-you-get">What You Get</h2>
<p>After the scan completes, you receive:</p>

<ul>
<li><strong>Total score</strong> out of 900</li>
<li><strong>Per-category breakdown</strong> showing where you scored and where you lost points</li>
<li><strong>Your level</strong> on the 10-level scale with a clear definition of what it means</li>
<li><strong>Next level requirements</strong> &mdash; exactly what you need to do to advance</li>
<li><strong>Tool-specific recommendations</strong> based on the AI tools detected on your machine</li>
</ul>

<h2 id="the-levels">The 10 Levels</h2>
<table>
<thead>
<tr><th>Level</th><th>Title</th><th>Score</th></tr>
</thead>
<tbody>
<tr><td>0</td><td>Terminal Tourist</td><td>0&ndash;99</td></tr>
<tr><td>1</td><td>Grounded</td><td>100&ndash;199</td></tr>
<tr><td>2</td><td>Connected</td><td>200&ndash;299</td></tr>
<tr><td>3</td><td>Skilled</td><td>300&ndash;399</td></tr>
<tr><td>4</td><td>Compounding Architect</td><td>400&ndash;499</td></tr>
<tr><td>5</td><td>Harness Builder</td><td>500&ndash;599</td></tr>
<tr><td>6</td><td>Pipeline Engineer</td><td>600&ndash;699</td></tr>
<tr><td>7</td><td>Multi-Agent Operator</td><td>700&ndash;799</td></tr>
<tr><td>8</td><td>Always On</td><td>800&ndash;849</td></tr>
<tr><td>9</td><td>Swarm Architect</td><td>850&ndash;900</td></tr>
</tbody>
</table>

<p>For the full breakdown of what each level means and how to progress, read the companion post: <a href="/blog/10-levels-of-agentic-engineering">The 10 Levels of Agentic Engineering</a>.</p>

<h2 id="web-quiz">Web Quiz</h2>
<p>If you prefer not to install anything, there is also a web-based version of the assessment at <a href="https://oaseru.dev/audit" target="_blank" rel="noopener">oaseru.dev/audit</a>. The web quiz is a self-assessment, so it relies on your honest answers rather than scanning your machine. The CLI auditor is more accurate because it verifies what actually exists.</p>

<h2 id="conclusion">Conclusion</h2>
<p>The gap between engineers who use AI casually and those who have built agentic engineering systems is growing every week. The first step to closing that gap is knowing where you stand.</p>

<div class="highlight">
<p>Clone the repo. Run the audit. See your score. Then pick one category and improve it. That is how you level up.</p>
</div>

<p>The auditor is open source and MIT licensed. If you want to add detection for new tools, improve the scoring logic, or expand the scan categories, contributions are welcome on <a href="https://github.com/Oaseru17/agentic-skill-auditor" target="_blank" rel="noopener">GitHub</a>.</p>
`,
  },
};

import blogContentSeries from './blog-content-series';

const allBlogContent: Record<string, BlogContent> = {
  ...blogContent,
  ...blogContentSeries,
};

export default allBlogContent;
