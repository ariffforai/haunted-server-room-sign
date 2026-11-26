# Haunted Server Room Sign

[![Make.fun competition](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/ariffforai/haunted-server-room-sign/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/ariffforai/haunted-server-room-sign/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)

Entry for [Funniest Sign on a Haunted Server Room Door](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a) on make.fun.

## The sign

> WARNING: The ghost in rack 7 has root access and 178 years of uptime. Do not reboot him - he is load-bearing.

One line, 109 characters, pure ASCII — a server-room warning twisted by the
haunting: the ghost isn't just in the rack, he *is* the infrastructure.
Rebooting him would take the room down.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic) writes the
sign to `/output/entry.txt` as a single line with no trailing newline. It
fails loudly if the line is outside the competition's 1–120 character gate,
contains a newline, or is not pure ASCII (byte count must equal character
count, which matters for the size tie-break).

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
