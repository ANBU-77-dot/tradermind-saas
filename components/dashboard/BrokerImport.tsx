'use client'
import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, Link2, RefreshCw, Trash2, AlertCircle, CheckCircle,
  Clock, Loader2, ChevronDown, X, FileText, Zap, Shield
} from 'lucide-react'
import { broker, importAPI, APIError, type BrokerConnection, type ImportJob } from '@/lib/api/client'

const BROKERS = [
  { id: 'zerodha', name: 'Zerodha', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', oauth: true },
  { id: 'upstox', name: 'Upstox', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', oauth: true },
  { id: 'angel', name: 'Angel One', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', oauth: false },
  { id: 'dhan', name: 'Dhan', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', oauth: false },
]

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  processing: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  failed: 'text-red-400 bg-red-500/10 border-red-500/20',
}

function StatusBadge({ status }: { status: string }) {
  const icons: Record<string, React.ReactNode> = {
    pending: <Clock className="w-3 h-3" />,
    processing: <Loader2 className="w-3 h-3 animate-spin" />,
    completed: <CheckCircle className="w-3 h-3" />,
    failed: <AlertCircle className="w-3 h-3" />,
  }
  return (
    <span className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md border ${STATUS_COLORS[status] || 'text-white/40 bg-white/5 border-white/10'}`}>
      {icons[status]} {status}
    </span>
  )
}

function AngelCredModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [clientCode, setClientCode] = useState('')
  const [password, setPassword] = useState('')
  const [totp, setTotp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setLoading(true); setError('')
    try {
      await broker.connectAngel(clientCode, password, totp)
      onSuccess()
    } catch (e) {
      setError(e instanceof APIError ? e.message : 'Connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}>
      <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
        className="glass-strong rounded-3xl p-6 w-full max-w-sm border border-white/10"
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div className="font-bold text-white">Connect Angel One</div>
          <button onClick={onClose}><X className="w-4 h-4 text-white/40" /></button>
        </div>
        {[
          { label: 'Client Code', value: clientCode, set: setClientCode, type: 'text' },
          { label: 'Password', value: password, set: setPassword, type: 'password' },
          { label: 'TOTP', value: totp, set: setTotp, type: 'text', placeholder: '6-digit code' },
        ].map(f => (
          <div key={f.label} className="mb-3">
            <label className="block text-xs text-white/40 mb-1 uppercase tracking-wider">{f.label}</label>
            <input type={f.type} value={f.value} onChange={e => f.set(e.target.value)}
              placeholder={f.placeholder}
              className="w-full glass rounded-xl px-3 py-2.5 text-sm text-white outline-none border border-white/8 focus:border-orange-500/50" />
          </div>
        ))}
        {error && <p className="text-xs text-red-400 mb-3">{error}</p>}
        <button onClick={handleSubmit} disabled={loading}
          className="w-full btn-primary text-sm py-2.5 mt-2">
          {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Connect'}
        </button>
      </motion.div>
    </motion.div>
  )
}

function DhanCredModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [clientId, setClientId] = useState('')
  const [accessToken, setAccessToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setLoading(true); setError('')
    try {
      await broker.connectDhan(clientId, accessToken)
      onSuccess()
    } catch (e) {
      setError(e instanceof APIError ? e.message : 'Connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}>
      <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
        className="glass-strong rounded-3xl p-6 w-full max-w-sm border border-white/10"
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div className="font-bold text-white">Connect Dhan</div>
          <button onClick={onClose}><X className="w-4 h-4 text-white/40" /></button>
        </div>
        {[
          { label: 'Client ID', value: clientId, set: setClientId },
          { label: 'Access Token', value: accessToken, set: setAccessToken },
        ].map(f => (
          <div key={f.label} className="mb-3">
            <label className="block text-xs text-white/40 mb-1 uppercase tracking-wider">{f.label}</label>
            <input value={f.value} onChange={e => f.set(e.target.value)}
              className="w-full glass rounded-xl px-3 py-2.5 text-sm text-white outline-none border border-white/8 focus:border-emerald-500/50" />
          </div>
        ))}
        {error && <p className="text-xs text-red-400 mb-3">{error}</p>}
        <button onClick={handleSubmit} disabled={loading}
          className="w-full btn-primary text-sm py-2.5 mt-2">
          {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Connect'}
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function BrokerImport() {
  const [connections, setConnections] = useState<BrokerConnection[]>([])
  const [jobs, setJobs] = useState<ImportJob[]>([])
  const [loadingBroker, setLoadingBroker] = useState<string | null>(null)
  const [syncingBroker, setSyncingBroker] = useState<string | null>(null)
  const [uploadState, setUploadState] = useState<'idle' | 'validating' | 'uploading' | 'queued' | 'error'>('idle')
  const [uploadErrors, setUploadErrors] = useState<string[]>([])
  const [uploadJobId, setUploadJobId] = useState<string | null>(null)
  const [selectedBrokerHint, setSelectedBrokerHint] = useState('auto')
  const [showAngelModal, setShowAngelModal] = useState(false)
  const [showDhanModal, setShowDhanModal] = useState(false)
  const [loadingJobs, setLoadingJobs] = useState(false)
  const [retryingJob, setRetryingJob] = useState<string | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadConnections = useCallback(async () => {
    try {
      const data = await broker.getStatus()
      setConnections(data.connections)
    } catch { /* not logged in yet */ }
  }, [])

  const loadJobs = useCallback(async () => {
    setLoadingJobs(true)
    try {
      const data = await importAPI.getHistory()
      setJobs(data.jobs)
    } catch { /* ignore */ } finally {
      setLoadingJobs(false)
    }
  }, [])

  const handleConnectBroker = async (b: typeof BROKERS[0]) => {
    setLoadingBroker(b.id)
    try {
      if (b.id === 'angel') { setShowAngelModal(true); setLoadingBroker(null); return }
      if (b.id === 'dhan') { setShowDhanModal(true); setLoadingBroker(null); return }

      const { authUrl } = await broker.getAuthURL(b.id)
      if (authUrl) window.location.href = authUrl
    } catch (e) {
      showToast(e instanceof APIError ? e.message : 'Failed to initiate connection', 'error')
    } finally {
      setLoadingBroker(null)
    }
  }

  const handleSync = async (brokerId: string) => {
    setSyncingBroker(brokerId)
    try {
      const { jobId } = await broker.sync(brokerId)
      showToast(`Sync started (Job: ${jobId.slice(0, 8)}...)`)
      await loadJobs()
    } catch (e) {
      showToast(e instanceof APIError ? e.message : 'Sync failed', 'error')
    } finally {
      setSyncingBroker(null)
    }
  }

  const handleDisconnect = async (brokerId: string) => {
    try {
      await broker.disconnect(brokerId)
      showToast(`${brokerId} disconnected`)
      await loadConnections()
    } catch (e) {
      showToast(e instanceof APIError ? e.message : 'Disconnect failed', 'error')
    }
  }

  const handleFileUpload = async (file: File) => {
    setUploadErrors([])
    setUploadState('validating')

    try {
      const validation = await importAPI.validate(file)
      if (!validation.valid) {
        setUploadErrors(validation.errors)
        setUploadState('error')
        return
      }

      setUploadState('uploading')
      const brokerHint = selectedBrokerHint === 'auto' ? validation.broker : selectedBrokerHint
      const result = await importAPI.upload(file, brokerHint)
      setUploadJobId(result.jobId)
      setUploadState('queued')
      showToast('File uploaded and queued for processing')
      await loadJobs()
    } catch (e) {
      setUploadErrors([e instanceof APIError ? e.message : 'Upload failed'])
      setUploadState('error')
    }
  }

  const handleRetry = async (jobId: string) => {
    setRetryingJob(jobId)
    try {
      await importAPI.retry(jobId)
      showToast('Import job restarted')
      await loadJobs()
    } catch (e) {
      showToast(e instanceof APIError ? e.message : 'Retry failed', 'error')
    } finally {
      setRetryingJob(null)
    }
  }

  const handleDeleteJob = async (jobId: string) => {
    try {
      await importAPI.delete(jobId)
      setJobs(prev => prev.filter(j => j.id !== jobId))
    } catch (e) {
      showToast(e instanceof APIError ? e.message : 'Delete failed', 'error')
    }
  }

  const isConnected = (brokerId: string) =>
    connections.some(c => c.broker === brokerId && c.status === 'active')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white">Broker Import</h2>
        <p className="text-sm text-white/40">Connect brokers, import trades, upload statements</p>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 ${toast.type === 'success' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
            {toast.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Broker Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BROKERS.map(b => {
          const connected = isConnected(b.id)
          const loading = loadingBroker === b.id
          const syncing = syncingBroker === b.id
          return (
            <motion.div key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`card-premium border ${connected ? b.border : 'border-white/5'}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${b.bg} flex items-center justify-center`}>
                    <Link2 className={`w-5 h-5 ${b.color}`} />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{b.name}</div>
                    <div className="text-xs text-white/40">{b.oauth ? 'OAuth 2.0' : 'API Credentials'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {connected && (
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md font-bold">
                      Connected
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => connected ? handleDisconnect(b.id) : handleConnectBroker(b)}
                  disabled={loading}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all ${
                    connected
                      ? 'glass text-red-400 hover:bg-red-500/10 border border-red-500/20'
                      : `${b.bg} ${b.color} border ${b.border} hover:opacity-80`
                  }`}>
                  {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Link2 className="w-3.5 h-3.5" />}
                  {connected ? 'Disconnect' : 'Connect Broker'}
                </button>

                {connected && (
                  <button
                    onClick={() => handleSync(b.id)}
                    disabled={syncing}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold glass text-white/60 hover:text-white border border-white/5 transition-all">
                    <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                    Sync
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* File Upload */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card-premium">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Upload className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Upload Statement</div>
            <div className="text-xs text-white/40">CSV, XLSX, HTML — MT5, Zerodha, Upstox, Angel, Dhan</div>
          </div>
        </div>

        {/* Broker hint selector */}
        <div className="mb-4">
          <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">Broker Format</label>
          <select
            value={selectedBrokerHint}
            onChange={e => setSelectedBrokerHint(e.target.value)}
            className="glass rounded-xl px-3 py-2 text-sm text-white/70 border border-white/8 outline-none bg-transparent w-full">
            <option value="auto">Auto Detect</option>
            <option value="zerodha">Zerodha</option>
            <option value="upstox">Upstox</option>
            <option value="angel">Angel One</option>
            <option value="dhan">Dhan</option>
            <option value="mt5">MetaTrader 5</option>
            <option value="generic">Generic CSV</option>
          </select>
        </div>

        {/* Drop zone */}
        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={e => e.preventDefault()}
          onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFileUpload(f) }}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
            uploadState === 'error' ? 'border-red-500/40 bg-red-500/5' :
            uploadState === 'queued' ? 'border-emerald-500/40 bg-emerald-500/5' :
            'border-white/10 hover:border-purple-500/40 hover:bg-purple-500/5'
          }`}>
          <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls,.html,.htm" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFileUpload(f); e.target.value = '' }} />

          {uploadState === 'idle' && (
            <>
              <Upload className="w-8 h-8 text-white/20 mx-auto mb-2" />
              <div className="text-sm text-white/50">Drop file here or click to browse</div>
              <div className="text-xs text-white/25 mt-1">Max 10MB · CSV, XLSX, HTML</div>
            </>
          )}
          {(uploadState === 'validating' || uploadState === 'uploading') && (
            <>
              <Loader2 className="w-8 h-8 text-purple-400 mx-auto mb-2 animate-spin" />
              <div className="text-sm text-white/50">{uploadState === 'validating' ? 'Validating file...' : 'Uploading...'}</div>
            </>
          )}
          {uploadState === 'queued' && (
            <>
              <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <div className="text-sm text-emerald-400 font-semibold">Queued for processing</div>
              <div className="text-xs text-white/30 mt-1">Job ID: {uploadJobId?.slice(0, 8)}...</div>
            </>
          )}
          {uploadState === 'error' && (
            <>
              <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
              <div className="text-sm text-red-400 font-semibold mb-2">Validation failed</div>
              {uploadErrors.map((e, i) => (
                <div key={i} className="text-xs text-red-300/70">{e}</div>
              ))}
              <button onClick={e => { e.stopPropagation(); setUploadState('idle'); setUploadErrors([]) }}
                className="mt-3 text-xs text-white/40 hover:text-white/70 underline">
                Try again
              </button>
            </>
          )}
        </div>

        {/* Security note */}
        <div className="flex items-center gap-2 mt-3 text-xs text-white/25">
          <Shield className="w-3 h-3" />
          Files are scanned for malicious content and deleted after processing
        </div>
      </motion.div>

      {/* Import History */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card-premium">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-white/40" />
            <div className="text-sm font-semibold text-white">Import History</div>
          </div>
          <button onClick={loadJobs} disabled={loadingJobs}
            className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors">
            <RefreshCw className={`w-3.5 h-3.5 ${loadingJobs ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {jobs.length === 0 ? (
          <div className="py-10 text-center text-white/25 text-sm">
            {loadingJobs ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'No import history yet. Connect a broker or upload a file.'}
          </div>
        ) : (
          <div className="space-y-2">
            {jobs.map(job => (
              <div key={job.id} className="glass rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white capitalize">{job.broker}</span>
                      <span className="text-xs text-white/30">{job.source === 'file' ? job.file_name : 'API Sync'}</span>
                    </div>
                    <div className="text-xs text-white/30 mt-0.5">
                      {job.imported_trades}/{job.total_trades} trades
                      {job.failed_trades > 0 && <span className="text-red-400 ml-1">· {job.failed_trades} errors</span>}
                      {job.error_message && <span className="text-red-400 ml-1">· {job.error_message}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <StatusBadge status={job.status} />
                  {job.status === 'failed' && (
                    <button onClick={() => handleRetry(job.id)} disabled={retryingJob === job.id}
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
                      {retryingJob === job.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                      Retry
                    </button>
                  )}
                  <button onClick={() => handleDeleteJob(job.id)}
                    className="text-white/20 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {showAngelModal && (
          <AngelCredModal
            onClose={() => setShowAngelModal(false)}
            onSuccess={() => { setShowAngelModal(false); showToast('Angel One connected'); loadConnections() }}
          />
        )}
        {showDhanModal && (
          <DhanCredModal
            onClose={() => setShowDhanModal(false)}
            onSuccess={() => { setShowDhanModal(false); showToast('Dhan connected'); loadConnections() }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
