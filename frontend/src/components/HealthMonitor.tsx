'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { fetchStatus, SystemStatusResponse } from '@/lib/api';
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw, Server, Database, Cpu } from 'lucide-react';

export default function HealthMonitor() {
  const [data, setData] = useState<SystemStatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchStatus();
      setData(result);
      setLastRefreshed(new Date().toLocaleTimeString());
    } catch (err: any) {
      setError(err?.message || 'Failed to reach FastAPI backend server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const getStatusBadge = (status: string) => {
    if (status === 'healthy' || status === 'ok') {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
          Healthy
        </span>
      );
    } else if (status === 'degraded') {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <AlertTriangle className="w-3.5 h-3.5 mr-1.5" />
          Degraded
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
          <XCircle className="w-3.5 h-3.5 mr-1.5" />
          Unhealthy
        </span>
      );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-card border border-border/60 shadow-xl backdrop-blur-sm">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            System Infrastructure Status
            {data && getStatusBadge(data.status)}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Realtime operational readiness check for FastAPI, PostgreSQL, and Redis
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastRefreshed && (
            <span className="text-xs text-slate-400">
              Refreshed: {lastRefreshed}
            </span>
          )}
          <button
            onClick={loadStatus}
            disabled={loading}
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 transition duration-150 disabled:opacity-50 shadow-lg shadow-indigo-600/20"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-start gap-3">
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-rose-200">Backend Unreachable</h4>
            <p className="mt-0.5 text-xs text-rose-300/80">{error}</p>
          </div>
        </div>
      )}

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* FastAPI Backend */}
        <div className="p-5 rounded-2xl bg-card border border-border/60 shadow-lg space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/20">
                <Server className="w-5 h-5" />
              </div>
              {data ? getStatusBadge(data.services.api.status) : <span className="text-xs text-slate-500">Connecting...</span>}
            </div>
            <h3 className="font-semibold text-white">FastAPI Backend</h3>
            <p className="text-xs text-slate-400 mt-0.5">Python API Application</p>
          </div>

          <div className="space-y-2 pt-3 border-t border-border/40 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Endpoint:</span>
              <span className="font-mono text-slate-200">/api/v1/status</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Environment:</span>
              <span className="font-mono text-indigo-300">{data?.environment || '—'}</span>
            </div>
          </div>
        </div>

        {/* PostgreSQL Database */}
        <div className="p-5 rounded-2xl bg-card border border-border/60 shadow-lg space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Database className="w-5 h-5" />
              </div>
              {data ? getStatusBadge(data.services.postgres.status) : <span className="text-xs text-slate-500">Connecting...</span>}
            </div>
            <h3 className="font-semibold text-white">PostgreSQL</h3>
            <p className="text-xs text-slate-400 mt-0.5">Durable Relational Truth (pgvector-ready)</p>
          </div>

          <div className="space-y-2 pt-3 border-t border-border/40 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Database Name:</span>
              <span className="font-mono text-slate-200">{data?.services.postgres.database || 'reverse'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Response Latency:</span>
              <span className="font-mono text-emerald-400">
                {data?.services.postgres.latency_ms !== undefined ? `${data.services.postgres.latency_ms} ms` : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Redis Cache */}
        <div className="p-5 rounded-2xl bg-card border border-border/60 shadow-lg space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <Cpu className="w-5 h-5" />
              </div>
              {data ? getStatusBadge(data.services.redis.status) : <span className="text-xs text-slate-500">Connecting...</span>}
            </div>
            <h3 className="font-semibold text-white">Redis Service</h3>
            <p className="text-xs text-slate-400 mt-0.5">Transient Infrastructure & Coordination</p>
          </div>

          <div className="space-y-2 pt-3 border-t border-border/40 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Host & Port:</span>
              <span className="font-mono text-slate-200">
                {data?.services.redis.host ? `${data.services.redis.host}:${data.services.redis.port}` : 'localhost:6379'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Ping Latency:</span>
              <span className="font-mono text-emerald-400">
                {data?.services.redis.latency_ms !== undefined ? `${data.services.redis.latency_ms} ms` : '—'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
