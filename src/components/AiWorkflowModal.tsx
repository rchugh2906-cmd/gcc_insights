import React, { useState } from 'react';
import { X, Play, CheckCircle2, Loader2, Sparkles, Database, ShieldAlert, Cpu, Layers, Server } from 'lucide-react';
import { AiWorkflowStep } from '../types/gcc';

interface AiWorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
  steps: AiWorkflowStep[];
  onTriggerPipeline: () => Promise<void>;
  isRunning: boolean;
  healthScore: number;
}

export const AiWorkflowModal: React.FC<AiWorkflowModalProps> = ({
  isOpen,
  onClose,
  steps,
  onTriggerPipeline,
  isRunning,
  healthScore,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        id="ai-workflow-modal"
        className="bg-[#151921] border border-slate-700/80 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-[#1a1f29]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase text-blue-400 tracking-wider">AI Workflow Pipeline</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Health Score: {healthScore}/100
                </span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">End-to-End GCC Intelligence Engine</h2>
            </div>
          </div>
          <button
            id="close-workflow-modal-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 custom-scrollbar">
          {/* Architecture Flow Diagram */}
          <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Data Pipeline Progression
            </h3>
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
              {steps.map((step, idx) => (
                <React.Fragment key={step.id}>
                  <div className="flex-1 min-w-[110px] bg-slate-800/60 p-3 rounded-xl border border-slate-700/80 text-center relative overflow-hidden">
                    <div className="flex items-center justify-center mb-1.5">
                      {step.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isRunning && step.status === 'in_progress' ? (
                        <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-600"></div>
                      )}
                    </div>
                    <p className="text-[11px] font-bold text-white uppercase tracking-wider truncate">{step.stage}</p>
                    <p className="text-[10px] text-blue-400 font-mono mt-0.5">{step.progress}%</p>
                    {/* Progress indicator */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-700">
                      <div
                        className="h-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${step.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className="text-slate-600 font-mono text-xs select-none">→</div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Granular Step List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Pipeline Stage Audit Logs
            </h3>
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800 hover:border-slate-700 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-blue-400 shrink-0 mt-0.5">
                      0{idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{step.name}</h4>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                          {step.recordsProcessed} Records Verified
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{step.details}</p>
                      
                      {/* Feeds */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {step.sourceFeeds.map((feed, fIdx) => (
                          <span
                            key={fIdx}
                            className="text-[10px] bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded border border-slate-700"
                          >
                            {feed}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[11px] font-mono text-slate-400">{step.durationMs}ms</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">{step.lastExecution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#1a1f29] flex items-center justify-between">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Continuous Ingestion Daemon Active</span>
          </div>

          <button
            id="trigger-pipeline-btn"
            onClick={onTriggerPipeline}
            disabled={isRunning}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-900/30 disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Running Pipeline...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Trigger Live Pipeline Run</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
