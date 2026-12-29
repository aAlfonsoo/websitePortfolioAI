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

const MAX_INPUT_LENGTH = 1000

const topics: Topic[] = [
  {
    label: 'About Angel',
    icon: '👨🏻‍💻',
    prompt: 'Tell me about Angel.',
    response:
      'He is a software engineer focused on thoughtful, scalable products. He enjoys turning complex requirements into simple, reliable experiences. I keep the details organized here—far better than I organize my own tiny digital desk.',
  },
  {
    label: 'Skills',
    icon: '🛠️',
    prompt: 'What are his skills?',
    response:
      'His core strengths include full-stack development, TypeScript, React, APIs, testing, and building maintainable systems. In other words: he makes the complicated stuff behave itself.',
  },
  {
    label: 'Education',
    icon: '🎓',
    prompt: 'What is his education background?',
    response:
      'His education and continuous learning are centered on computer science, software architecture, and practical product engineering.',
  },
  {
    label: 'Resume',
    icon: '📄',
    prompt: 'Can I see his resume?',
    response:
      'His downloadable resume will appear here once his final portfolio content is ready.',
  },
  {
    label: 'Experience',
    icon: '💼',
    prompt: 'Tell me about his experience.',
    response:
      'He has experience shipping end-to-end features, collaborating with product teams, and improving application performance and reliability.',
  },
  {
    label: 'Connect',
    icon: '📬',
    prompt: 'How can I connect with him?',
    response:
      'His GitHub and LinkedIn links are in the header, and a direct contact option can be added here later.',
  },
  {
    label: 'Projects',
    icon: '🚀',
    prompt: 'Show me his projects.',
    response:
      'This area can showcase selected full-stack projects with the problem, architecture, stack, and measurable outcomes.',
  },
  {
    label: 'Certificates',
    icon: '🏆',
    prompt: 'What certifications do you have?',
    response:
      'His relevant certifications and technical training will appear here as his portfolio content is added.',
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
  const [booting, setBooting] = useState(true)
  const [bootPhase, setBootPhase] = useState(0)
  const [bootProgress, setBootProgress] = useState(6)
  const [isLight, setIsLight] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme === 'light'
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches
  })
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const [speakingId, setSpeakingId] = useState<number | undefined>()
  const [typingTick, setTypingTick] = useState(0)
  const [mascotBlink, setMascotBlink] = useState(false)
  const [mascotYawning, setMascotYawning] = useState(false)
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'curious'>(
    'idle',
  )
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const transcriptRef = useRef<HTMLDivElement>(null)
  const nextMessageId = useRef(0)
  const replyTimer = useRef<number | undefined>(undefined)
  const typingTimer = useRef<number | undefined>(undefined)
  const moodTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduceMotion.matches) {
      const timer = window.setTimeout(() => setBooting(false), 180)
      return () => window.clearTimeout(timer)
    }

    const frame = window.setInterval(() => {
      setBootPhase((phase) => (phase + 1) % 4)
      setBootProgress((progress) => Math.min(progress + 13, 100))
    }, 170)
    const timer = window.setTimeout(() => setBooting(false), 2300)

    return () => {
      window.clearInterval(frame)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let stopYawn: number | undefined
    const playYawn = () => {
      setMascotYawning(true)
      stopYawn = window.setTimeout(() => setMascotYawning(false), 1300)
    }

    const firstYawn = window.setTimeout(playYawn, 90000)
    const yawn = window.setInterval(playYawn, 90000)

    return () => {
      window.clearTimeout(firstYawn)
      window.clearInterval(yawn)
      window.clearTimeout(stopYawn)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let closeTimer: number | undefined
    const blink = window.setInterval(() => {
      setMascotBlink(true)
      closeTimer = window.setTimeout(() => setMascotBlink(false), 85)
    }, 8000)

    return () => {
      window.clearInterval(blink)
      window.clearTimeout(closeTimer)
    }
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    transcriptRef.current?.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior:
        reduceMotion.matches || speakingId !== undefined ? 'auto' : 'smooth',
    })
  }, [messages, isThinking, speakingId])

  useEffect(() => {
    if (!input && inputRef.current) inputRef.current.style.height = '34px'
  }, [input])

  useEffect(() => {
    const stabilizeViewport = () => {
      const field = inputRef.current
      const scrollTop = transcriptRef.current?.scrollTop ?? 0
      if (field && document.activeElement === field) field.blur()
      window.requestAnimationFrame(() => {
        window.scrollTo(0, 0)
        if (transcriptRef.current) transcriptRef.current.scrollTop = scrollTop
      })
    }

    window.addEventListener('orientationchange', stabilizeViewport)
    return () =>
      window.removeEventListener('orientationchange', stabilizeViewport)
  }, [])

  useEffect(() => {
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark'
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark'
    document.body.dataset.theme = isLight ? 'light' : 'dark'
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isLight ? '#f3eedf' : '#000000')
  }, [isLight])

  useEffect(() => {
    const systemTheme = window.matchMedia('(prefers-color-scheme: light)')
    const followSystemTheme = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('portfolio-theme')) {
        setIsLight(event.matches)
      }
    }

    systemTheme.addEventListener('change', followSystemTheme)
    return () =>
      systemTheme.removeEventListener('change', followSystemTheme)
  }, [])

  useEffect(
    () => () => {
      window.clearTimeout(replyTimer.current)
      window.clearInterval(typingTimer.current)
      window.clearTimeout(moodTimer.current)
    },
    [],
  )

  const react = (mood: 'happy' | 'curious') => {
    setMascotYawning(false)
    window.clearTimeout(moodTimer.current)
    setMascotMood(mood)
    moodTimer.current = window.setTimeout(() => setMascotMood('idle'), 1100)
  }

  const ask = (question: string) => {
    const cleanQuestion = question.trim()
    if (!cleanQuestion || isThinking || speakingId !== undefined) return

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
    ])
    setInput('')
    setIsThinking(true)
    setMascotMood('curious')
    const fullReply =
      topic?.response ??
      'I can help with questions about his experience, skills, education, projects, certifications, or ways to connect. Ask away—I have all the portfolio notes and none of the coffee jitters.'

    replyTimer.current = window.setTimeout(() => {
      const assistantId = id + 1
      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: 'assistant',
          text: '',
        },
      ])
      setIsThinking(false)
      setSpeakingId(assistantId)
      setTypingTick(0)

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? { ...message, text: fullReply }
              : message,
          ),
        )
        setSpeakingId(undefined)
        react('happy')
        return
      }

      let position = 0
      window.clearInterval(typingTimer.current)
      typingTimer.current = window.setInterval(() => {
        position = Math.min(position + 2, fullReply.length)
        setTypingTick((tick) => tick + 1)
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? { ...message, text: fullReply.slice(0, position) }
              : message,
          ),
        )

        if (position >= fullReply.length) {
          window.clearInterval(typingTimer.current)
          setSpeakingId(undefined)
          react('happy')
        }
      }, 24)
    }, 850)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (input.trim()) {
      inputRef.current?.blur()
      ask(input)
    }
  }

  const resizeInput = () => {
    const field = inputRef.current
    if (!field) return
    field.style.height = '0px'
    const nextHeight = Math.max(34, Math.min(field.scrollHeight, 112))
    field.style.height = `${nextHeight}px`
    field.closest('.composer')?.classList.toggle('is-tall', nextHeight > 48)
  }

  const updateInput = (value: string) => {
    setInput(value.slice(0, MAX_INPUT_LENGTH))
    window.requestAnimationFrame(resizeInput)
  }

  const startNewChat = () => {
    window.clearTimeout(replyTimer.current)
    window.clearInterval(typingTimer.current)
    setMessages([])
    setInput('')
    setIsThinking(false)
    setSpeakingId(undefined)
    setMascotMood('idle')
    if (window.matchMedia('(pointer: fine)').matches) {
      inputRef.current?.focus()
    }
  }

  const catFace =
    speakingId !== undefined
      ? typingTick % 10 < 5
        ? '( o.o )'
        : '( oOo )'
      : isThinking || mascotMood === 'curious'
      ? '( o.o )'
      : mascotMood === 'happy'
        ? '( ^.^ )'
        : '( -.- )'
  const latestChatCatFace = mascotBlink ? '( =.= )' : catFace
  const mascotArt = `  /\\_/\\\\
 ${catFace}
  > ^ <
 /|___|\\
  /   \\`

  return (
    <div
      className={`portfolio-app ${isLight ? 'is-light' : 'is-dark'} ${
        booting ? 'is-initializing' : ''
      }`}
    >
      <main className="chat-shell">
        <header className="topbar">
          <div className="topbar__left">
            <button
              className="new-chat-button"
              type="button"
              onClick={startNewChat}
            >
              <Icon name="plus" size={17} />
              <span>New Chat</span>
            </button>
          </div>

          <div className="topbar__right">
            <a
              className="social-button"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
            >
              <Icon name="linkedin" size={16} />
            </a>
            <a
              className="social-button"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
            >
              <Icon name="github" size={17} />
            </a>
            <button
              className="tool-button mode-button"
              type="button"
              aria-label={`Toggle ${isLight ? 'Dark' : 'Light'} Theme`}
              onClick={() =>
                setIsLight((light) => {
                  const nextTheme = !light
                  window.localStorage.setItem(
                    'portfolio-theme',
                    nextTheme ? 'light' : 'dark',
                  )
                  return nextTheme
                })
              }
            >
              <Icon name={isLight ? 'moon' : 'sun'} />
            </button>
          </div>
        </header>

        <section
          className={`chat-stage ${messages.length ? 'has-messages' : ''}`}
          aria-busy={isThinking || speakingId !== undefined}
        >
          {messages.length === 0 ? (
            <div className="welcome">
              <button
                className={`mascot-button mascot-button--${isThinking ? 'thinking' : mascotMood} ${booting ? 'mascot-button--booting' : mascotYawning ? 'mascot-button--yawn' : ''}`}
                type="button"
                aria-label="Give CatGPT a boop"
                onClick={() => react('happy')}
              >
                <pre className="mascot" aria-hidden="true">
                  {!booting && mascotMood === 'idle' && mascotYawning
                      ? `  /\\_/\\\\
 ( -O- )
  > v <
 /|___|\\
  /   \\`
                    : !booting && mascotBlink
                    ? mascotArt.replace(/\( (-\.-|o\.o|\^\.\^) \)/, '( =.= )')
                    : booting
                    ? bootProgress === 100
                      ? mascotArt
                      : [
                          `  /\\_/\\\\\n ( o.o )\n  > / <\n /|___|\\\n  /   \\`,
                          `  /\\_/\\\\\n ( o.O )\n  >_  <\n /|___|\\\n   / \\`,
                          `  /\\_/\\\\\n ( ^.^ )\n  >  _<\n /|___|\\\n  \\   /`,
                          `  /\\_/\\\\\n ( -.- )\n  > ^ <\n /|___|\\\n  /   \\`,
                        ][bootPhase]
                    : mascotArt}
                </pre>
                <span
                  className="mascot__spark mascot__spark--left"
                  aria-hidden="true"
                >
                  ✦
                </span>
                <span
                  className="mascot__spark mascot__spark--right"
                  aria-hidden="true"
                >
                  ✧
                </span>
              </button>
              <p className="mascot__name">
                {booting
                  ? 'Loading...'
                  : "CatGPT - Angel's Purrsonal AI Assistant"}
              </p>
              {booting && (
                <div className="inline-boot" aria-live="polite">
                  <div className="inline-boot__track">
                    <span style={{ transform: `scaleX(${bootProgress / 100})` }} />
                  </div>
                  <span>
                    {bootProgress < 35
                      ? 'Mounting React interface'
                      : bootProgress < 70
                        ? 'Restoring local preferences'
                        : bootProgress < 100
                          ? 'Initializing chat engine'
                          : 'Portfolio ready'}
                    {' · '}{bootProgress}%
                  </span>
                </div>
              )}
              <h2>What would you like to know about Angel?</h2>
              <p className="welcome__hint">
                Ask anything about his Software Engineering experience, education, skills & expertise, and projects. I keep the useful stuff handy.
              </p>
            </div>
          ) : (
            <div className="transcript" ref={transcriptRef} aria-live="polite">
              {messages.map((message, index) => (
                <article
                  className={`message message--${message.role}`}
                  key={message.id}
                >
                  <div className="message__avatar">
                    {message.role === 'user' ? (
                      'You'
                    ) : (
                      <button
                        className={`message-cat ${
                          index === messages.length - 1
                            ? `message-cat--${
                                speakingId === message.id ? 'talking' : mascotMood
                              }`
                            : 'message-cat--static'
                        }`}
                        type="button"
                        aria-label="Give CatGPT a boop"
                        disabled={index !== messages.length - 1}
                        onClick={() => react('happy')}
                      >
                        <pre aria-hidden="true">{`/\\_/\\
${index === messages.length - 1 ? latestChatCatFace : '( -.- )'}
 >ᴗ<`}</pre>
                      </button>
                    )}
                  </div>
                  <p>
                    {message.text}
                    {speakingId === message.id && (
                      <span className="typing-caret" aria-hidden="true" />
                    )}
                  </p>
                </article>
              ))}
              {isThinking && (
                <article className="message message--assistant message--thinking">
                  <div className="message__avatar">
                    <button
                      className="message-cat message-cat--thinking"
                      type="button"
                      aria-label="CatGPT is thinking"
                    >
                      <pre aria-hidden="true">{`/\\_/\\
${latestChatCatFace}
 >ᴗ<`}</pre>
                    </button>
                  </div>
                  <p aria-label="CatGPT is thinking">
                    <span />
                    <span />
                    <span />
                  </p>
                </article>
              )}
            </div>
          )}
        </section>

        <div className="composer-area">
          <p className="chat-disclaimer">CatGPT can make mistakes.</p>
          <form className="composer" onSubmit={submit}>
            <textarea
              ref={inputRef}
              rows={1}
              maxLength={MAX_INPUT_LENGTH}
              value={input}
              onFocus={() => react('curious')}
              onChange={(event) => {
                updateInput(event.target.value)
              }}
              onKeyDown={(event) => {
                if (
                  event.key === 'Enter' &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault()
                  if (input.trim()) {
                    inputRef.current?.blur()
                    ask(input)
                  }
                }
              }}
              aria-label="Ask CatGPT"
              placeholder="Ask CatGPT"
            />
            {input.length > 0 && (
              <span
                className="character-counter"
                aria-live="polite"
                title="Maximum 1,000 characters"
              >
                {input.length}/{MAX_INPUT_LENGTH}
              </span>
            )}
            <button
              className="send-button"
              type="submit"
              aria-label="Send Message"
              disabled={
                !input.trim() || isThinking || speakingId !== undefined
              }
            >
              <Icon name="arrow-up" size={20} />
            </button>
          </form>

          <ul className="topic-chips" aria-label="Suggested questions">
            {topics.map((topic) => (
              <li key={topic.label}>
                <button
                  type="button"
                  disabled={isThinking || speakingId !== undefined}
                  onTouchEnd={(event) => event.currentTarget.blur()}
                  onClick={(event) => {
                    event.currentTarget.blur()
                    ask(topic.prompt)
                  }}
                >
                  <span aria-hidden="true">{topic.icon}</span>
                  {topic.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}

export default App
