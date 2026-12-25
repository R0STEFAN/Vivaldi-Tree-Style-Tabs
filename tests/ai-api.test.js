const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const {
  AI_PROVIDERS,
  fetchProviderModels,
  groupTabsWithAI,
  filterAndSortOpenRouterModels,
  filterAndSortCoarenaModels,
  parseGroupingJsonText,
} = require('../src/services/ai-api.js')

describe('Multi-Provider AI Service', () => {
  it('exposes gemini, coarena, and openrouter providers without opencode', () => {
    assert.deepStrictEqual(Object.keys(AI_PROVIDERS).sort(), ['coarena', 'gemini', 'openrouter'])
    assert.strictEqual(AI_PROVIDERS.opencode, undefined)
  })

  describe('fetchProviderModels', () => {
    it('fetches, filters, and prioritizes Coarena models with Bearer auth', async () => {
      let capturedUrl = null
      let capturedHeaders = null
      const mockFetch = async (url, options) => {
        capturedUrl = url
        capturedHeaders = options.headers
        return {
          ok: true,
          json: async () => ({
            data: [
              { id: 'deprecated-model', lifecycle: 'deprecated' },
              { id: 'gpt-old', lifecycle: 'active' },
              { id: 'claude-sonnet-5-5', lifecycle: 'active' },
              { id: 'claude-haiku-5-5', lifecycle: 'active' },
              { id: 'minimax-m3-1-flash', lifecycle: 'active' },
            ],
          }),
        }
      }

      const models = await fetchProviderModels('coarena', 'coa_test_123', mockFetch, { strict: true })
      assert.strictEqual(capturedUrl, 'https://coarena.ai/api/v1/models')
      assert.strictEqual(capturedHeaders.Authorization, 'Bearer coa_test_123')
      assert.deepStrictEqual(models, ['claude-haiku-5-5', 'claude-sonnet-5-5', 'minimax-m3-1-flash', 'gpt-old'])
    })

    it('fetches and filters only free text OpenRouter models', async () => {
      let capturedHeaders = null
      const mockFetch = async (_url, options) => {
        capturedHeaders = options.headers
        return {
          ok: true,
          json: async () => ({
            data: [
              { id: 'anthropic/claude-3.5-sonnet', pricing: { prompt: '0.003', completion: '0.015' }, architecture: { output_modalities: ['text'] } },
              { id: 'some/audio-model:free', architecture: { output_modalities: ['audio'] } },
              { id: 'meta-llama/llama-3.3-70b-instruct:free', architecture: { output_modalities: ['text'] } },
              { id: 'openrouter/free', architecture: { output_modalities: ['text'] } },
              { id: 'zero/priced-model', pricing: { prompt: '0', completion: '0' }, architecture: { output_modalities: ['text'] } },
            ],
          }),
        }
      }

      const models = await fetchProviderModels('openrouter', 'sk-or-test', mockFetch, { strict: true })
      assert.strictEqual(capturedHeaders.Authorization, 'Bearer sk-or-test')
      assert.ok(capturedHeaders['X-Title'])
      assert.deepStrictEqual(models, ['openrouter/free', 'meta-llama/llama-3.3-70b-instruct:free', 'zero/priced-model'])
    })

    it('throws in strict mode when key is empty or API returns an error', async () => {
      await assert.rejects(
        () => fetchProviderModels('gemini', '   ', async () => {}, { strict: true }),
        /API key is required/
      )

      await assert.rejects(
        () => fetchProviderModels('coarena', 'bad-key', async () => ({
          ok: false,
          status: 401,
          statusText: 'Unauthorized',
          json: async () => ({ error: { message: 'Invalid key' } }),
        }), { strict: true }),
        /Coarena API error \(401\): Invalid key/
      )
    })
  })

  describe('parseGroupingJsonText', () => {
    it('strips <think> tags and markdown fences before parsing groups', () => {
      const raw = '<think>analyzing tabs...</think>\n```json\n{"groups":[{"newFolderName":"💻 Dev","color":"teal","tabIds":[1,2]}]}\n```'
      const parsed = parseGroupingJsonText(raw)
      assert.deepStrictEqual(parsed, {
        groups: [{ folderId: undefined, newFolderName: '💻 Dev', color: 'teal', tabIds: [1, 2] }],
      })
    })
  })

  describe('groupTabsWithAI', () => {
    it('calls Coarena chat/completions and parses grouped folders', async () => {
      let capturedUrl = null
      let capturedBody = null
      let capturedHeaders = null

      const mockFetch = async (url, options) => {
        capturedUrl = url
        capturedHeaders = options.headers
        capturedBody = JSON.parse(options.body)
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  content: '```json\n{"groups":[{"newFolderName":"💻 Розробка","color":"blue","tabIds":[1,2]}]}\n```',
                },
              },
            ],
          }),
        }
      }

      const result = await groupTabsWithAI({
        provider: 'coarena',
        apiKey: 'coa_secret',
        model: 'claude-haiku-5-5',
        language: 'uk',
        ungroupedTabs: [
          { id: 1, title: 'GitHub', url: 'https://github.com/a/b' },
          { id: 2, title: 'MDN Docs', url: 'https://developer.mozilla.org/en-US/' },
        ],
        existingFolders: [],
        fetchFn: mockFetch,
      })

      assert.strictEqual(capturedUrl, 'https://coarena.ai/api/v1/chat/completions')
      assert.strictEqual(capturedHeaders.Authorization, 'Bearer coa_secret')
      assert.strictEqual(capturedBody.model, 'claude-haiku-5-5')
      assert.deepStrictEqual(capturedBody.reasoning, { enabled: false })
      assert.strictEqual(result.groups.length, 1)
      assert.strictEqual(result.groups[0].newFolderName, '💻 Розробка')
      assert.deepStrictEqual(result.groups[0].tabIds, [1, 2])
    })

    it('retries OpenRouter request without reasoning when endpoint says Reasoning is mandatory', async () => {
      const bodies = []
      const mockFetch = async (_url, options) => {
        bodies.push(JSON.parse(options.body))
        if (bodies.length === 1) {
          return {
            ok: false,
            status: 400,
            statusText: 'Bad Request',
            json: async () => ({ error: { message: 'Reasoning is mandatory for this endpoint' } }),
          }
        }
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  content: JSON.stringify({
                    groups: [{ newFolderName: '📰 News', color: 'amber', tabIds: [10, 11] }],
                  }),
                },
              },
            ],
          }),
        }
      }

      const result = await groupTabsWithAI({
        provider: 'openrouter',
        apiKey: 'sk-or-test',
        model: 'openrouter/free',
        language: 'en',
        ungroupedTabs: [
          { id: 10, title: 'BBC News', url: 'https://bbc.com/news' },
          { id: 11, title: 'Reuters', url: 'https://reuters.com/world' },
        ],
        existingFolders: [],
        fetchFn: mockFetch,
      })

      assert.strictEqual(bodies.length, 2)
      assert.deepStrictEqual(bodies[0].reasoning, { enabled: false })
      assert.strictEqual(bodies[1].reasoning, undefined)
      assert.strictEqual(result.groups.length, 1)
      assert.strictEqual(result.groups[0].newFolderName, '📰 News')
    })

    it('filters helper exports consistently', () => {
      assert.deepStrictEqual(filterAndSortOpenRouterModels(null), [])
      assert.deepStrictEqual(filterAndSortCoarenaModels(null), [])
    })
  })
})
