// SUASM 只读 MCP 服务：每个交互组件一个端点 https://suasm.com/api/mcp/<slug>
// Streamable HTTP（JSON 响应模式），工具 get_component / get_prompt / get_usage，无需登录、只读。
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const PORT = Number(process.env.PORT || 18787)
const CATALOG = process.env.CATALOG || '/opt/1panel/apps/openresty/openresty/www/sites/suasm.com/app/mose/catalog.json'

function loadItem(slug) {
  try {
    const items = JSON.parse(readFileSync(CATALOG, 'utf8'))
    return items.find(i => i.slug === slug)
  } catch { return undefined }
}

const TOOLS = [
  { name: 'get_component', description: '获取组件的完整实现提示词', inputSchema: { type: 'object', properties: {} } },
  { name: 'get_prompt', description: '获取可直接粘贴的 AI 提示词', inputSchema: { type: 'object', properties: {} } },
  { name: 'get_usage', description: '获取使用场景与集成说明', inputSchema: { type: 'object', properties: {} } },
]

function toolText(item, name) {
  if (name === 'get_prompt') return item.prompt
  if (name === 'get_usage') {
    const props = item.props?.length ? item.props.map(p => `- ${p[0]}（${p[1]}${p[2] ? '，默认 ' + p[2] : ''}）：${p[3]}`).join('\n') : '无可配置参数。'
    const events = item.events?.length ? item.events.map(e => `- ${e[0]}：${e[1]}`).join('\n') : '不派发自定义事件。'
    return `${item.zh}（${item.title}）\n分类：${item.group}\n${item.desc}\n操作：${item.hint}\n\n使用示例：\n${item.example}\n\n可配置参数：\n${props}\n\n事件：\n${events}\n\n详情页：https://suasm.com/interaction/${item.slug}`
  }
  return JSON.stringify({
    component: item.zh, title: item.title, slug: item.slug, tag: 'motion-' + item.slug,
    group: item.group, description: item.desc, hint: item.hint, example: item.example,
    props: item.props, events: item.events, prompt: item.prompt,
    sourceUrl: `https://suasm.com/mose/components/${item.slug}.js`,
    detailUrl: `https://suasm.com/interaction/${item.slug}`,
    license: 'Mose 组件 © 2026 Motion Kit contributors，MIT 许可证：https://suasm.com/mose/LICENSE-Mose.txt',
  }, null, 2)
}

function handle(item, msg) {
  const { id, method, params } = msg || {}
  const reply = result => ({ jsonrpc: '2.0', id, result })
  const fail = (code, message) => ({ jsonrpc: '2.0', id, error: { code, message } })
  if (method === 'initialize') return reply({
    protocolVersion: params?.protocolVersion || '2025-03-26',
    capabilities: { tools: {} },
    serverInfo: { name: 'suasm-' + item.slug, version: '1.0.0' },
  })
  if (method === 'ping') return reply({})
  if (method === 'tools/list') return reply({ tools: TOOLS })
  if (method === 'tools/call') {
    const name = params?.name
    if (!TOOLS.some(t => t.name === name)) return fail(-32602, 'Unknown tool: ' + name)
    return reply({ content: [{ type: 'text', text: toolText(item, name) }] })
  }
  if (typeof method === 'string' && method.startsWith('notifications/')) return null
  return fail(-32601, 'Method not found: ' + method)
}

createServer((req, res) => {
  const send = (status, body, type = 'application/json') => {
    res.writeHead(status, {
      'Content-Type': type + '; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version',
      'Cache-Control': 'no-store',
    })
    res.end(body)
  }
  if (req.method === 'OPTIONS') return send(204, '')
  const match = new URL(req.url, 'http://localhost').pathname.match(/^\/api\/mcp\/([\w-]+)\/?$/)
  const item = match && loadItem(match[1])
  if (!item) return send(404, JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32602, message: 'Unknown component' } }))
  if (req.method === 'GET') return send(200, JSON.stringify({
    name: 'suasm-' + item.slug, component: item.zh, title: item.title,
    endpoint: 'https://suasm.com/api/mcp/' + item.slug, transport: 'Streamable HTTP',
    tools: TOOLS.map(t => t.name), note: '此地址仅可读取当前组件，无需登录。',
  }, null, 2))
  if (req.method !== 'POST') return send(405, JSON.stringify({ error: 'Method not allowed' }))
  let size = 0; const chunks = []
  req.on('data', c => { size += c.length; if (size > 65536) req.destroy(); else chunks.push(c) })
  req.on('end', () => {
    let msg
    try { msg = JSON.parse(Buffer.concat(chunks).toString('utf8')) }
    catch { return send(400, JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })) }
    const out = Array.isArray(msg) ? msg.map(m => handle(item, m)).filter(Boolean) : handle(item, msg)
    if (!out || (Array.isArray(out) && !out.length)) return send(202, '')
    send(200, JSON.stringify(out))
  })
}).listen(PORT, '127.0.0.1', () => console.log('suasm-mcp listening on 127.0.0.1:' + PORT))
