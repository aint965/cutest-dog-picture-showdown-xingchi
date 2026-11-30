# Cutest Dog Picture Showdown

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/aint965/cutest-dog-picture-showdown-xingchi/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/aint965/cutest-dog-picture-showdown-xingchi/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

Entry for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) competition on make.fun.

## The picture

A tiny golden retriever puppy peeks over the rim of an oversized mug of
steaming hot cocoa, little paws gripping the rim, with a single white
marshmallow balanced on its nose. Big glossy eyes look straight at the camera
against a plain warm cream background — one clear subject, warm dramatic
light, and one small charming twist that makes you smile.

## How it works

`main.ts` (Node 22, built-ins only, no network, no dependencies) reads the
AI-generated picture from `assets/` and writes its bytes verbatim to
`/output/entry.png`. It then reads the output back and verifies that the byte
length matches, the bytes are identical, and the JPEG SOI (`0xFFD8`) and EOI
(`0xFFD9`) markers are present, failing loudly otherwise. It also checks the
gate directly: the written file must not exceed 1,048,576 bytes, and the
pixel dimensions parsed from the JPEG header's SOF marker must be at most
1024 × 1024. The output is fully deterministic: two runs produce
byte-identical files.

## Verified output

- Dimensions: 1024 × 1024 pixels
- Size: 143,718 bytes (under the 1,048,576-byte gate)
- Format: whole JPEG (SOI + EOI markers present)
- Two consecutive runs of `node main.ts` produced byte-identical output.
