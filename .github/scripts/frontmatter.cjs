const { readFileSync, readdirSync } = require('node:fs')
const { parse } = require('yaml')

const files = readdirSync('skills', { recursive: true }).filter(path => path.endsWith('/SKILL.md'))
if (!files.length) throw new Error('No skills found')

for (const file of files) {
  const text = readFileSync('skills/' + file, 'utf8')
  const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text)
  try {
    if (!header) throw new Error('Missing YAML frontmatter')
    const data = parse(header[1], { strict: true, uniqueKeys: true })
    if (data?.name !== file.split('/').at(-2)) throw new Error('Name must match directory')
    if (typeof data.description !== 'string' || !data.description.trim()) throw new Error('Missing description')
    console.log(file, 'OK')
  } catch (error) {
    console.error(file, error.message)
    process.exitCode = 1
  }
}
