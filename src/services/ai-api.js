const FOLDER_COLORS = ['blue', 'purple', 'rose', 'orange', 'yellow', 'green', 'teal', 'grey']

const LANGUAGE_LABELS = {
  uk: 'Ukrainian',
  en: 'English',
  de: 'German',
  pl: 'Polish',
  es: 'Spanish',
  fr: 'French',
  auto: 'Automatic (match primary language of tabs)',
}

const BLOCKED_PROTOCOLS = new Set([
  'vivaldi:',
  'chrome:',
  'chrome-extension:',
  'file:',
  'about:',
  'data:',
  'javascript:',
  'view-source:',
])

const OPENROUTER_MODELS_URL = 'https://openrouter.ai/api/v1/models'
const OPENROUTER_CHAT_URL = 'https://openrouter.ai/api/v1/chat/completions'
const COARENA_MODELS_URL = 'https://coarena.ai/api/v1/models'
const COARENA_CHAT_URL = 'https://coarena.ai/api/v1/chat/completions'

// Models that mandate reasoning and reject reasoning: { enabled: false }
const REASONING_MANDATORY_MODELS = new Set([
  'baidu/ernie-5.5-flash-preview:free',
  'liquid/lfm-2.5-2.6b:free',
  'liquid/lfm-3-1.7b:free',
  'recursive/flint-v1.0:free',
])

const AI_PROVIDERS = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    keySetting: 'geminiApiKey',
    modelSetting: 'geminiModel',
    modelsSetting: 'geminiAvailableModels',
    keyPlaceholder: 'AIzaSy...',
    keyUrl: 'https://aistudio.google.com/app/apikey',
    keyLinkLabel: 'Get Free Key',
    defaultModel: 'gemini-2.5-flash',
    fallbackModels: [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-8b',
      'gemini-2.5-pro',
    ],
  },
  coarena: {
    id: 'coarena',
    label: 'Coarena',
    keySetting: 'coarenaApiKey',
    modelSetting: 'coarenaModel',
    modelsSetting: 'coarenaAvailableModels',
    keyPlaceholder: 'coa_...',
    keyUrl: 'https://coarena.ai',
    keyLinkLabel: 'Get Free Key',
    defaultModel: 'claude-haiku-5-5',
    fallbackModels: [
      'claude-haiku-5-5',
      'claude-sonnet-5-5',
      'minimax-m3-1-flash',
      'gemini-3-8-flash',
      'claude-opus-5-5',
    ],
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter (Free)',
    keySetting: 'openrouterApiKey',
    modelSetting: 'openrouterModel',
    modelsSetting: 'openrouterAvailableModels',
    keyPlaceholder: 'sk-or-v1-...',
    keyUrl: 'https://openrouter.ai/keys',
    keyLinkLabel: 'Get Free Key',
    defaultModel: 'openrouter/free',
    fallbackModels: [
      'openrouter/free',
      'google/gemini-2.0-flash-exp:free',
      'meta-llama/llama-3.3-70b-instruct:free',
      'deepseek/deepseek-chat-v3-0324:free',
    ],
  },
}

const FALLBACK_MODELS = AI_PROVIDERS.gemini.fallbackModels

function getProviderConfig(providerId) {
  return AI_PROVIDERS[providerId] || AI_PROVIDERS.gemini
}

