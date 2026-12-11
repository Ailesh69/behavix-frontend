# Behavix

Lightweight product analytics for self-serve teams. A single endpoint accepts
events (page visits, button clicks, feature usage, sign-ups); the dashboard
surfaces trends, top pages, top interactions, feature adoption, suspicious
sign-up IPs, and an AI-generated written analysis.

## Users
Founders, solo PMs, and small growth teams running early-stage products. They
want an honest read on what users do without instrumenting a maze of events.

## Surfaces
| Route | Mode | Purpose |
|---|---|---|
| `/` | Persuade | Pitch the product to a visitor, send them to Register. |
| `/login`, `/register` | Operate | Authenticate / create an account + pick plan. |
| `/dashboard` | Operate | Overview: KPIs, event trend, top pages/buttons/features, recent events, suspicious IPs. |
| `/dashboard/insights` | Operate | Trigger a Groq LLaMA 3.3 analysis of the company's data; display it. |
| `/dashboard/settings` | Operate | Company info, API key management, plan, integration snippet. |

## System facts (do not invent beyond these)
- Backend: FastAPI + PostgreSQL + Groq LLaMA 3.3.
- Event ingest: `POST /events` with header `X-API-Key`.
- Free plan: 10,000 events/month, 7-day retention.
- Startup plan: $29/mo, 1M events, 90-day retention, AI insights.
- Enterprise: custom pricing, unlimited events, 1-year retention.
- Built by Ailesh Sharma. MIT licensed. One-maintainer project.
- No customer logos, benchmarks, or user counts exist. Do not invent them.
