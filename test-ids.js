const { evaluateTrafficSample, WOSR_WEIGHTS, DEFAULT_WOSR_THRESHOLD, PROJECT_05_METRICS } = require('./src/lib/ids-engine.ts');

console.log('--- ResQ Bangladesh Project 05 IDS Test Suite ---');
console.log('Testing Weights:', WOSR_WEIGHTS);
console.log('Threshold:', DEFAULT_WOSR_THRESHOLD);
console.log('Target Metrics:', PROJECT_05_METRICS);
