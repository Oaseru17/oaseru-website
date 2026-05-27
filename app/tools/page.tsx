import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agentic Audit Skill | Download',
  description: 'Download the Agentic Audit Skill for Claude Code. Audit your agentic engineering setup directly from your IDE or terminal.',
};

const installSteps = [
  { label: 'Clone the skill', command: 'git clone https://github.com/oaseru/agentic-skill-auditor.git' },
  { label: 'Copy the skill to your project', command: 'cp -r agentic-skill-auditor/.claude/skills/audit-skill .claude/skills/' },
  { label: 'Run the audit in Claude Code', command: '/audit-skill' },
];

const quickStartSteps = [
  { label: 'Or run it in one line', command: 'npx @oaseru/agentic-audit' },
];

const whatItScans = [
  { category: 'Context Setup', description: 'CLAUDE.md files, project instructions, and context configuration', weight: '1.5x' },
  { category: 'Tool Connections / MCP', description: 'MCP server configs, connected tools, and external integrations', weight: '1.0x' },
  { category: 'Skills & Commands', description: 'Custom slash commands, skill definitions, and reusable prompts', weight: '1.0x' },
  { category: 'Memory & Compounding', description: 'Persistent memory, knowledge banks, and cross-session learning', weight: '1.0x' },
  { category: 'Feedback Loops & Hooks', description: 'Pre/post hooks, quality gates, and automated feedback systems', weight: '1.5x' },
  { category: 'Pipeline / Headless', description: 'CI/CD integration, headless execution, and batch processing', weight: '1.0x' },
  { category: 'Multi-Agent / Multi-Model', description: 'Agent orchestration, model routing, and parallel execution', weight: '1.0x' },
  { category: 'Execution Quality', description: 'Error handling, rollback strategies, and output validation', weight: '1.0x' },
  { category: 'Autonomous Workflows', description: 'End-to-end task completion without human intervention', weight: '2.0x' },
];

const howItWorks = [
  {
    step: '01',
    title: 'Scan Your Project',
    description: 'The skill reads your .claude/ directory, CLAUDE.md files, MCP configs, hooks, skills, and memory files to understand your agentic setup.',
  },
  {
    step: '02',
    title: 'Score Across 9 Categories',
    description: 'Each category is scored and weighted. Your total maps to a level on the 0\u2013900 Agentic Engineering Scale.',
  },
  {
    step: '03',
    title: 'Get Recommendations',
    description: 'Receive specific, actionable steps to level up. The audit tells you exactly what to add or configure next.',
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-6 py-20">
      <div className="max-w-3xl mx-auto space-y-20">

        <section className="text-center space-y-6">
          <div className="inline-block bg-[#ff0066]/10 text-[#ff0066] text-sm font-semibold px-4 py-1.5 rounded-full border border-[#ff0066]/20">
            Free &amp; Open Source
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Audit Your Agentic Skills
          </h1>
          <p className="text-lg md:text-xl text-[#999] max-w-xl mx-auto leading-relaxed">
            Run a deep audit of your AI engineering setup. One command. Instant score. Actionable recommendations.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Install the Skill</h2>
          <p className="text-[#999] text-lg leading-relaxed">
            Add the audit skill to any project that uses Claude Code. It runs inside your IDE or terminal and scans your agentic configuration.
          </p>

          <div className="space-y-3 pt-2">
            {installSteps.map((step, i) => (
              <div key={i} className="space-y-1">
                <span className="text-sm text-[#999]">
                  Step {i + 1}: {step.label}
                </span>
                <div className="bg-white/5 rounded-lg px-5 py-4 font-mono text-sm text-white border border-white/10 flex items-center">
                  <span className="text-[#ff0066] select-none mr-2">$</span>
                  <span className="flex-1">{step.command}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6 mt-6">
            <p className="text-sm text-[#999] mb-2">Quick start (no install)</p>
            {quickStartSteps.map((step, i) => (
              <div key={i} className="bg-white/5 rounded-lg px-5 py-4 font-mono text-sm text-white border border-white/10 flex items-center">
                <span className="text-[#ff0066] select-none mr-2">$</span>
                <span className="flex-1">{step.command}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">What It Scans</h2>
          <p className="text-[#999] text-lg">
            The auditor evaluates 9 categories of your agentic engineering maturity, weighted by impact.
          </p>
          <div className="space-y-2">
            {whatItScans.map((item) => (
              <div
                key={item.category}
                className="flex items-start gap-4 border border-white/10 rounded-lg px-5 py-4 hover:border-[#ff0066]/30 transition-colors duration-200"
              >
                <span className="text-[#ff0066] font-mono text-sm mt-0.5 shrink-0 w-10 text-right">{item.weight}</span>
                <div className="space-y-1">
                  <p className="text-white font-semibold text-sm">{item.category}</p>
                  <p className="text-[#999] text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-2xl font-bold">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map((card) => (
              <div
                key={card.title}
                className="border border-white/10 rounded-xl p-6 space-y-3 hover:border-[#ff0066]/40 hover:bg-white/[0.02] transition-all duration-200"
              >
                <span className="text-[#ff0066] font-mono text-sm">{card.step}</span>
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="text-[#999] text-sm leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Example Output</h2>
          <div className="bg-[#0d0d0d] rounded-xl border border-white/10 p-6 font-mono text-sm space-y-3 overflow-x-auto">
            <div className="text-[#999]"># Agentic Engineering Audit Report</div>
            <div className="text-white">Overall Score: <span className="text-[#ff0066] font-bold">642 / 900</span></div>
            <div className="text-white">Level: <span className="text-[#ff0066]">7 &mdash; Orchestrator</span></div>
            <div className="text-[#999] pt-2">Category Breakdown:</div>
            <div className="text-white">  Context Setup .............. <span className="text-green-400">92/100</span> (1.5x)</div>
            <div className="text-white">  Tool Connections / MCP ..... <span className="text-green-400">85/100</span></div>
            <div className="text-white">  Skills &amp; Commands .......... <span className="text-green-400">78/100</span></div>
            <div className="text-white">  Memory &amp; Compounding ....... <span className="text-yellow-400">65/100</span></div>
            <div className="text-white">  Feedback Loops &amp; Hooks ..... <span className="text-yellow-400">60/100</span> (1.5x)</div>
            <div className="text-white">  Pipeline / Headless ........ <span className="text-yellow-400">55/100</span></div>
            <div className="text-white">  Multi-Agent / Multi-Model .. <span className="text-green-400">72/100</span></div>
            <div className="text-white">  Execution Quality .......... <span className="text-green-400">80/100</span></div>
            <div className="text-white">  Autonomous Workflows ....... <span className="text-red-400">40/100</span> (2.0x)</div>
            <div className="text-[#999] pt-2">Next Steps:</div>
            <div className="text-white">  1. Add pre-commit hooks for automated quality gates</div>
            <div className="text-white">  2. Configure headless mode for CI/CD pipeline runs</div>
            <div className="text-white">  3. Set up autonomous task completion with approval flow</div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-white/10 rounded-xl p-8 text-center space-y-4 hover:border-[#ff0066]/40 transition-colors duration-200">
            <h2 className="text-xl font-bold">Take the Web Audit</h2>
            <p className="text-[#999] text-sm">
              No install required. 10 questions, 2 minutes.
            </p>
            <Link
              href="/audit/quiz"
              className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold px-8 py-3 rounded-xl transition-colors duration-200"
            >
              Audit Me
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}
