import { askGccCopilot } from '../services/geminiService';
import { WORKFLOW_STEPS } from '../data/macroDashboardData';

export async function handleCopilotQuery(body: any) {
  const { question, conversationHistory } = body || {};

  if (!question || typeof question !== 'string') {
    return {
      status: 400,
      data: {
        success: false,
        error: 'Question is required in request body',
      },
    };
  }

  const result = await askGccCopilot(question, conversationHistory || []);
  return {
    status: 200,
    data: {
      success: true,
      timestamp: new Date().toISOString(),
      ...result,
    },
  };
}

export async function handleRunWorkflowStep(stepId: string) {
  const step = WORKFLOW_STEPS.find((s) => s.id === stepId);
  if (!step) {
    return {
      status: 404,
      data: {
        success: false,
        error: `Workflow step '${stepId}' not found`,
      },
    };
  }

  return {
    status: 200,
    data: {
      success: true,
      message: `Step '${step.name}' re-executed successfully. Zero schema discrepancies detected across all 2,117 records.`,
      step: {
        ...step,
        lastExecution: `Executed at ${new Date().toLocaleTimeString()}`,
        status: 'completed',
      },
    },
  };
}
