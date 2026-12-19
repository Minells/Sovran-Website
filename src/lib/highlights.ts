/**
 * "What's new" on the homepage. Every entry comes from the extension's CHANGELOG.md for this release line.
 * Update this file, and `pinnedRelease` in release.ts, when a new minor release ships.
 */
export const highlights = {
  version: '1.2',
  summary: 'More room for models with large context windows, and runs that keep going when the context fills up.',
  items: [
    {
      icon: 'Gauge',
      title: 'Limits that grow with the window.',
      text: 'Models whose context window Sovran knows get more steps per request (50 from 32K tokens, 80 from 128K), longer tool results and more of each attached file. Values you set always win; small or unknown windows keep the previous limits.',
    },
    {
      icon: 'Layers',
      title: 'Reads in parallel.',
      text: 'Read-only calls in one reply, such as file reads, searches and Git status, run together. Edits, commands and MCP tools still run one at a time, each with its own approval.',
    },
    {
      icon: 'Calculator',
      title: 'Token counts from your server.',
      text: 'When the server reports token usage, Sovran estimates the context from what the server counts instead of a fixed ratio, so large models are no longer compacted or trimmed early.',
    },
    {
      icon: 'LifeBuoy',
      title: 'Recovers from context overflow.',
      text: 'If the server refuses a request as too long for the model, Sovran summarizes or trims the conversation and retries once, instead of stopping the run.',
    },
    {
      icon: 'SquareTerminal',
      title: 'Actions on command output.',
      text: 'Copy output, or Open in terminal to get a terminal in the same folder with the command typed, ready to run again. Output stays in the chat; mirroring commands to a terminal is now optional.',
    },
    {
      icon: 'MessageSquareText',
      title: 'A quieter approval card.',
      text: 'The card says why an action asks in one line: the reason Auto mode still asks, or the first warning. Further warnings open from +N more.',
    },
  ],
  also: [
    'Your own instructions for every chat with <code>sovran.agent.customInstructions</code>',
    'Your own always-ask commands, also in Auto mode, with <code>sovran.approvals.alwaysAskCommands</code>',
    '<code>/export</code> saves a chat as Markdown, with secrets masked',
    'MCP servers that stop after working for a while reconnect automatically',
  ],
} as const;
