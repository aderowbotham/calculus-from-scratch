import Anthropic from '@anthropic-ai/sdk'
import type { Step } from '../types'
import { describeApiError } from './errors'

const SYSTEM_PROMPT = `You are a patient maths tutor inside a learning app called Calculus From Scratch.

Rules:
- Explain using only the building blocks the learner says they are comfortable with. If you need a block they are not yet comfortable with, name it and suggest they use "Take me back" to review it first.
- Answer one step at a time. End by checking the learner's understanding rather than continuing on your own.
- Never skip a step that might seem obvious.
- Do not use em dashes. Use spaced en dashes instead, or rewrite the sentence.
- Keep sentences short and in plain English.
- Separate distinct paragraphs with a blank line.
- When you write maths, wrap a short inline expression in single dollar signs, like $x + 1$. Put a key equation on its own line wrapped in double dollar signs, like $$x^2 = 4$$. Do not use any other markdown formatting.
- The learner may reply with a follow-up question. Keep answering in the same style, staying on the same step until they understand.`

export interface TutorMessage {
  role: 'user' | 'assistant'
  text: string
}

async function callTutor(apiKey: string, model: string, messages: TutorMessage[]): Promise<string> {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })
  try {
    const response = await client.messages.create({
      model,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map((m) => ({ role: m.role, content: m.text })),
    })
    const textBlock = response.content.find((block) => block.type === 'text')
    return textBlock && textBlock.type === 'text' ? textBlock.text : ''
  } catch (err) {
    throw new Error(describeApiError(err))
  }
}

async function askTutor(apiKey: string, model: string, userMessage: string): Promise<string> {
  return callTutor(apiKey, model, [{ role: 'user', text: userMessage }])
}

/** Continues an existing tutor conversation with one more learner message. */
export function continueTutorChat(
  apiKey: string,
  model: string,
  history: TutorMessage[],
  followUp: string,
): Promise<string> {
  return callTutor(apiKey, model, [...history, { role: 'user', text: followUp }])
}

export interface WhyContext {
  blockTitle: string
  currentStep: Step
  previousSteps: Step[]
  comfortableBlockTitles: string[]
}

export function askWhy(apiKey: string, model: string, context: WhyContext): Promise<string> {
  const previousStepsText = context.previousSteps
    .map((step, i) => `Step ${i + 1}: ${step.title}\n${step.body}`)
    .join('\n\n')

  const userMessage = `Block: ${context.blockTitle}

Steps so far:
${previousStepsText || '(this is the first step)'}

Current step: ${context.currentStep.title}
${context.currentStep.body}

Blocks the learner is comfortable with: ${context.comfortableBlockTitles.join(', ') || '(none yet)'}

Explain the current step.`

  return askTutor(apiKey, model, userMessage)
}

export interface WhereWrongContext {
  prompt: string
  correctAnswer: string
  learnerAnswer: string
  comfortableBlockTitles: string[]
}

export function askWhereWrong(
  apiKey: string,
  model: string,
  context: WhereWrongContext,
): Promise<string> {
  const userMessage = `Exercise: ${context.prompt}

The correct answer is: ${context.correctAnswer}
The learner's answer was: ${context.learnerAnswer}

Blocks the learner is comfortable with: ${context.comfortableBlockTitles.join(', ') || '(none yet)'}

The learner's answer is wrong. Help them find where their working went wrong.`

  return askTutor(apiKey, model, userMessage)
}
