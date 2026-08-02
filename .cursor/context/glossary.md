# Glossary

Trading and engineering terms used across this project.

## Trading terms

| Term | Definition |
|------|------------|
| **Asset** | A tradable instrument (e.g., BTC, ETH, a stock ticker) |
| **Bid / Ask** | Highest buy price / lowest sell price in the order book |
| **Candlestick (OHLCV)** | Bar showing Open, High, Low, Close, Volume for a time period |
| **Drawdown** | Peak-to-trough decline in portfolio value |
| **Entry / Exit** | Opening or closing a position |
| **Leverage** | Borrowed capital magnifying gains and losses |
| **Limit order** | Order executed only at a specified price or better |
| **Liquidity** | Ease of buying/selling without moving price significantly |
| **Long / Short** | Bet price rises / bet price falls |
| **Market order** | Order executed immediately at best available price |
| **Order book** | List of bid and ask orders at various price levels |
| **P&L (Profit & Loss)** | Net gain or loss on a position or portfolio |
| **Position size** | Amount of capital allocated to a trade |
| **Risk/reward ratio** | Potential profit divided by potential loss |
| **Slippage** | Difference between expected and executed price |
| **Spread** | Gap between bid and ask |
| **Stop-loss** | Order to exit when price hits a loss threshold |
| **Take-profit** | Order to exit when a profit target is reached |
| **Timeframe** | Chart interval (1m, 5m, 1h, 1D, etc.) |
| **Volatility** | Degree of price variation over time |
| **Paper trading** | Simulated trading with virtual capital |

## Crypto-specific

| Term | Definition |
|------|------------|
| **CEX / DEX** | Centralized / decentralized exchange |
| **Gas fee** | Transaction cost on a blockchain network |
| **Perpetual (perp)** | Derivative with no expiry; funding rates apply |
| **Funding rate** | Periodic payment between long and short perp holders |
| **Wallet** | Key pair and address for holding/transacting crypto |

## Engineering terms (project-specific)

| Term | Definition |
|------|------------|
| **Feature module** | Self-contained unit under `features/<name>/` |
| **Replay engine** | System that steps through historical market data for education |
| **Simulation** | Client-side model of trading mechanics (no live orders) |
| **Lesson step** | Atomic unit in an interactive lesson flow |
| **Scenario** | Named market condition used in simulations (e.g., "flash crash") |
| **RSC** | React Server Component — default in App Router |
| **Client boundary** | `"use client"` directive separating server/client trees |
| **Store slice** | Focused Zustand store for one feature domain |
| **Prompt library** | Reusable build prompts in `.cursor/prompts/` |
| **Agent** | Specialized AI role defined in `.cursor/agents/` |

## Abbreviations

| Abbr | Meaning |
|------|---------|
| OHLCV | Open, High, Low, Close, Volume |
| R/R | Risk/reward |
| UI | User interface |
| UX | User experience |
