'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  Bell,
  Bot,
  ChevronDown,
  Download,
  Gauge,
  Maximize2,
  MessageSquare,
  PencilRuler,
  Play,
  Plus,
  Ruler,
  Search,
  Settings,
  Share2,
  Sparkles,
  User,
  Wallet
} from 'lucide-react'
import { TradingViewChart } from '@/components/charts/tradingview-chart'
import { StartBotModal } from '@/components/modals/start-bot-modal'
import { Button } from '@/components/ui/button'
import {
  terminalTicker,
  terminalNavItems,
  timeframes,
  walletBalances
} from '@/lib/mock/dashboard-terminal'

const sideTools = [Plus, Search, PencilRuler, Ruler, Gauge]

export function DashboardTerminal() {
  const [startBotModalOpen, setStartBotModalOpen] = useState(false)
  const totalUsd = walletBalances.reduce((sum, item) => sum + Number(item.usd.replaceAll(',', '')), 0)

  return (
    <div className="min-h-screen bg-[#0b0d17] text-[#d4d8ef]">
      <header className="border-b border-[#262a44] bg-[#17182a]">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between gap-4 px-3 lg:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link className="text-lg font-semibold tracking-tight text-white" href="/dashboard">
              Crypto Trading Bot
            </Link>
            <span className="rounded-full bg-fuchsia-500/20 px-2 py-0.5 text-xs font-semibold text-fuchsia-300">Demo Mode</span>
            <nav className="ml-2 hidden items-center gap-4 text-sm text-[#a7accc] md:flex">
              {terminalNavItems.map((item) => (
                <button className="transition-colors hover:text-white" key={item} type="button">
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Button className="h-9 rounded-lg border border-[#3f4469] bg-[#232742] px-3 text-[#d4d8ef] hover:bg-[#2a2e4f]" size="sm" type="button">
              <Sparkles className="mr-1.5 h-4 w-4 text-fuchsia-300" />
              AI
            </Button>
            <Button
              className="h-9 rounded-lg bg-[#ff9e2f] px-3 text-[#1f1405] hover:bg-[#ffb55e]"
              onClick={() => setStartBotModalOpen(true)}
              size="sm"
              type="button"
            >
              <Play className="mr-1.5 h-4 w-4 fill-current" />
              Start Bot
            </Button>
            <Button aria-label="Notifications" className="h-9 w-9 rounded-lg border border-[#34385c] bg-[#1c2039] text-[#c5cae8] hover:bg-[#282d4c]" size="icon" type="button">
              <Bell className="h-4 w-4" />
            </Button>
            <Button aria-label="Download reports" className="h-9 w-9 rounded-lg border border-[#34385c] bg-[#1c2039] text-[#c5cae8] hover:bg-[#282d4c]" size="icon" type="button">
              <Download className="h-4 w-4" />
            </Button>
            <Button aria-label="Profile" className="h-9 w-9 rounded-lg border border-[#34385c] bg-[#1c2039] text-[#c5cae8] hover:bg-[#282d4c]" size="icon" type="button">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-3 pb-4 pt-3 lg:px-4">
        <div className="grid gap-3 xl:grid-cols-[1fr_370px]">
          <section className="space-y-3">
            <article className="overflow-hidden rounded-xl border border-[#2a2f4d] bg-[#191a2f] shadow-[0_20px_45px_-20px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between border-b border-[#2a2f4d] bg-[#242640] px-3 py-2">
                <div className="flex min-w-0 items-center gap-2 text-sm">
                  <Button className="h-8 rounded-md border border-[#3c4265] bg-[#20243b] px-2 text-xs text-[#c6cced] hover:bg-[#2a2f4f]" size="sm" type="button">
                    1h
                  </Button>
                  <Button className="h-8 rounded-md border border-[#3c4265] bg-[#20243b] px-2 text-xs text-[#c6cced] hover:bg-[#2a2f4f]" size="sm" type="button">
                    Indicators
                  </Button>
                  <span className="rounded-md border border-[#3c4265] bg-[#20243b] px-2 py-1 text-xs text-[#bcc2e2]">BTC / USDT</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button aria-label="More settings" className="h-8 w-8 rounded-md border border-[#3c4265] bg-[#20243b] text-[#c6cced] hover:bg-[#2a2f4f]" size="icon" type="button">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button aria-label="Fullscreen chart" className="h-8 w-8 rounded-md border border-[#3c4265] bg-[#20243b] text-[#c6cced] hover:bg-[#2a2f4f]" size="icon" type="button">
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

                <div className="grid grid-cols-[46px_1fr]">
                <aside className="flex flex-col items-center gap-2 border-r border-[#2a2f4d] bg-[#1f223b] px-1 py-2">
                  {sideTools.map((Icon, index) => (
                    <Button
                      aria-label={`Tool ${index + 1}`}
                      className="h-9 w-9 rounded-md bg-transparent text-[#9097be] hover:bg-[#2d3253] hover:text-white"
                      key={index}
                      size="icon"
                      type="button"
                      variant="ghost"
                    >
                      <Icon className="h-4 w-4" />
                    </Button>
                  ))}
                </aside>

                <div className="px-2 pb-2 pt-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono text-[#24cdc9]">O {terminalTicker.open}</span>
                    <span className="font-mono text-[#24cdc9]">H {terminalTicker.high}</span>
                    <span className="font-mono text-[#24cdc9]">L {terminalTicker.low}</span>
                    <span className="font-mono text-[#24cdc9]">C {terminalTicker.close}</span>
                    <span className="font-mono text-[#24cdc9]">
                      {terminalTicker.change} ({terminalTicker.changePct})
                    </span>
                    <span className="font-mono text-[#a4abd2]">Volume {terminalTicker.volume}</span>
                  </div>
                  <TradingViewChart height={445} interval="60" locale="en" symbol="BINANCE:BTCUSDT" theme="dark" />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2a2f4d] bg-[#22243b] px-3 py-2">
                <div className="flex items-center gap-1">
                  {timeframes.map((frame) => (
                    <button
                      className="rounded-md px-2 py-1 text-xs text-[#b5bbdf] transition-colors hover:bg-[#30355a] hover:text-white"
                      key={frame}
                      type="button"
                    >
                      {frame}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs text-[#aab0d1]">
                  <span>08:53:36 (UTC+7)</span>
                  <span className="text-[#5f678f]">|</span>
                  <span>log</span>
                  <span className="text-[#6f86ff]">auto</span>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-xl border border-[#2a2f4d] bg-[#191a2f]">
              <div className="flex items-center justify-between border-b border-[#2a2f4d] bg-[#242640] px-3 py-3">
                <div className="flex items-center gap-2">
                  <button className="rounded-lg bg-[#33395d] px-3 py-1.5 text-sm font-medium text-white" type="button">
                    Active bots
                  </button>
                  <button className="rounded-lg px-3 py-1.5 text-sm text-[#9ca3c8] hover:bg-[#2f3456] hover:text-white" type="button">
                    History
                  </button>
                  <button className="rounded-lg px-3 py-1.5 text-sm text-[#9ca3c8] hover:bg-[#2f3456] hover:text-white" type="button">
                    Spot
                  </button>
                  <button className="rounded-lg px-3 py-1.5 text-sm text-fuchsia-300 hover:bg-[#2f3456]" type="button">
                    AI
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <Button className="h-8 rounded-md border border-[#3b4164] bg-[#1f233d] text-[#c7cdee] hover:bg-[#2a2f4f]" size="sm" type="button">
                    <Share2 className="mr-1.5 h-4 w-4" />
                    Share
                  </Button>
                  <Button aria-label="Bot panel settings" className="h-8 w-8 rounded-md border border-[#3b4164] bg-[#1f233d] text-[#c7cdee] hover:bg-[#2a2f4f]" size="icon" type="button">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex h-[300px] flex-col items-center justify-center gap-4 text-center">
                <div className="rounded-xl border border-[#3a4164] p-4 text-[#9da4cb]">
                  <Bot className="h-9 w-9" />
                </div>
                <p className="text-sm text-[#acb2d4]">You don&apos;t have active bots</p>
                <Button
                  className="h-11 rounded-xl bg-[#1b7dfc] px-8 text-white hover:bg-[#3490ff]"
                  onClick={() => setStartBotModalOpen(true)}
                  type="button"
                >
                  Start new bot
                </Button>
              </div>
            </article>
          </section>

          <aside className="rounded-xl border border-[#2a2f4d] bg-[#191a2f]">
            <div className="border-b border-[#2a2f4d] p-3">
              <div className="grid grid-cols-2 rounded-xl border border-[#353a5b] bg-[#21243d] p-1">
                <button className="rounded-lg px-3 py-2 text-sm text-[#9ca2c9] hover:text-white" type="button">
                  Strategies
                </button>
                <button className="rounded-lg bg-[#34395a] px-3 py-2 text-sm font-medium text-white" type="button">
                  Balance
                </button>
              </div>
            </div>

            <div className="p-3">
              <div className="grid grid-cols-[1.1fr_0.8fr_1fr] gap-2 border-b border-[#2d3350] pb-2 text-xs text-[#8f97bf]">
                <span className="inline-flex items-center">
                  Asset <ChevronDown className="ml-1 h-3 w-3" />
                </span>
                <span className="inline-flex items-center">
                  Reserved <ChevronDown className="ml-1 h-3 w-3" />
                </span>
                <span className="inline-flex items-center justify-end">
                  Available <ChevronDown className="ml-1 h-3 w-3" />
                </span>
              </div>

              <div className="space-y-3 pt-3">
                {walletBalances.map((item) => (
                  <div className="grid grid-cols-[1.1fr_0.8fr_1fr] items-center gap-2 text-sm" key={item.asset}>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#2d3250] text-xs font-semibold text-white">
                        {item.asset.slice(0, 1)}
                      </span>
                      <div>
                        <p className="font-medium text-[#e2e6ff]">{item.asset}</p>
                        <p className="text-xs text-[#8f97bf]">{item.label}</p>
                      </div>
                    </div>
                    <p className="font-mono text-[#bbc3e8]">{item.reserved}</p>
                    <div className="text-right">
                      <p className="font-mono text-[#e2e6ff]">{item.available}</p>
                      <p className="text-xs text-[#8f97bf]">{item.usd} USD</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-[1.1fr_0.8fr_1fr] border-t border-[#2d3350] pt-3 text-sm">
                <p className="font-semibold text-[#c7ceef]">Total</p>
                <p className="font-mono text-[#d8defa]">0.00 USD</p>
                <p className="text-right font-mono text-[#f3f6ff]">{totalUsd.toLocaleString()} USD</p>
              </div>
            </div>

            <div className="mt-2 border-t border-[#2a2f4d] px-3 py-3">
              <div className="flex items-center justify-between rounded-lg border border-[#353b5d] bg-[#21243d] px-3 py-2 text-xs text-[#9ea5cc]">
                <span className="inline-flex items-center gap-1">
                  <Wallet className="h-3.5 w-3.5" />
                  Paper portfolio
                </span>
                <span className="inline-flex items-center gap-1 text-[#70d7cb]">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Healthy
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <StartBotModal onClose={() => setStartBotModalOpen(false)} open={startBotModalOpen} />
    </div>
  )
}
