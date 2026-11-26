import Anthropic from '@anthropic-ai/sdk'

export function describeApiError(err: unknown): string {
  if (err instanceof Anthropic.AuthenticationError) {
    return 'That API key was rejected. Check it in Settings.'
  }
  if (err instanceof Anthropic.NotFoundError) {
    return 'That model is no longer available. Pick a different one in Settings.'
  }
  if (err instanceof Anthropic.RateLimitError) {
    return 'The Claude API is rate limiting this key. Try again in a moment.'
  }
  if (err instanceof Anthropic.APIError) {
    return `Claude API error: ${err.message}`
  }
  if (err instanceof Error) {
    return err.message
  }
  return 'Something went wrong talking to the AI tutor.'
}