function sanitizeTabForPrompt(tab) {
  if (!tab || typeof tab !== 'object' || !tab.url || typeof tab.url !== 'string') {
    return null
  }

  let parsedUrl
  try {
    parsedUrl = new URL(tab.url)
  } catch (_e) {
    return null
  }

  if (BLOCKED_PROTOCOLS.has(parsedUrl.protocol) || !['http:', 'https:'].includes(parsedUrl.protocol)) {
    return null
  }

  const hostname = parsedUrl.hostname.toLowerCase()
  const domain = parsedUrl.hostname.replace(/^www\./i, '')
  let cleanTitle = typeof tab.title === 'string' ? tab.title.trim() : ''

  // Detect search queries (Google, Bing, DuckDuckGo, Brave, Ecosia, Yandex)
  let isSearchQuery = false
  let searchTopic = ''

  const isGoogle = hostname.includes('google.') && (parsedUrl.pathname === '/search' || parsedUrl.searchParams.has('q'))
  const isBing = hostname.includes('bing.com') && (parsedUrl.pathname === '/search' || parsedUrl.searchParams.has('q'))
  const isDuckDuckGo = hostname.includes('duckduckgo.com') && parsedUrl.searchParams.has('q')
  const isBrave = hostname.includes('brave.com') && parsedUrl.searchParams.has('q')
  const isEcosia = hostname.includes('ecosia.org') && parsedUrl.searchParams.has('q')
  const isYandex = hostname.includes('yandex.') && (parsedUrl.pathname === '/search' || parsedUrl.searchParams.has('text'))

  if (isGoogle || isBing || isDuckDuckGo || isBrave || isEcosia || isYandex) {
    isSearchQuery = true
    const rawQuery = isYandex ? parsedUrl.searchParams.get('text') : parsedUrl.searchParams.get('q')
    if (rawQuery && typeof rawQuery === 'string') {
      searchTopic = rawQuery.trim().slice(0, 100)
    }

    // Strip search engine branding from title
    cleanTitle = cleanTitle.replace(/\s*[-–—|•]\s*(Пошук Google|Google Search|Поиск в Google|Google Suche|Google|DuckDuckGo|Bing Search|Bing|Ecosia|Brave Search)\s*$/i, '')
    cleanTitle = cleanTitle.replace(/^(Google Search|DuckDuckGo|Bing):\s*/i, '')
    if (!cleanTitle && searchTopic) {
      cleanTitle = searchTopic
    }
    if (!searchTopic && cleanTitle) {
      searchTopic = cleanTitle
    }
  }

  const title = (cleanTitle || domain).slice(0, 120)

  const result = {
    id: Number(tab.id),
    title,
    domain,
  }

  if (isSearchQuery && searchTopic) {
    result.searchTopic = searchTopic
    result.isSearchQuery = true
  }

  return result
}

function sanitizeFolderName(rawName) {
  if (typeof rawName !== 'string') return ''
  let name = rawName.trim()

  // Separate Cyrillic and Latin script collisions (e.g. пошукIQ -> пошук IQ) without splitting camelCase (YouTube, GitHub)
  name = name.replace(/([а-яіїєґА-ЯІЇЄҐ])([a-zA-Z])/g, '$1 $2')
  name = name.replace(/([a-zA-Z])([а-яіїєґА-ЯІЇЄҐ])/g, '$1 $2')

  // Remove repetitive number sequences (e.g. 00111222...)
  name = name.replace(/[0-9]{3,}/g, '')

  // Remove repeated character bursts (e.g. 4+ of the same char)
  name = name.replace(/(.)\1{3,}/g, '$1')

  // Remove runaway concatenated words without spaces (>= 18 chars)
  name = name.replace(/\b\S{18,}\b/g, '')

  // Normalize spaces
  name = name.replace(/\s+/g, ' ').trim()

  // Strict length limit: up to 35 characters cleanly truncated at word boundary
  if (name.length > 35) {
    const cut = name.slice(0, 35)
    const lastSpace = cut.lastIndexOf(' ')
    name = lastSpace > 8 ? cut.slice(0, lastSpace) : cut
  }

  return name.trim()
}

