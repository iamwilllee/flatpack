import * as React from 'react'
import { MessageSquare, Paperclip, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import { Message } from '@/components/ui/message'
import { Thinking } from '@/components/ui/thinking'
import { Composer } from '@/components/ui/composer'
import { Sidebar, SidebarSection, SidebarItem } from '@/components/ui/sidebar'

export type ChatMessage = { id: string; role: 'user' | 'assistant'; content: React.ReactNode }

export type Chat01Props = {
  initialMessages?: ChatMessage[]
  /**
   * Produce the reply to `text`. Return the reply content; it is shown when the promise resolves.
   * `signal` aborts when the user presses Stop. Without it the block echoes a canned reply.
   */
  onSend?: (text: string, signal: AbortSignal) => Promise<React.ReactNode>
  conversations?: string[]
}

const echo = (text: string, signal: AbortSignal) =>
  new Promise<React.ReactNode>((resolve, reject) => {
    const t = window.setTimeout(() => resolve(`You asked: “${text}”. Connect onSend to your model to answer for real.`), 1200)
    signal.addEventListener('abort', () => { window.clearTimeout(t); reject(new DOMException('Aborted', 'AbortError')) })
  })

type Conversation = { draft: string; messages: ChatMessage[]; pending: AbortController | null }
let messageSequence = 0
const nextMessageId = () => `chat-message-${++messageSequence}`
const empty: Conversation = { draft: '', messages: [], pending: null }

/**
 * Assistant screen: a conversation list, the messages, and a Composer that sends with Enter and
 * stops a running reply. The conversation list folds away below 720px of its own width.
 */
export function Chat01({ initialMessages = [], onSend = echo, conversations = ['Restock plan', 'Return policy copy', 'Q4 price check'] }: Chat01Props) {
  const [created, setCreated] = React.useState<string[]>(() => conversations.length ? [] : ['Untitled chat'])
  const names = [...new Set([...created, ...conversations])]
  const [selected, setSelected] = React.useState(conversations[0] ?? 'Untitled chat')
  const active = names.includes(selected) ? selected : names[0] ?? 'Untitled chat'
  const [threads, setThreads] = React.useState(() => new Map<string, Conversation>([
    [active, { ...empty, messages: initialMessages }],
  ]))
  const { messages, pending, draft } = threads.get(active) ?? empty
  const requests = React.useRef(new Set<AbortController>())
  const end = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const running = requests.current
    return () => { for (const controller of running) controller.abort() }
  }, [])
  React.useEffect(() => { end.current?.scrollIntoView?.({ block: 'nearest' }) }, [active, messages, pending])

  // Each handler keeps the conversation it was created for, even after a sidebar switch.
  const update = (change: (thread: Conversation) => Conversation) => {
    setThreads((previous) => new Map(previous).set(active, change(previous.get(active) ?? empty)))
  }
  const send = async (text: string) => {
    const ctrl = new AbortController()
    requests.current.add(ctrl)
    const message: ChatMessage = { id: nextMessageId(), role: 'user', content: text }
    update((thread) => ({ ...thread, messages: [...thread.messages, message], pending: ctrl }))
    let content: React.ReactNode
    try {
      content = await onSend(text, ctrl.signal)
    } catch {
      content = 'Something went wrong. Try again.'
    } finally {
      requests.current.delete(ctrl)
    }
    if (ctrl.signal.aborted) return
    const reply: ChatMessage = { id: nextMessageId(), role: 'assistant', content }
    update((thread) => ({ ...thread, messages: [...thread.messages, reply], pending: null }))
  }
  const newChat = () => {
    const used = new Set([...names, active])
    let name = 'Untitled chat'
    for (let n = 2; used.has(name); n++) name = `Untitled chat ${n}`
    setCreated([name, ...created])
    setSelected(name)
  }

  return (
    <div data-slot="block-chat">
      <div data-slot="block-chat-layout">
        <Sidebar data-block-chat-list="" aria-label="Conversations">
          <div style={{ padding: 'var(--fp-space-3)' }}>
            <Button size="sm" variant="outline" style={{ width: '100%' }} onClick={newChat}><Plus size={16} /> New chat</Button>
          </div>
          <SidebarSection label="Recent">
            {names.map((c) => <SidebarItem key={c} active={c === active} icon={<MessageSquare size={16} />} onClick={() => setSelected(c)}>{c}</SidebarItem>)}
          </SidebarSection>
        </Sidebar>
        <div data-slot="block-chat-main">
          <div data-slot="block-chat-log" role="log" aria-label="Messages" aria-live="polite">
            {messages.length === 0 && !pending && (
              <p style={{ margin: 'auto', color: 'var(--fp-muted)', fontSize: 'var(--fp-text-sm)' }}>Ask about stock, orders or customers.</p>
            )}
            {messages.map((m) => <Message key={m.id} role={m.role}>{m.content}</Message>)}
            {pending && <Message role="assistant"><Thinking status="thinking" /></Message>}
            <div ref={end} />
          </div>
          <div data-slot="block-chat-input">
            <Composer
              value={draft}
              onValueChange={(draft) => update((thread) => ({ ...thread, draft }))}
              placeholder="Ask anything"
              loading={pending != null}
              onStop={() => { pending?.abort(); update((thread) => ({ ...thread, pending: null })) }}
              onSubmit={send}
              leading={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--fp-space-2)' }}><Kbd>⏎</Kbd> send · <Kbd>⇧⏎</Kbd> new line</span>}
              actions={<Button size="icon" variant="ghost" aria-label="Attach file"><Paperclip size={16} /></Button>}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
