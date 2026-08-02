import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpenText, Film, Home as HomeIcon, Library, NotebookPen, Sparkles, UserRound } from 'lucide-react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'

const navItems = [
  { label: '学习中心', to: '/', icon: HomeIcon },
  { label: '学习页', to: '/learn', icon: BookOpenText },
  { label: '影视语料', to: '/movies', icon: Film },
  { label: '自习室', to: '/studyroom', icon: Library },
  { label: '日常管家', to: '/assistant', icon: NotebookPen },
  { label: '错题本', to: '/wrongbook', icon: Sparkles },
]

const themes = ['餐厅点餐', '旅行出行', '职场会议', '购物体验', '酒店入住', '健康医疗', '校园生活', '社交聚会']
const tabs = ['听', '说', '读', '写', '词']
const studyScenes = [
  { name: '图书馆', icon: '📚', gradient: 'from-slate-100 to-zinc-200' },
  { name: '咖啡馆', icon: '☕', gradient: 'from-amber-100 to-orange-100' },
  { name: '深夜书房', icon: '🌙', gradient: 'from-slate-900 to-slate-700' },
  { name: '海边', icon: '🌊', gradient: 'from-cyan-100 to-sky-100' },
  { name: '森林小屋', icon: '🌲', gradient: 'from-emerald-100 to-lime-100' },
]
const noisePresets = [
  { label: '雨声', type: 'rain' },
  { label: '海浪', type: 'ocean' },
  { label: '风声', type: 'wind' },
  { label: '壁炉', type: 'fire' },
]

