# Model Cost Comparison and Routing Strategies

## Relative Cost by Model Tier

| Model Tier | Relative Cost | Best Use Cases |
|------------|---------------|----------------|
| Large (Opus-class) | 15x | Architecture decisions, complex debugging, security review |
| Medium (Sonnet-class) | 3x | Daily development, feature implementation, code review |
| Small (Haiku-class) | 1x | Bulk formatting, boilerplate, simple refactoring |

## Routing Strategy: Start Small, Escalate If Needed

1. Try with smallest sufficient model (Haiku)
2. If confidence < threshold, retry with medium model (Sonnet)
3. If still uncertain, escalate to large model (Opus)

## Task-to-Model Mapping

| Task Type | Recommended Tier | Rationale |
|-----------|-----------------|-----------|
| Code formatting | Small | Mechanical task, speed matters |
| Boilerplate generation | Small | Template-based, low complexity |
| Documentation | Small-Medium | Depends on technical depth |
| Feature implementation | Medium | Balanced quality/cost |
| Bug debugging | Medium-Large | Depends on subtlety |
| Architecture design | Large | Deep reasoning required |
| Security analysis | Large | Accuracy critical |
| Code review | Medium | Pattern matching + judgment |

## Cost Optimization Techniques

1. **Context optimization**: Smaller, focused context = fewer tokens = lower cost
2. **Caching**: Reuse expensive system prompts across requests
3. **Batching**: Combine small operations into single requests
4. **Pre-filtering**: Run local validation before sending to AI
5. **Model routing**: Match model capability to task complexity

## Monthly Cost Estimate Template

| Usage Level | IDE Subscription | API Costs | Total/Developer |
|-------------|-----------------|-----------|-----------------|
| Light | $50 | $50-100 | $100-150 |
| Moderate | $200 | $100-300 | $300-500 |
| Heavy | $500-3,000 | $200-500 | $700-3,500 |
