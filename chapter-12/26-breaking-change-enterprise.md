## Breaking Change: BC-2026-02-15

**Service:** payment-service
**Change:** charge.response now includes breakdown object
**Affects:** order-service, checkout-web, mobile-ios, mobile-android

### Timeline
- 02-15: Announced in coordination file
- 02-16: payment-service deployed (backward compatible)
- 02-17: order-service updated (PR #234)
- 02-18: checkout-web updated (PR #891)
- 02-20: mobile-ios submitted to App Store
- 02-27: mobile-android updated (coordinated with 2.4.0 release)
- 03-01: Breaking change enforced (old format deprecated)

### Consumer Acknowledgments
- [x] order-service (@maya) - 02-16
- [x] checkout-web (@james) - 02-16
- [x] mobile-ios (@sarah) - 02-17
- [x] mobile-android (@chen) - 02-19
