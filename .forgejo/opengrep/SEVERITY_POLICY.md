# OpenGrep severity policy

OpenGrep rules use `ERROR` / `WARNING` / `INFO` severities, not CVSS.
The merge gate (`opengrep` job in `.forgejo/workflows/ci.yml`) runs with
`--severity ERROR --error`, so only `ERROR` findings block.

| OpenGrep severity | Internal classification | Merge behavior        |
|-------------------|-------------------------|-----------------------|
| `ERROR`           | High/Critical           | Block                 |
| `WARNING`         | Medium                  | Report, allow         |
| `INFO`            | Low/informational       | Report, allow         |

Rules live in `rules.yml` in this directory and are under the same
change control as the workflows themselves.
Review the severity of any new downloaded/community rule before adding it;
do not trust upstream defaults blindly.
