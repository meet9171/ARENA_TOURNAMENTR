const blockedCommandPatterns = [
  'git push --force',
  'git reset --hard',
  'drop table',
  'truncate table',
  'rm -rf',
  'remove-item -recurse -force',
]

export default async function arenaPlugin() {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "bash") return
      const command = typeof output.args?.command === "string" ? output.args.command.toLowerCase() : ""
      const blocked = blockedCommandPatterns.find((pattern) => command.includes(pattern))
      if (blocked) throw new Error(`ARENA LEAGUE blocks destructive command: ${blocked}`)
    },
    "shell.env": async (_input, output) => {
      output.env = {
        ...(output.env ?? {}),
        ARENA_LEAGUE_MODE: "local",
      }
    },
    config: (config) => {
      if (!config.instructions) config.instructions = []
      if (!config.instructions.includes("AGENTS.md")) config.instructions.push("AGENTS.md")
    },
  }
}
