import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';
import { PROJECT_05_METRICS, DEFAULT_WOSR_THRESHOLD, WOSR_WEIGHTS } from '@/lib/ids-engine';

export async function GET() {
  const traffic = resqStore.getTrafficSamples();
  const clusters = resqStore.getClusters();
  const zeroDayAlerts = traffic.filter((t) => t.detection.status === 'UNKNOWN_ZERO_DAY');

  return NextResponse.json({
    metrics: PROJECT_05_METRICS,
    threshold: DEFAULT_WOSR_THRESHOLD,
    weights: WOSR_WEIGHTS,
    traffic,
    clusters,
    zeroDayAlerts,
    summary: {
      totalInspected: traffic.length,
      normalCount: traffic.filter((t) => t.detection.status === 'NORMAL').length,
      knownAttackCount: traffic.filter((t) => t.detection.status === 'KNOWN_ATTACK').length,
      zeroDayCount: zeroDayAlerts.length,
      activeClusters: clusters.length,
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, sampleType, clusterId, pseudoLabel } = body;

    if (action === 'simulate') {
      let flowData: any;
      let labelHint: string | undefined;

      if (sampleType === 'zero_day_portscan') {
        flowData = {
          srcIp: `198.51.100.${Math.floor(Math.random() * 200 + 10)}`,
          dstIp: '192.168.10.50',
          protocol: 'TCP',
          srcPort: Math.floor(Math.random() * 30000 + 10000),
          dstPort: [21, 22, 80, 443, 8080, 3306][Math.floor(Math.random() * 6)],
          flowDuration: 35 + Math.floor(Math.random() * 20),
          flowBytesPerSec: 14,
          packetLengthStd: 0,
          synFlagCount: 1,
          finFlagCount: 0,
        };
        labelHint = 'PortScan (Stealth SYN)';
      } else if (sampleType === 'zero_day_ddos') {
        flowData = {
          srcIp: `203.0.113.${Math.floor(Math.random() * 200 + 10)}`,
          dstIp: '192.168.10.50',
          protocol: 'UDP',
          srcPort: 53,
          dstPort: 80,
          flowDuration: 480,
          flowBytesPerSec: 890000 + Math.floor(Math.random() * 120000),
          packetLengthStd: 380 + Math.floor(Math.random() * 100),
          synFlagCount: 0,
          finFlagCount: 0,
        };
        labelHint = 'DDoS LOIC / Low-Rate';
      } else if (sampleType === 'zero_day_infiltration') {
        flowData = {
          srcIp: '10.0.4.88',
          dstIp: '192.168.10.50',
          protocol: 'TCP',
          srcPort: 42110,
          dstPort: 4444,
          flowDuration: 85000,
          flowBytesPerSec: 110000,
          packetLengthStd: 720,
          synFlagCount: 6,
          finFlagCount: 2,
        };
        labelHint = 'Infiltration (Privilege Escalation)';
      } else if (sampleType === 'known_attack') {
        flowData = {
          srcIp: '193.106.191.22',
          dstIp: '192.168.10.50',
          protocol: 'TCP',
          srcPort: 51200,
          dstPort: 80,
          flowDuration: 32000,
          flowBytesPerSec: 58,
          packetLengthStd: 24,
          synFlagCount: 45,
          finFlagCount: 0,
        };
        labelHint = 'DoS Hulk';
      } else {
        // Normal traffic
        flowData = {
          srcIp: `103.205.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`,
          dstIp: '192.168.10.50',
          protocol: 'TCP',
          srcPort: Math.floor(Math.random() * 20000 + 40000),
          dstPort: 443,
          flowDuration: 1100 + Math.floor(Math.random() * 800),
          flowBytesPerSec: 2100 + Math.floor(Math.random() * 1500),
          packetLengthStd: 115 + Math.floor(Math.random() * 60),
          synFlagCount: 1,
          finFlagCount: 1,
        };
        labelHint = 'Benign / Normal';
      }

      const sample = resqStore.addTrafficSample(flowData, labelHint);
      return NextResponse.json({ sample });
    }

    if (action === 'label_cluster') {
      const updated = resqStore.updateClusterLabel(Number(clusterId), pseudoLabel);
      if (!updated) return NextResponse.json({ error: 'Cluster not found' }, { status: 404 });
      return NextResponse.json({ cluster: updated });
    }

    if (action === 'retrain') {
      const result = resqStore.triggerContinualRetraining(Number(clusterId));
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Security IDS operation failed' }, { status: 500 });
  }
}