function buildGroupingPrompts(safeTabs, existingFolders, language) {
  const langInstruction = LANGUAGE_LABELS[language] || language || 'Ukrainian'

  const systemPrompt = [
    'You are an expert browser tab organizer for Tree Style Tabs in Vivaldi.',
    'Your task is to analyze ALL provided tabs and group them comprehensively into clean, concise thematic folders in a single pass.',
    'Do not stop after creating only one folder—find all distinct groups of 2+ related tabs across the entire tab set.',
    '',
    'CRITICAL FOLDER NAME RULES:',
    '- Folder names MUST be extremely brief: strictly 1 to 3 words (maximum 30 characters).',
    `- Folder names MUST start with one relevant emoji followed by a concise category name in ${langInstruction} (e.g. "🤖 Штучний інтелект", "🛒 Покупки", "💻 Розробка", "📰 Новини").`,
    '- NEVER include random numbers, sequences, metadata, or run-on words in folder names.',
    '',
    'SEARCH ENGINE QUERIES (Google, Bing, DuckDuckGo, etc.):',
    '- NEVER create a generic "Пошук" / "Search" / "Google" folder!',
    '- Group search queries strictly by their ACTUAL SPECIFIC TOPIC or subject matter (e.g. searching for programming solutions belongs with development tabs; searching for product prices belongs with shopping tabs).',
    '- If multiple search queries share the same specific topic, group them under that topic (e.g. "🐧 Linux", "🛒 Покупки"), NEVER under "🔍 Пошук".',
    '- If a search query is isolated and has no topic overlap with other tabs, leave it ungrouped.',
  ].join('\n')

  const userPrompt = [
    'Group the provided browser tabs into logical, coherent thematic categories.',
    '',
    'IMPORTANT RULES:',
    `1. Existing Folders: Check the existing folders first: ${JSON.stringify(existingFolders)}. If any tabs fit into an existing folder, return its "folderId" and add the tab IDs to it.`,
    '2. Exhaustive Multi-group Coverage: Analyze the full list of tabs and return ALL relevant thematic groups in one response. Do NOT stop after just 1 or 2 groups. Group as many tabs as possible into their respective 2+ tab themes.',
    '3. New Folders: Create a new folder whenever 2 or more tabs share a theme. Isolated tabs that have no topic overlap with other tabs or existing folders must remain ungrouped.',
    '4. Search Engine Queries: Do NOT create a generic "Search" or "Google" folder! Look at "searchTopic" or the search terms in the tab title and categorize it by the subject matter being searched (e.g. search for shoes -> 🛒 Shopping; search for Linux drivers -> 🐧 Linux/Tech). Never group unrelated search queries together just because they are on google.com.',
    `5. Naming: Name all new folders in ${langInstruction}. Each new folder name must be short (1-3 words) and begin with an appropriate emoji.`,
    `6. Colors: Assign a suitable color for new folders from this list: ${JSON.stringify(FOLDER_COLORS)}.`,
    '',
    'Tabs to group:',
    JSON.stringify(safeTabs, null, 2),
  ].join('\n')

  return { systemPrompt, userPrompt }
}

