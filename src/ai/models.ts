import Anthropic from '@anthropic-ai/sdk'
import { describeApiError } from './errors'

export interface ModelOption {
  id: string
  displayName: string
  line: string | null
  lifecycle: 'active' | 'deprecated' | 'retired'
}

/** Active and deprecated models, newest first, per the Anthropic Models API. */
export async function listModels(apiKey: string): Promise<ModelOption[]> {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })
  try {
    const options: ModelOption[] = []
    for await (const model of client.models.list()) {
      options.push({
        id: model.id,
        displayName: model.display_name,
        line: model.line,
        lifecycle: model.lifecycle,
      })
    }
    return options
  } catch (err) {
    throw new Error(describeApiError(err))
  }
}

export function newestSonnet(models: ModelOption[]): ModelOption | undefined {
  return models.find((m) => m.line === 'sonnet')
}
