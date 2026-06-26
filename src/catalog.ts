import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-dynamodb-streams-ai-audit';
export const AWS_SERVICE_FOCUS = 'Amazon DynamoDB Streams';
export const DOMAIN = 'ai-audit-ledger';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'immutable-chain', weight: 35, requiredTags: ["immutable","audit"] },
  { name: 'drift-signal', weight: 25, requiredTags: ["drift","model"] },
  { name: 'decision-context', weight: 25, requiredTags: ["decision","context"] },
  { name: 'retention-window', weight: 15, requiredTags: ["retention"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
