---
applyTo: "contracts/**,schemas/**,tests/data/**,**/*.schema.json"
---
- Use the agreed data contract for column names, types, nullability, keys, allowed values and freshness. Flag missing definitions rather than inventing columns or changing the contract.
- Check synthetic fixtures against the contract, including negative cases (null keys, duplicates, unexpected values, late rows). Distinguish local fixture results from approved non-production Fabric results.
