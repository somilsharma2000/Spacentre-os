# Pricing & Cost Model — Research Baseline

## Important distinction
There are two separate pricing questions:
1. Black Scissor Spa's customer-facing service prices — unknown until owner supplies the service menu and local market positioning.
2. The software's infrastructure/provider operating costs — must be estimated from real usage and signed provider terms.

Do not invent either.

## Payment fee example
Razorpay's public pricing page currently lists standard domestic payment gateway pricing at 2% + GST per successful transaction, while special methods and custom arrangements may differ. At the standard illustration, a ₹1,000 payment produces ₹20 gateway fee + ₹3.60 GST on that fee = ₹976.40 before other adjustments. This is not a quote and excludes the spa's output GST, refunds and special terms.

Source: https://razorpay.com/pricing/ and https://razorpay.com/blog/?p=28576

## Cost categories to model
- Web hosting and compute
- PostgreSQL database, storage, IOPS and backups
- Object storage and egress
- Queue/background workers
- Domain, DNS and email
- SMS/WhatsApp/voice minutes and templates
- Payment gateway fees and refunds
- AI tokens, image/video generation and speech
- Social/SEO/reputation tools
- Monitoring, error tracking and security scanning
- Support, maintenance and incident reserve

## Cost formula
Monthly operating cost = fixed subscriptions + usage-based infrastructure + provider messaging/media + AI usage + payment fees + monitoring/security + backup/egress + tax + support/maintenance reserve.

## Owner inputs required for a defensible estimate
- Monthly bookings and average ticket
- Deposit/payment split and payment methods
- Staff count, locations, daily opening hours
- Monthly website sessions and booking conversion
- Number of messages, reminders and voice minutes
- Social channels and expected post volume
- AI conversations, tokens and media-generation volume
- Media storage growth and retention
- Monthly software budget and expected support model

## Pricing strategy for the spa itself
Do not set prices from competitor screenshots alone. Build a service-level comparison using nearby competitors, duration, therapist skill, room cost, consumables, taxes, commissions, utilization, positioning and contribution margin. Owner approves final menu and promotions; AI may recommend but cannot change prices.
