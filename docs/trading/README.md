# Trading Domain Reference

Concept definitions for the crypto trading education platform. These documents describe **what concepts mean** for consistent UI copy, lesson content, and chart annotations.

**This is not implementation documentation.** Do not add indicator code, algorithms, or chart library snippets here.

## Topics

| Document | Concepts |
|----------|----------|
| [market-structure.md](./market-structure.md) | Swing points, HH, HL, LH, LL, ranges |
| [liquidity.md](./liquidity.md) | Liquidity, pools, sweeps, inducement |
| [bos-choch.md](./bos-choch.md) | Break of structure, change of character |
| [order-blocks.md](./order-blocks.md) | Order blocks, mitigation |
| [fair-value-gaps.md](./fair-value-gaps.md) | FVG, imbalance, inversion |
| [support-resistance.md](./support-resistance.md) | Horizontal levels, flips |
| [trend-ema.md](./trend-ema.md) | Trend definition, EMA usage |
| [risk-management.md](./risk-management.md) | Risk-reward, position sizing |
| [derivatives.md](./derivatives.md) | Funding rate, open interest |
| [volume-vwap.md](./volume-vwap.md) | Volume, VWAP |

## Terminology rules

1. **Consistent naming** — Use terms as defined here in UI labels and lessons
2. **Bull/bear** — Map to `--chart-up` / `--chart-down` visually
3. **No financial advice** — Content is educational; include disclaimers in product copy
4. **Crypto context** — Examples may use BTC, ETH; concepts apply broadly

## Visual mapping

Chart color tokens (`app/globals.css`):

| Concept overlay | Token |
|-----------------|-------|
| Bullish emphasis | `--chart-up` |
| Bearish emphasis | `--chart-down` |
| FVG zone | `--chart-fvg` |
| Order block zone | `--chart-ob` |
| VWAP | `--chart-vwap` |
| Volume | `--chart-volume` |

See [design-system/components/charts.md](../../design-system/components/charts.md).

## Contributing

When adding or revising definitions:

- Keep prose clear for beginners
- Avoid broker-specific jargon without explanation
- Cross-link related topics
- Do not add code
