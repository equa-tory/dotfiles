import { Plugin, Model, Provider } from '@opencode/plugin'

export default Plugin.define({
  id: 'llama-discovery',
  async setup(ctx) {
    const baseURL = 'http://192.168.1.50:8081/v1'
    let models = []
    try {
      const response = await fetch(`${baseURL}/models`, { signal: AbortSignal.timeout(3000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      if (!Array.isArray(data.data)) throw new Error('Invalid model list')
      const providerID = Provider.ID.make('llama.cpp')
      models = data.data.filter(model => typeof model.id === 'string').map(model => {
        const args = Array.isArray(model.status?.args) ? model.status.args : []
        const index = args.indexOf('--ctx-size')
        const context = index >= 0 ? Number(args[index + 1]) : 0
        const limit = Number.isFinite(context) && context > 0 ? context : 8192
        const base = Model.Info.default(providerID, Model.ID.make(model.id))
        return {
          ...base,
          name: model.id,
          capabilities: { ...base.capabilities, tools: true, input: model.architecture?.input_modalities?.includes('image') ? ['text', 'image'] : ['text'], output: ['text'] },
          limit: { ...base.limit, context: limit, output: Math.min(4096, Math.floor(limit / 2)) },
        }
      })
      const info = { ...Provider.Info.empty(providerID), name: 'llama.cpp', activation: 'enabled', package: '@opencode/ai/providers/openai-compatible', settings: { baseURL } }
      await ctx.provider.transform(editor => { if (models.length) editor.add({ info, models }) })
    } catch (error) {
      console.warn(`llama.cpp discovery failed: ${error.message}`)
    }
  },
})
