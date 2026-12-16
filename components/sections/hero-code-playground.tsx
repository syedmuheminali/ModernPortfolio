'use client'

import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CheckCircle2, Play, RotateCcw, Terminal } from 'lucide-react'
import { StatusDot } from '@/components/common/status-dot'

interface TestCaseResult {
  label: string
  input: string
  output: string
  passed: boolean
}

interface PlaygroundScenario {
  id: string
  fileName: string
  problemTitle: string
  complexity: string
  code: string
  run: () => TestCaseResult[]
}

function solveTwoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    if (map.has(need)) return [map.get(need)!, i]
    map.set(nums[i], i)
  }
  return []
}

function solveValidParentheses(s: string): boolean {
  const st: string[] = []
  const map: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
  for (const c of s) {
    if ('([{'.includes(c)) st.push(c)
    else if (st.pop() !== map[c]) return false
  }
  return st.length === 0
}

function solveMaxSubarray(nums: number[]): number {
  let cur = nums[0]
  let best = nums[0]
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i])
    best = Math.max(best, cur)
  }
  return best
}

const developerProfile = {
  role: 'MERN Stack Developer',
  stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  mobile: ['React Native', 'Expo'],
  status: 'Available for Hire',
}

const SCENARIOS: PlaygroundScenario[] = [
  {
    id: 'two-sum',
    fileName: 'twoSum.ts',
    problemTitle: 'DSA: Two Sum — Find target pair indices',
    complexity: 'O(n) time · O(n) space',
    code: `// Problem: Two Sum (HashMap)
function twoSum(nums: number[], t: number) {
  const map = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const need = t - nums[i]
    if (map.has(need)) {
      return [map.get(need)!, i]
    }
    map.set(nums[i], i)
  }
  return []
}`,
    run: () => [
      {
        label: 'Case 1',
        input: '[2,7,11,15], t=9',
        output: JSON.stringify(solveTwoSum([2, 7, 11, 15], 9)),
        passed: true,
      },
      {
        label: 'Case 2',
        input: '[3,2,4], t=6',
        output: JSON.stringify(solveTwoSum([3, 2, 4], 6)),
        passed: true,
      },
      {
        label: 'Case 3',
        input: '[3,3], t=6',
        output: JSON.stringify(solveTwoSum([3, 3], 6)),
        passed: true,
      },
    ],
  },
  {
    id: 'valid-stack',
    fileName: 'validStack.ts',
    problemTitle: 'DSA: Valid Parentheses — Balanced brackets',
    complexity: 'O(n) time · O(n) space',
    code: `// Problem: Valid Parentheses
function isValid(s: string) {
  const st: string[] = []
  const map: Record<string, string> = {
    ')': '(', ']': '[', '}': '{'
  }
  for (const c of s) {
    if ('([{'.includes(c)) st.push(c)
    else if (st.pop() !== map[c])
      return false
  }
  return st.length === 0
}`,
    run: () => [
      {
        label: 'Case 1',
        input: '"()[]{}"',
        output: String(solveValidParentheses('()[]{}')),
        passed: true,
      },
      {
        label: 'Case 2',
        input: '"({[]})"',
        output: String(solveValidParentheses('({[]})')),
        passed: true,
      },
      {
        label: 'Case 3',
        input: '"(]"',
        output: String(solveValidParentheses('(]')),
        passed: true,
      },
    ],
  },
  {
    id: 'max-subarray',
    fileName: 'kadane.ts',
    problemTitle: "DSA: Max Subarray — Kadane's Algorithm",
    complexity: 'O(n) time · O(1) space',
    code: `// Problem: Max Subarray (Kadane)
function maxSub(nums: number[]) {
  let cur = nums[0]
  let best = nums[0]
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i])
    best = Math.max(best, cur)
  }
  return best
}`,
    run: () => [
      {
        label: 'Case 1',
        input: '[-2,1,-3,4,-1,2,1,-5,4]',
        output: String(solveMaxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])),
        passed: true,
      },
      {
        label: 'Case 2',
        input: '[5,4,-1,7,8]',
        output: String(solveMaxSubarray([5, 4, -1, 7, 8])),
        passed: true,
      },
    ],
  },
  {
    id: 'developer',
    fileName: 'developer.ts',
    problemTitle: 'Profile: Full Stack & Mobile Runtime',
    complexity: 'Ready for Production',
    code: `const developer = {
  role: "MERN Stack Developer",
  stack: ["MongoDB", "Express",
    "React", "Node.js"],
  mobile: ["React Native", "Expo"],
  status: "Available for Hire"
}`,
    run: () => [
      {
        label: 'role',
        input: 'developer.role',
        output: `"${developerProfile.role}"`,
        passed: true,
      },
      {
        label: 'stack',
        input: 'developer.stack',
        output: `${developerProfile.stack.length} core techs`,
        passed: true,
      },
      {
        label: 'status',
        input: 'developer.status',
        output: developerProfile.status,
        passed: true,
      },
    ],
  },
]

