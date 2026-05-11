const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('tm_token')
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }))
    throw new APIError(body.error || 'Request failed', res.status)
  }

  return res.json() as Promise<T>
}

export class APIError extends Error {
  constructor(message: string, public status: number) {
    super(message)
    this.name = 'APIError'
  }
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const auth = {
  register: (email: string, password: string, name: string) =>
    apiFetch<{ token: string; userId: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),

  login: (email: string, password: string) =>
    apiFetch<{ token: string; userId: string; name: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  saveToken: (token: string) => localStorage.setItem('tm_token', token),
  clearToken: () => localStorage.removeItem('tm_token'),
  isLoggedIn: () => !!getToken(),
}

// ─── Broker ───────────────────────────────────────────────────────────────────

export const broker = {
  getAuthURL: (brokerName: string) =>
    apiFetch<{ authUrl: string | null; message?: string }>(`/api/broker/connect/${brokerName}`),

  connectAngel: (clientCode: string, password: string, totp: string) =>
    apiFetch<{ success: boolean }>('/api/broker/connect/angel/credentials', {
      method: 'POST',
      body: JSON.stringify({ clientCode, password, totp }),
    }),

  connectDhan: (clientId: string, accessToken: string) =>
    apiFetch<{ success: boolean }>('/api/broker/connect/dhan/credentials', {
      method: 'POST',
      body: JSON.stringify({ clientId, accessToken }),
    }),

  getStatus: () =>
    apiFetch<{ connections: BrokerConnection[] }>('/api/broker/status'),

  disconnect: (brokerName: string) =>
    apiFetch<{ success: boolean }>(`/api/broker/disconnect/${brokerName}`, { method: 'DELETE' }),

  sync: (brokerName: string) =>
    apiFetch<{ jobId: string; status: string }>(`/api/broker/sync/${brokerName}`, { method: 'POST' }),

  getHoldings: (brokerName: string) =>
    apiFetch<{ holdings: unknown[] }>(`/api/broker/holdings/${brokerName}`),

  getPositions: (brokerName: string) =>
    apiFetch<{ positions: unknown }>(`/api/broker/positions/${brokerName}`),
}

// ─── Import ───────────────────────────────────────────────────────────────────

export const importAPI = {
  upload: async (file: File, brokerHint?: string): Promise<{ jobId: string; status: string; message: string }> => {
    const token = getToken()
    const formData = new FormData()
    formData.append('file', file)
    if (brokerHint) formData.append('broker', brokerHint)

    const res = await fetch(`${BASE_URL}/api/import/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({ error: res.statusText }))
      throw new APIError(body.error || (body.errors?.[0] || 'Upload failed'), res.status)
    }
    return res.json()
  },

  validate: async (file: File): Promise<ValidationResult> => {
    const token = getToken()
    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch(`${BASE_URL}/api/import/validate`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    })
    return res.json()
  },

  getHistory: (page = 1, limit = 20) =>
    apiFetch<{ jobs: ImportJob[]; total: number; page: number }>(`/api/import/history?page=${page}&limit=${limit}`),

  getStatus: (jobId: string) =>
    apiFetch<ImportJob>(`/api/import/status/${jobId}`),

  retry: (jobId: string) =>
    apiFetch<{ jobId: string; status: string }>(`/api/import/retry/${jobId}`, { method: 'POST' }),

  delete: (jobId: string) =>
    apiFetch<{ success: boolean }>(`/api/import/${jobId}`, { method: 'DELETE' }),
}

// ─── Trades ───────────────────────────────────────────────────────────────────

export const tradesAPI = {
  list: (params: TradeListParams = {}) => {
    const qs = new URLSearchParams()
    if (params.page) qs.set('page', String(params.page))
    if (params.limit) qs.set('limit', String(params.limit))
    if (params.broker) qs.set('broker', params.broker)
    if (params.symbol) qs.set('symbol', params.symbol)
    if (params.side) qs.set('side', params.side)
    if (params.from) qs.set('from', params.from)
    if (params.to) qs.set('to', params.to)
    return apiFetch<{ trades: NormalizedTrade[]; total: number; page: number }>(`/api/trades/list?${qs}`)
  },

  create: (trade: Partial<NormalizedTrade>) =>
    apiFetch<NormalizedTrade>('/api/trades/manual', { method: 'POST', body: JSON.stringify(trade) }),

  get: (id: string) => apiFetch<NormalizedTrade>(`/api/trades/${id}`),

  update: (id: string, updates: Partial<NormalizedTrade>) =>
    apiFetch<NormalizedTrade>(`/api/trades/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),

  delete: (id: string) =>
    apiFetch<{ success: boolean }>(`/api/trades/${id}`, { method: 'DELETE' }),
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BrokerConnection {
  broker: string
  status: string
  client_id: string
  token_expires_at: string
  metadata: Record<string, string>
  created_at: string
}

export interface ImportJob {
  id: string
  broker: string
  source: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  total_trades: number
  imported_trades: number
  failed_trades: number
  error_message: string | null
  file_name: string | null
  started_at: string | null
  completed_at: string | null
  created_at: string
}

export interface ValidationResult {
  valid: boolean
  errors: string[]
  fileHash?: string
  detectedType?: string
  broker?: string
}

export interface NormalizedTrade {
  id: string
  trade_id: string
  broker: string
  platform: string
  symbol: string
  asset_class: string
  side: string
  quantity: number
  entry_price: number
  exit_price: number | null
  pnl: number | null
  fees: number
  taxes: number
  swap: number
  currency: string
  open_time: string
  close_time: string | null
  strategy_tag: string | null
  notes: string | null
  created_at: string
}

export interface TradeListParams {
  page?: number
  limit?: number
  broker?: string
  symbol?: string
  side?: string
  from?: string
  to?: string
}
