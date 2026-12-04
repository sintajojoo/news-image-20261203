# news-image-20261203

[![Bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/sintajojoo/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![Reward](https://make.fun/badge/news-image-20261203/sintajojoo/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Koran satu halaman "THE WORLD TODAY" untuk Kamis, 3 Desember 2026: 37 cerita dari 7 region, 13 ilustrasi featured, peta dunia dengan pin bernomor, strip UTC berisi 7 entri, strip NUMBERS berisi 6 angka, serta kotak DATE CHECK dan sistem tag verifikasi lima level yang menandai seberapa kuat setiap berita terkonfirmasi. Halaman ini disusun setelah hari UTC 3 Desember berakhir, lalu direvisi pada malam harinya: 11 cerita yang ternyata bertanggal salah dipindahkan ke DATE CHECK, 9 cerita baru tanggal 3 Desember ditambahkan, dan temuan soal Meta DSA naik menjadi cerita featured.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` hanya memakai pustaka standar Node 22, tanpa jaringan, dan menulis `entry.png` apa adanya ke `$MAKEFUN_OUTPUT_DIR/entry.png`.
