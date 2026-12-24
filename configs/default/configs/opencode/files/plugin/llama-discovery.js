// Discover the models exposed by the llama.cpp router when OpenCode starts.
export const LlamaDiscovery = async () => ({
  config: async (config) => {
    const baseURL = 'http://192.168.1.50:8081/v1'
    try {
      const response = await fetch(`${baseURL}/models`, { signal: AbortSignal.timeout(3000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const { data } = await response.json()
      if (!Array.isArray(data)) throw new Error('Invalid model list')
      const models = Object.fromEntries(data.filter((model) => typeof model.id === 'string').map((model) => {
        const args = model.status?.args ?? []
        const contextIndex = args.indexOf('--ctx-size')
        const context = contextIndex >= 0 ? Number(args[contextIndex + 1]) : 0
        return [model.id, {
          name: model.id,
          ...(Number.isFinite(context) && context > 0 ? { limit: { context, output: Math.min(4096, Math.floor(context / 2)) } } : {}),
          ...(model.architecture?.input_modalities?.includes('image') ? { modalities: { input: ['text', 'image'], output: ['text'] } } : {}),
        }]
      }))
      config.provider ??= {}
      config.provider['llama.cpp'] = { npm: '@ai-sdk/openai-compatible', name: 'llama.cpp', options: { baseURL }, models }
    } catch (error) {
      console.warn(`llama.cpp discovery failed: ${error.message}`)
    }
  },
})
