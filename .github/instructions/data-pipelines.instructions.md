---
applyTo: "notebooks/**,pipelines/**,transforms/**,sql/**,**/*.ipynb,**/*.sql,**/*.py"
---
- State the grain and business key of every table you create or change. Deduplicate on the agreed key, not a convenient combination of columns.
- Choose the watermark column deliberately (usually load time, not event time) and handle late-arriving and resent rows. Reruns of the same batch must not change results.
- Add or update a reconciliation check against the landed or bronze layer. Do not hide a failure with retries, broad `try`/`except`, filters or weaker assertions.
- Never hard-code credentials, connection strings, workspace IDs or production paths. Read them from approved configuration.
