import { configuredProviders } from '@/config/api';

export async function getMultiSourceSummary() {
  return {
    sources: configuredProviders(),
    summary: 'Multi-source forecast ready.',
  };
}