const wordBank = [
  { word: 'reservation', phonetic: '/ˌrezəˈveɪʃən/', meaning: '预订', sentence: 'I made a reservation for tonight.', audio: 'I made a reservation for tonight.' },
  { word: 'presentation', phonetic: '/ˌprezənˈteɪʃən/', meaning: '演示文稿', sentence: 'The presentation was very clear and persuasive.', audio: 'The presentation was very clear and persuasive.' },
  { word: 'calendar', phonetic: '/ˈkælɪndər/', meaning: '日历', sentence: 'Please add the event to your calendar.', audio: 'Please add the event to your calendar.' },
]

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.95
  utterance.pitch = 1
  utterance.volume = 1
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-[#fafafa]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1a1a] text-sm font-bold text-white">K</div>
          <div>
            <div className="text-lg font-semibold text-[#1a1a1a]">Kiri</div>
            <div className="text-xs text-gray-500">沉浸式英语学习</div>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm transition ${isActive ? 'bg-[#1a1a1a] text-white' : 'text-gray-700 hover:bg-black/5'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            学习中
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5">
            <UserRound size={18} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1 border-t border-black/5 bg-white/80 p-2 md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] ${isActive ? 'bg-[#1a1a1a] text-white' : 'text-gray-600'}`
              }
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </header>
  )
}

function HomePage() {
  const stats = [
    { label: '今日目标', value: '25 词', tone: 'bg-[#1a1a1a] text-white' },
    { label: '已掌握单词', value: '312', tone: 'bg-white' },
    { label: '学习时长', value: '48m', tone: 'bg-white' },
    { label: '连续打卡', value: '12 天', tone: 'bg-white' },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[20px] border border-black/5 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-sm text-gray-500">早安，Kiri 学习者</div>
            <h1 className="mt-2 text-3xl font-semibold">今天也要用英文把世界说通</h1>
            <p className="mt-3 max-w-2xl text-gray-600">在这里完成单词复习、影视语料积累、虚拟自习室和日常管家安排，形成一套紧凑但轻松的学习闭环。</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className={`rounded-[16px] border border-black/5 p-4 ${item.tone}`}>
                <div className="text-xs opacity-70">{item.label}</div>
                <div className="mt-2 text-2xl font-semibold">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {[
          { title: '开始学习', subtitle: '复习词汇与场景表达', to: '/learn' },
          { title: '影视语料', subtitle: '高质量口语片段', to: '/movies' },
          { title: '虚拟自习室', subtitle: '白噪音与番茄钟', to: '/studyroom' },
          { title: '错题本', subtitle: '收录并重新复习', to: '/wrongbook' },
          { title: '日常管家', subtitle: '待办与学习节奏', to: '/assistant' },
        ].map((card) => (
          <NavLink key={card.title} to={card.to} className="rounded-[18px] border border-black/5 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="text-lg font-semibold">{card.title}</div>
            <div className="mt-2 text-sm text-gray-600">{card.subtitle}</div>
          </NavLink>
        ))}
      </div>

      <div className="mt-6 rounded-[20px] border border-black/5 bg-white p-6 shadow-sm">
        <div className="text-lg font-semibold">今日学习建议</div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div className="rounded-[16px] bg-[#fafafa] p-4">1. 先完成 8 个单词复习，按间隔重复记忆。</div>
          <div className="rounded-[16px] bg-[#fafafa] p-4">2. 用 12 分钟观看一段影视语料，模仿台词。</div>
          <div className="rounded-[16px] bg-[#fafafa] p-4">3. 在自习室里切换到海边场景，开启白噪音持续 25 分钟。</div>
        </div>
      </div>
    </div>
  )
}

function LearnPage() {
  const [activeTheme, setActiveTheme] = useState(themes[0])
  const [activeTab, setActiveTab] = useState('词')
  const [flipped, setFlipped] = useState(false)
  const [reviewState, setReviewState] = useState<'unknown' | 'fuzzy' | 'known' | null>(null)
  const [wordIndex, setWordIndex] = useState(0)

  const currentWord = wordBank[wordIndex]
  const nextWord = () => {
    setWordIndex((index) => (index + 1) % wordBank.length)
    setFlipped(false)
    setReviewState(null)
  }

  const feedback = useMemo(() => {
    if (reviewState === 'known') return '记住了，建议下次 7 天后复习。'
    if (reviewState === 'fuzzy') return '模糊中，安排 4 天后复习。'
    if (reviewState === 'unknown') return '还不熟，再加一个复习轮。'
    return '请选择你的掌握程度。'
  }, [reviewState])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-[20px] border border-black/5 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => setActiveTheme(theme)}
              className={`rounded-full px-3 py-2 text-sm ${activeTheme === theme ? 'bg-[#1a1a1a] text-white' : 'bg-[#f5f5f5] text-gray-700'}`}
            >
              {theme}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-3 py-2 text-sm ${activeTab === tab ? 'bg-black text-white' : 'border border-black/10'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[18px] bg-[#fafafa] p-6">
            <button onClick={() => setFlipped((value) => !value)} className="w-full rounded-[20px] border border-black/5 bg-white p-5 text-left shadow-sm">
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">{activeTheme}</div>
                <div className="rounded-full bg-black/5 px-3 py-1 text-xs">点击翻转</div>
              </div>
              <div className="mt-6 text-3xl font-semibold">{flipped ? currentWord.meaning : currentWord.word}</div>
              <div className="mt-2 text-sm text-gray-500">{flipped ? currentWord.sentence : currentWord.phonetic}</div>
            </button>

            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={() => speak(currentWord.audio)} className="rounded-full border border-black/10 px-4 py-2 text-sm">发音</button>
              <button onClick={() => setReviewState('unknown')} className="rounded-full bg-[#f5f5f5] px-4 py-2 text-sm">不认识</button>
              <button onClick={() => setReviewState('fuzzy')} className="rounded-full bg-[#f5f5f5] px-4 py-2 text-sm">模糊</button>
              <button onClick={() => setReviewState('known')} className="rounded-full bg-[#1a1a1a] px-4 py-2 text-sm text-white">认识</button>
            </div>

            <div className="mt-4 rounded-[16px] bg-white p-4 text-sm text-gray-700">{feedback}</div>
          </div>

          <div className="rounded-[18px] bg-[#fafafa] p-4">
            <div className="text-sm font-semibold">艾宾浩斯记忆</div>
            <div className="mt-3 space-y-2 text-sm text-gray-700">
              <div>1 天后复习</div>
              <div>2 天后复习</div>
              <div>4 天后复习</div>
              <div>7 天后复习</div>
              <div>15 天后复习</div>
            </div>
            <button onClick={nextWord} className="mt-5 rounded-full bg-black px-4 py-2 text-sm text-white">下一个单词</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function MoviesPage() {
  const [filter, setFilter] = useState('全部')
  const movieList = [
    { title: '阿甘正传', category: '经典电影', scenes: 12, emoji: '🍀' },
    { title: '老友记', category: '热门美剧', scenes: 18, emoji: '🧑‍🤝‍🧑' },
    { title: '泰坦尼克号', category: '经典电影', scenes: 11, emoji: '🚢' },
    { title: '当幸福来敲门', category: '热门美剧', scenes: 10, emoji: '🏠' },
  ]

  const filtered = filter === '全部' ? movieList : movieList.filter((item) => item.category === filter)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-[20px] border border-black/5 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {['全部', '经典电影', '热门美剧', '动画电影'].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-3 py-2 text-sm ${filter === item ? 'bg-[#1a1a1a] text-white' : 'bg-[#f5f5f5]'}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {filtered.map((movie) => (
            <div key={movie.title} className="rounded-[18px] border border-black/5 bg-[#fafafa] p-4">
              <div className="text-4xl">{movie.emoji}</div>
              <div className="mt-3 text-xs text-gray-500">{movie.category}</div>
              <div className="mt-1 text-lg font-semibold">{movie.title}</div>
              <div className="mt-2 text-sm text-gray-700">场景数量：{movie.scenes}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StudyroomPage() {
  const [scene, setScene] = useState(studyScenes[0])
  const [noiseType, setNoiseType] = useState('rain')
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.4)
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)

  useEffect(() => {
    if (!isRunning) return

    const timer = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev === 0) {
          if (minutes === 0) {
            setIsRunning(false)
            return 0
          }
          setMinutes((m) => m - 1)
          return 59
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning, minutes])

  const playNoise = async (preset: string) => {
    if (typeof window === 'undefined') return

    const AudioCtx = window.AudioContext
    if (!AudioCtx) return

    const context = audioContextRef.current ?? new AudioCtx()
    audioContextRef.current = context

    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < data.length; i += 1) {
      let sample = Math.random() * 2 - 1
      if (preset === 'ocean') sample *= 0.5
      if (preset === 'wind') sample *= 0.3
      if (preset === 'fire') sample *= 0.7
      data[i] = sample
    }

    const source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gain = context.createGain()
    gain.gain.value = volume

    source.connect(gain)
    gain.connect(context.destination)

    source.start()
    noiseNodeRef.current = source
    gainNodeRef.current = gain
    setIsPlaying(true)
  }

  const toggleNoise = async () => {
    if (!isPlaying) {
      await playNoise(noiseType)
      return
    }

    noiseNodeRef.current?.stop()
    gainNodeRef.current?.disconnect()
    setIsPlaying(false)
  }

  const resetTimer = () => {
    setMinutes(25)
    setSeconds(0)
    setIsRunning(false)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className={`rounded-[24px] bg-gradient-to-br ${scene.gradient} p-5 shadow-sm`}>
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[18px] border border-white/60 bg-white/65 p-4 backdrop-blur">
            <div className="flex flex-wrap gap-2">
              {studyScenes.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setScene(item)
                    if (item.name === '图书馆') setNoiseType('rain')
                    if (item.name === '咖啡馆') setNoiseType('fire')
                    if (item.name === '海边') setNoiseType('ocean')
                    if (item.name === '森林小屋') setNoiseType('wind')
                    if (item.name === '深夜书房') setNoiseType('rain')
                  }}
                  className={`rounded-full px-3 py-2 text-sm ${scene.name === item.name ? 'bg-black text-white' : 'bg-white text-gray-700'}`}
                >
                  {item.icon} {item.name}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {noisePresets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setNoiseType(preset.type)
                    if (isPlaying) {
                      noiseNodeRef.current?.stop()
                      gainNodeRef.current?.disconnect()
                      void playNoise(preset.type)
                    }
                  }}
                  className={`rounded-full px-3 py-2 text-sm ${noiseType === preset.type ? 'bg-black text-white' : 'bg-white text-gray-700'}`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button onClick={() => void toggleNoise()} className="rounded-full bg-black px-4 py-2 text-sm text-white">
                {isPlaying ? '暂停' : '播放'}
              </button>
              <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-40" />
              <span className="text-sm text-gray-700">音量 {volume.toFixed(2)}</span>
            </div>
          </div>

          <div className="rounded-[18px] border border-white/60 bg-white/70 p-4 backdrop-blur">
            <div className="text-sm text-gray-600">番茄钟</div>
            <div className="mt-3 text-5xl font-semibold text-[#1a1a1a]">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setIsRunning((value) => !value)} className="rounded-full bg-black px-4 py-2 text-sm text-white">{isRunning ? '暂停' : '开始'}</button>
              <button onClick={resetTimer} className="rounded-full border border-black/10 px-4 py-2 text-sm">重置</button>
            </div>
            <div className="mt-4 rounded-[14px] bg-white/80 p-3">
              <div className="text-sm font-medium">在线用户</div>
              <div className="mt-2 flex -space-x-2">
                {['A', 'B', 'C', 'D'].map((user) => (
                  <div key={user} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#1a1a1a] text-xs text-white">{user}</div>
                ))}
              </div>
              <div className="mt-2 text-sm text-gray-700">4 人在线</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AssistantPage() {
  const [tasks, setTasks] = useLocalStorage<{ id: number; text: string; done: boolean }[]>('kiri-assistant-tasks', [
    { id: 1, text: '复习 8 个新单词', done: false },
    { id: 2, text: '看 1 个影视场景', done: true },
  ])
  const [draft, setDraft] = useState('')

  const addTask = () => {
    if (!draft.trim()) return
    setTasks((current) => [...current, { id: Date.now(), text: draft.trim(), done: false }])
    setDraft('')
  }

  const toggleTask = (id: number) => {
    setTasks((current) => current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
  }

  const deleteTask = (id: number) => {
    setTasks((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: '今日任务完成数', value: `${tasks.filter((item) => item.done).length}/${tasks.length}` },
          { label: '连续打卡天数', value: '12 天' },
          { label: '本周学习时长', value: '4.8 小时' },
        ].map((card) => (
          <div key={card.label} className="rounded-[18px] border border-black/5 bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{card.label}</div>
            <div className="mt-2 text-2xl font-semibold">{card.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[20px] border border-black/5 bg-white p-5 shadow-sm">
        <div className="flex gap-2">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="添加新任务" className="flex-1 rounded-full border border-black/10 px-4 py-2 outline-none" />
          <button onClick={addTask} className="rounded-full bg-black px-4 py-2 text-sm text-white">添加</button>
        </div>

        <div className="mt-4 space-y-2">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between rounded-[16px] bg-[#fafafa] px-4 py-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                <span className={task.done ? 'text-gray-400 line-through' : ''}>{task.text}</span>
              </label>
              <button onClick={() => deleteTask(task.id)} className="text-sm text-red-500">删除</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function WrongbookPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-[20px] border border-black/5 bg-white p-8 text-center shadow-sm">
        <div className="text-4xl">📝</div>
        <h2 className="mt-3 text-2xl font-semibold">错题本空空如也</h2>
        <p className="mt-2 text-gray-600">做错的题会在这里自动收录，后续可以快速重做和专门复习。</p>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center">
      <div className="rounded-[20px] border border-black/5 bg-white p-8 shadow-sm">
        <div className="text-4xl">404</div>
        <h1 className="mt-3 text-2xl font-semibold">页面未找到</h1>
        <NavLink to="/" className="mt-4 inline-flex rounded-full bg-black px-4 py-2 text-sm text-white">返回首页</NavLink>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#fafafa] text-[#1a1a1a]">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/studyroom" element={<StudyroomPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/wrongbook" element={<WrongbookPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
