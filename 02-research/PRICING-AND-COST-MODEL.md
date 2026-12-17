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


## Regulatory research update — GST rate for beauty and physical well-being services

The 56th GST Council recommendations and Government FAQ published in September 2025 state that beauty and physical well-being services falling under group 99972 (including salons, barbers, fitness and yoga examples) move from 18% with ITC to **5% without ITC**, effective 22 September 2025. The official FAQ describes this as the recommended rate and lists the effective date for the services changes.

Primary sources:
- GST Council / PIB FAQ, question 72: https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf
- GST Council press release and service-rate table: https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau_0.pdf
- CBIC services rate schedule: https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html

**Important limitation:** Do not blindly apply 5% to every item labelled “spa”, “skincare” or “beauty”. The owner’s actual service catalogue must be mapped to the applicable SAC/service classification and current notified rate by the spa's CA. The 5% without-ITC treatment also changes input-tax-credit economics; model input GST and pricing margin accordingly. Keep tax rules effective-dated and CA-approved. This is product research, not a tax opinion.

### Required software implications
- Tax rule table must store jurisdiction, SAC/service mapping, rate, ITC eligibility, effective-from/to dates, notification/source, approver and version.
- Invoice lines snapshot the tax rule used at transaction time; never retroactively rewrite historical invoices.
- Promotions, packages, memberships, deposits, refunds and advance receipts need CA-reviewed tax treatment.
- Price/cost model must account for input tax credit restrictions rather than assuming recoverable input GST.