function stripReasoningAndFences(rawText) {
  return String(rawText || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()
}

function parseGroupingJsonText(rawText) {
  const cleaned = stripReasoningAndFences(rawText)
  if (!cleaned) {
    return { groups: [] }
  }

  let parsed = null
  try {
    parsed = JSON.parse(cleaned)
  } catch {
    const objStart = cleaned.indexOf('{')
    const objEnd = cleaned.lastIndexOf('}')
    if (objStart !== -1 && objEnd > objStart) {
      try {
        parsed = JSON.parse(cleaned.slice(objStart, objEnd + 1))
      } catch {}
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Failed to parse AI grouping response')
  }

  const rawGroups = Array.isArray(parsed)
    ? parsed
    : (Array.isArray(parsed.groups) ? parsed.groups : [])

  const groups = rawGroups
    .map(g => {
      const cleanedName = sanitizeFolderName(g && g.newFolderName)
      return {
        folderId: g && g.folderId != null && Number.isFinite(Number(g.folderId)) ? Number(g.folderId) : undefined,
        newFolderName: cleanedName || undefined,
        color: g && FOLDER_COLORS.includes(g.color) ? g.color : 'blue',
        tabIds: Array.isArray(g && g.tabIds) ? g.tabIds.map(Number).filter(Number.isFinite) : [],
      }
    })
    .filter(g => (g.folderId != null || g.newFolderName) && g.tabIds.length > 0)

  return { groups }
}

function extractOpenAiContent(responseJson) {
  const rawContent = responseJson?.choices?.[0]?.message?.content
  return Array.isArray(rawContent)
    ? rawContent.map(part => (typeof part === 'string' ? part : part?.text || '')).join('')
    : rawContent
}

function getOpenRouterHeaders(apiKey) {
  const headers = {
    'Content-Type': 'application/json',
    'X-Title': 'Vivaldi Tree Style Tabs',
  }
  if (typeof chrome !== 'undefined' && chrome.runtime?.getURL) {
    headers['HTTP-Referer'] = chrome.runtime.getURL('')
  } else {
    headers['HTTP-Referer'] = 'https://vivaldi-tree-style-tabs.local'
  }
  if (apiKey && typeof apiKey === 'string' && apiKey.trim()) {
    headers.Authorization = `Bearer ${apiKey.trim()}`
  }
  return headers
}

function getCoarenaHeaders(apiKey) {
  const headers = {
    'Content-Type': 'application/json',
  }
  if (apiKey && typeof apiKey === 'string' && apiKey.trim()) {
    headers.Authorization = `Bearer ${apiKey.trim()}`
  }
  return headers
}

function filterAndSortGeminiModels(apiData) {
  if (!apiData || !Array.isArray(apiData.models)) return []

  const models = apiData.models
    .filter(m => {
      const methods = m && m.supportedGenerationMethods
      const name = (m && m.name) || ''
      return Array.isArray(methods)
        && methods.includes('generateContent')
        && name.includes('gemini')
        && !name.includes('vision')
        && !name.includes('embedding')
        && !name.includes('tts')
        && !name.includes('image')
    })
    .map(m => m.name.replace(/^models\//, ''))

  return models.sort((a, b) => {
    if (a === 'gemini-2.5-flash') return -1
    if (b === 'gemini-2.5-flash') return 1
    const aFlash = a.includes('flash')
    const bFlash = b.includes('flash')
    if (aFlash && !bFlash) return -1
    if (!aFlash && bFlash) return 1
    return 0
  })
}

function isFreeOpenRouterModel(model) {
  if (!model?.id) return false
  const outModalities = model.architecture?.output_modalities
  if (Array.isArray(outModalities)) {
    if (!outModalities.includes('text') || outModalities.includes('audio')) {
      return false
    }
  }
  if (model.id === 'openrouter/free' || model.id.endsWith(':free')) {
    return true
  }
  if (model.pricing) {
    const promptCost = Number(model.pricing.prompt)
    const completionCost = Number(model.pricing.completion)
    const hasPaidCost = Object.values(model.pricing).some(v => {
      const n = Number(v)
      return Number.isFinite(n) && n > 0
    })
    if (!hasPaidCost && Number.isFinite(promptCost) && Number.isFinite(completionCost) && promptCost === 0 && completionCost === 0) {
      return true
    }
  }
  return false
}

function filterAndSortOpenRouterModels(apiData) {
  if (!apiData || !Array.isArray(apiData.data)) return []

  const uniqueIds = Array.from(new Set(
    apiData.data
      .filter(isFreeOpenRouterModel)
      .map(m => m.id)
  ))

  return uniqueIds.sort((a, b) => {
    if (a === 'openrouter/free') return -1
    if (b === 'openrouter/free') return 1
    const aFreeSuffix = a.endsWith(':free')
    const bFreeSuffix = b.endsWith(':free')
    if (aFreeSuffix && !bFreeSuffix) return -1
    if (!aFreeSuffix && bFreeSuffix) return 1
    return a.localeCompare(b)
  })
}

function filterAndSortCoarenaModels(apiData) {
  if (!apiData || !Array.isArray(apiData.data)) return []

  const models = apiData.data
    .filter(m => m?.id && m.lifecycle !== 'deprecated')
    .map(m => m.id)

  const prio = id => {
    if (id.includes('claude-haiku')) return 1
    if (id.includes('claude-sonnet')) return 2
    if (id.includes('minimax') && id.includes('flash')) return 3
    if (id.includes('gemini') && id.includes('flash')) return 4
    if (id.includes('claude-opus')) return 5
    return 10
  }

  return models.sort((a, b) => {
    const diff = prio(a) - prio(b)
    if (diff !== 0) return diff
    return a.localeCompare(b)
  })
}

async function fetchProviderModels(providerId, apiKey, fetchFn = globalThis.fetch, options = {}) {
  const config = getProviderConfig(providerId)
  const strict = !!(options && options.strict)
  const trimmedKey = typeof apiKey === 'string' ? apiKey.trim() : ''

  if (!trimmedKey) {
    if (strict) {
      throw new Error(`${config.label} API key is required`)
    }
    return config.fallbackModels.slice()
  }

  try {
    let res
    if (config.id === 'coarena') {
      res = await fetchFn(COARENA_MODELS_URL, {
        method: 'GET',
        headers: getCoarenaHeaders(trimmedKey),
      })
    } else if (config.id === 'openrouter') {
      res = await fetchFn(OPENROUTER_MODELS_URL, {
        method: 'GET',
        headers: getOpenRouterHeaders(trimmedKey),
      })
    } else {
      const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(trimmedKey)}`
      res = await fetchFn(url, { method: 'GET' })
    }

    if (!res.ok) {
      if (strict) {
        const errData = await res.json().catch(() => null)
        const errMsg = errData?.error?.message || errData?.message || res.statusText || `HTTP ${res.status}`
        throw new Error(`${config.label} API error (${res.status}): ${errMsg}`)
      }
      return config.fallbackModels.slice()
    }

    const data = await res.json()
    let models = []
    if (config.id === 'coarena') {
      models = filterAndSortCoarenaModels(data)
    } else if (config.id === 'openrouter') {
      models = filterAndSortOpenRouterModels(data)
    } else {
      models = filterAndSortGeminiModels(data)
    }

    if (models.length === 0) {
      if (strict) {
        throw new Error(`No compatible models found for ${config.label}`)
      }
      return config.fallbackModels.slice()
    }

    return models
  } catch (error) {
    if (strict) {
      throw error
    }
    console.warn(`[svb-ai] failed to fetch available models for ${config.id}`, error)
    return config.fallbackModels.slice()
  }
}

async function fetchAvailableModels(apiKey, fetchFn = globalThis.fetch) {
  return fetchProviderModels('gemini', apiKey, fetchFn)
}

async function callOpenAiCompatibleChat(url, headers, payload, providerLabel, fetchFn) {
  const res = await fetchFn(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    const rawMsg = errData?.error?.message || errData?.message || ''

    // Retry without reasoning flag if the routed model mandates reasoning
    if (res.status === 400 && /reasoning/i.test(String(rawMsg)) && payload?.reasoning) {
      const fallbackPayload = { ...payload }
      delete fallbackPayload.reasoning
      const retryRes = await fetchFn(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(fallbackPayload),
      })
      if (retryRes.ok) {
        return retryRes.json()
      }
      const retryErr = await retryRes.json().catch(() => null)
      const retryMsg = retryErr?.error?.message || retryErr?.message || ''
      throw new Error(`${providerLabel} API error (${retryRes.status}): ${retryMsg || retryRes.statusText}`)
    }

    const upstream = errData?.error?.metadata?.raw || ''
    const fullMsg = upstream ? `${rawMsg}: ${upstream}` : rawMsg
    throw new Error(`${providerLabel} API error (${res.status}): ${fullMsg || res.statusText}`)
  }

  return res.json()
}

async function groupTabsWithGemini(options) {
  const {
    apiKey,
    model = AI_PROVIDERS.gemini.defaultModel,
    language = 'uk',
    ungroupedTabs = [],
    existingFolders = [],
    fetchFn = globalThis.fetch,
  } = options || {}

  if (!apiKey || typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new Error('Google Gemini API key is required')
  }

  const safeTabs = ungroupedTabs.map(sanitizeTabForPrompt).filter(Boolean)
  if (safeTabs.length === 0) {
    return { groups: [] }
  }

  const { systemPrompt, userPrompt } = buildGroupingPrompts(safeTabs, existingFolders, language)
  const promptPayload = {
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userPrompt }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 8192,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          groups: {
            type: 'ARRAY',
            description: 'Exhaustive array of all thematic folder groups organizing the tabs',
            items: {
              type: 'OBJECT',
              properties: {
                folderId: {
                  type: 'INTEGER',
                  description: 'ID of an existing folder if placing tabs into it',
                },
                newFolderName: {
                  type: 'STRING',
                  description: 'Short folder name (1-3 words, max 30 chars) starting with an emoji',
                },
                color: {
                  type: 'STRING',
                  description: 'Color of the new folder from the allowed palette',
                },
                tabIds: {
                  type: 'ARRAY',
                  items: { type: 'INTEGER' },
                  description: 'IDs of the tabs belonging to this group',
                },
              },
              required: ['tabIds'],
            },
          },
        },
        required: ['groups'],
      },
    },
  }

  const targetModel = model || AI_PROVIDERS.gemini.defaultModel
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`

  const response = await fetchFn(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(promptPayload),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    throw new Error(`Gemini API error (${response.status}): ${errorBody || response.statusText}`)
  }

  const data = await response.json()
  const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!candidateText) {
    return { groups: [] }
  }

  return parseGroupingJsonText(candidateText)
}

async function groupTabsWithOpenAiCompatible(providerId, options) {
  const config = getProviderConfig(providerId)
  const {
    apiKey,
    model = config.defaultModel,
    language = 'uk',
    ungroupedTabs = [],
    existingFolders = [],
    fetchFn = globalThis.fetch,
  } = options || {}

  if (!apiKey || typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new Error(`${config.label} API key is required`)
  }

  const safeTabs = ungroupedTabs.map(sanitizeTabForPrompt).filter(Boolean)
  if (safeTabs.length === 0) {
    return { groups: [] }
  }

  const { systemPrompt, userPrompt } = buildGroupingPrompts(safeTabs, existingFolders, language)
  const targetModel = model || config.defaultModel
  const jsonContract = [
    '',
    'OUTPUT FORMAT:',
    'Return ONLY valid JSON (no markdown code fences, no explanations) matching:',
    '{"groups":[{"folderId":123,"newFolderName":"🛒 Shopping","color":"blue","tabIds":[1,2]}]}',
    'Include "folderId" only when adding to an existing folder, or "newFolderName" and "color" when creating a new folder.',
  ].join('\n')

  const payload = {
    model: targetModel,
    temperature: 0.4,
    max_tokens: 4096,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `${userPrompt}${jsonContract}` },
    ],
  }

  if (config.id === 'coarena' || (config.id === 'openrouter' && !REASONING_MANDATORY_MODELS.has(targetModel))) {
    payload.reasoning = { enabled: false }
  }

  const chatUrl = config.id === 'coarena' ? COARENA_CHAT_URL : OPENROUTER_CHAT_URL
  const headers = config.id === 'coarena'
    ? getCoarenaHeaders(apiKey)
    : getOpenRouterHeaders(apiKey)

  const data = await callOpenAiCompatibleChat(chatUrl, headers, payload, config.label, fetchFn)
  const contentText = extractOpenAiContent(data)
  if (!contentText || !String(contentText).trim()) {
    return { groups: [] }
  }

  return parseGroupingJsonText(contentText)
}

async function groupTabsWithAI(options) {
  const { provider = 'gemini', ...rest } = options || {}
  if (provider === 'coarena' || provider === 'openrouter') {
    return groupTabsWithOpenAiCompatible(provider, rest)
  }
  return groupTabsWithGemini(rest)
}

module.exports = {
  AI_PROVIDERS,
  FALLBACK_MODELS,
  FOLDER_COLORS,
  LANGUAGE_LABELS,
  getProviderConfig,
  sanitizeTabForPrompt,
  sanitizeFolderName,
  isFreeOpenRouterModel,
  filterAndSortOpenRouterModels,
  filterAndSortCoarenaModels,
  filterAndSortGeminiModels,
  parseGroupingJsonText,
  fetchProviderModels,
  fetchAvailableModels,
  groupTabsWithGemini,
  groupTabsWithAI,
}
