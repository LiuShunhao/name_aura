"use client"

import { useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Element } from "@/lib/elements"
import { ELEMENT_TONE } from "@/lib/elements"
import { INDUSTRIES, STYLES } from "@/lib/industries"
import { proposeNames, type Gender, type NameMode, type Proposal, type ProposedName } from "@/lib/naming"

const WX: Record<Element, string> = {
  木: "#1b6b3a",
  火: "#9e3428",
  土: "#8a5a16",
  金: "#5e584f",
  水: "#1a4a70",
}

const SHICHEN: Array<[string, string]> = [
  ["早子", "00:30"],
  ["丑", "02:00"],
  ["寅", "04:00"],
  ["卯", "06:00"],
  ["辰", "08:00"],
  ["巳", "10:00"],
  ["午", "12:00"],
  ["未", "14:00"],
  ["申", "16:00"],
  ["酉", "18:00"],
  ["戌", "20:00"],
  ["亥", "22:00"],
  ["晚子", "23:30"],
]

type FormState = {
  mode: NameMode
  surname: string
  gender: Gender
  date: string
  time: string
  givenLength: 1 | 2
  brandLength: 2 | 3
  styles: string[]
  prefer: string
  avoid: string
  industryId: string
  founderDate: string
  founderTime: string
  strokes: Record<string, string>
}

const INITIAL: FormState = {
  mode: "child",
  surname: "",
  gender: "n",
  date: "",
  time: "",
  givenLength: 2,
  brandLength: 2,
  styles: [],
  prefer: "",
  avoid: "",
  industryId: "tea",
  founderDate: "",
  founderTime: "",
  strokes: {},
}

function parseDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) }
}

function parseTime(value: string): { hour: number; minute: number } | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value)
  if (!match) return null
  return { hour: Number(match[1]), minute: Number(match[2]) }
}

function roleLabel(role: ProposedName["givenChars"][number]["role"]) {
  if (role === "root") return "字根"
  if (role === "wing") return "羽翼"
  return "兼"
}

function transitionName(text: string) {
  return `nm${[...text].map((char) => char.codePointAt(0)!.toString(16)).join("")}`
}

function reveal(update: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!reduce && typeof document.startViewTransition === "function") {
    document.startViewTransition(() => {
      flushSync(update)
    })
    return
  }
  update()
}

