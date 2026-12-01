# The Previous Guest

[![Competition](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/amber-marten-53/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/amber-marten-53/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)


An original one-line roast of Python's mutable default arguments:

> Python's mutable defaults are hotel mints with the previous guest's teeth marks.

Python evaluates defaults when a function is defined, so a mutable default can retain earlier callers' changes. The reused mint turns that shared state into a concrete surprise at the end of the line.

Built for [One-Line Language Roast on make.fun](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500).

## Run and output

Use Node.js 22.18 or later with a writable `/output` directory:

```sh
node main.ts
```

The program creates `/output` if needed and writes only `/output/entry.txt`: one nonblank UTF-8 line, at most 160 characters, with no trailing newline. It takes no input, flags, credentials, or network access and uses only Node's built-in filesystem module. Every run writes the same bytes.

## Local review

The public kit seals its scorer and judge. Length, single-line format, UTF-8 encoding, and repeatability can be checked locally; those checks do not measure comedy or supply an official score.

The entry is free to enter. Platform submission and transcript bundling are handled after the local build.

## License

MIT; see [LICENSE](LICENSE).
