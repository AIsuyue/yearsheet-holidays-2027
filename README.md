# yearsheet-holidays-2027 · YearSheet 2027 Public Holidays Dataset

[![Open YearSheet 2027](https://img.shields.io/badge/Live_Generator-YearSheet_2027-2563eb?style=for-the-badge)](https://suyuelab.com/yearsheet/?ref=gh_holidays_2027)
[![24x36 Arch D Print Guide](https://img.shields.io/badge/Guide-24x36_Engineering_Print-0f172a?style=for-the-badge)](https://suyuelab.com/24x36-wall-calendar-pdf-engineering-print/?ref=gh_holidays_2027)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](./LICENSE)

Bilingual (English + Simplified Chinese) 2027 statutory/public holiday dataset covering **22 countries/regions**, extracted directly from [YearSheet 2027](https://suyuelab.com/yearsheet/?ref=gh_holidays_2027) — a browser-native `.ics` to print-ready vector wall calendar PDF generator.

![YearSheet 2027 Studio Wall Calendar](https://lab.hisuyue.com/media/ai100/20261215-1b880d1528-yearsheet-2027-studio-wall-cover.png)

## Online Generator

Turn this dataset + your personal Google/Apple Calendar `.ics` into a single-page print-ready PDF (A4 / Letter / Arch D 24×36" / A0 / A1):
**[suyuelab.com/yearsheet](https://suyuelab.com/yearsheet/?ref=gh_holidays_2027)**

<details>
<summary>Vector print detail (Arch D 24×36" at 400% zoom)</summary>

![YearSheet Arch D 400% Vector Zoom](https://suyuelab.com/yearsheet/arch-d-400-zoom.png)

</details>

## Dataset Structure

- `data/2027/all.json` — Combined dataset keyed by ISO 3166-1 alpha-2 country code.
- `data/2027/<cc>.json` — Per-country JSON files (e.g. `us.json`, `gb.json`, `jp.json`).
- `schema.json` — JSON Schema (Draft 2020-12) for both combined and per-country files.

Each holiday entry has three fields:

```json
{
  "date": "2027-01-01",
  "name": "New Year's Day",
  "nameZh": "元旦"
}
```

## 22-Country Coverage (2027)

| Code | Country / Region | 中文名称 | Holidays | File |
| :--- | :--- | :--- | ---: | :--- |
| `US` | United States | 美国 | 11 | [`data/2027/us.json`](data/2027/us.json) |
| `GB` | United Kingdom | 英国 | 8 | [`data/2027/gb.json`](data/2027/gb.json) |
| `CA` | Canada | 加拿大 | 11 | [`data/2027/ca.json`](data/2027/ca.json) |
| `AU` | Australia | 澳大利亚 | 8 | [`data/2027/au.json`](data/2027/au.json) |
| `DE` | Germany | 德国 | 9 | [`data/2027/de.json`](data/2027/de.json) |
| `FR` | France | 法国 | 11 | [`data/2027/fr.json`](data/2027/fr.json) |
| `NL` | Netherlands | 荷兰 | 10 | [`data/2027/nl.json`](data/2027/nl.json) |
| `ES` | Spain | 西班牙 | 10 | [`data/2027/es.json`](data/2027/es.json) |
| `IT` | Italy | 意大利 | 12 | [`data/2027/it.json`](data/2027/it.json) |
| `SE` | Sweden | 瑞典 | 12 | [`data/2027/se.json`](data/2027/se.json) |
| `CH` | Switzerland | 瑞士 | 8 | [`data/2027/ch.json`](data/2027/ch.json) |
| `JP` | Japan | 日本 | 16 | [`data/2027/jp.json`](data/2027/jp.json) |
| `SG` | Singapore | 新加坡 | 12 | [`data/2027/sg.json`](data/2027/sg.json) |
| `CN` | China (Mainland) | 中国大陆 | 15 | [`data/2027/cn.json`](data/2027/cn.json) |
| `HK` | Hong Kong SAR | 中国香港 | 15 | [`data/2027/hk.json`](data/2027/hk.json) |
| `TW` | Taiwan | 中国台湾 | 11 | [`data/2027/tw.json`](data/2027/tw.json) |
| `IN` | India | 印度 | 8 | [`data/2027/in.json`](data/2027/in.json) |
| `BR` | Brazil | 巴西 | 12 | [`data/2027/br.json`](data/2027/br.json) |
| `KR` | South Korea | 韩国 | 11 | [`data/2027/kr.json`](data/2027/kr.json) |
| `NZ` | New Zealand | 新西兰 | 10 | [`data/2027/nz.json`](data/2027/nz.json) |
| `IE` | Ireland | 爱尔兰 | 10 | [`data/2027/ie.json`](data/2027/ie.json) |
| `MX` | Mexico | 墨西哥 | 7 | [`data/2027/mx.json`](data/2027/mx.json) |

## Quick Examples (Zero Dependencies)

Check overlapping holidays between two countries (e.g., for distributed teams):

```bash
python3 examples/python_lookup.py US GB
node examples/node_lookup.mjs US CN
```

## Notes

- Dates follow `YYYY-MM-DD` in local calendar date.
- Observed/substitute holidays are marked with `(Obs.)` / `(Sub.)` where applicable.
- For generating a physical wall calendar PDF with your own `.ics` events overlaid on top of these holidays, use [YearSheet 2027](https://suyuelab.com/yearsheet/?ref=gh_holidays_2027).

## License

[MIT](LICENSE)