export function Studio() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [result, setResult] = useState<Proposal | null>(null)
  const [error, setError] = useState("")
  const [selected, setSelected] = useState<ProposedName | null>(null)
  const [flight, setFlight] = useState<string | null>(null)
  const [copied, setCopied] = useState("")
  const seedRef = useRef(0)
  const requestKey = useRef("")

  function patch(partial: Partial<FormState>) {
    setForm((current) => ({ ...current, ...partial }))
  }

  function toggleStyle(style: string) {
    setForm((current) => ({
      ...current,
      styles: current.styles.includes(style)
        ? current.styles.filter((item) => item !== style)
        : [...current.styles, style],
    }))
  }

  function requestSignature(next: FormState) {
    return JSON.stringify({
      mode: next.mode,
      surname: next.surname.trim(),
      gender: next.gender,
      date: next.date,
      time: next.time,
      givenLength: next.givenLength,
      brandLength: next.brandLength,
      styles: next.styles,
      prefer: next.prefer.trim(),
      avoid: next.avoid.trim(),
      industryId: next.industryId,
      founderDate: next.founderDate,
      founderTime: next.founderTime,
      strokes: next.strokes,
    })
  }

  function submit(next: FormState = form, nextSeed?: number) {
    const signature = requestSignature(next)
    const seedToUse = nextSeed ?? (signature === requestKey.current ? seedRef.current + 1 : 0)
    requestKey.current = signature
    seedRef.current = seedToUse
    const birth = next.mode === "child" ? parseDate(next.date) : parseDate(next.founderDate)
    const clock = parseTime(next.mode === "child" ? next.time : next.founderTime)
    if (next.mode === "child" && !birth) {
      setError("请填写公历生日。预产期也可以填，孩子出生后，请按实际时辰再排一次。")
      setResult(null)
      return
    }
    const strokes: Record<string, number> = {}
    for (const [char, value] of Object.entries(next.strokes)) {
      const count = Number(value)
      if (Number.isFinite(count) && count > 0) strokes[char] = count
    }
    const proposal = proposeNames({
      mode: next.mode,
      surname: next.surname,
      gender: next.gender,
      year: birth?.year,
      month: birth?.month,
      day: birth?.day,
      hour: clock?.hour,
      minute: clock?.minute,
      givenLength: next.mode === "child" ? next.givenLength : next.brandLength,
      styles: next.styles,
      prefer: next.prefer,
      avoid: next.avoid,
      industryId: next.industryId,
      seed: seedToUse,
      strokeOverrides: strokes,
    })
    setError(proposal.error || "")
    setResult(proposal)
    setSelected(null)
    if (!proposal.error) {
      requestAnimationFrame(() => {
        document.getElementById("reading")?.scrollIntoView({ behavior: "smooth", block: "start" })
      })
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
    } catch {
      setCopied("")
    }
  }

  useEffect(() => {
    if (!selected) return
    const node = document.querySelector(".name-dialog")
    if (node instanceof HTMLElement) node.scrollTop = 0
  }, [selected])

  const future = form.date && form.date > new Date().toISOString().slice(0, 10)
  const surnameChars = [...form.surname.trim()].slice(0, 2)
  const ready = Boolean(result && !result.error)

  return (
    <div className="studio flex-1">
      <header className="mast">
        <div className="mast-inner">
          <h1>问名 · 青囊起名</h1>
          <p>周易为骨，营销为翼。先看五行缺什么，再把读音安顿好。</p>
        </div>
      </header>

      <main className="work">
        <form
          className={ready ? "sheet-form" : "sheet-form is-idle"}
          onSubmit={(event) => {
            event.preventDefault()
            submit(form)
          }}
        >
          <div className="form-scroll">
            <Tabs
              value={form.mode}
              onValueChange={(value) => {
                patch({ mode: value as NameMode })
                setResult(null)
                setError("")
              }}
            >
              <TabsList variant="line" className="grid h-11 w-full grid-cols-2 bg-transparent p-0">
                <TabsTrigger value="child">新生儿</TabsTrigger>
                <TabsTrigger value="brand">品牌</TabsTrigger>
              </TabsList>

              <TabsContent value="child" className="mt-3 flex flex-col gap-3">
                <Field label="姓氏" htmlFor="surname">
                  <Input
                    id="surname"
                    value={form.surname}
                    maxLength={2}
                    placeholder="如陈，或欧阳"
                    onChange={(event) => patch({ surname: event.target.value })}
                  />
                </Field>
                <Field label="性别">
                  <div className="choice-row" role="group" aria-label="性别">
                    {(
                      [
                        ["n", "不限"],
                        ["m", "男"],
                        ["f", "女"],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className="choice"
                        aria-pressed={form.gender === value}
                        onClick={() => patch({ gender: value })}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="公历生日" htmlFor="birth-date">
                  <NativeInput
                    id="birth-date"
                    type="date"
                    value={form.date}
                    onChange={(event) => patch({ date: event.target.value })}
                  />
                  {future ? <p className="future">这是预产期。孩子出生后，请按实际时辰再排一次。</p> : null}
                </Field>
                <Field label="出生时间" htmlFor="birth-time">
                  <NativeInput
                    id="birth-time"
                    type="time"
                    value={form.time}
                    onChange={(event) => patch({ time: event.target.value })}
                  />
                  <div className="chip-row" role="group" aria-label="时辰">
                    {SHICHEN.map(([label, value]) => (
                      <button
                        key={label}
                        type="button"
                        className="chip"
                        aria-pressed={form.time === value}
                        onClick={() => patch({ time: value })}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="hint">不知道时辰可以不填。晚子时（23:00 以后），日柱按次日计算。</p>
                </Field>
                <Field label="名字字数">
                  <div className="choice-row two" role="group" aria-label="名字字数">
                    <button type="button" className="choice" aria-pressed={form.givenLength === 2} onClick={() => patch({ givenLength: 2 })}>
                      双名
                    </button>
                    <button type="button" className="choice" aria-pressed={form.givenLength === 1} onClick={() => patch({ givenLength: 1 })}>
                      单名
                    </button>
                  </div>
                </Field>
              </TabsContent>

              <TabsContent value="brand" className="mt-3 flex flex-col gap-3">
                <Field label="行业" htmlFor="industry">
                  <select
                    id="industry"
                    className="select"
                    value={form.industryId}
                    onChange={(event) => patch({ industryId: event.target.value })}
                  >
                    {INDUSTRIES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="品牌字数">
                  <div className="choice-row two" role="group" aria-label="品牌字数">
                    <button type="button" className="choice" aria-pressed={form.brandLength === 2} onClick={() => patch({ brandLength: 2 })}>
                      两字
                    </button>
                    <button type="button" className="choice" aria-pressed={form.brandLength === 3} onClick={() => patch({ brandLength: 3 })}>
                      三字
                    </button>
                  </div>
                </Field>
                <Field label="创始人生辰（可选）" htmlFor="founder-date">
                  <NativeInput id="founder-date" type="date" value={form.founderDate} onChange={(event) => patch({ founderDate: event.target.value })} />
                  <NativeInput id="founder-time" type="time" aria-label="创始人出生时间" value={form.founderTime} onChange={(event) => patch({ founderTime: event.target.value })} />
                  <p className="hint">填写之后，会把行业五行和创始人的喜用放在一起看。</p>
                </Field>
              </TabsContent>
            </Tabs>

            <div className="mt-3 flex flex-col gap-3 pb-3">
              <Field label="风格（可多选）">
                <div className="chip-row" role="group" aria-label="风格">
                  {STYLES.map((style) => (
                    <button
                      key={style}
                      type="button"
                      className="chip"
                      aria-pressed={form.styles.includes(style)}
                      onClick={() => toggleStyle(style)}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </Field>
              <div className="split">
                <Field label="希望用到的字" htmlFor="prefer">
                  <Input id="prefer" value={form.prefer} maxLength={2} placeholder="可不填" onChange={(event) => patch({ prefer: event.target.value })} />
                </Field>
                <Field label="避开的字" htmlFor="avoid">
                  <Input id="avoid" value={form.avoid} maxLength={4} placeholder="可不填" onChange={(event) => patch({ avoid: event.target.value })} />
                </Field>
              </div>
            </div>
          </div>

          <div className="form-actions">
            {error.includes("笔画") ? (
              <Field label="请补上康熙笔画">
                <div className="stroke-grid">
                  {surnameChars.map((char) => (
                    <label key={char}>
                      <span>{char}</span>
                      <Input
                        inputMode="numeric"
                        aria-label={`${char}的康熙笔画`}
                        placeholder="笔画"
                        value={form.strokes[char] || ""}
                        onChange={(event) =>
                          patch({ strokes: { ...form.strokes, [char]: event.target.value.replace(/[^\d]/g, "") } })
                        }
                      />
                    </label>
                  ))}
                </div>
              </Field>
            ) : null}
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            <div className="actions">
              <Button type="submit" className="h-11">
                起名
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-10"
                onClick={() => {
                  if (form.mode === "brand") {
                    const next = { ...form, industryId: "tea", styles: ["清雅"], brandLength: 2 as const }
                    setForm(next)
                    submit(next, 0)
                    return
                  }
                  const next = {
                    ...form,
                    mode: "child" as const,
                    surname: "陈",
                    gender: "f" as const,
                    date: "2019-06-18",
                    time: "09:30",
                    styles: ["清雅"],
                    givenLength: 2 as const,
                  }
                  setForm(next)
                  submit(next, 0)
                }}
              >
                填入一组示例
              </Button>
            </div>
          </div>
        </form>

        <section id="reading" className={ready ? "sheet-read" : "reading-empty"} aria-live="polite">
          {ready && result ? (
            <>
              <Reading key={result.names.map((name) => name.text).join("|")} result={result} />
              <div className="read-head">
                <h2>八个推荐名字</h2>
                <Button type="button" variant="outline" className="h-10 shrink-0" onClick={() => submit(form, seedRef.current + 1)}>
                  再取一批
                </Button>
              </div>
              {result.notes.length ? (
                <ul className="notes">
                  {result.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              ) : null}
              <ul className="name-board">
                {result.names.map((name) => (
                  <li key={name.text}>
                    <NameRow
                      name={name}
                      flying={flight === name.text && selected?.text !== name.text}
                      onOpen={() => {
                        flushSync(() => setFlight(name.text))
                        reveal(() => {
                          setSelected(name)
                          setFlight(null)
                        })
                      }}
                    />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState />
          )}
        </section>
      </main>

      <section className="method-wrap" aria-labelledby="method-title">
        <h2 id="method-title" className="sr-only">
          计算口径
        </h2>
        <div className="method">
          {[
            ["五行补缺", "先排八字，分清身旺还是身弱，再定喜用。所缺的五行，只有属于喜用才补；忌神不硬补。"],
            ["生肖冲合", "生肖按春节确定，年柱按立春确定。与生肖相冲的字根一律避开，相合的偏旁会加分。"],
            ["五格与大凶", "笔画按康熙字典的部首还原。人格、地格、总格若是三十四、四十四、五十四或六十四画，不予选用。"],
            ["音韵与羽翼", "平仄错开，声母不要相重。双名里，一个字承德行，一个字取气象。能对上原文的字，会标出典籍出处。"],
          ].map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className="colophon">
          这是一套可以讲清楚的文化计算：八字按节气排列，晚子时日柱进入下一日；五格超过八十一，就减八十再查。它用来取舍名字，不是断命，也不能代替商标检索。用手机打开后，可以把本页加到主屏幕，以后从图标进入。
        </p>
      </section>

      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (open || !selected) return
          const text = selected.text
          reveal(() => {
            setSelected(null)
            setFlight(text)
          })
          window.setTimeout(() => setFlight(null), 560)
        }}
      >
        <DialogContent
          className="name-dialog max-h-[88vh] overflow-y-auto sm:max-w-2xl"
          initialFocus={() => document.querySelector<HTMLElement>(".name-lockup")}
        >
          {selected ? (
            <NameDetail
              name={selected}
              copied={copied === selected.text}
              onCopy={() => copy(selected.text)}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function NativeInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="native" />
}

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="field">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  )
}

function EmptyState() {
  return (
    <div>
      <h2>填上生辰或行业，再从五行所缺之处起名。</h2>
      <p>
        给新生儿起名时，会先列出四柱、五行强弱和喜用，再给出避开大凶笔画的名字。给品牌起名时，会按行业的语气来取，也可以加上创始人的八字。点开一个名字，就能看到每个字的意思，以及能对上原文的典籍出处。
      </p>
    </div>
  )
}

function Reading({ result }: { result: Proposal }) {
  const chart = result.chart
  const max = chart ? Math.max(...Object.values(chart.scores), 1) : 1
  return (
    <div>
      {chart ? (
        <>
          <div className="pillars">
            {chart.pillars.map((pillar) => (
              <div key={pillar.label} className="pillar">
                <p className="pillar-label">{pillar.label}柱</p>
                <p className="pillar-gan">
                  {pillar.gan}
                  {pillar.zhi}
                </p>
                <p className="pillar-wx" style={{ color: WX[pillar.ganElement] }}>
                  {pillar.ganElement}
                  {pillar.zhiElement}
                </p>
              </div>
            ))}
            {chart.pillars.length < 4 ? (
              <div className="pillar is-open">
                <p className="pillar-label">时柱</p>
                <p className="pillar-gan pillar-open">未定</p>
                <p className="pillar-wx">时辰未定</p>
              </div>
            ) : null}
          </div>
          <p className="summary">{chart.summary}</p>
          <p className="animal">{chart.animalNote}</p>
          <div className="meters">
            {(Object.keys(chart.scores) as Element[]).map((element) => (
              <ScoreMark
                key={element}
                element={element}
                value={chart.scores[element]}
                max={max}
                favored={result.yong.includes(element)}
              />
            ))}
          </div>
        </>
      ) : (
        <div>
          <p className="industry-name">{result.industry?.name}</p>
          <p className="summary">{result.industry?.promise}</p>
        </div>
      )}
      <ul className="marks">
        {result.yong.map((element) => (
          <li key={`yong-${element}`}>
            <i className="swatch" style={{ background: WX[element] }} aria-hidden="true" />
            喜用{element}
          </li>
        ))}
        {result.ji.map((element) => (
          <li key={`ji-${element}`}>忌神{element}</li>
        ))}
      </ul>
    </div>
  )
}

function ScoreMark({
  element,
  value,
  max,
  favored,
}: {
  element: Element
  value: number
  max: number
  favored: boolean
}) {
  const height = Math.max(18, (value / max) * 100)
  return (
    <div
      className="meter"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={Math.round(max * 10) / 10}
      aria-valuenow={Math.round(value * 10) / 10}
      aria-valuetext={`${element} ${value.toFixed(1)}${favored ? "，喜用" : ""}`}
      aria-label={element}
    >
      <span className="meter-well" aria-hidden="true">
        <span
          className={favored ? "meter-fill is-doubled" : "meter-fill"}
          style={{ height: `${height}%`, background: WX[element] }}
        />
      </span>
      <span className="meter-name" style={{ color: WX[element] }}>
        {element}
      </span>
      <span className="meter-value">{value.toFixed(1)}</span>
    </div>
  )
}

function splitName(name: ProposedName) {
  const given = name.givenChars.map((glyph) => glyph.c)
  const chars = [...name.text]
  const tail = chars.slice(-given.length).join("")
  if (tail !== given.join("")) return { surname: "", glyphs: name.givenChars }
  return { surname: chars.slice(0, chars.length - given.length).join(""), glyphs: name.givenChars }
}

function NameRow({
  name,
  flying,
  onOpen,
}: {
  name: ProposedName
  flying: boolean
  onOpen: () => void
}) {
  const { surname, glyphs } = splitName(name)
  const cited = name.givenChars.filter((glyph) => glyph.cite)
  return (
    <button type="button" className="name-row" onClick={onOpen}>
      <span className="lockup" style={{ viewTransitionName: flying ? transitionName(name.text) : "none" }}>
        {surname ? <span className="surname">{surname}</span> : null}
        <span className="pair">
          {glyphs.map((glyph) => (
            <span key={glyph.c} className="glyph">
              <b>{glyph.c}</b>
              {glyphs.length > 1 ? <i className="role">{roleLabel(glyph.role)}</i> : null}
            </span>
          ))}
        </span>
      </span>
      <span className="total">总分 {name.scores.total}</span>
      <span className="name-meta">{name.pinyin}</span>
      <p className="narrative">{name.narrative}</p>
      {cited.length ? (
        <p className="cite">
          {cited.map((glyph) => `${glyph.c}，${glyph.cite}`).join("；")}
        </p>
      ) : null}
    </button>
  )
}

function NameDetail({ name, copied, onCopy }: { name: ProposedName; copied: boolean; onCopy: () => void }) {
  const cols = name.givenChars.length >= 3 ? "cols-3" : name.givenChars.length === 2 ? "cols-2" : "cols-1"
  return (
    <>
      <DialogHeader>
        <DialogTitle className="name-lockup" style={{ viewTransitionName: transitionName(name.text) }}>
          {name.text}
        </DialogTitle>
        <DialogDescription>{name.pinyin}</DialogDescription>
      </DialogHeader>
      <p className="lead">{name.narrative}</p>
      {name.slogan ? <p className="slogan">{name.slogan}</p> : null}
      {name.positioning ? <p className="quiet">{name.positioning}</p> : null}
      <div className="score-block">
        {(
          [
            ["五行", name.scores.element, name.elementNote],
            ["五格", name.scores.wuge, name.wuge.sancai.flow],
            ["音韵", name.scores.sound, name.soundNote],
            ["羽翼", name.scores.wing, name.wingNote],
            ["心理", name.scores.mind, name.mindNote],
          ] as const
        ).map(([label, score, note]) => (
          <div key={label}>
            <div className="score-line">
              <span>{label}</span>
              <span>{score}</span>
            </div>
            <div className="track" aria-hidden="true">
              <span style={{ width: `${score}%` }} />
            </div>
            <p className="score-note">{note}</p>
          </div>
        ))}
      </div>
      <p className="zodiac">{name.zodiacNote}</p>
      <div className={`glyph-pair ${cols}`}>
        {name.givenChars.map((glyph) => (
          <article key={glyph.c} className="glyph-card">
            <header>
              <b>{glyph.c}</b>
              <span style={{ color: WX[glyph.wx] }}>
                {glyph.wx} · {glyph.kx}画
              </span>
            </header>
            <p>{glyph.sense}</p>
            {glyph.cite ? <p className="source">{glyph.cite}</p> : null}
            <p className="glyph-meta">
              {glyph.role === "root" ? "字根" : glyph.role === "wing" ? "羽翼" : "兼作字根与羽翼"} · {glyph.struct} · {ELEMENT_TONE[glyph.wx]}
            </p>
          </article>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="wuge">
          <thead>
            <tr>
              <th>格</th>
              <th>画</th>
              <th>数理</th>
              <th>象意</th>
            </tr>
          </thead>
          <tbody>
            {name.wuge.readings.map((item) => (
              <tr key={item.key}>
                <td>{item.label}</td>
                <td>{item.strokes}</td>
                <td>
                  {item.index}
                  {item.level}
                </td>
                <td>{item.gloss}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button type="button" className="h-11" onClick={onCopy}>
        {copied ? "已复制" : "复制这个名字"}
      </Button>
    </>
  )
}