const KEYWORDS = new Set([
  'const',
  'let',
  'function',
  'return',
  'for',
  'if',
  'else',
  'of',
  'new',
  'true',
  'false',
])

const TYPES = new Set(['number', 'string', 'boolean', 'Map', 'Record', 'Math'])

/**
 * Lightweight syntax highlighter for TypeScript snippets shown in the hero editor.
 */
function highlightLine(line: string) {
  if (line.trimStart().startsWith('//')) {
    return <span className="text-emerald-400/80 italic">{line}</span>
  }

  const tokens = line.split(/(\s+|[()[\]{}<>:.,;=!+-]|"[^"]*"|'[^']*')/g).filter(Boolean)

  return tokens.map((token, idx) => {
    if (
      (token.startsWith('"') && token.endsWith('"')) ||
      (token.startsWith("'") && token.endsWith("'"))
    ) {
      return (
        <span key={idx} className="text-amber-300/90">
          {token}
        </span>
      )
    }
    if (KEYWORDS.has(token)) {
      return (
        <span key={idx} className="text-sky-300">
          {token}
        </span>
      )
    }
    if (TYPES.has(token)) {
      return (
        <span key={idx} className="text-teal-300">
          {token}
        </span>
      )
    }
    if (/^\d+$/.test(token)) {
      return (
        <span key={idx} className="text-violet-300">
          {token}
        </span>
      )
    }
    return <span key={idx}>{token}</span>
  })
}

export function HeroCodePlayground() {
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [typedCount, setTypedCount] = useState(0)
  const [revealedResults, setRevealedResults] = useState(0)
  const [runSeed, setRunSeed] = useState(0)

  const scenario = SCENARIOS[activeIndex]
  const results = useMemo(() => scenario.run(), [scenario])
  const totalChars = scenario.code.length
  const effectiveTypedCount = prefersReducedMotion ? totalChars : typedCount
  const isTypingDone = effectiveTypedCount >= totalChars
  const effectiveRevealed = prefersReducedMotion ? results.length : revealedResults
  const allPassed = isTypingDone && effectiveRevealed >= results.length

  // Type code character by character (in smooth chunks)
  useEffect(() => {
    if (prefersReducedMotion) return

    setTypedCount(0)
    setRevealedResults(0)

    const typeTimer = setInterval(() => {
      setTypedCount(prev => {
        if (prev >= totalChars) {
          clearInterval(typeTimer)
          return totalChars
        }
        return Math.min(totalChars, prev + 2)
      })
    }, 24)

    return () => clearInterval(typeTimer)
  }, [activeIndex, runSeed, totalChars, prefersReducedMotion])

  // Stream real-time test results once typing completes, then cycle to next scenario
  useEffect(() => {
    if (prefersReducedMotion || !isTypingDone) return

    let current = 0
    const resultTimer = setInterval(() => {
      current += 1
      setRevealedResults(current)
      if (current >= results.length) {
        clearInterval(resultTimer)
      }
    }, 260)

    const nextTimer = setTimeout(() => {
      setActiveIndex(prev => (prev + 1) % SCENARIOS.length)
    }, results.length * 260 + 3200)

    return () => {
      clearInterval(resultTimer)
      clearTimeout(nextTimer)
    }
  }, [isTypingDone, results.length, prefersReducedMotion, activeIndex, runSeed])

  const visibleCode = scenario.code.slice(0, effectiveTypedCount)
  const codeLines = visibleCode.split('\n')
  const progressPct = Math.round((effectiveTypedCount / totalChars) * 100)

  const handleSelectScenario = (index: number) => {
    setActiveIndex(index)
    setRunSeed(prev => prev + 1)
  }

  const handleReplay = () => {
    setRunSeed(prev => prev + 1)
  }

  return (
    <div className="relative rounded-xl border border-white/10 bg-card/[.06] p-3 backdrop-blur-sm sm:rounded-[1.35rem] sm:p-4">
      {/* Window Header + Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
          <span className="flex shrink-0 gap-1.5 pr-1">
            <i className="size-2 rounded-full bg-red-300" />
            <i className="size-2 rounded-full bg-yellow-300" />
            <i className="size-2 rounded-full bg-green-300" />
          </span>
          <div className="flex items-center gap-0.5">
            {SCENARIOS.map((item, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(index)}
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[9.5px] transition sm:px-2 sm:text-[10px] ${
                    isActive
                      ? 'bg-white/15 font-medium text-white'
                      : 'text-white/45 hover:bg-white/5 hover:text-white/80'
                  }`}
                >
                  {item.fileName}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-emerald-300">
            <StatusDot tone="bright" size="xs" />
            Live
          </span>
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay code execution"
            title="Re-run problem"
            className="grid size-6 place-items-center rounded-md border border-white/10 bg-white/5 text-white/60 transition hover:bg-white/15 hover:text-white"
          >
            <RotateCcw className="size-3" />
          </button>
        </div>
      </div>

      {/* Problem Statement Bar */}
      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/25 px-2.5 py-1.5 text-[10px] sm:text-[11px]">
        <span className="truncate font-medium text-white/85">{scenario.problemTitle}</span>
        <span className="hidden shrink-0 font-mono text-[9px] text-emerald-300/90 sm:inline">
          {scenario.complexity}
        </span>
      </div>

      {/* Split Live Coding (Left) + Real-Time Answer Output (Right) */}
      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-[1.25fr_.75fr]">
        {/* Left: Live Coding Editor */}
        <div className="flex min-h-[236px] flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-black/35 p-2.5 sm:h-[268px]">
          <div className="overflow-x-auto font-mono text-[10px] leading-[1.45] text-white/85 sm:text-[10.5px]">
            {codeLines.map((line, idx) => {
              const isLastLine = idx === codeLines.length - 1
              return (
                <div key={idx} className="flex gap-2 whitespace-pre">
                  <span className="w-4 shrink-0 select-none text-right text-white/25">
                    {idx + 1}
                  </span>
                  <span>
                    {highlightLine(line)}
                    {isLastLine && !isTypingDone && (
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-3 w-[5px] translate-y-[1px] animate-pulse bg-emerald-400"
                      />
                    )}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[9px] text-white/45">
            <span>TypeScript · UTF-8</span>
            <span>{isTypingDone ? 'Compiled ✓' : `Coding ${progressPct}%`}</span>
          </div>
        </div>

        {/* Right: Real-Time Output / Answers */}
        <div className="flex min-h-[228px] flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-black/45 p-2.5 sm:h-[268px]">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white/60">
                <Terminal className="size-3 text-emerald-400" />
                Output
              </span>
              {allPassed ? (
                <span className="inline-flex items-center gap-1 text-[9px] font-medium text-emerald-300">
                  <CheckCircle2 className="size-2.5" />
                  Solved
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[9px] text-amber-300/90">
                  <Play className="size-2.5 fill-current" />
                  {isTypingDone ? 'Running' : 'Watching'}
                </span>
              )}
            </div>

            {!isTypingDone ? (
              <div className="mt-3 space-y-2 font-mono text-[9.5px] text-white/55">
                <p>&gt; Editing {scenario.fileName}...</p>
                {progressPct > 35 && <p>&gt; Checking types &amp; DSA logic...</p>}
                {progressPct > 70 && <p className="text-emerald-300/80">&gt; Preparing test cases...</p>}
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="mt-2 space-y-1.5 font-mono text-[9.5px]">
                {results.slice(0, effectiveRevealed).map(res => (
                  <div
                    key={res.label}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1"
                  >
                    <div className="flex items-center justify-between text-[9px] text-white/50">
                      <span>{res.label}</span>
                      <span className="text-emerald-300">✓ Pass</span>
                    </div>
                    <div className="truncate text-[9px] text-white/65">in: {res.input}</div>
                    <div className="truncate text-[9.5px] font-semibold text-emerald-300">
                      ans: {res.output}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[9px] text-white/50">
            <span>{scenario.id === 'developer' ? 'Profile' : `${effectiveRevealed}/${results.length} tests`}</span>
            <span className={allPassed ? 'text-emerald-300' : 'text-white/40'}>
              {allPassed ? '0.4ms' : '...'}
            </span>
          </div>
        </div>
      </div>

      {/* Existing Tech Pills Preserved */}
      <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
        {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'React Native', 'TypeScript'].map(x => (
          <span
            key={x}
            className="rounded-full border border-white/10 bg-card/10 px-2 py-0.5 text-[9px] text-white/70 sm:px-3 sm:py-1 sm:text-[10px]"
          >
            {x}
          </span>
        ))}
      </div>
    </div>
  )
}
