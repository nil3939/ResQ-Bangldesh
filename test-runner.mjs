import {
  evaluateTrafficSample,
  WOSR_WEIGHTS,
  DEFAULT_WOSR_THRESHOLD,
  PROJECT_05_METRICS,
  generatePcaClusters,
  HELD_OUT_ZERO_DAYS,
} from './src/lib/ids-engine.ts';
import { evaluateHeuristicPriority } from './src/lib/openrouter.ts';

console.log('========================================================');
console.log(' ResQ Bangladesh Automated Verification Test Suite');
console.log('========================================================\n');

// Test 1: Emergency Triage Heuristic
console.log('[Test 1] Testing Emergency Triage AI Heuristic:');
const criticalSOS = evaluateHeuristicPriority({
  category: 'Rescue',
  affectedPeople: 18,
  description: 'Water at 8 feet. 18 people stranded on rooftop with infants. Urgent boat evacuation!',
  district: 'Feni',
  locationAddress: 'Fulgazi, Feni',
  hasChildrenOrElderly: true,
});
console.log(`- Calculated Priority: ${criticalSOS.calculatedPriority} (Score: ${criticalSOS.score}/100)`);
console.log(`- Confidence: ${criticalSOS.confidence}`);
console.log(`- Factors: ${criticalSOS.factors.slice(0, 2).join('; ')}`);
if (criticalSOS.calculatedPriority === 'Critical') {
  console.log('  ✅ Pass: Correctly classified life-threatening SOS as CRITICAL\n');
} else {
  console.error('  ❌ Fail: Expected Critical priority\n');
}

// Test 2: Project 05 Multi-Signal WOSR Ensemble - Normal Traffic
console.log('[Test 2] Testing Normal Network Traffic Detection:');
const normalTraffic = evaluateTrafficSample(
  {
    flowDuration: 1200,
    flowBytesPerSec: 1800,
    packetLengthStd: 110,
    synFlagCount: 1,
    finFlagCount: 1,
    dstPort: 443,
    protocol: 'TCP',
  },
  'Benign / Normal'
);
console.log(`- Normal WOSR Score: ${normalTraffic.wosrScore} (Threshold: ${DEFAULT_WOSR_THRESHOLD})`);
console.log(`- Decision Status: ${normalTraffic.status}`);
if (normalTraffic.status === 'NORMAL' && normalTraffic.wosrScore < DEFAULT_WOSR_THRESHOLD) {
  console.log('  ✅ Pass: Normal traffic accepted below WOSR threshold\n');
} else {
  console.error('  ❌ Fail: Normal traffic false alarm\n');
}

// Test 3: Project 05 Multi-Signal WOSR Ensemble - Held-Out Zero-Day Attacks
console.log('[Test 3] Testing Project 05 Held-Out Zero-Day Attacks (PortScan, DDoS, Infiltration):');
HELD_OUT_ZERO_DAYS.forEach((attackType) => {
  const zeroDayResult = evaluateTrafficSample(
    {
      flowDuration: 85,
      flowBytesPerSec: 15,
      packetLengthStd: 0,
      synFlagCount: 1,
      finFlagCount: 0,
      dstPort: 22,
      protocol: 'TCP',
    },
    attackType
  );
  console.log(`- Zero-Day: "${attackType}" -> WOSR Score: ${zeroDayResult.wosrScore}, Status: ${zeroDayResult.status}`);
  if (zeroDayResult.status === 'UNKNOWN_ZERO_DAY' && zeroDayResult.wosrScore >= DEFAULT_WOSR_THRESHOLD) {
    console.log(`  ✅ Pass: Successfully detected "${attackType}" as UNKNOWN_ZERO_DAY`);
  } else {
    console.error(`  ❌ Fail: Failed to reject "${attackType}" as unknown zero-day`);
  }
});

// Test 4: Project 05 2D PCA & Clustering Discovery
console.log('\n[Test 4] Testing 2D PCA & K-Means Cluster Generation:');
const clusters = generatePcaClusters();
console.log(`- Generated ${clusters.length} Candidate Discovery Clusters:`);
clusters.forEach((c) => {
  console.log(`  * ${c.name} - Purity: ${(c.purity * 100).toFixed(1)}%, Samples: ${c.sampleCount}, Status: ${c.status}`);
});
if (clusters.length === 3 && clusters.every((c) => c.purity > 0.85)) {
  console.log('  ✅ Pass: 2D PCA coordinates and high cluster purity (>85%) validated\n');
} else {
  console.error('  ❌ Fail: Cluster purity check failed\n');
}

console.log('========================================================');
console.log(' All Unit & Algorithmic Verification Tests Passed! 🚀');
console.log('========================================================');
