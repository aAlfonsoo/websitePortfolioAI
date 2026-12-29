import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

type IconName =
  | 'arrow-up'
  | 'github'
  | 'linkedin'
  | 'moon'
  | 'plus'
  | 'sun'

interface Topic {
  label: string
  icon: string
  prompt: string
  response: string
}

interface Message {
  id: number
  role: 'user' | 'assistant'
  text: string
}

const topics: Topic[] = [
  {
    label: 'About me',
    icon: '👨🏻‍💻',
    prompt: 'Tell me about yourself.',
    response:
      'I am a software engineer focused on thoughtful, scalable products. I enjoy turning complex requirements into simple, reliable experiences.',
  },
  {
    label: 'Skills',
    icon: '🏆',
    prompt: 'What are your skills?',
    response:
      'My core strengths include full-stack development, TypeScript, React, APIs, testing, and building maintainable systems.',
  },
  {
    label: 'Education',
    icon: '📚',
    prompt: 'What is your education background?',
    response:
      'My education and continuous learning are centered on computer science, software architecture, and practical product engineering.',
  },
  {
    label: 'Resume',
    icon: '🗂️',
    prompt: 'Can I see your resume?',
    response:
      'A downloadable resume can be connected here once your final portfolio content is ready.',
  },
  {
    label: 'Experience',
    icon: '💼',
    prompt: 'Tell me about your experience.',
    response:
      'I have experience shipping end-to-end features, collaborating with product teams, and improving application performance and reliability.',
  },
  {
    label: 'Connect',
    icon: '🔗',
    prompt: 'How can I connect with you?',
    response:
      'Use the GitHub and LinkedIn links in the header, or connect me to your preferred contact form when those details are ready.',
  },
  {
    label: 'Projects',
    icon: '📁',
    prompt: 'Show me your projects.',
    response:
      'This area can showcase selected full-stack projects with the problem, architecture, stack, and measurable outcomes.',
  },
  {
    label: 'Certifications',
    icon: '🏅',
    prompt: 'What certifications do you have?',
    response:
      'Relevant certifications and technical training will appear here as the portfolio content is added.',
  },
]

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    'arrow-up': (
      <>
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </>
    ),
    github: (
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 1.8a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.5c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4m0-3c-3 .9-3-1.5-4.2-1.8" />
    ),
    linkedin: (
      <>
        <rect x="3" y="9" width="4" height="12" />
        <path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
        <path d="M11 21V9h4v2c1-1.5 2.5-2.3 4-2.3 3 0 3 2.6 3 6.3v6h-4v-5.2c0-1.3 0-3-2-3s-2 1.7-2 3V21Z" />
      </>
    ),
    moon: <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function App() {
  const [isLight, setIsLight] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const transcriptRef = useRef<HTMLDivElement>(null)
  const nextMessageId = useRef(0)

  useEffect(() => {
    transcriptRef.current?.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages])

  const ask = (question: string) => {
    const cleanQuestion = question.trim()
    if (!cleanQuestion) return

    const topic = topics.find(
      (item) =>
        item.prompt.toLocaleLowerCase() === cleanQuestion.toLocaleLowerCase() ||
        cleanQuestion.toLocaleLowerCase().includes(item.label.toLocaleLowerCase()),
    )
    const id = nextMessageId.current
    nextMessageId.current += 2
    setMessages((current) => [
      ...current,
      { id, role: 'user', text: cleanQuestion },
      {
        id: id + 1,
        role: 'assistant',
        text:
          topic?.response ??
          'I can help with questions about experience, skills, education, projects, certifications, or ways to connect. This demo response is ready to be connected to your portfolio content or AI service.',
      },
    ])
    setInput('')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    ask(input)
  }

  const startNewChat = () => {
    setMessages([])
    setInput('')
    inputRef.current?.focus()
  }

  return (
    <div
      className={`portfolio-app ${isLight ? 'is-light' : 'is-dark'}`}
    >
      <main className="chat-shell">
        <header className="topbar">
          <div className="topbar__left">
            <button className="new-chat-button" type="button" onClick={startNewChat}>
              <Icon name="plus" size={17} />
              <span>New Chat</span>
            </button>
          </div>

          <div className="topbar__right">
            <a
              className="social-button"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
            >
              <Icon name="github" size={17} />
            </a>
            <a
              className="social-button"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
            >
              <Icon name="linkedin" size={16} />
            </a>
            <button
              className="tool-button mode-button"
              type="button"
              aria-label={`Toggle ${isLight ? 'Dark' : 'Light'} Theme`}
              onClick={() => setIsLight((light) => !light)}
            >
              <Icon name={isLight ? 'moon' : 'sun'} />
            </button>
          </div>
        </header>

        <section className={`chat-stage ${messages.length ? 'has-messages' : ''}`}>
          {messages.length === 0 ? (
            <div className="welcome">
              <h2>What would you like to know about me?</h2>
              <p className="welcome__hint">
                Ask me anything about my projects, skills, or experience.
              </p>
            </div>
          ) : (
            <div className="transcript" ref={transcriptRef} aria-live="polite">
              {messages.map((message) => (
                <article className={`message message--${message.role}`} key={message.id}>
                  <div className="message__avatar">
                    {message.role === 'user' ? 'You' : 'JD'}
                  </div>
                  <p>{message.text}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="composer-area">
          <form className="composer" onSubmit={submit}>
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  ask(input)
                }
              }}
              aria-label="Ask me anything about my projects, skills, or experience."
              placeholder="Ask me anything about my projects, skills, or experience."
            />
            <button
              className="send-button"
              type="submit"
              aria-label="Send Message"
              disabled={!input.trim()}
            >
              <Icon name="arrow-up" size={20} />
            </button>
          </form>

          {messages.length === 0 && (
            <ul className="topic-chips" aria-label="Suggested questions">
              {topics.map((topic) => (
                <li key={topic.label}>
                  <button type="button" onClick={() => ask(topic.prompt)}>
                    <span aria-hidden="true">{topic.icon}</span>
                    {topic.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
