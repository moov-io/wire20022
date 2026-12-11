window.BENCHMARK_DATA = {
  "lastUpdate": 1796950831381,
  "repoUrl": "https://github.com/moov-io/wire20022",
  "entries": {
    "moov-io/wire20022": [
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789411540325,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 75566,
            "unit": "ns/op\t   72200 B/op\t     842 allocs/op",
            "extra": "13948 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 75566,
            "unit": "ns/op",
            "extra": "13948 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72200,
            "unit": "B/op",
            "extra": "13948 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "13948 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 84677,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "13654 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 84677,
            "unit": "ns/op",
            "extra": "13654 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "13654 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "13654 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 473893,
            "unit": "ns/op\t  467238 B/op\t    5580 allocs/op",
            "extra": "2271 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 473893,
            "unit": "ns/op",
            "extra": "2271 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467238,
            "unit": "B/op",
            "extra": "2271 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5580,
            "unit": "allocs/op",
            "extra": "2271 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1445631,
            "unit": "ns/op\t 1423936 B/op\t   17565 allocs/op",
            "extra": "799 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1445631,
            "unit": "ns/op",
            "extra": "799 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423936,
            "unit": "B/op",
            "extra": "799 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "799 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2298,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "487891 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2298,
            "unit": "ns/op",
            "extra": "487891 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "487891 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "487891 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 402341,
            "unit": "ns/op\t  363145 B/op\t    4626 allocs/op",
            "extra": "2912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 402341,
            "unit": "ns/op",
            "extra": "2912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363145,
            "unit": "B/op",
            "extra": "2912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2912 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3767,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "322882 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3767,
            "unit": "ns/op",
            "extra": "322882 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "322882 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "322882 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 752855,
            "unit": "ns/op\t  690739 B/op\t    8636 allocs/op",
            "extra": "1598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 752855,
            "unit": "ns/op",
            "extra": "1598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690739,
            "unit": "B/op",
            "extra": "1598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1598 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 176090,
            "unit": "ns/op\t  150967 B/op\t    1864 allocs/op",
            "extra": "7298 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 176090,
            "unit": "ns/op",
            "extra": "7298 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 150967,
            "unit": "B/op",
            "extra": "7298 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1864,
            "unit": "allocs/op",
            "extra": "7298 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 410230,
            "unit": "ns/op\t  367477 B/op\t    4713 allocs/op",
            "extra": "2817 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 410230,
            "unit": "ns/op",
            "extra": "2817 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367477,
            "unit": "B/op",
            "extra": "2817 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2817 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 435634,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "2667 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 435634,
            "unit": "ns/op",
            "extra": "2667 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "2667 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2667 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 820884,
            "unit": "ns/op\t  780081 B/op\t    9776 allocs/op",
            "extra": "1441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 820884,
            "unit": "ns/op",
            "extra": "1441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780081,
            "unit": "B/op",
            "extra": "1441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1441 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789477447042,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 56632,
            "unit": "ns/op\t   72413 B/op\t     842 allocs/op",
            "extra": "20652 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 56632,
            "unit": "ns/op",
            "extra": "20652 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72413,
            "unit": "B/op",
            "extra": "20652 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "20652 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 63835,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "18822 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 63835,
            "unit": "ns/op",
            "extra": "18822 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "18822 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "18822 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 370984,
            "unit": "ns/op\t  469415 B/op\t    5608 allocs/op",
            "extra": "3249 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 370984,
            "unit": "ns/op",
            "extra": "3249 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 469415,
            "unit": "B/op",
            "extra": "3249 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5608,
            "unit": "allocs/op",
            "extra": "3249 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1128888,
            "unit": "ns/op\t 1423955 B/op\t   17565 allocs/op",
            "extra": "1047 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1128888,
            "unit": "ns/op",
            "extra": "1047 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423955,
            "unit": "B/op",
            "extra": "1047 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1047 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1759,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "668275 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1759,
            "unit": "ns/op",
            "extra": "668275 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "668275 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "668275 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 307155,
            "unit": "ns/op\t  363146 B/op\t    4626 allocs/op",
            "extra": "3811 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 307155,
            "unit": "ns/op",
            "extra": "3811 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363146,
            "unit": "B/op",
            "extra": "3811 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "3811 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2988,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "389994 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2988,
            "unit": "ns/op",
            "extra": "389994 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "389994 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "389994 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 566505,
            "unit": "ns/op\t  690749 B/op\t    8636 allocs/op",
            "extra": "2114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 566505,
            "unit": "ns/op",
            "extra": "2114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690749,
            "unit": "B/op",
            "extra": "2114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2114 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 124115,
            "unit": "ns/op\t  154436 B/op\t    1908 allocs/op",
            "extra": "9632 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 124115,
            "unit": "ns/op",
            "extra": "9632 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 154436,
            "unit": "B/op",
            "extra": "9632 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1908,
            "unit": "allocs/op",
            "extra": "9632 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 312409,
            "unit": "ns/op\t  367481 B/op\t    4713 allocs/op",
            "extra": "3657 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 312409,
            "unit": "ns/op",
            "extra": "3657 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367481,
            "unit": "B/op",
            "extra": "3657 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "3657 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 334374,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "3445 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 334374,
            "unit": "ns/op",
            "extra": "3445 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "3445 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3445 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 665176,
            "unit": "ns/op\t  780069 B/op\t    9776 allocs/op",
            "extra": "1864 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 665176,
            "unit": "ns/op",
            "extra": "1864 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780069,
            "unit": "B/op",
            "extra": "1864 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1864 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789563684065,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 75857,
            "unit": "ns/op\t   72330 B/op\t     842 allocs/op",
            "extra": "15723 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 75857,
            "unit": "ns/op",
            "extra": "15723 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72330,
            "unit": "B/op",
            "extra": "15723 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15723 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 83286,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "14348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 83286,
            "unit": "ns/op",
            "extra": "14348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "14348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14348 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 464944,
            "unit": "ns/op\t  460897 B/op\t    5506 allocs/op",
            "extra": "2714 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 464944,
            "unit": "ns/op",
            "extra": "2714 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 460897,
            "unit": "B/op",
            "extra": "2714 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5506,
            "unit": "allocs/op",
            "extra": "2714 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1455242,
            "unit": "ns/op\t 1423968 B/op\t   17565 allocs/op",
            "extra": "762 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1455242,
            "unit": "ns/op",
            "extra": "762 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423968,
            "unit": "B/op",
            "extra": "762 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "762 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2381,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "528789 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2381,
            "unit": "ns/op",
            "extra": "528789 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "528789 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "528789 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 396707,
            "unit": "ns/op\t  363142 B/op\t    4626 allocs/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 396707,
            "unit": "ns/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363142,
            "unit": "B/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3787,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "307534 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3787,
            "unit": "ns/op",
            "extra": "307534 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "307534 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "307534 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 743448,
            "unit": "ns/op\t  690733 B/op\t    8636 allocs/op",
            "extra": "1556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 743448,
            "unit": "ns/op",
            "extra": "1556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690733,
            "unit": "B/op",
            "extra": "1556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1556 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 163984,
            "unit": "ns/op\t  152132 B/op\t    1878 allocs/op",
            "extra": "6570 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 163984,
            "unit": "ns/op",
            "extra": "6570 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 152132,
            "unit": "B/op",
            "extra": "6570 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1878,
            "unit": "allocs/op",
            "extra": "6570 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 407033,
            "unit": "ns/op\t  367477 B/op\t    4713 allocs/op",
            "extra": "2794 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 407033,
            "unit": "ns/op",
            "extra": "2794 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367477,
            "unit": "B/op",
            "extra": "2794 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2794 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 433858,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "2664 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 433858,
            "unit": "ns/op",
            "extra": "2664 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "2664 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2664 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 812007,
            "unit": "ns/op\t  780043 B/op\t    9776 allocs/op",
            "extra": "1450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 812007,
            "unit": "ns/op",
            "extra": "1450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780043,
            "unit": "B/op",
            "extra": "1450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1450 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789649880288,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 75784,
            "unit": "ns/op\t   72255 B/op\t     842 allocs/op",
            "extra": "15549 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 75784,
            "unit": "ns/op",
            "extra": "15549 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72255,
            "unit": "B/op",
            "extra": "15549 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15549 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 83660,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "14313 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 83660,
            "unit": "ns/op",
            "extra": "14313 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "14313 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14313 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 472656,
            "unit": "ns/op\t  467909 B/op\t    5596 allocs/op",
            "extra": "2305 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 472656,
            "unit": "ns/op",
            "extra": "2305 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467909,
            "unit": "B/op",
            "extra": "2305 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5596,
            "unit": "allocs/op",
            "extra": "2305 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1437365,
            "unit": "ns/op\t 1423914 B/op\t   17565 allocs/op",
            "extra": "823 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1437365,
            "unit": "ns/op",
            "extra": "823 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423914,
            "unit": "B/op",
            "extra": "823 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "823 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2278,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "520951 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2278,
            "unit": "ns/op",
            "extra": "520951 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "520951 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "520951 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 398266,
            "unit": "ns/op\t  363135 B/op\t    4625 allocs/op",
            "extra": "2804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 398266,
            "unit": "ns/op",
            "extra": "2804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363135,
            "unit": "B/op",
            "extra": "2804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "2804 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3733,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "321158 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3733,
            "unit": "ns/op",
            "extra": "321158 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "321158 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "321158 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 747728,
            "unit": "ns/op\t  690735 B/op\t    8636 allocs/op",
            "extra": "1575 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 747728,
            "unit": "ns/op",
            "extra": "1575 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690735,
            "unit": "B/op",
            "extra": "1575 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1575 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 168132,
            "unit": "ns/op\t  156331 B/op\t    1930 allocs/op",
            "extra": "6567 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 168132,
            "unit": "ns/op",
            "extra": "6567 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156331,
            "unit": "B/op",
            "extra": "6567 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1930,
            "unit": "allocs/op",
            "extra": "6567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 409419,
            "unit": "ns/op\t  367475 B/op\t    4713 allocs/op",
            "extra": "2766 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 409419,
            "unit": "ns/op",
            "extra": "2766 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367475,
            "unit": "B/op",
            "extra": "2766 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2766 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 439123,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "2590 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 439123,
            "unit": "ns/op",
            "extra": "2590 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "2590 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2590 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 812789,
            "unit": "ns/op\t  780037 B/op\t    9776 allocs/op",
            "extra": "1438 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 812789,
            "unit": "ns/op",
            "extra": "1438 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780037,
            "unit": "B/op",
            "extra": "1438 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1438 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789734995567,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 72379,
            "unit": "ns/op\t   72349 B/op\t     842 allocs/op",
            "extra": "17431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 72379,
            "unit": "ns/op",
            "extra": "17431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72349,
            "unit": "B/op",
            "extra": "17431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "17431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 77953,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "14356 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 77953,
            "unit": "ns/op",
            "extra": "14356 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "14356 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14356 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 449531,
            "unit": "ns/op\t  469219 B/op\t    5609 allocs/op",
            "extra": "2437 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 449531,
            "unit": "ns/op",
            "extra": "2437 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 469219,
            "unit": "B/op",
            "extra": "2437 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5609,
            "unit": "allocs/op",
            "extra": "2437 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1356680,
            "unit": "ns/op\t 1423955 B/op\t   17565 allocs/op",
            "extra": "874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1356680,
            "unit": "ns/op",
            "extra": "874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423955,
            "unit": "B/op",
            "extra": "874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "874 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2217,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "537618 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2217,
            "unit": "ns/op",
            "extra": "537618 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "537618 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "537618 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 373287,
            "unit": "ns/op\t  363148 B/op\t    4626 allocs/op",
            "extra": "2799 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 373287,
            "unit": "ns/op",
            "extra": "2799 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363148,
            "unit": "B/op",
            "extra": "2799 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2799 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3488,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "330159 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3488,
            "unit": "ns/op",
            "extra": "330159 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "330159 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "330159 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 741881,
            "unit": "ns/op\t  690753 B/op\t    8636 allocs/op",
            "extra": "1712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 741881,
            "unit": "ns/op",
            "extra": "1712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690753,
            "unit": "B/op",
            "extra": "1712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 160252,
            "unit": "ns/op\t  158836 B/op\t    1961 allocs/op",
            "extra": "7670 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 160252,
            "unit": "ns/op",
            "extra": "7670 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158836,
            "unit": "B/op",
            "extra": "7670 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1961,
            "unit": "allocs/op",
            "extra": "7670 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 378908,
            "unit": "ns/op\t  367479 B/op\t    4713 allocs/op",
            "extra": "3085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 378908,
            "unit": "ns/op",
            "extra": "3085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367479,
            "unit": "B/op",
            "extra": "3085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "3085 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 402110,
            "unit": "ns/op\t  414439 B/op\t    4981 allocs/op",
            "extra": "2934 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 402110,
            "unit": "ns/op",
            "extra": "2934 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414439,
            "unit": "B/op",
            "extra": "2934 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2934 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 765148,
            "unit": "ns/op\t  780053 B/op\t    9776 allocs/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 765148,
            "unit": "ns/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780053,
            "unit": "B/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1504 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789819989019,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 76658,
            "unit": "ns/op\t   72340 B/op\t     842 allocs/op",
            "extra": "15712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 76658,
            "unit": "ns/op",
            "extra": "15712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72340,
            "unit": "B/op",
            "extra": "15712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 84277,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "12901 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 84277,
            "unit": "ns/op",
            "extra": "12901 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "12901 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "12901 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 466899,
            "unit": "ns/op\t  460963 B/op\t    5507 allocs/op",
            "extra": "2485 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 466899,
            "unit": "ns/op",
            "extra": "2485 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 460963,
            "unit": "B/op",
            "extra": "2485 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5507,
            "unit": "allocs/op",
            "extra": "2485 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1442848,
            "unit": "ns/op\t 1423951 B/op\t   17565 allocs/op",
            "extra": "816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1442848,
            "unit": "ns/op",
            "extra": "816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423951,
            "unit": "B/op",
            "extra": "816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "816 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2289,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "522640 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2289,
            "unit": "ns/op",
            "extra": "522640 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "522640 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "522640 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 435242,
            "unit": "ns/op\t  363143 B/op\t    4626 allocs/op",
            "extra": "2866 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 435242,
            "unit": "ns/op",
            "extra": "2866 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363143,
            "unit": "B/op",
            "extra": "2866 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2866 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3749,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "308682 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3749,
            "unit": "ns/op",
            "extra": "308682 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "308682 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "308682 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 745594,
            "unit": "ns/op\t  690741 B/op\t    8636 allocs/op",
            "extra": "1492 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 745594,
            "unit": "ns/op",
            "extra": "1492 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690741,
            "unit": "B/op",
            "extra": "1492 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1492 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 166993,
            "unit": "ns/op\t  155542 B/op\t    1921 allocs/op",
            "extra": "6082 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 166993,
            "unit": "ns/op",
            "extra": "6082 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155542,
            "unit": "B/op",
            "extra": "6082 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1921,
            "unit": "allocs/op",
            "extra": "6082 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 406212,
            "unit": "ns/op\t  367476 B/op\t    4713 allocs/op",
            "extra": "2847 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 406212,
            "unit": "ns/op",
            "extra": "2847 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367476,
            "unit": "B/op",
            "extra": "2847 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2847 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 436375,
            "unit": "ns/op\t  414440 B/op\t    4981 allocs/op",
            "extra": "2652 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 436375,
            "unit": "ns/op",
            "extra": "2652 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414440,
            "unit": "B/op",
            "extra": "2652 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2652 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 811315,
            "unit": "ns/op\t  780045 B/op\t    9776 allocs/op",
            "extra": "1450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 811315,
            "unit": "ns/op",
            "extra": "1450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780045,
            "unit": "B/op",
            "extra": "1450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1450 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1789908536280,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 84654,
            "unit": "ns/op\t   72324 B/op\t     842 allocs/op",
            "extra": "14674 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 84654,
            "unit": "ns/op",
            "extra": "14674 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72324,
            "unit": "B/op",
            "extra": "14674 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "14674 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 90183,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "12999 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 90183,
            "unit": "ns/op",
            "extra": "12999 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "12999 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "12999 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 548187,
            "unit": "ns/op\t  467572 B/op\t    5582 allocs/op",
            "extra": "2245 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 548187,
            "unit": "ns/op",
            "extra": "2245 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467572,
            "unit": "B/op",
            "extra": "2245 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5582,
            "unit": "allocs/op",
            "extra": "2245 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1519323,
            "unit": "ns/op\t 1423921 B/op\t   17565 allocs/op",
            "extra": "738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1519323,
            "unit": "ns/op",
            "extra": "738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423921,
            "unit": "B/op",
            "extra": "738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "738 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2343,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "479109 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2343,
            "unit": "ns/op",
            "extra": "479109 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "479109 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "479109 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 421546,
            "unit": "ns/op\t  363147 B/op\t    4626 allocs/op",
            "extra": "2712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 421546,
            "unit": "ns/op",
            "extra": "2712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363147,
            "unit": "B/op",
            "extra": "2712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3886,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "307851 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3886,
            "unit": "ns/op",
            "extra": "307851 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "307851 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "307851 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 792977,
            "unit": "ns/op\t  690741 B/op\t    8636 allocs/op",
            "extra": "1478 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 792977,
            "unit": "ns/op",
            "extra": "1478 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690741,
            "unit": "B/op",
            "extra": "1478 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1478 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 184938,
            "unit": "ns/op\t  158848 B/op\t    1962 allocs/op",
            "extra": "5733 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 184938,
            "unit": "ns/op",
            "extra": "5733 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158848,
            "unit": "B/op",
            "extra": "5733 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1962,
            "unit": "allocs/op",
            "extra": "5733 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 440406,
            "unit": "ns/op\t  367474 B/op\t    4713 allocs/op",
            "extra": "2720 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 440406,
            "unit": "ns/op",
            "extra": "2720 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367474,
            "unit": "B/op",
            "extra": "2720 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2720 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 468311,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "2488 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 468311,
            "unit": "ns/op",
            "extra": "2488 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "2488 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2488 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 878713,
            "unit": "ns/op\t  780054 B/op\t    9776 allocs/op",
            "extra": "1329 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 878713,
            "unit": "ns/op",
            "extra": "1329 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780054,
            "unit": "B/op",
            "extra": "1329 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1329 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790001991609,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 79018,
            "unit": "ns/op\t   72273 B/op\t     842 allocs/op",
            "extra": "15520 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 79018,
            "unit": "ns/op",
            "extra": "15520 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72273,
            "unit": "B/op",
            "extra": "15520 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15520 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 84215,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "13142 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 84215,
            "unit": "ns/op",
            "extra": "13142 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "13142 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "13142 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 458830,
            "unit": "ns/op\t  460819 B/op\t    5515 allocs/op",
            "extra": "2470 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 458830,
            "unit": "ns/op",
            "extra": "2470 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 460819,
            "unit": "B/op",
            "extra": "2470 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5515,
            "unit": "allocs/op",
            "extra": "2470 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1432276,
            "unit": "ns/op\t 1423908 B/op\t   17565 allocs/op",
            "extra": "831 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1432276,
            "unit": "ns/op",
            "extra": "831 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423908,
            "unit": "B/op",
            "extra": "831 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "831 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2265,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "531958 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2265,
            "unit": "ns/op",
            "extra": "531958 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "531958 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "531958 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 393074,
            "unit": "ns/op\t  363133 B/op\t    4625 allocs/op",
            "extra": "2923 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 393074,
            "unit": "ns/op",
            "extra": "2923 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363133,
            "unit": "B/op",
            "extra": "2923 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "2923 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3629,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "331550 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3629,
            "unit": "ns/op",
            "extra": "331550 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "331550 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "331550 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 731541,
            "unit": "ns/op\t  690736 B/op\t    8636 allocs/op",
            "extra": "1566 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 731541,
            "unit": "ns/op",
            "extra": "1566 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690736,
            "unit": "B/op",
            "extra": "1566 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1566 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 167722,
            "unit": "ns/op\t  157166 B/op\t    1941 allocs/op",
            "extra": "6649 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 167722,
            "unit": "ns/op",
            "extra": "6649 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 157166,
            "unit": "B/op",
            "extra": "6649 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1941,
            "unit": "allocs/op",
            "extra": "6649 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 401169,
            "unit": "ns/op\t  367468 B/op\t    4712 allocs/op",
            "extra": "2836 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 401169,
            "unit": "ns/op",
            "extra": "2836 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367468,
            "unit": "B/op",
            "extra": "2836 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2836 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 426929,
            "unit": "ns/op\t  414436 B/op\t    4981 allocs/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 426929,
            "unit": "ns/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414436,
            "unit": "B/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 878857,
            "unit": "ns/op\t  780061 B/op\t    9776 allocs/op",
            "extra": "1419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 878857,
            "unit": "ns/op",
            "extra": "1419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780061,
            "unit": "B/op",
            "extra": "1419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1419 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790082051021,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49704,
            "unit": "ns/op\t   72432 B/op\t     842 allocs/op",
            "extra": "24484 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49704,
            "unit": "ns/op",
            "extra": "24484 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72432,
            "unit": "B/op",
            "extra": "24484 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24484 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 57437,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "19268 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 57437,
            "unit": "ns/op",
            "extra": "19268 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "19268 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "19268 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 311418,
            "unit": "ns/op\t  463201 B/op\t    5529 allocs/op",
            "extra": "3499 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 311418,
            "unit": "ns/op",
            "extra": "3499 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463201,
            "unit": "B/op",
            "extra": "3499 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5529,
            "unit": "allocs/op",
            "extra": "3499 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1066296,
            "unit": "ns/op\t 1423961 B/op\t   17565 allocs/op",
            "extra": "1202 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1066296,
            "unit": "ns/op",
            "extra": "1202 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423961,
            "unit": "B/op",
            "extra": "1202 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1202 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1484,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "698611 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1484,
            "unit": "ns/op",
            "extra": "698611 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "698611 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "698611 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 258837,
            "unit": "ns/op\t  363150 B/op\t    4626 allocs/op",
            "extra": "4179 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 258837,
            "unit": "ns/op",
            "extra": "4179 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363150,
            "unit": "B/op",
            "extra": "4179 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "4179 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2633,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "441661 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2633,
            "unit": "ns/op",
            "extra": "441661 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "441661 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "441661 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 483067,
            "unit": "ns/op\t  690758 B/op\t    8636 allocs/op",
            "extra": "2370 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 483067,
            "unit": "ns/op",
            "extra": "2370 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690758,
            "unit": "B/op",
            "extra": "2370 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2370 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 113752,
            "unit": "ns/op\t  163545 B/op\t    2019 allocs/op",
            "extra": "9637 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 113752,
            "unit": "ns/op",
            "extra": "9637 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 163545,
            "unit": "B/op",
            "extra": "9637 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 2019,
            "unit": "allocs/op",
            "extra": "9637 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 265344,
            "unit": "ns/op\t  367485 B/op\t    4713 allocs/op",
            "extra": "4503 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 265344,
            "unit": "ns/op",
            "extra": "4503 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367485,
            "unit": "B/op",
            "extra": "4503 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "4503 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 279992,
            "unit": "ns/op\t  414439 B/op\t    4981 allocs/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 279992,
            "unit": "ns/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414439,
            "unit": "B/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 531199,
            "unit": "ns/op\t  780060 B/op\t    9776 allocs/op",
            "extra": "2202 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 531199,
            "unit": "ns/op",
            "extra": "2202 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780060,
            "unit": "B/op",
            "extra": "2202 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "2202 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790169303849,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49649,
            "unit": "ns/op\t   72446 B/op\t     842 allocs/op",
            "extra": "24147 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49649,
            "unit": "ns/op",
            "extra": "24147 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72446,
            "unit": "B/op",
            "extra": "24147 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24147 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 53647,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "22368 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 53647,
            "unit": "ns/op",
            "extra": "22368 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "22368 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "22368 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 332033,
            "unit": "ns/op\t  472409 B/op\t    5643 allocs/op",
            "extra": "3516 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 332033,
            "unit": "ns/op",
            "extra": "3516 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 472409,
            "unit": "B/op",
            "extra": "3516 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5643,
            "unit": "allocs/op",
            "extra": "3516 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1045585,
            "unit": "ns/op\t 1423949 B/op\t   17565 allocs/op",
            "extra": "1125 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1045585,
            "unit": "ns/op",
            "extra": "1125 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423949,
            "unit": "B/op",
            "extra": "1125 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1125 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1670,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "711745 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1670,
            "unit": "ns/op",
            "extra": "711745 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "711745 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "711745 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 275893,
            "unit": "ns/op\t  363146 B/op\t    4626 allocs/op",
            "extra": "3879 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 275893,
            "unit": "ns/op",
            "extra": "3879 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363146,
            "unit": "B/op",
            "extra": "3879 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "3879 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2655,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "413275 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2655,
            "unit": "ns/op",
            "extra": "413275 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "413275 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "413275 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 487443,
            "unit": "ns/op\t  690756 B/op\t    8636 allocs/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 487443,
            "unit": "ns/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690756,
            "unit": "B/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 111865,
            "unit": "ns/op\t  156119 B/op\t    1928 allocs/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 111865,
            "unit": "ns/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156119,
            "unit": "B/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1928,
            "unit": "allocs/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 294202,
            "unit": "ns/op\t  367486 B/op\t    4713 allocs/op",
            "extra": "4152 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 294202,
            "unit": "ns/op",
            "extra": "4152 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367486,
            "unit": "B/op",
            "extra": "4152 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "4152 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 297468,
            "unit": "ns/op\t  414439 B/op\t    4981 allocs/op",
            "extra": "3554 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 297468,
            "unit": "ns/op",
            "extra": "3554 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414439,
            "unit": "B/op",
            "extra": "3554 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3554 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 556957,
            "unit": "ns/op\t  780067 B/op\t    9776 allocs/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 556957,
            "unit": "ns/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780067,
            "unit": "B/op",
            "extra": "2168 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "2168 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790255165126,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 76068,
            "unit": "ns/op\t   72361 B/op\t     842 allocs/op",
            "extra": "15464 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 76068,
            "unit": "ns/op",
            "extra": "15464 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72361,
            "unit": "B/op",
            "extra": "15464 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15464 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 83765,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "14364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 83765,
            "unit": "ns/op",
            "extra": "14364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "14364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14364 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 467408,
            "unit": "ns/op\t  459893 B/op\t    5495 allocs/op",
            "extra": "2270 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 467408,
            "unit": "ns/op",
            "extra": "2270 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 459893,
            "unit": "B/op",
            "extra": "2270 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5495,
            "unit": "allocs/op",
            "extra": "2270 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1455827,
            "unit": "ns/op\t 1423944 B/op\t   17565 allocs/op",
            "extra": "804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1455827,
            "unit": "ns/op",
            "extra": "804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423944,
            "unit": "B/op",
            "extra": "804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "804 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2284,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "518713 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2284,
            "unit": "ns/op",
            "extra": "518713 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "518713 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "518713 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 405434,
            "unit": "ns/op\t  363145 B/op\t    4626 allocs/op",
            "extra": "2802 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 405434,
            "unit": "ns/op",
            "extra": "2802 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363145,
            "unit": "B/op",
            "extra": "2802 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2802 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 4035,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "302955 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 4035,
            "unit": "ns/op",
            "extra": "302955 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "302955 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "302955 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 745650,
            "unit": "ns/op\t  690736 B/op\t    8636 allocs/op",
            "extra": "1538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 745650,
            "unit": "ns/op",
            "extra": "1538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690736,
            "unit": "B/op",
            "extra": "1538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1538 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 162383,
            "unit": "ns/op\t  151037 B/op\t    1865 allocs/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 162383,
            "unit": "ns/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151037,
            "unit": "B/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1865,
            "unit": "allocs/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 409411,
            "unit": "ns/op\t  367477 B/op\t    4713 allocs/op",
            "extra": "2725 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 409411,
            "unit": "ns/op",
            "extra": "2725 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367477,
            "unit": "B/op",
            "extra": "2725 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2725 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 437127,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "2631 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 437127,
            "unit": "ns/op",
            "extra": "2631 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "2631 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2631 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 816331,
            "unit": "ns/op\t  780050 B/op\t    9776 allocs/op",
            "extra": "1460 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 816331,
            "unit": "ns/op",
            "extra": "1460 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780050,
            "unit": "B/op",
            "extra": "1460 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1460 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790341841087,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 53086,
            "unit": "ns/op\t   72371 B/op\t     842 allocs/op",
            "extra": "21873 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 53086,
            "unit": "ns/op",
            "extra": "21873 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72371,
            "unit": "B/op",
            "extra": "21873 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "21873 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 60895,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "19848 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 60895,
            "unit": "ns/op",
            "extra": "19848 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "19848 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "19848 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 374523,
            "unit": "ns/op\t  474551 B/op\t    5669 allocs/op",
            "extra": "2924 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 374523,
            "unit": "ns/op",
            "extra": "2924 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 474551,
            "unit": "B/op",
            "extra": "2924 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5669,
            "unit": "allocs/op",
            "extra": "2924 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1088041,
            "unit": "ns/op\t 1423944 B/op\t   17565 allocs/op",
            "extra": "1123 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1088041,
            "unit": "ns/op",
            "extra": "1123 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423944,
            "unit": "B/op",
            "extra": "1123 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1123 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1798,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "662224 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1798,
            "unit": "ns/op",
            "extra": "662224 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "662224 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "662224 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 292306,
            "unit": "ns/op\t  363148 B/op\t    4626 allocs/op",
            "extra": "3636 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 292306,
            "unit": "ns/op",
            "extra": "3636 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363148,
            "unit": "B/op",
            "extra": "3636 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "3636 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2728,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "440022 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2728,
            "unit": "ns/op",
            "extra": "440022 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "440022 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "440022 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 536868,
            "unit": "ns/op\t  690743 B/op\t    8636 allocs/op",
            "extra": "2143 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 536868,
            "unit": "ns/op",
            "extra": "2143 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690743,
            "unit": "B/op",
            "extra": "2143 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2143 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 123419,
            "unit": "ns/op\t  161595 B/op\t    1995 allocs/op",
            "extra": "9660 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 123419,
            "unit": "ns/op",
            "extra": "9660 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 161595,
            "unit": "B/op",
            "extra": "9660 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1995,
            "unit": "allocs/op",
            "extra": "9660 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 292650,
            "unit": "ns/op\t  367480 B/op\t    4713 allocs/op",
            "extra": "3919 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 292650,
            "unit": "ns/op",
            "extra": "3919 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367480,
            "unit": "B/op",
            "extra": "3919 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "3919 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 329700,
            "unit": "ns/op\t  414439 B/op\t    4981 allocs/op",
            "extra": "3674 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 329700,
            "unit": "ns/op",
            "extra": "3674 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414439,
            "unit": "B/op",
            "extra": "3674 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3674 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 588664,
            "unit": "ns/op\t  780052 B/op\t    9776 allocs/op",
            "extra": "1968 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 588664,
            "unit": "ns/op",
            "extra": "1968 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780052,
            "unit": "B/op",
            "extra": "1968 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1968 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790426249339,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 78890,
            "unit": "ns/op\t   72306 B/op\t     842 allocs/op",
            "extra": "15738 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 78890,
            "unit": "ns/op",
            "extra": "15738 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72306,
            "unit": "B/op",
            "extra": "15738 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 82662,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "14476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 82662,
            "unit": "ns/op",
            "extra": "14476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "14476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14476 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 462641,
            "unit": "ns/op\t  463815 B/op\t    5547 allocs/op",
            "extra": "2610 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 462641,
            "unit": "ns/op",
            "extra": "2610 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463815,
            "unit": "B/op",
            "extra": "2610 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5547,
            "unit": "allocs/op",
            "extra": "2610 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1433584,
            "unit": "ns/op\t 1423927 B/op\t   17565 allocs/op",
            "extra": "834 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1433584,
            "unit": "ns/op",
            "extra": "834 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423927,
            "unit": "B/op",
            "extra": "834 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "834 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2287,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "529988 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2287,
            "unit": "ns/op",
            "extra": "529988 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "529988 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "529988 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 404251,
            "unit": "ns/op\t  363144 B/op\t    4626 allocs/op",
            "extra": "2977 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 404251,
            "unit": "ns/op",
            "extra": "2977 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363144,
            "unit": "B/op",
            "extra": "2977 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2977 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3768,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "306123 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3768,
            "unit": "ns/op",
            "extra": "306123 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "306123 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "306123 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 740256,
            "unit": "ns/op\t  690729 B/op\t    8636 allocs/op",
            "extra": "1576 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 740256,
            "unit": "ns/op",
            "extra": "1576 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690729,
            "unit": "B/op",
            "extra": "1576 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1576 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 174198,
            "unit": "ns/op\t  158691 B/op\t    1960 allocs/op",
            "extra": "6948 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 174198,
            "unit": "ns/op",
            "extra": "6948 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158691,
            "unit": "B/op",
            "extra": "6948 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1960,
            "unit": "allocs/op",
            "extra": "6948 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 412544,
            "unit": "ns/op\t  367482 B/op\t    4713 allocs/op",
            "extra": "2895 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 412544,
            "unit": "ns/op",
            "extra": "2895 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367482,
            "unit": "B/op",
            "extra": "2895 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2895 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 435909,
            "unit": "ns/op\t  414436 B/op\t    4981 allocs/op",
            "extra": "2600 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 435909,
            "unit": "ns/op",
            "extra": "2600 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414436,
            "unit": "B/op",
            "extra": "2600 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2600 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 808986,
            "unit": "ns/op\t  780043 B/op\t    9776 allocs/op",
            "extra": "1467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 808986,
            "unit": "ns/op",
            "extra": "1467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780043,
            "unit": "B/op",
            "extra": "1467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1467 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790515730127,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 66452,
            "unit": "ns/op\t   72408 B/op\t     842 allocs/op",
            "extra": "17810 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 66452,
            "unit": "ns/op",
            "extra": "17810 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72408,
            "unit": "B/op",
            "extra": "17810 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "17810 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 73128,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "16287 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 73128,
            "unit": "ns/op",
            "extra": "16287 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "16287 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "16287 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 420033,
            "unit": "ns/op\t  460798 B/op\t    5498 allocs/op",
            "extra": "2580 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 420033,
            "unit": "ns/op",
            "extra": "2580 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 460798,
            "unit": "B/op",
            "extra": "2580 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5498,
            "unit": "allocs/op",
            "extra": "2580 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1303760,
            "unit": "ns/op\t 1423935 B/op\t   17565 allocs/op",
            "extra": "910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1303760,
            "unit": "ns/op",
            "extra": "910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423935,
            "unit": "B/op",
            "extra": "910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "910 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2193,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "534564 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2193,
            "unit": "ns/op",
            "extra": "534564 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "534564 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "534564 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 361633,
            "unit": "ns/op\t  363147 B/op\t    4626 allocs/op",
            "extra": "3243 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 361633,
            "unit": "ns/op",
            "extra": "3243 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363147,
            "unit": "B/op",
            "extra": "3243 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "3243 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3540,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "322434 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3540,
            "unit": "ns/op",
            "extra": "322434 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "322434 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "322434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 659975,
            "unit": "ns/op\t  690744 B/op\t    8636 allocs/op",
            "extra": "1759 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 659975,
            "unit": "ns/op",
            "extra": "1759 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690744,
            "unit": "B/op",
            "extra": "1759 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1759 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 155014,
            "unit": "ns/op\t  161567 B/op\t    1995 allocs/op",
            "extra": "6685 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 155014,
            "unit": "ns/op",
            "extra": "6685 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 161567,
            "unit": "B/op",
            "extra": "6685 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1995,
            "unit": "allocs/op",
            "extra": "6685 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 377254,
            "unit": "ns/op\t  367477 B/op\t    4713 allocs/op",
            "extra": "3259 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 377254,
            "unit": "ns/op",
            "extra": "3259 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367477,
            "unit": "B/op",
            "extra": "3259 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "3259 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 387549,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "3045 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 387549,
            "unit": "ns/op",
            "extra": "3045 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "3045 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3045 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 737703,
            "unit": "ns/op\t  780061 B/op\t    9776 allocs/op",
            "extra": "1639 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 737703,
            "unit": "ns/op",
            "extra": "1639 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780061,
            "unit": "B/op",
            "extra": "1639 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1639 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790612526938,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 42546,
            "unit": "ns/op\t   72335 B/op\t     842 allocs/op",
            "extra": "27465 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 42546,
            "unit": "ns/op",
            "extra": "27465 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72335,
            "unit": "B/op",
            "extra": "27465 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "27465 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 46540,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "26030 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 46540,
            "unit": "ns/op",
            "extra": "26030 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "26030 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "26030 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 260679,
            "unit": "ns/op\t  461625 B/op\t    5517 allocs/op",
            "extra": "4362 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 260679,
            "unit": "ns/op",
            "extra": "4362 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461625,
            "unit": "B/op",
            "extra": "4362 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5517,
            "unit": "allocs/op",
            "extra": "4362 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 812418,
            "unit": "ns/op\t 1423943 B/op\t   17565 allocs/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 812418,
            "unit": "ns/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423943,
            "unit": "B/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1299,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "943954 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1299,
            "unit": "ns/op",
            "extra": "943954 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "943954 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "943954 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 215825,
            "unit": "ns/op\t  363144 B/op\t    4626 allocs/op",
            "extra": "4984 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 215825,
            "unit": "ns/op",
            "extra": "4984 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363144,
            "unit": "B/op",
            "extra": "4984 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "4984 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2137,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "540741 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2137,
            "unit": "ns/op",
            "extra": "540741 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "540741 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "540741 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 432650,
            "unit": "ns/op\t  690749 B/op\t    8636 allocs/op",
            "extra": "2874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 432650,
            "unit": "ns/op",
            "extra": "2874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690749,
            "unit": "B/op",
            "extra": "2874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2874 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 94910,
            "unit": "ns/op\t  160874 B/op\t    1987 allocs/op",
            "extra": "12349 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 94910,
            "unit": "ns/op",
            "extra": "12349 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 160874,
            "unit": "B/op",
            "extra": "12349 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1987,
            "unit": "allocs/op",
            "extra": "12349 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 225199,
            "unit": "ns/op\t  367475 B/op\t    4713 allocs/op",
            "extra": "5257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 225199,
            "unit": "ns/op",
            "extra": "5257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367475,
            "unit": "B/op",
            "extra": "5257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "5257 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 237693,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "4732 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 237693,
            "unit": "ns/op",
            "extra": "4732 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "4732 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4732 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 446768,
            "unit": "ns/op\t  780051 B/op\t    9776 allocs/op",
            "extra": "2629 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 446768,
            "unit": "ns/op",
            "extra": "2629 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780051,
            "unit": "B/op",
            "extra": "2629 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "2629 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790692346277,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 77453,
            "unit": "ns/op\t   72374 B/op\t     842 allocs/op",
            "extra": "15321 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 77453,
            "unit": "ns/op",
            "extra": "15321 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72374,
            "unit": "B/op",
            "extra": "15321 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15321 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 84182,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "13966 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 84182,
            "unit": "ns/op",
            "extra": "13966 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "13966 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "13966 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 494330,
            "unit": "ns/op\t  460234 B/op\t    5493 allocs/op",
            "extra": "2554 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 494330,
            "unit": "ns/op",
            "extra": "2554 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 460234,
            "unit": "B/op",
            "extra": "2554 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5493,
            "unit": "allocs/op",
            "extra": "2554 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1528126,
            "unit": "ns/op\t 1423950 B/op\t   17565 allocs/op",
            "extra": "726 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1528126,
            "unit": "ns/op",
            "extra": "726 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423950,
            "unit": "B/op",
            "extra": "726 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "726 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2335,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "506782 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2335,
            "unit": "ns/op",
            "extra": "506782 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "506782 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "506782 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 427791,
            "unit": "ns/op\t  363150 B/op\t    4626 allocs/op",
            "extra": "2840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 427791,
            "unit": "ns/op",
            "extra": "2840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363150,
            "unit": "B/op",
            "extra": "2840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2840 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3946,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "280096 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3946,
            "unit": "ns/op",
            "extra": "280096 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "280096 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "280096 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 744008,
            "unit": "ns/op\t  690747 B/op\t    8636 allocs/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 744008,
            "unit": "ns/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690747,
            "unit": "B/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 162812,
            "unit": "ns/op\t  149924 B/op\t    1852 allocs/op",
            "extra": "8230 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 162812,
            "unit": "ns/op",
            "extra": "8230 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 149924,
            "unit": "B/op",
            "extra": "8230 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1852,
            "unit": "allocs/op",
            "extra": "8230 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 412524,
            "unit": "ns/op\t  367478 B/op\t    4713 allocs/op",
            "extra": "2670 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 412524,
            "unit": "ns/op",
            "extra": "2670 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367478,
            "unit": "B/op",
            "extra": "2670 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2670 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 441059,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "2641 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 441059,
            "unit": "ns/op",
            "extra": "2641 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "2641 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2641 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 826624,
            "unit": "ns/op\t  780047 B/op\t    9776 allocs/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 826624,
            "unit": "ns/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780047,
            "unit": "B/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1395 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790778663550,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 39395,
            "unit": "ns/op\t   72329 B/op\t     842 allocs/op",
            "extra": "30172 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 39395,
            "unit": "ns/op",
            "extra": "30172 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72329,
            "unit": "B/op",
            "extra": "30172 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "30172 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 41033,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "28858 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 41033,
            "unit": "ns/op",
            "extra": "28858 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "28858 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "28858 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 244237,
            "unit": "ns/op\t  461206 B/op\t    5506 allocs/op",
            "extra": "4447 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 244237,
            "unit": "ns/op",
            "extra": "4447 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461206,
            "unit": "B/op",
            "extra": "4447 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5506,
            "unit": "allocs/op",
            "extra": "4447 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 747987,
            "unit": "ns/op\t 1423946 B/op\t   17565 allocs/op",
            "extra": "1543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 747987,
            "unit": "ns/op",
            "extra": "1543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423946,
            "unit": "B/op",
            "extra": "1543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1543 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1267,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "960627 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1267,
            "unit": "ns/op",
            "extra": "960627 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "960627 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "960627 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 205333,
            "unit": "ns/op\t  363142 B/op\t    4626 allocs/op",
            "extra": "5493 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 205333,
            "unit": "ns/op",
            "extra": "5493 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363142,
            "unit": "B/op",
            "extra": "5493 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "5493 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 1968,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "612830 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 1968,
            "unit": "ns/op",
            "extra": "612830 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "612830 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "612830 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 401589,
            "unit": "ns/op\t  690749 B/op\t    8636 allocs/op",
            "extra": "3069 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 401589,
            "unit": "ns/op",
            "extra": "3069 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690749,
            "unit": "B/op",
            "extra": "3069 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "3069 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 85666,
            "unit": "ns/op\t  156698 B/op\t    1935 allocs/op",
            "extra": "13543 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 85666,
            "unit": "ns/op",
            "extra": "13543 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156698,
            "unit": "B/op",
            "extra": "13543 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1935,
            "unit": "allocs/op",
            "extra": "13543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 217564,
            "unit": "ns/op\t  367472 B/op\t    4712 allocs/op",
            "extra": "5503 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 217564,
            "unit": "ns/op",
            "extra": "5503 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367472,
            "unit": "B/op",
            "extra": "5503 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5503 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 228722,
            "unit": "ns/op\t  414439 B/op\t    4981 allocs/op",
            "extra": "5187 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 228722,
            "unit": "ns/op",
            "extra": "5187 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414439,
            "unit": "B/op",
            "extra": "5187 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5187 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 424649,
            "unit": "ns/op\t  780062 B/op\t    9776 allocs/op",
            "extra": "2835 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 424649,
            "unit": "ns/op",
            "extra": "2835 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780062,
            "unit": "B/op",
            "extra": "2835 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "2835 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790866850604,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 75272,
            "unit": "ns/op\t   72336 B/op\t     842 allocs/op",
            "extra": "16178 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 75272,
            "unit": "ns/op",
            "extra": "16178 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72336,
            "unit": "B/op",
            "extra": "16178 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16178 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 84463,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "13032 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 84463,
            "unit": "ns/op",
            "extra": "13032 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "13032 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "13032 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 498004,
            "unit": "ns/op\t  461341 B/op\t    5510 allocs/op",
            "extra": "2464 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 498004,
            "unit": "ns/op",
            "extra": "2464 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461341,
            "unit": "B/op",
            "extra": "2464 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5510,
            "unit": "allocs/op",
            "extra": "2464 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1456165,
            "unit": "ns/op\t 1423949 B/op\t   17565 allocs/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1456165,
            "unit": "ns/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423949,
            "unit": "B/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2272,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "528171 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2272,
            "unit": "ns/op",
            "extra": "528171 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "528171 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "528171 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 404189,
            "unit": "ns/op\t  363143 B/op\t    4626 allocs/op",
            "extra": "2926 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 404189,
            "unit": "ns/op",
            "extra": "2926 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363143,
            "unit": "B/op",
            "extra": "2926 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2926 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3600,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "324565 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3600,
            "unit": "ns/op",
            "extra": "324565 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "324565 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "324565 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 731502,
            "unit": "ns/op\t  690736 B/op\t    8636 allocs/op",
            "extra": "1573 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 731502,
            "unit": "ns/op",
            "extra": "1573 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690736,
            "unit": "B/op",
            "extra": "1573 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1573 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 168327,
            "unit": "ns/op\t  160011 B/op\t    1976 allocs/op",
            "extra": "7047 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 168327,
            "unit": "ns/op",
            "extra": "7047 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 160011,
            "unit": "B/op",
            "extra": "7047 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1976,
            "unit": "allocs/op",
            "extra": "7047 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 408192,
            "unit": "ns/op\t  367474 B/op\t    4713 allocs/op",
            "extra": "2806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 408192,
            "unit": "ns/op",
            "extra": "2806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367474,
            "unit": "B/op",
            "extra": "2806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2806 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 426897,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "2689 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 426897,
            "unit": "ns/op",
            "extra": "2689 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "2689 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2689 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 806943,
            "unit": "ns/op\t  780039 B/op\t    9776 allocs/op",
            "extra": "1429 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 806943,
            "unit": "ns/op",
            "extra": "1429 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780039,
            "unit": "B/op",
            "extra": "1429 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1429 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1790951012006,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38275,
            "unit": "ns/op\t   72299 B/op\t     842 allocs/op",
            "extra": "30590 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38275,
            "unit": "ns/op",
            "extra": "30590 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72299,
            "unit": "B/op",
            "extra": "30590 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "30590 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 44137,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "27606 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 44137,
            "unit": "ns/op",
            "extra": "27606 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "27606 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "27606 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 245548,
            "unit": "ns/op\t  461746 B/op\t    5517 allocs/op",
            "extra": "4911 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 245548,
            "unit": "ns/op",
            "extra": "4911 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461746,
            "unit": "B/op",
            "extra": "4911 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5517,
            "unit": "allocs/op",
            "extra": "4911 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 775285,
            "unit": "ns/op\t 1423944 B/op\t   17565 allocs/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 775285,
            "unit": "ns/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423944,
            "unit": "B/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1235,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "983042 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1235,
            "unit": "ns/op",
            "extra": "983042 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "983042 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "983042 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 208941,
            "unit": "ns/op\t  363147 B/op\t    4626 allocs/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 208941,
            "unit": "ns/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363147,
            "unit": "B/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2032,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "604741 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2032,
            "unit": "ns/op",
            "extra": "604741 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "604741 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "604741 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 422210,
            "unit": "ns/op\t  690753 B/op\t    8636 allocs/op",
            "extra": "3012 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 422210,
            "unit": "ns/op",
            "extra": "3012 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690753,
            "unit": "B/op",
            "extra": "3012 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "3012 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 88340,
            "unit": "ns/op\t  156623 B/op\t    1934 allocs/op",
            "extra": "13683 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 88340,
            "unit": "ns/op",
            "extra": "13683 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156623,
            "unit": "B/op",
            "extra": "13683 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1934,
            "unit": "allocs/op",
            "extra": "13683 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 223057,
            "unit": "ns/op\t  367481 B/op\t    4713 allocs/op",
            "extra": "5184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 223057,
            "unit": "ns/op",
            "extra": "5184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367481,
            "unit": "B/op",
            "extra": "5184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "5184 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 233107,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "4861 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 233107,
            "unit": "ns/op",
            "extra": "4861 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "4861 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 457010,
            "unit": "ns/op\t  780052 B/op\t    9776 allocs/op",
            "extra": "2487 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 457010,
            "unit": "ns/op",
            "extra": "2487 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780052,
            "unit": "B/op",
            "extra": "2487 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "2487 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791032241690,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 78303,
            "unit": "ns/op\t   72325 B/op\t     842 allocs/op",
            "extra": "14960 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 78303,
            "unit": "ns/op",
            "extra": "14960 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72325,
            "unit": "B/op",
            "extra": "14960 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "14960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 85513,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "13790 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 85513,
            "unit": "ns/op",
            "extra": "13790 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "13790 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "13790 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 495778,
            "unit": "ns/op\t  480207 B/op\t    5745 allocs/op",
            "extra": "2514 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 495778,
            "unit": "ns/op",
            "extra": "2514 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 480207,
            "unit": "B/op",
            "extra": "2514 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5745,
            "unit": "allocs/op",
            "extra": "2514 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1489553,
            "unit": "ns/op\t 1423922 B/op\t   17565 allocs/op",
            "extra": "810 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1489553,
            "unit": "ns/op",
            "extra": "810 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423922,
            "unit": "B/op",
            "extra": "810 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "810 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2320,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "508480 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2320,
            "unit": "ns/op",
            "extra": "508480 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "508480 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "508480 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 408165,
            "unit": "ns/op\t  363141 B/op\t    4626 allocs/op",
            "extra": "2701 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 408165,
            "unit": "ns/op",
            "extra": "2701 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363141,
            "unit": "B/op",
            "extra": "2701 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2701 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3806,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "312322 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3806,
            "unit": "ns/op",
            "extra": "312322 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "312322 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "312322 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 762826,
            "unit": "ns/op\t  690742 B/op\t    8636 allocs/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 762826,
            "unit": "ns/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690742,
            "unit": "B/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1504 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 172445,
            "unit": "ns/op\t  151076 B/op\t    1866 allocs/op",
            "extra": "7016 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 172445,
            "unit": "ns/op",
            "extra": "7016 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151076,
            "unit": "B/op",
            "extra": "7016 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1866,
            "unit": "allocs/op",
            "extra": "7016 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 418549,
            "unit": "ns/op\t  367474 B/op\t    4713 allocs/op",
            "extra": "2749 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 418549,
            "unit": "ns/op",
            "extra": "2749 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367474,
            "unit": "B/op",
            "extra": "2749 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2749 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 443130,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "2538 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 443130,
            "unit": "ns/op",
            "extra": "2538 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "2538 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 833942,
            "unit": "ns/op\t  780048 B/op\t    9776 allocs/op",
            "extra": "1400 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 833942,
            "unit": "ns/op",
            "extra": "1400 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780048,
            "unit": "B/op",
            "extra": "1400 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1400 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791121040635,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 76659,
            "unit": "ns/op\t   72305 B/op\t     842 allocs/op",
            "extra": "15295 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 76659,
            "unit": "ns/op",
            "extra": "15295 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72305,
            "unit": "B/op",
            "extra": "15295 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15295 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 83819,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "14322 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 83819,
            "unit": "ns/op",
            "extra": "14322 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "14322 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14322 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 488707,
            "unit": "ns/op\t  473256 B/op\t    5655 allocs/op",
            "extra": "2138 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 488707,
            "unit": "ns/op",
            "extra": "2138 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 473256,
            "unit": "B/op",
            "extra": "2138 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5655,
            "unit": "allocs/op",
            "extra": "2138 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1449757,
            "unit": "ns/op\t 1423901 B/op\t   17565 allocs/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1449757,
            "unit": "ns/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423901,
            "unit": "B/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "807 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2308,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "499287 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2308,
            "unit": "ns/op",
            "extra": "499287 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "499287 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "499287 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 436759,
            "unit": "ns/op\t  363150 B/op\t    4626 allocs/op",
            "extra": "2910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 436759,
            "unit": "ns/op",
            "extra": "2910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363150,
            "unit": "B/op",
            "extra": "2910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2910 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3788,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "315051 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3788,
            "unit": "ns/op",
            "extra": "315051 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "315051 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "315051 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 747846,
            "unit": "ns/op\t  690741 B/op\t    8636 allocs/op",
            "extra": "1524 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 747846,
            "unit": "ns/op",
            "extra": "1524 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690741,
            "unit": "B/op",
            "extra": "1524 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1524 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 163773,
            "unit": "ns/op\t  153164 B/op\t    1891 allocs/op",
            "extra": "6270 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 163773,
            "unit": "ns/op",
            "extra": "6270 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 153164,
            "unit": "B/op",
            "extra": "6270 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1891,
            "unit": "allocs/op",
            "extra": "6270 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 408843,
            "unit": "ns/op\t  367478 B/op\t    4713 allocs/op",
            "extra": "2786 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 408843,
            "unit": "ns/op",
            "extra": "2786 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367478,
            "unit": "B/op",
            "extra": "2786 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2786 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 436720,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "2746 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 436720,
            "unit": "ns/op",
            "extra": "2746 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "2746 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2746 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 812100,
            "unit": "ns/op\t  780045 B/op\t    9776 allocs/op",
            "extra": "1434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 812100,
            "unit": "ns/op",
            "extra": "1434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780045,
            "unit": "B/op",
            "extra": "1434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1434 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791218558076,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 74484,
            "unit": "ns/op\t   72235 B/op\t     842 allocs/op",
            "extra": "15703 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 74484,
            "unit": "ns/op",
            "extra": "15703 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72235,
            "unit": "B/op",
            "extra": "15703 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15703 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 83167,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "13738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 83167,
            "unit": "ns/op",
            "extra": "13738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "13738 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "13738 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 474231,
            "unit": "ns/op\t  473097 B/op\t    5649 allocs/op",
            "extra": "2427 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 474231,
            "unit": "ns/op",
            "extra": "2427 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 473097,
            "unit": "B/op",
            "extra": "2427 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5649,
            "unit": "allocs/op",
            "extra": "2427 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1436385,
            "unit": "ns/op\t 1423981 B/op\t   17565 allocs/op",
            "extra": "842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1436385,
            "unit": "ns/op",
            "extra": "842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423981,
            "unit": "B/op",
            "extra": "842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "842 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2252,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "528193 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2252,
            "unit": "ns/op",
            "extra": "528193 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "528193 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "528193 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 393475,
            "unit": "ns/op\t  363142 B/op\t    4626 allocs/op",
            "extra": "2928 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 393475,
            "unit": "ns/op",
            "extra": "2928 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363142,
            "unit": "B/op",
            "extra": "2928 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2928 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3760,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "312513 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3760,
            "unit": "ns/op",
            "extra": "312513 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "312513 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "312513 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 735782,
            "unit": "ns/op\t  690741 B/op\t    8636 allocs/op",
            "extra": "1605 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 735782,
            "unit": "ns/op",
            "extra": "1605 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690741,
            "unit": "B/op",
            "extra": "1605 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1605 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 169018,
            "unit": "ns/op\t  159472 B/op\t    1969 allocs/op",
            "extra": "6961 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 169018,
            "unit": "ns/op",
            "extra": "6961 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 159472,
            "unit": "B/op",
            "extra": "6961 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1969,
            "unit": "allocs/op",
            "extra": "6961 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 403353,
            "unit": "ns/op\t  367481 B/op\t    4713 allocs/op",
            "extra": "2955 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 403353,
            "unit": "ns/op",
            "extra": "2955 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367481,
            "unit": "B/op",
            "extra": "2955 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2955 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 495431,
            "unit": "ns/op\t  414441 B/op\t    4981 allocs/op",
            "extra": "2750 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 495431,
            "unit": "ns/op",
            "extra": "2750 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414441,
            "unit": "B/op",
            "extra": "2750 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2750 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 809456,
            "unit": "ns/op\t  780066 B/op\t    9776 allocs/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 809456,
            "unit": "ns/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780066,
            "unit": "B/op",
            "extra": "1431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1431 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791297599406,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 68291,
            "unit": "ns/op\t   72363 B/op\t     842 allocs/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 68291,
            "unit": "ns/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72363,
            "unit": "B/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 75939,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "14946 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 75939,
            "unit": "ns/op",
            "extra": "14946 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "14946 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14946 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 438818,
            "unit": "ns/op\t  462219 B/op\t    5523 allocs/op",
            "extra": "2575 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 438818,
            "unit": "ns/op",
            "extra": "2575 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 462219,
            "unit": "B/op",
            "extra": "2575 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5523,
            "unit": "allocs/op",
            "extra": "2575 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1368203,
            "unit": "ns/op\t 1423956 B/op\t   17565 allocs/op",
            "extra": "853 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1368203,
            "unit": "ns/op",
            "extra": "853 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423956,
            "unit": "B/op",
            "extra": "853 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "853 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2217,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "544522 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2217,
            "unit": "ns/op",
            "extra": "544522 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "544522 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "544522 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 372721,
            "unit": "ns/op\t  363147 B/op\t    4626 allocs/op",
            "extra": "3036 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 372721,
            "unit": "ns/op",
            "extra": "3036 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363147,
            "unit": "B/op",
            "extra": "3036 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "3036 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3483,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "331882 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3483,
            "unit": "ns/op",
            "extra": "331882 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "331882 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "331882 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 689559,
            "unit": "ns/op\t  690741 B/op\t    8636 allocs/op",
            "extra": "1726 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 689559,
            "unit": "ns/op",
            "extra": "1726 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690741,
            "unit": "B/op",
            "extra": "1726 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1726 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 160020,
            "unit": "ns/op\t  158283 B/op\t    1955 allocs/op",
            "extra": "6586 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 160020,
            "unit": "ns/op",
            "extra": "6586 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158283,
            "unit": "B/op",
            "extra": "6586 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1955,
            "unit": "allocs/op",
            "extra": "6586 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 380859,
            "unit": "ns/op\t  367481 B/op\t    4713 allocs/op",
            "extra": "3092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 380859,
            "unit": "ns/op",
            "extra": "3092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367481,
            "unit": "B/op",
            "extra": "3092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "3092 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 404935,
            "unit": "ns/op\t  414439 B/op\t    4981 allocs/op",
            "extra": "2857 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 404935,
            "unit": "ns/op",
            "extra": "2857 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414439,
            "unit": "B/op",
            "extra": "2857 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2857 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 760240,
            "unit": "ns/op\t  780060 B/op\t    9776 allocs/op",
            "extra": "1510 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 760240,
            "unit": "ns/op",
            "extra": "1510 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780060,
            "unit": "B/op",
            "extra": "1510 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1510 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791385198690,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 40098,
            "unit": "ns/op\t   72255 B/op\t     842 allocs/op",
            "extra": "30181 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 40098,
            "unit": "ns/op",
            "extra": "30181 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72255,
            "unit": "B/op",
            "extra": "30181 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "30181 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 46791,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "25446 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 46791,
            "unit": "ns/op",
            "extra": "25446 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "25446 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "25446 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 252830,
            "unit": "ns/op\t  471218 B/op\t    5625 allocs/op",
            "extra": "4315 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 252830,
            "unit": "ns/op",
            "extra": "4315 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 471218,
            "unit": "B/op",
            "extra": "4315 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5625,
            "unit": "allocs/op",
            "extra": "4315 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 797362,
            "unit": "ns/op\t 1423978 B/op\t   17565 allocs/op",
            "extra": "1567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 797362,
            "unit": "ns/op",
            "extra": "1567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423978,
            "unit": "B/op",
            "extra": "1567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1567 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1226,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "956476 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1226,
            "unit": "ns/op",
            "extra": "956476 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "956476 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "956476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 210750,
            "unit": "ns/op\t  363150 B/op\t    4626 allocs/op",
            "extra": "5668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 210750,
            "unit": "ns/op",
            "extra": "5668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363150,
            "unit": "B/op",
            "extra": "5668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "5668 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2063,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "541088 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2063,
            "unit": "ns/op",
            "extra": "541088 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "541088 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "541088 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 412237,
            "unit": "ns/op\t  690750 B/op\t    8636 allocs/op",
            "extra": "2925 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 412237,
            "unit": "ns/op",
            "extra": "2925 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690750,
            "unit": "B/op",
            "extra": "2925 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2925 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 83321,
            "unit": "ns/op\t  154045 B/op\t    1903 allocs/op",
            "extra": "13659 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 83321,
            "unit": "ns/op",
            "extra": "13659 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 154045,
            "unit": "B/op",
            "extra": "13659 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1903,
            "unit": "allocs/op",
            "extra": "13659 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 207207,
            "unit": "ns/op\t  367474 B/op\t    4713 allocs/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 207207,
            "unit": "ns/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367474,
            "unit": "B/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 229225,
            "unit": "ns/op\t  414438 B/op\t    4981 allocs/op",
            "extra": "5107 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 229225,
            "unit": "ns/op",
            "extra": "5107 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414438,
            "unit": "B/op",
            "extra": "5107 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5107 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 446202,
            "unit": "ns/op\t  780059 B/op\t    9776 allocs/op",
            "extra": "2676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 446202,
            "unit": "ns/op",
            "extra": "2676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780059,
            "unit": "B/op",
            "extra": "2676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "2676 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791472107201,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73253,
            "unit": "ns/op\t   72460 B/op\t     842 allocs/op",
            "extra": "17070 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73253,
            "unit": "ns/op",
            "extra": "17070 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72460,
            "unit": "B/op",
            "extra": "17070 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "17070 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 76963,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "15597 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 76963,
            "unit": "ns/op",
            "extra": "15597 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "15597 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "15597 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 443573,
            "unit": "ns/op\t  463153 B/op\t    5532 allocs/op",
            "extra": "2769 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 443573,
            "unit": "ns/op",
            "extra": "2769 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463153,
            "unit": "B/op",
            "extra": "2769 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5532,
            "unit": "allocs/op",
            "extra": "2769 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1367398,
            "unit": "ns/op\t 1423950 B/op\t   17565 allocs/op",
            "extra": "871 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1367398,
            "unit": "ns/op",
            "extra": "871 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423950,
            "unit": "B/op",
            "extra": "871 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "871 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2224,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "539029 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2224,
            "unit": "ns/op",
            "extra": "539029 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "539029 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "539029 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 369866,
            "unit": "ns/op\t  363143 B/op\t    4626 allocs/op",
            "extra": "2960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 369866,
            "unit": "ns/op",
            "extra": "2960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363143,
            "unit": "B/op",
            "extra": "2960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2960 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3671,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "335326 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3671,
            "unit": "ns/op",
            "extra": "335326 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "335326 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "335326 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 681338,
            "unit": "ns/op\t  690742 B/op\t    8636 allocs/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 681338,
            "unit": "ns/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690742,
            "unit": "B/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 156077,
            "unit": "ns/op\t  157121 B/op\t    1941 allocs/op",
            "extra": "7588 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 156077,
            "unit": "ns/op",
            "extra": "7588 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 157121,
            "unit": "B/op",
            "extra": "7588 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1941,
            "unit": "allocs/op",
            "extra": "7588 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 379021,
            "unit": "ns/op\t  367475 B/op\t    4713 allocs/op",
            "extra": "2980 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 379021,
            "unit": "ns/op",
            "extra": "2980 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367475,
            "unit": "B/op",
            "extra": "2980 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2980 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 404664,
            "unit": "ns/op\t  414440 B/op\t    4981 allocs/op",
            "extra": "2913 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 404664,
            "unit": "ns/op",
            "extra": "2913 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414440,
            "unit": "B/op",
            "extra": "2913 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2913 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 762042,
            "unit": "ns/op\t  780069 B/op\t    9776 allocs/op",
            "extra": "1519 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 762042,
            "unit": "ns/op",
            "extra": "1519 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780069,
            "unit": "B/op",
            "extra": "1519 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1519 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791557636989,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 53781,
            "unit": "ns/op\t   72394 B/op\t     842 allocs/op",
            "extra": "21826 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 53781,
            "unit": "ns/op",
            "extra": "21826 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72394,
            "unit": "B/op",
            "extra": "21826 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "21826 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 62415,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 62415,
            "unit": "ns/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 346508,
            "unit": "ns/op\t  457334 B/op\t    5463 allocs/op",
            "extra": "3003 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 346508,
            "unit": "ns/op",
            "extra": "3003 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 457334,
            "unit": "B/op",
            "extra": "3003 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5463,
            "unit": "allocs/op",
            "extra": "3003 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1084515,
            "unit": "ns/op\t 1423942 B/op\t   17565 allocs/op",
            "extra": "1074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1084515,
            "unit": "ns/op",
            "extra": "1074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423942,
            "unit": "B/op",
            "extra": "1074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "1074 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1710,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "672493 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1710,
            "unit": "ns/op",
            "extra": "672493 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "672493 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "672493 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 287244,
            "unit": "ns/op\t  363141 B/op\t    4626 allocs/op",
            "extra": "3944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 287244,
            "unit": "ns/op",
            "extra": "3944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363141,
            "unit": "B/op",
            "extra": "3944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "3944 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2751,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "423066 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2751,
            "unit": "ns/op",
            "extra": "423066 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "423066 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "423066 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 549550,
            "unit": "ns/op\t  690745 B/op\t    8636 allocs/op",
            "extra": "2119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 549550,
            "unit": "ns/op",
            "extra": "2119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690745,
            "unit": "B/op",
            "extra": "2119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "2119 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 124152,
            "unit": "ns/op\t  161609 B/op\t    1996 allocs/op",
            "extra": "9261 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 124152,
            "unit": "ns/op",
            "extra": "9261 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 161609,
            "unit": "B/op",
            "extra": "9261 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1996,
            "unit": "allocs/op",
            "extra": "9261 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 298530,
            "unit": "ns/op\t  367479 B/op\t    4713 allocs/op",
            "extra": "3874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 298530,
            "unit": "ns/op",
            "extra": "3874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367479,
            "unit": "B/op",
            "extra": "3874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "3874 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 321350,
            "unit": "ns/op\t  414437 B/op\t    4981 allocs/op",
            "extra": "3530 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 321350,
            "unit": "ns/op",
            "extra": "3530 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414437,
            "unit": "B/op",
            "extra": "3530 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3530 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 604262,
            "unit": "ns/op\t  780063 B/op\t    9776 allocs/op",
            "extra": "1972 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 604262,
            "unit": "ns/op",
            "extra": "1972 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780063,
            "unit": "B/op",
            "extra": "1972 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1972 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49063b65846bbc5f4f4aaddf8efac466ca337848",
          "message": "ci: run ISO 20022 parse/write Go benchmarks in this repository (#69)",
          "timestamp": "2026-09-14T18:43:57Z",
          "url": "https://github.com/moov-io/wire20022/commit/49063b65846bbc5f4f4aaddf8efac466ca337848"
        },
        "date": 1791641364453,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73939,
            "unit": "ns/op\t   72279 B/op\t     842 allocs/op",
            "extra": "15878 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73939,
            "unit": "ns/op",
            "extra": "15878 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72279,
            "unit": "B/op",
            "extra": "15878 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15878 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 81464,
            "unit": "ns/op\t   72150 B/op\t     955 allocs/op",
            "extra": "14696 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 81464,
            "unit": "ns/op",
            "extra": "14696 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "14696 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14696 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 482634,
            "unit": "ns/op\t  475845 B/op\t    5689 allocs/op",
            "extra": "2266 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 482634,
            "unit": "ns/op",
            "extra": "2266 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 475845,
            "unit": "B/op",
            "extra": "2266 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5689,
            "unit": "allocs/op",
            "extra": "2266 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1447614,
            "unit": "ns/op\t 1423973 B/op\t   17565 allocs/op",
            "extra": "825 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1447614,
            "unit": "ns/op",
            "extra": "825 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423973,
            "unit": "B/op",
            "extra": "825 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "825 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2264,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "521043 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2264,
            "unit": "ns/op",
            "extra": "521043 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "521043 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "521043 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 400244,
            "unit": "ns/op\t  363148 B/op\t    4626 allocs/op",
            "extra": "2791 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 400244,
            "unit": "ns/op",
            "extra": "2791 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363148,
            "unit": "B/op",
            "extra": "2791 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2791 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3760,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "320988 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3760,
            "unit": "ns/op",
            "extra": "320988 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "320988 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "320988 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 737821,
            "unit": "ns/op\t  690738 B/op\t    8636 allocs/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 737821,
            "unit": "ns/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690738,
            "unit": "B/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1572 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 163448,
            "unit": "ns/op\t  153589 B/op\t    1897 allocs/op",
            "extra": "6225 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 163448,
            "unit": "ns/op",
            "extra": "6225 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 153589,
            "unit": "B/op",
            "extra": "6225 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "6225 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 404285,
            "unit": "ns/op\t  367476 B/op\t    4713 allocs/op",
            "extra": "2946 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 404285,
            "unit": "ns/op",
            "extra": "2946 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367476,
            "unit": "B/op",
            "extra": "2946 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2946 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 437614,
            "unit": "ns/op\t  414440 B/op\t    4981 allocs/op",
            "extra": "2608 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 437614,
            "unit": "ns/op",
            "extra": "2608 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414440,
            "unit": "B/op",
            "extra": "2608 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2608 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 810419,
            "unit": "ns/op\t  780049 B/op\t    9776 allocs/op",
            "extra": "1442 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 810419,
            "unit": "ns/op",
            "extra": "1442 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780049,
            "unit": "B/op",
            "extra": "1442 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1442 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "id": "ceda5fa82d6f6633e773811308aef524080b3076",
          "message": "fix(deps): restore compatible fedwire20022 revision\n\nRenovate #70 set go.mod to fedwire20022 v0.3.5 without go.sum hashes.\nTagged releases dropped gen/<MessageType>/<version> packages this\nmodule still imports, so tidy cannot record v0.3.5. Pin the last\nrevision that builds and ignore further fedwire20022 updates.",
          "timestamp": "2026-10-14T14:17:35Z",
          "url": "https://github.com/moov-io/wire20022/commit/ceda5fa82d6f6633e773811308aef524080b3076"
        },
        "date": 1791987543099,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 75507,
            "unit": "ns/op\t   72285 B/op\t     842 allocs/op",
            "extra": "13262 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 75507,
            "unit": "ns/op",
            "extra": "13262 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72285,
            "unit": "B/op",
            "extra": "13262 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "13262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 83559,
            "unit": "ns/op\t   72149 B/op\t     955 allocs/op",
            "extra": "14286 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 83559,
            "unit": "ns/op",
            "extra": "14286 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72149,
            "unit": "B/op",
            "extra": "14286 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14286 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 477221,
            "unit": "ns/op\t  463633 B/op\t    5546 allocs/op",
            "extra": "2545 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 477221,
            "unit": "ns/op",
            "extra": "2545 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463633,
            "unit": "B/op",
            "extra": "2545 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5546,
            "unit": "allocs/op",
            "extra": "2545 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1475646,
            "unit": "ns/op\t 1423921 B/op\t   17565 allocs/op",
            "extra": "814 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1475646,
            "unit": "ns/op",
            "extra": "814 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423921,
            "unit": "B/op",
            "extra": "814 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17565,
            "unit": "allocs/op",
            "extra": "814 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2313,
            "unit": "ns/op\t    1024 B/op\t      18 allocs/op",
            "extra": "521278 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2313,
            "unit": "ns/op",
            "extra": "521278 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "521278 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "521278 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 411127,
            "unit": "ns/op\t  363142 B/op\t    4626 allocs/op",
            "extra": "2793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 411127,
            "unit": "ns/op",
            "extra": "2793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363142,
            "unit": "B/op",
            "extra": "2793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4626,
            "unit": "allocs/op",
            "extra": "2793 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3810,
            "unit": "ns/op\t    3745 B/op\t      41 allocs/op",
            "extra": "311805 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3810,
            "unit": "ns/op",
            "extra": "311805 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3745,
            "unit": "B/op",
            "extra": "311805 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "311805 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 756459,
            "unit": "ns/op\t  690734 B/op\t    8636 allocs/op",
            "extra": "1539 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 756459,
            "unit": "ns/op",
            "extra": "1539 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690734,
            "unit": "B/op",
            "extra": "1539 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8636,
            "unit": "allocs/op",
            "extra": "1539 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 172654,
            "unit": "ns/op\t  155295 B/op\t    1918 allocs/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 172654,
            "unit": "ns/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155295,
            "unit": "B/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1918,
            "unit": "allocs/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 442364,
            "unit": "ns/op\t  367476 B/op\t    4713 allocs/op",
            "extra": "2679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 442364,
            "unit": "ns/op",
            "extra": "2679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367476,
            "unit": "B/op",
            "extra": "2679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4713,
            "unit": "allocs/op",
            "extra": "2679 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 443271,
            "unit": "ns/op\t  414435 B/op\t    4981 allocs/op",
            "extra": "2552 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 443271,
            "unit": "ns/op",
            "extra": "2552 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414435,
            "unit": "B/op",
            "extra": "2552 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2552 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 829056,
            "unit": "ns/op\t  780056 B/op\t    9776 allocs/op",
            "extra": "1429 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 829056,
            "unit": "ns/op",
            "extra": "1429 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 780056,
            "unit": "B/op",
            "extra": "1429 times\n4 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9776,
            "unit": "allocs/op",
            "extra": "1429 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "id": "a14ce1c7051454cb503ef6526c48e1ef53dd363c",
          "message": "ci: store median of 6 bench samples at 2 CPUs\n\nRun go test -count=6 -cpu=2 and collapse each benchmark to a median\nline before github-action-benchmark records it. Raise alert-threshold\nto 150% and pin ubuntu-24.04.\n\nDrop BenchmarkCustomerCreditTransfer from the suite; CreateDocument\nstill fatals on UniqueEndToEndTransactionRef.",
          "timestamp": "2026-10-14T14:53:19Z",
          "url": "https://github.com/moov-io/wire20022/commit/a14ce1c7051454cb503ef6526c48e1ef53dd363c"
        },
        "date": 1791989845075,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 66922,
            "unit": "ns/op\t72074 B/op\t842 allocs/op",
            "extra": "17768 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 66922,
            "unit": "ns/op",
            "extra": "17768 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72074,
            "unit": "B/op",
            "extra": "17768 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "17768 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 74605,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "15955 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 74605,
            "unit": "ns/op",
            "extra": "15955 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "15955 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "15955 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 429557.5,
            "unit": "ns/op\t461886 B/op\t5532 allocs/op",
            "extra": "2692 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 429557.5,
            "unit": "ns/op",
            "extra": "2692 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461886,
            "unit": "B/op",
            "extra": "2692 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5532,
            "unit": "allocs/op",
            "extra": "2692 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1318103.5,
            "unit": "ns/op\t1423571 B/op\t17563 allocs/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1318103.5,
            "unit": "ns/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423571,
            "unit": "B/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2186,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "511616 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2186,
            "unit": "ns/op",
            "extra": "511616 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "511616 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "511616 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 355698.5,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "3225 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 355698.5,
            "unit": "ns/op",
            "extra": "3225 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "3225 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3225 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3409.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "337798 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3409.5,
            "unit": "ns/op",
            "extra": "337798 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "337798 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "337798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 675666.5,
            "unit": "ns/op\t690568 B/op\t8635 allocs/op",
            "extra": "1753 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 675666.5,
            "unit": "ns/op",
            "extra": "1753 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690568,
            "unit": "B/op",
            "extra": "1753 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1753 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 156523,
            "unit": "ns/op\t163120 B/op\t2014 allocs/op",
            "extra": "7130 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 156523,
            "unit": "ns/op",
            "extra": "7130 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 163120,
            "unit": "B/op",
            "extra": "7130 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 2014,
            "unit": "allocs/op",
            "extra": "7130 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 366632.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "3135 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 366632.5,
            "unit": "ns/op",
            "extra": "3135 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "3135 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3135 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 384517.5,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3034 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 384517.5,
            "unit": "ns/op",
            "extra": "3034 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3034 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3034 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 724791.5,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "1629 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 724791.5,
            "unit": "ns/op",
            "extra": "1629 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "1629 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1629 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "id": "473ad635ed3a68beac7e7c095104676c1b4699ec",
          "message": "ci: keep bench.yml on ubuntu-24.04\n\nRenovate automerged ubuntu-26.04 onto the benchmark workflow. Pin\n24.04 again and ignore that package in bench.yml so nightly samples\nstay comparable.",
          "timestamp": "2026-10-14T14:59:56Z",
          "url": "https://github.com/moov-io/wire20022/commit/473ad635ed3a68beac7e7c095104676c1b4699ec"
        },
        "date": 1791991173156,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73381.5,
            "unit": "ns/op\t72068 B/op\t842 allocs/op",
            "extra": "16206 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73381.5,
            "unit": "ns/op",
            "extra": "16206 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72068,
            "unit": "B/op",
            "extra": "16206 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16206 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 80564,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14757 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 80564,
            "unit": "ns/op",
            "extra": "14757 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14757 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14757 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 456026.5,
            "unit": "ns/op\t467054 B/op\t5584 allocs/op",
            "extra": "2550 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 456026.5,
            "unit": "ns/op",
            "extra": "2550 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467054,
            "unit": "B/op",
            "extra": "2550 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5584,
            "unit": "allocs/op",
            "extra": "2550 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1381240.5,
            "unit": "ns/op\t1423576 B/op\t17563 allocs/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1381240.5,
            "unit": "ns/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423576,
            "unit": "B/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2251,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "500338 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2251,
            "unit": "ns/op",
            "extra": "500338 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "500338 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "500338 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 383572,
            "unit": "ns/op\t363061 B/op\t4625 allocs/op",
            "extra": "3037 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 383572,
            "unit": "ns/op",
            "extra": "3037 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363061,
            "unit": "B/op",
            "extra": "3037 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3037 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3638,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "324103 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3638,
            "unit": "ns/op",
            "extra": "324103 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "324103 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "324103 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 704230.5,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "1676 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 704230.5,
            "unit": "ns/op",
            "extra": "1676 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "1676 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1676 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 161474,
            "unit": "ns/op\t155242 B/op\t1918 allocs/op",
            "extra": "7038 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 161474,
            "unit": "ns/op",
            "extra": "7038 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155242,
            "unit": "B/op",
            "extra": "7038 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1918,
            "unit": "allocs/op",
            "extra": "7038 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 392566.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "2968 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 392566.5,
            "unit": "ns/op",
            "extra": "2968 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "2968 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2968 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 420096,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 420096,
            "unit": "ns/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 786832.5,
            "unit": "ns/op\t779853 B/op\t9775 allocs/op",
            "extra": "1509 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 786832.5,
            "unit": "ns/op",
            "extra": "1509 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779853,
            "unit": "B/op",
            "extra": "1509 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1509 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "id": "473ad635ed3a68beac7e7c095104676c1b4699ec",
          "message": "ci: keep bench.yml on ubuntu-24.04\n\nRenovate automerged ubuntu-26.04 onto the benchmark workflow. Pin\n24.04 again and ignore that package in bench.yml so nightly samples\nstay comparable.",
          "timestamp": "2026-10-14T14:59:56Z",
          "url": "https://github.com/moov-io/wire20022/commit/473ad635ed3a68beac7e7c095104676c1b4699ec"
        },
        "date": 1791991799190,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 74736,
            "unit": "ns/op\t72112 B/op\t842 allocs/op",
            "extra": "16197 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 74736,
            "unit": "ns/op",
            "extra": "16197 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72112,
            "unit": "B/op",
            "extra": "16197 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16197 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 82087,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14600 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 82087,
            "unit": "ns/op",
            "extra": "14600 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14600 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14600 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 465212,
            "unit": "ns/op\t468666 B/op\t5606 allocs/op",
            "extra": "2580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 465212,
            "unit": "ns/op",
            "extra": "2580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 468666,
            "unit": "B/op",
            "extra": "2580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5606,
            "unit": "allocs/op",
            "extra": "2580 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1420297.5,
            "unit": "ns/op\t1423580 B/op\t17563 allocs/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1420297.5,
            "unit": "ns/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423580,
            "unit": "B/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2314.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "492876 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2314.5,
            "unit": "ns/op",
            "extra": "492876 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "492876 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "492876 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 393725,
            "unit": "ns/op\t363059 B/op\t4625 allocs/op",
            "extra": "2946 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 393725,
            "unit": "ns/op",
            "extra": "2946 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363059,
            "unit": "B/op",
            "extra": "2946 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "2946 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3705,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "313021 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3705,
            "unit": "ns/op",
            "extra": "313021 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "313021 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "313021 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 727123,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1639 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 727123,
            "unit": "ns/op",
            "extra": "1639 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1639 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1639 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 163058.5,
            "unit": "ns/op\t151731 B/op\t1874 allocs/op",
            "extra": "6878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 163058.5,
            "unit": "ns/op",
            "extra": "6878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151731,
            "unit": "B/op",
            "extra": "6878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1874,
            "unit": "allocs/op",
            "extra": "6878 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 400972.5,
            "unit": "ns/op\t367394 B/op\t4712 allocs/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 400972.5,
            "unit": "ns/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367394,
            "unit": "B/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 428864,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2750 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 428864,
            "unit": "ns/op",
            "extra": "2750 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2750 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2750 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 801463,
            "unit": "ns/op\t779847 B/op\t9775 allocs/op",
            "extra": "1478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 801463,
            "unit": "ns/op",
            "extra": "1478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779847,
            "unit": "B/op",
            "extra": "1478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1478 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "committer": {
            "name": "Adam Shannon",
            "username": "adamdecaf",
            "email": "adamkshannon@gmail.com"
          },
          "id": "473ad635ed3a68beac7e7c095104676c1b4699ec",
          "message": "ci: keep bench.yml on ubuntu-24.04\n\nRenovate automerged ubuntu-26.04 onto the benchmark workflow. Pin\n24.04 again and ignore that package in bench.yml so nightly samples\nstay comparable.",
          "timestamp": "2026-10-14T14:59:56Z",
          "url": "https://github.com/moov-io/wire20022/commit/473ad635ed3a68beac7e7c095104676c1b4699ec"
        },
        "date": 1792069352041,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52482.5,
            "unit": "ns/op\t72050 B/op\t842 allocs/op",
            "extra": "22744 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52482.5,
            "unit": "ns/op",
            "extra": "22744 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72050,
            "unit": "B/op",
            "extra": "22744 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22744 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 58372,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20641 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 58372,
            "unit": "ns/op",
            "extra": "20641 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20641 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20641 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 331937,
            "unit": "ns/op\t466106 B/op\t5584 allocs/op",
            "extra": "3432 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 331937,
            "unit": "ns/op",
            "extra": "3432 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466106,
            "unit": "B/op",
            "extra": "3432 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5584,
            "unit": "allocs/op",
            "extra": "3432 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1017298,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "1164 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1017298,
            "unit": "ns/op",
            "extra": "1164 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "1164 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1164 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1683.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "666667 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1683.5,
            "unit": "ns/op",
            "extra": "666667 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "666667 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "666667 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 281758.5,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 281758.5,
            "unit": "ns/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2652.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "435456 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2652.5,
            "unit": "ns/op",
            "extra": "435456 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "435456 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "435456 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 517680,
            "unit": "ns/op\t690566 B/op\t8635 allocs/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 517680,
            "unit": "ns/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690566,
            "unit": "B/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 114759.5,
            "unit": "ns/op\t154946 B/op\t1914 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 114759.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 154946,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1914,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 282003.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4137 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 282003.5,
            "unit": "ns/op",
            "extra": "4137 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4137 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4137 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 305687.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 305687.5,
            "unit": "ns/op",
            "extra": "3801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3801 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 577467,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "2044 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 577467,
            "unit": "ns/op",
            "extra": "2044 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "2044 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2044 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd",
          "message": "chore(deps): update github/codeql-action action to v4.39.0 (#72)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T15:12:31Z",
          "url": "https://github.com/moov-io/wire20022/commit/dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd"
        },
        "date": 1792155520313,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 72774.5,
            "unit": "ns/op\t72124 B/op\t842 allocs/op",
            "extra": "16525 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 72774.5,
            "unit": "ns/op",
            "extra": "16525 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72124,
            "unit": "B/op",
            "extra": "16525 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16525 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 79460,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "15096 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 79460,
            "unit": "ns/op",
            "extra": "15096 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "15096 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "15096 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 451668,
            "unit": "ns/op\t466461 B/op\t5579 allocs/op",
            "extra": "2674 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 451668,
            "unit": "ns/op",
            "extra": "2674 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466461,
            "unit": "B/op",
            "extra": "2674 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5579,
            "unit": "allocs/op",
            "extra": "2674 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1368385.5,
            "unit": "ns/op\t1423582 B/op\t17563 allocs/op",
            "extra": "878 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1368385.5,
            "unit": "ns/op",
            "extra": "878 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423582,
            "unit": "B/op",
            "extra": "878 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2216.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "516050 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2216.5,
            "unit": "ns/op",
            "extra": "516050 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "516050 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "516050 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 381141,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "3075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 381141,
            "unit": "ns/op",
            "extra": "3075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "3075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3075 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3611,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "324046 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3611,
            "unit": "ns/op",
            "extra": "324046 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "324046 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "324046 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 695515,
            "unit": "ns/op\t690563 B/op\t8635 allocs/op",
            "extra": "1718 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 695515,
            "unit": "ns/op",
            "extra": "1718 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690563,
            "unit": "B/op",
            "extra": "1718 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 152704.5,
            "unit": "ns/op\t148804 B/op\t1838 allocs/op",
            "extra": "7144 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 152704.5,
            "unit": "ns/op",
            "extra": "7144 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 148804,
            "unit": "B/op",
            "extra": "7144 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1838,
            "unit": "allocs/op",
            "extra": "7144 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 390629,
            "unit": "ns/op\t367397 B/op\t4712 allocs/op",
            "extra": "2983 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 390629,
            "unit": "ns/op",
            "extra": "2983 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367397,
            "unit": "B/op",
            "extra": "2983 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2983 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 412906.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2815 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 412906.5,
            "unit": "ns/op",
            "extra": "2815 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2815 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2815 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 773135.5,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "1550 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 773135.5,
            "unit": "ns/op",
            "extra": "1550 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "1550 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1550 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd",
          "message": "chore(deps): update github/codeql-action action to v4.39.0 (#72)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T15:12:31Z",
          "url": "https://github.com/moov-io/wire20022/commit/dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd"
        },
        "date": 1792238225245,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73774,
            "unit": "ns/op\t72058 B/op\t842 allocs/op",
            "extra": "16424 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73774,
            "unit": "ns/op",
            "extra": "16424 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72058,
            "unit": "B/op",
            "extra": "16424 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16424 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 80186,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "15038 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 80186,
            "unit": "ns/op",
            "extra": "15038 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "15038 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "15038 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 458461,
            "unit": "ns/op\t467068 B/op\t5592 allocs/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 458461,
            "unit": "ns/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467068,
            "unit": "B/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5592,
            "unit": "allocs/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1389198.5,
            "unit": "ns/op\t1423584 B/op\t17563 allocs/op",
            "extra": "865 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1389198.5,
            "unit": "ns/op",
            "extra": "865 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423584,
            "unit": "B/op",
            "extra": "865 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "865 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2247,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "506571 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2247,
            "unit": "ns/op",
            "extra": "506571 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "506571 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "506571 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 385830.5,
            "unit": "ns/op\t363064 B/op\t4625 allocs/op",
            "extra": "3043 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 385830.5,
            "unit": "ns/op",
            "extra": "3043 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363064,
            "unit": "B/op",
            "extra": "3043 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3043 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3665,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "317797 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3665,
            "unit": "ns/op",
            "extra": "317797 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "317797 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "317797 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 718073.5,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 718073.5,
            "unit": "ns/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 163053.5,
            "unit": "ns/op\t159737 B/op\t1973 allocs/op",
            "extra": "7195 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 163053.5,
            "unit": "ns/op",
            "extra": "7195 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 159737,
            "unit": "B/op",
            "extra": "7195 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1973,
            "unit": "allocs/op",
            "extra": "7195 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 390875,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "2949 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 390875,
            "unit": "ns/op",
            "extra": "2949 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "2949 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2949 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 419575.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2858 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 419575.5,
            "unit": "ns/op",
            "extra": "2858 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2858 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2858 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 781889,
            "unit": "ns/op\t779860 B/op\t9775 allocs/op",
            "extra": "1530 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 781889,
            "unit": "ns/op",
            "extra": "1530 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779860,
            "unit": "B/op",
            "extra": "1530 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1530 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd",
          "message": "chore(deps): update github/codeql-action action to v4.39.0 (#72)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T15:12:31Z",
          "url": "https://github.com/moov-io/wire20022/commit/dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd"
        },
        "date": 1792326305884,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38242,
            "unit": "ns/op\t72144 B/op\t842 allocs/op",
            "extra": "31436 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38242,
            "unit": "ns/op",
            "extra": "31436 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72144,
            "unit": "B/op",
            "extra": "31436 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "31436 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 43192.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "28102 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 43192.5,
            "unit": "ns/op",
            "extra": "28102 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "28102 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "28102 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 251094,
            "unit": "ns/op\t468532 B/op\t5602 allocs/op",
            "extra": "4754 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 251094,
            "unit": "ns/op",
            "extra": "4754 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 468532,
            "unit": "B/op",
            "extra": "4754 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5602,
            "unit": "allocs/op",
            "extra": "4754 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 757268.5,
            "unit": "ns/op\t1423570 B/op\t17563 allocs/op",
            "extra": "1569 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 757268.5,
            "unit": "ns/op",
            "extra": "1569 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423570,
            "unit": "B/op",
            "extra": "1569 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1569 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1237,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "909918 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1237,
            "unit": "ns/op",
            "extra": "909918 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "909918 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "909918 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 202783,
            "unit": "ns/op\t363061 B/op\t4625 allocs/op",
            "extra": "5803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 202783,
            "unit": "ns/op",
            "extra": "5803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363061,
            "unit": "B/op",
            "extra": "5803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5803 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2045.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "558824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2045.5,
            "unit": "ns/op",
            "extra": "558824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "558824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "558824 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 395698.5,
            "unit": "ns/op\t690555 B/op\t8635 allocs/op",
            "extra": "2936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 395698.5,
            "unit": "ns/op",
            "extra": "2936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690555,
            "unit": "B/op",
            "extra": "2936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2936 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 85889,
            "unit": "ns/op\t153822 B/op\t1900 allocs/op",
            "extra": "13432 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 85889,
            "unit": "ns/op",
            "extra": "13432 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 153822,
            "unit": "B/op",
            "extra": "13432 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1900,
            "unit": "allocs/op",
            "extra": "13432 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 215209,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "5354 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 215209,
            "unit": "ns/op",
            "extra": "5354 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "5354 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5354 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 230886.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "5107 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 230886.5,
            "unit": "ns/op",
            "extra": "5107 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "5107 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5107 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 431062,
            "unit": "ns/op\t779864 B/op\t9775 allocs/op",
            "extra": "2683 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 431062,
            "unit": "ns/op",
            "extra": "2683 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779864,
            "unit": "B/op",
            "extra": "2683 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2683 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd",
          "message": "chore(deps): update github/codeql-action action to v4.39.0 (#72)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T15:12:31Z",
          "url": "https://github.com/moov-io/wire20022/commit/dcdeeeaffbbc2bb369dcc2f41c636b799eaea4dd"
        },
        "date": 1792422857352,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 46746.5,
            "unit": "ns/op\t72092 B/op\t842 allocs/op",
            "extra": "25632 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 46746.5,
            "unit": "ns/op",
            "extra": "25632 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72092,
            "unit": "B/op",
            "extra": "25632 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "25632 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 51799.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "23173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 51799.5,
            "unit": "ns/op",
            "extra": "23173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "23173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "23173 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 299290,
            "unit": "ns/op\t464868 B/op\t5562 allocs/op",
            "extra": "3927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 299290,
            "unit": "ns/op",
            "extra": "3927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 464868,
            "unit": "B/op",
            "extra": "3927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5562,
            "unit": "allocs/op",
            "extra": "3927 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 966967.5,
            "unit": "ns/op\t1423576 B/op\t17563 allocs/op",
            "extra": "1228 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 966967.5,
            "unit": "ns/op",
            "extra": "1228 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423576,
            "unit": "B/op",
            "extra": "1228 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1228 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1458,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "783950 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1458,
            "unit": "ns/op",
            "extra": "783950 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "783950 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "783950 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 254144,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 254144,
            "unit": "ns/op",
            "extra": "4671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4671 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2491.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "460976 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2491.5,
            "unit": "ns/op",
            "extra": "460976 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "460976 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "460976 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 459781,
            "unit": "ns/op\t690558 B/op\t8635 allocs/op",
            "extra": "2568 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 459781,
            "unit": "ns/op",
            "extra": "2568 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690558,
            "unit": "B/op",
            "extra": "2568 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2568 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 100661.5,
            "unit": "ns/op\t152684 B/op\t1886 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 100661.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 152684,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1886,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 253656.5,
            "unit": "ns/op\t367399 B/op\t4712 allocs/op",
            "extra": "4513 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 253656.5,
            "unit": "ns/op",
            "extra": "4513 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367399,
            "unit": "B/op",
            "extra": "4513 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4513 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 267358.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4342 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 267358.5,
            "unit": "ns/op",
            "extra": "4342 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4342 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4342 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 501064,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2367 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 501064,
            "unit": "ns/op",
            "extra": "2367 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2367 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2367 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9b716076ef57e617839b50b66c575c3fb6cbfd05",
          "message": "chore(deps): update go toolchain directive to v1.27.3 (#73)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-20T12:58:46Z",
          "url": "https://github.com/moov-io/wire20022/commit/9b716076ef57e617839b50b66c575c3fb6cbfd05"
        },
        "date": 1792502093118,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52802.5,
            "unit": "ns/op\t72040 B/op\t842 allocs/op",
            "extra": "22917 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52802.5,
            "unit": "ns/op",
            "extra": "22917 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72040,
            "unit": "B/op",
            "extra": "22917 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22917 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 58086.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20778 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 58086.5,
            "unit": "ns/op",
            "extra": "20778 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20778 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20778 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 334271,
            "unit": "ns/op\t472237 B/op\t5654 allocs/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 334271,
            "unit": "ns/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 472237,
            "unit": "B/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5654,
            "unit": "allocs/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1019783,
            "unit": "ns/op\t1423572 B/op\t17563 allocs/op",
            "extra": "1173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1019783,
            "unit": "ns/op",
            "extra": "1173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423572,
            "unit": "B/op",
            "extra": "1173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1173 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1690.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "667495 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1690.5,
            "unit": "ns/op",
            "extra": "667495 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "667495 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "667495 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 278770.5,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 278770.5,
            "unit": "ns/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2641,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "435517 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2641,
            "unit": "ns/op",
            "extra": "435517 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "435517 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "435517 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 517879,
            "unit": "ns/op\t690568 B/op\t8635 allocs/op",
            "extra": "2284 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 517879,
            "unit": "ns/op",
            "extra": "2284 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690568,
            "unit": "B/op",
            "extra": "2284 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2284 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 121047,
            "unit": "ns/op\t162937 B/op\t2013 allocs/op",
            "extra": "9040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 121047,
            "unit": "ns/op",
            "extra": "9040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 162937,
            "unit": "B/op",
            "extra": "9040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 2013,
            "unit": "allocs/op",
            "extra": "9040 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 285150,
            "unit": "ns/op\t367394 B/op\t4712 allocs/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 285150,
            "unit": "ns/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367394,
            "unit": "B/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 304790.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 304790.5,
            "unit": "ns/op",
            "extra": "3824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3824 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 574025,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "2068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 574025,
            "unit": "ns/op",
            "extra": "2068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "2068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2068 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9b716076ef57e617839b50b66c575c3fb6cbfd05",
          "message": "chore(deps): update go toolchain directive to v1.27.3 (#73)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-20T12:58:46Z",
          "url": "https://github.com/moov-io/wire20022/commit/9b716076ef57e617839b50b66c575c3fb6cbfd05"
        },
        "date": 1792589035365,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52015,
            "unit": "ns/op\t72068 B/op\t842 allocs/op",
            "extra": "23192 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52015,
            "unit": "ns/op",
            "extra": "23192 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72068,
            "unit": "B/op",
            "extra": "23192 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "23192 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 57946,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20722 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 57946,
            "unit": "ns/op",
            "extra": "20722 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20722 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20722 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 334186,
            "unit": "ns/op\t466195 B/op\t5581 allocs/op",
            "extra": "3476 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 334186,
            "unit": "ns/op",
            "extra": "3476 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466195,
            "unit": "B/op",
            "extra": "3476 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5581,
            "unit": "allocs/op",
            "extra": "3476 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1022810.5,
            "unit": "ns/op\t1423572 B/op\t17563 allocs/op",
            "extra": "1166 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1022810.5,
            "unit": "ns/op",
            "extra": "1166 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423572,
            "unit": "B/op",
            "extra": "1166 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1166 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1687,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "666970 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1687,
            "unit": "ns/op",
            "extra": "666970 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "666970 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "666970 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 275559.5,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4093 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 275559.5,
            "unit": "ns/op",
            "extra": "4093 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4093 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4093 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2616.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "432672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2616.5,
            "unit": "ns/op",
            "extra": "432672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "432672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "432672 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 518921,
            "unit": "ns/op\t690568 B/op\t8635 allocs/op",
            "extra": "2275 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 518921,
            "unit": "ns/op",
            "extra": "2275 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690568,
            "unit": "B/op",
            "extra": "2275 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2275 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 112729.5,
            "unit": "ns/op\t151324 B/op\t1869 allocs/op",
            "extra": "9362 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 112729.5,
            "unit": "ns/op",
            "extra": "9362 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151324,
            "unit": "B/op",
            "extra": "9362 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1869,
            "unit": "allocs/op",
            "extra": "9362 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 283121,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 283121,
            "unit": "ns/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4068 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 302025.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3849 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 302025.5,
            "unit": "ns/op",
            "extra": "3849 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3849 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3849 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 574116.5,
            "unit": "ns/op\t779859 B/op\t9775 allocs/op",
            "extra": "2064 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 574116.5,
            "unit": "ns/op",
            "extra": "2064 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779859,
            "unit": "B/op",
            "extra": "2064 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2064 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1792675442032,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 65742,
            "unit": "ns/op\t72088 B/op\t842 allocs/op",
            "extra": "18417 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 65742,
            "unit": "ns/op",
            "extra": "18417 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72088,
            "unit": "B/op",
            "extra": "18417 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "18417 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 73793.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "16179 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 73793.5,
            "unit": "ns/op",
            "extra": "16179 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "16179 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "16179 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 423936.5,
            "unit": "ns/op\t469310 B/op\t5622 allocs/op",
            "extra": "2680 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 423936.5,
            "unit": "ns/op",
            "extra": "2680 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 469310,
            "unit": "B/op",
            "extra": "2680 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5622,
            "unit": "allocs/op",
            "extra": "2680 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1298424.5,
            "unit": "ns/op\t1423573 B/op\t17563 allocs/op",
            "extra": "927 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1298424.5,
            "unit": "ns/op",
            "extra": "927 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423573,
            "unit": "B/op",
            "extra": "927 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2056.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "561610 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2056.5,
            "unit": "ns/op",
            "extra": "561610 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "561610 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "561610 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 355029,
            "unit": "ns/op\t363063 B/op\t4625 allocs/op",
            "extra": "3381 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 355029,
            "unit": "ns/op",
            "extra": "3381 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363063,
            "unit": "B/op",
            "extra": "3381 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3498.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "335131 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3498.5,
            "unit": "ns/op",
            "extra": "335131 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "335131 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "335131 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 664494,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 664494,
            "unit": "ns/op",
            "extra": "1798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1798 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 149899.5,
            "unit": "ns/op\t158960 B/op\t1963 allocs/op",
            "extra": "7718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 149899.5,
            "unit": "ns/op",
            "extra": "7718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158960,
            "unit": "B/op",
            "extra": "7718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1963,
            "unit": "allocs/op",
            "extra": "7718 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 364550.5,
            "unit": "ns/op\t367399 B/op\t4712 allocs/op",
            "extra": "3205 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 364550.5,
            "unit": "ns/op",
            "extra": "3205 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367399,
            "unit": "B/op",
            "extra": "3205 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3205 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 378636,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3042 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 378636,
            "unit": "ns/op",
            "extra": "3042 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3042 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3042 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 722157.5,
            "unit": "ns/op\t779859 B/op\t9775 allocs/op",
            "extra": "1671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 722157.5,
            "unit": "ns/op",
            "extra": "1671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779859,
            "unit": "B/op",
            "extra": "1671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1671 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1792760540800,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 53345.5,
            "unit": "ns/op\t72041 B/op\t842 allocs/op",
            "extra": "22429 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 53345.5,
            "unit": "ns/op",
            "extra": "22429 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72041,
            "unit": "B/op",
            "extra": "22429 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22429 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 60775.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "19351 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 60775.5,
            "unit": "ns/op",
            "extra": "19351 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "19351 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "19351 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 337383.5,
            "unit": "ns/op\t464770 B/op\t5568 allocs/op",
            "extra": "3567 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 337383.5,
            "unit": "ns/op",
            "extra": "3567 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 464770,
            "unit": "B/op",
            "extra": "3567 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5568,
            "unit": "allocs/op",
            "extra": "3567 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1037756,
            "unit": "ns/op\t1423564 B/op\t17563 allocs/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1037756,
            "unit": "ns/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423564,
            "unit": "B/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1752.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "650364 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1752.5,
            "unit": "ns/op",
            "extra": "650364 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "650364 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "650364 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 290067,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "4048 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 290067,
            "unit": "ns/op",
            "extra": "4048 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "4048 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4048 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2778,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "423538 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2778,
            "unit": "ns/op",
            "extra": "423538 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "423538 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "423538 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 540469,
            "unit": "ns/op\t690563 B/op\t8635 allocs/op",
            "extra": "2211 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 540469,
            "unit": "ns/op",
            "extra": "2211 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690563,
            "unit": "B/op",
            "extra": "2211 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2211 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 117415.5,
            "unit": "ns/op\t155346 B/op\t1918 allocs/op",
            "extra": "9510 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 117415.5,
            "unit": "ns/op",
            "extra": "9510 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155346,
            "unit": "B/op",
            "extra": "9510 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1918,
            "unit": "allocs/op",
            "extra": "9510 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 291260.5,
            "unit": "ns/op\t367390 B/op\t4712 allocs/op",
            "extra": "3936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 291260.5,
            "unit": "ns/op",
            "extra": "3936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367390,
            "unit": "B/op",
            "extra": "3936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3936 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 319611.5,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3615 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 319611.5,
            "unit": "ns/op",
            "extra": "3615 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3615 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3615 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 603422,
            "unit": "ns/op\t779853 B/op\t9775 allocs/op",
            "extra": "1928 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 603422,
            "unit": "ns/op",
            "extra": "1928 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779853,
            "unit": "B/op",
            "extra": "1928 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1928 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1792844734802,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38684.5,
            "unit": "ns/op\t72058 B/op\t842 allocs/op",
            "extra": "31354 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38684.5,
            "unit": "ns/op",
            "extra": "31354 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72058,
            "unit": "B/op",
            "extra": "31354 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "31354 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 43202,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "27708 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 43202,
            "unit": "ns/op",
            "extra": "27708 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "27708 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "27708 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 252442.5,
            "unit": "ns/op\t467010 B/op\t5582 allocs/op",
            "extra": "4738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 252442.5,
            "unit": "ns/op",
            "extra": "4738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467010,
            "unit": "B/op",
            "extra": "4738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5582,
            "unit": "allocs/op",
            "extra": "4738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 769011.5,
            "unit": "ns/op\t1423570 B/op\t17563 allocs/op",
            "extra": "1558 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 769011.5,
            "unit": "ns/op",
            "extra": "1558 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423570,
            "unit": "B/op",
            "extra": "1558 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1558 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1233.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "898112 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1233.5,
            "unit": "ns/op",
            "extra": "898112 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "898112 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "898112 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 205586,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "5475 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 205586,
            "unit": "ns/op",
            "extra": "5475 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "5475 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5475 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2051,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "559051 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2051,
            "unit": "ns/op",
            "extra": "559051 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "559051 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "559051 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 400101,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 400101,
            "unit": "ns/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 88126,
            "unit": "ns/op\t158106 B/op\t1952 allocs/op",
            "extra": "13672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 88126,
            "unit": "ns/op",
            "extra": "13672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158106,
            "unit": "B/op",
            "extra": "13672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1952,
            "unit": "allocs/op",
            "extra": "13672 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 208864,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "5586 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 208864,
            "unit": "ns/op",
            "extra": "5586 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "5586 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 219421.5,
            "unit": "ns/op\t414389 B/op\t4981 allocs/op",
            "extra": "5181 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 219421.5,
            "unit": "ns/op",
            "extra": "5181 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414389,
            "unit": "B/op",
            "extra": "5181 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5181 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 424825.5,
            "unit": "ns/op\t779859 B/op\t9775 allocs/op",
            "extra": "2808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 424825.5,
            "unit": "ns/op",
            "extra": "2808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779859,
            "unit": "B/op",
            "extra": "2808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2808 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1792932951934,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 62483,
            "unit": "ns/op\t72132 B/op\t842 allocs/op",
            "extra": "19237 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 62483,
            "unit": "ns/op",
            "extra": "19237 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72132,
            "unit": "B/op",
            "extra": "19237 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "19237 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 69825.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "17209 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 69825.5,
            "unit": "ns/op",
            "extra": "17209 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "17209 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "17209 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 400746.5,
            "unit": "ns/op\t465056 B/op\t5563 allocs/op",
            "extra": "3004 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 400746.5,
            "unit": "ns/op",
            "extra": "3004 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 465056,
            "unit": "B/op",
            "extra": "3004 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5563,
            "unit": "allocs/op",
            "extra": "3004 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1223057,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "980 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1223057,
            "unit": "ns/op",
            "extra": "980 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "980 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "980 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1946.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "588282 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1946.5,
            "unit": "ns/op",
            "extra": "588282 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "588282 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "588282 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 339434,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "3512 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 339434,
            "unit": "ns/op",
            "extra": "3512 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "3512 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3512 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3316,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "354747 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3316,
            "unit": "ns/op",
            "extra": "354747 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "354747 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "354747 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 620448.5,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1934 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 620448.5,
            "unit": "ns/op",
            "extra": "1934 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1934 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1934 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 138424.5,
            "unit": "ns/op\t156163 B/op\t1930 allocs/op",
            "extra": "8288 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 138424.5,
            "unit": "ns/op",
            "extra": "8288 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156163,
            "unit": "B/op",
            "extra": "8288 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1930,
            "unit": "allocs/op",
            "extra": "8288 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 344607.5,
            "unit": "ns/op\t367400 B/op\t4712 allocs/op",
            "extra": "3440 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 344607.5,
            "unit": "ns/op",
            "extra": "3440 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367400,
            "unit": "B/op",
            "extra": "3440 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3440 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 361401,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3247 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 361401,
            "unit": "ns/op",
            "extra": "3247 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3247 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3247 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 682397,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "1750 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 682397,
            "unit": "ns/op",
            "extra": "1750 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "1750 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1750 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793026084398,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 66953,
            "unit": "ns/op\t72084 B/op\t842 allocs/op",
            "extra": "18020 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 66953,
            "unit": "ns/op",
            "extra": "18020 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72084,
            "unit": "B/op",
            "extra": "18020 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "18020 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 74029.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "16242 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 74029.5,
            "unit": "ns/op",
            "extra": "16242 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "16242 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "16242 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 424058.5,
            "unit": "ns/op\t463138 B/op\t5546 allocs/op",
            "extra": "2686 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 424058.5,
            "unit": "ns/op",
            "extra": "2686 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463138,
            "unit": "B/op",
            "extra": "2686 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5546,
            "unit": "allocs/op",
            "extra": "2686 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1313121.5,
            "unit": "ns/op\t1423578 B/op\t17563 allocs/op",
            "extra": "910 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1313121.5,
            "unit": "ns/op",
            "extra": "910 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423578,
            "unit": "B/op",
            "extra": "910 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "910 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2192,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "512188 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2192,
            "unit": "ns/op",
            "extra": "512188 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "512188 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "512188 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 364519,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "3138 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 364519,
            "unit": "ns/op",
            "extra": "3138 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "3138 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3138 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3402,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "340977 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3402,
            "unit": "ns/op",
            "extra": "340977 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "340977 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "340977 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 667745,
            "unit": "ns/op\t690568 B/op\t8635 allocs/op",
            "extra": "1783 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 667745,
            "unit": "ns/op",
            "extra": "1783 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690568,
            "unit": "B/op",
            "extra": "1783 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1783 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 149276.5,
            "unit": "ns/op\t156774 B/op\t1936 allocs/op",
            "extra": "7648 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 149276.5,
            "unit": "ns/op",
            "extra": "7648 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156774,
            "unit": "B/op",
            "extra": "7648 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1936,
            "unit": "allocs/op",
            "extra": "7648 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 363997,
            "unit": "ns/op\t367394 B/op\t4712 allocs/op",
            "extra": "3148 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 363997,
            "unit": "ns/op",
            "extra": "3148 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367394,
            "unit": "B/op",
            "extra": "3148 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 387341,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 387341,
            "unit": "ns/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3022 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 734536,
            "unit": "ns/op\t779855 B/op\t9775 allocs/op",
            "extra": "1612 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 734536,
            "unit": "ns/op",
            "extra": "1612 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779855,
            "unit": "B/op",
            "extra": "1612 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1612 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793109226282,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 53022,
            "unit": "ns/op\t72026 B/op\t842 allocs/op",
            "extra": "22863 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 53022,
            "unit": "ns/op",
            "extra": "22863 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72026,
            "unit": "B/op",
            "extra": "22863 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22863 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 58881,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20479 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 58881,
            "unit": "ns/op",
            "extra": "20479 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20479 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20479 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 332642,
            "unit": "ns/op\t463848 B/op\t5554 allocs/op",
            "extra": "3442 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 332642,
            "unit": "ns/op",
            "extra": "3442 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463848,
            "unit": "B/op",
            "extra": "3442 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5554,
            "unit": "allocs/op",
            "extra": "3442 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1009188.5,
            "unit": "ns/op\t1423572 B/op\t17563 allocs/op",
            "extra": "1188 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1009188.5,
            "unit": "ns/op",
            "extra": "1188 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423572,
            "unit": "B/op",
            "extra": "1188 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1188 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1722,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "651819 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1722,
            "unit": "ns/op",
            "extra": "651819 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "651819 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "651819 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 281739,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4129 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 281739,
            "unit": "ns/op",
            "extra": "4129 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4129 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4129 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2673,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "438801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2673,
            "unit": "ns/op",
            "extra": "438801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "438801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "438801 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 518071,
            "unit": "ns/op\t690566 B/op\t8635 allocs/op",
            "extra": "2270 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 518071,
            "unit": "ns/op",
            "extra": "2270 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690566,
            "unit": "B/op",
            "extra": "2270 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2270 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 118493.5,
            "unit": "ns/op\t158096 B/op\t1953 allocs/op",
            "extra": "8973 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 118493.5,
            "unit": "ns/op",
            "extra": "8973 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158096,
            "unit": "B/op",
            "extra": "8973 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1953,
            "unit": "allocs/op",
            "extra": "8973 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 288031.5,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "3961 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 288031.5,
            "unit": "ns/op",
            "extra": "3961 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "3961 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3961 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 306110.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3770 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 306110.5,
            "unit": "ns/op",
            "extra": "3770 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3770 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3770 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 578512.5,
            "unit": "ns/op\t779855 B/op\t9775 allocs/op",
            "extra": "2035 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 578512.5,
            "unit": "ns/op",
            "extra": "2035 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779855,
            "unit": "B/op",
            "extra": "2035 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2035 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793198881024,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 41286,
            "unit": "ns/op\t72183 B/op\t842 allocs/op",
            "extra": "29739 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 41286,
            "unit": "ns/op",
            "extra": "29739 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72183,
            "unit": "B/op",
            "extra": "29739 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "29739 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 45126.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "26922 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 45126.5,
            "unit": "ns/op",
            "extra": "26922 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "26922 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "26922 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 262040.5,
            "unit": "ns/op\t463149 B/op\t5531 allocs/op",
            "extra": "4672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 262040.5,
            "unit": "ns/op",
            "extra": "4672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463149,
            "unit": "B/op",
            "extra": "4672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5531,
            "unit": "allocs/op",
            "extra": "4672 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 788733.5,
            "unit": "ns/op\t1423582 B/op\t17563 allocs/op",
            "extra": "1563 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 788733.5,
            "unit": "ns/op",
            "extra": "1563 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423582,
            "unit": "B/op",
            "extra": "1563 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1563 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1276,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "892650 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1276,
            "unit": "ns/op",
            "extra": "892650 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "892650 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "892650 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 215648.5,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "5323 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 215648.5,
            "unit": "ns/op",
            "extra": "5323 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "5323 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5323 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2156.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "540026 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2156.5,
            "unit": "ns/op",
            "extra": "540026 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "540026 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "540026 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 413935.5,
            "unit": "ns/op\t690560 B/op\t8635 allocs/op",
            "extra": "2749 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 413935.5,
            "unit": "ns/op",
            "extra": "2749 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690560,
            "unit": "B/op",
            "extra": "2749 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2749 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 90850,
            "unit": "ns/op\t152154 B/op\t1879 allocs/op",
            "extra": "13404 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 90850,
            "unit": "ns/op",
            "extra": "13404 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 152154,
            "unit": "B/op",
            "extra": "13404 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1879,
            "unit": "allocs/op",
            "extra": "13404 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 229891,
            "unit": "ns/op\t367402 B/op\t4712 allocs/op",
            "extra": "5091 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 229891,
            "unit": "ns/op",
            "extra": "5091 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367402,
            "unit": "B/op",
            "extra": "5091 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5091 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 236424,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4983 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 236424,
            "unit": "ns/op",
            "extra": "4983 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4983 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4983 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 435995.5,
            "unit": "ns/op\t779853 B/op\t9775 allocs/op",
            "extra": "2698 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 435995.5,
            "unit": "ns/op",
            "extra": "2698 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779853,
            "unit": "B/op",
            "extra": "2698 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2698 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793285686779,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 71718,
            "unit": "ns/op\t72080 B/op\t842 allocs/op",
            "extra": "16496 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 71718,
            "unit": "ns/op",
            "extra": "16496 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72080,
            "unit": "B/op",
            "extra": "16496 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16496 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 79089.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "15177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 79089.5,
            "unit": "ns/op",
            "extra": "15177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "15177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "15177 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 462544,
            "unit": "ns/op\t468294 B/op\t5598 allocs/op",
            "extra": "2464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 462544,
            "unit": "ns/op",
            "extra": "2464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 468294,
            "unit": "B/op",
            "extra": "2464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5598,
            "unit": "allocs/op",
            "extra": "2464 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1408009.5,
            "unit": "ns/op\t1423551 B/op\t17563 allocs/op",
            "extra": "873 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1408009.5,
            "unit": "ns/op",
            "extra": "873 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423551,
            "unit": "B/op",
            "extra": "873 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "873 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2234.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "507673 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2234.5,
            "unit": "ns/op",
            "extra": "507673 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "507673 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "507673 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 386239,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "3031 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 386239,
            "unit": "ns/op",
            "extra": "3031 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "3031 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3031 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3646,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "319836 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3646,
            "unit": "ns/op",
            "extra": "319836 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "319836 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "319836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 716398.5,
            "unit": "ns/op\t690565 B/op\t8635 allocs/op",
            "extra": "1677 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 716398.5,
            "unit": "ns/op",
            "extra": "1677 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690565,
            "unit": "B/op",
            "extra": "1677 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1677 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 160730,
            "unit": "ns/op\t156509 B/op\t1934 allocs/op",
            "extra": "7104 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 160730,
            "unit": "ns/op",
            "extra": "7104 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156509,
            "unit": "B/op",
            "extra": "7104 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1934,
            "unit": "allocs/op",
            "extra": "7104 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 397555,
            "unit": "ns/op\t367404 B/op\t4712 allocs/op",
            "extra": "2970 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 397555,
            "unit": "ns/op",
            "extra": "2970 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367404,
            "unit": "B/op",
            "extra": "2970 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2970 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 421661.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2814 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 421661.5,
            "unit": "ns/op",
            "extra": "2814 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2814 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2814 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 783962.5,
            "unit": "ns/op\t779849 B/op\t9775 allocs/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 783962.5,
            "unit": "ns/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779849,
            "unit": "B/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1514 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793371611019,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 76107.5,
            "unit": "ns/op\t72126 B/op\t842 allocs/op",
            "extra": "16044 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 76107.5,
            "unit": "ns/op",
            "extra": "16044 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72126,
            "unit": "B/op",
            "extra": "16044 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16044 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 82091,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14620 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 82091,
            "unit": "ns/op",
            "extra": "14620 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14620 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14620 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 466074,
            "unit": "ns/op\t467439 B/op\t5598 allocs/op",
            "extra": "2617 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 466074,
            "unit": "ns/op",
            "extra": "2617 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467439,
            "unit": "B/op",
            "extra": "2617 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5598,
            "unit": "allocs/op",
            "extra": "2617 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1399947,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "850 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1399947,
            "unit": "ns/op",
            "extra": "850 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "850 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "850 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2295.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "495686 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2295.5,
            "unit": "ns/op",
            "extra": "495686 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "495686 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "495686 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 397273.5,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "2924 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 397273.5,
            "unit": "ns/op",
            "extra": "2924 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "2924 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "2924 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3718,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "306330 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3718,
            "unit": "ns/op",
            "extra": "306330 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "306330 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "306330 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 736932.5,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "1564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 736932.5,
            "unit": "ns/op",
            "extra": "1564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "1564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1564 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 166921.5,
            "unit": "ns/op\t156797 B/op\t1936 allocs/op",
            "extra": "6662 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 166921.5,
            "unit": "ns/op",
            "extra": "6662 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156797,
            "unit": "B/op",
            "extra": "6662 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1936,
            "unit": "allocs/op",
            "extra": "6662 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 400565.5,
            "unit": "ns/op\t367397 B/op\t4712 allocs/op",
            "extra": "2899 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 400565.5,
            "unit": "ns/op",
            "extra": "2899 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367397,
            "unit": "B/op",
            "extra": "2899 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2899 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 429644.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2569 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 429644.5,
            "unit": "ns/op",
            "extra": "2569 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2569 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2569 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 810119,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "1448 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 810119,
            "unit": "ns/op",
            "extra": "1448 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "1448 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1448 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793456028329,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73279,
            "unit": "ns/op\t72105 B/op\t842 allocs/op",
            "extra": "16381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73279,
            "unit": "ns/op",
            "extra": "16381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72105,
            "unit": "B/op",
            "extra": "16381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16381 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 80076,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14950 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 80076,
            "unit": "ns/op",
            "extra": "14950 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14950 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14950 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 459989,
            "unit": "ns/op\t468366 B/op\t5603 allocs/op",
            "extra": "2594 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 459989,
            "unit": "ns/op",
            "extra": "2594 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 468366,
            "unit": "B/op",
            "extra": "2594 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5603,
            "unit": "allocs/op",
            "extra": "2594 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1419383.5,
            "unit": "ns/op\t1423579 B/op\t17563 allocs/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1419383.5,
            "unit": "ns/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423579,
            "unit": "B/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2228.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "508528 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2228.5,
            "unit": "ns/op",
            "extra": "508528 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "508528 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "508528 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 389201.5,
            "unit": "ns/op\t363064 B/op\t4625 allocs/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 389201.5,
            "unit": "ns/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363064,
            "unit": "B/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3648,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "315603 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3648,
            "unit": "ns/op",
            "extra": "315603 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "315603 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "315603 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 711850.5,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1684 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 711850.5,
            "unit": "ns/op",
            "extra": "1684 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1684 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1684 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 167407.5,
            "unit": "ns/op\t161306 B/op\t1993 allocs/op",
            "extra": "7028 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 167407.5,
            "unit": "ns/op",
            "extra": "7028 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 161306,
            "unit": "B/op",
            "extra": "7028 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1993,
            "unit": "allocs/op",
            "extra": "7028 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 400149,
            "unit": "ns/op\t367399 B/op\t4712 allocs/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 400149,
            "unit": "ns/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367399,
            "unit": "B/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 424644,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2788 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 424644,
            "unit": "ns/op",
            "extra": "2788 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2788 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2788 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 804460,
            "unit": "ns/op\t779855 B/op\t9775 allocs/op",
            "extra": "1476 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 804460,
            "unit": "ns/op",
            "extra": "1476 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779855,
            "unit": "B/op",
            "extra": "1476 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1476 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793544106148,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 39693.5,
            "unit": "ns/op\t72150 B/op\t842 allocs/op",
            "extra": "30033 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 39693.5,
            "unit": "ns/op",
            "extra": "30033 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72150,
            "unit": "B/op",
            "extra": "30033 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "30033 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 44137.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "27441 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 44137.5,
            "unit": "ns/op",
            "extra": "27441 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "27441 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "27441 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 253424.5,
            "unit": "ns/op\t465094 B/op\t5553 allocs/op",
            "extra": "4580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 253424.5,
            "unit": "ns/op",
            "extra": "4580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 465094,
            "unit": "B/op",
            "extra": "4580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5553,
            "unit": "allocs/op",
            "extra": "4580 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 773280,
            "unit": "ns/op\t1423576 B/op\t17563 allocs/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 773280,
            "unit": "ns/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423576,
            "unit": "B/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1269,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "860200 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1269,
            "unit": "ns/op",
            "extra": "860200 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "860200 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "860200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 217893,
            "unit": "ns/op\t363061 B/op\t4625 allocs/op",
            "extra": "5060 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 217893,
            "unit": "ns/op",
            "extra": "5060 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363061,
            "unit": "B/op",
            "extra": "5060 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5060 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2059.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "545596 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2059.5,
            "unit": "ns/op",
            "extra": "545596 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "545596 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "545596 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 375843,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "3117 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 375843,
            "unit": "ns/op",
            "extra": "3117 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "3117 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3117 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 83664,
            "unit": "ns/op\t156336 B/op\t1930 allocs/op",
            "extra": "14480 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 83664,
            "unit": "ns/op",
            "extra": "14480 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156336,
            "unit": "B/op",
            "extra": "14480 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1930,
            "unit": "allocs/op",
            "extra": "14480 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 214031.5,
            "unit": "ns/op\t367400 B/op\t4712 allocs/op",
            "extra": "5412 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 214031.5,
            "unit": "ns/op",
            "extra": "5412 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367400,
            "unit": "B/op",
            "extra": "5412 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5412 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 222555,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "5277 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 222555,
            "unit": "ns/op",
            "extra": "5277 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "5277 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5277 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 418774.5,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2780 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 418774.5,
            "unit": "ns/op",
            "extra": "2780 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2780 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2780 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a1d13ca65a92687dcead406817f74c50690e111d",
          "message": "chore(deps): update github/codeql-action action to v4.39.1 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T18:15:16Z",
          "url": "https://github.com/moov-io/wire20022/commit/a1d13ca65a92687dcead406817f74c50690e111d"
        },
        "date": 1793641397781,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38385,
            "unit": "ns/op\t72096 B/op\t842 allocs/op",
            "extra": "31256 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38385,
            "unit": "ns/op",
            "extra": "31256 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72096,
            "unit": "B/op",
            "extra": "31256 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "31256 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 43586.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "27962 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 43586.5,
            "unit": "ns/op",
            "extra": "27962 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "27962 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "27962 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 250317.5,
            "unit": "ns/op\t465672 B/op\t5564 allocs/op",
            "extra": "4488 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 250317.5,
            "unit": "ns/op",
            "extra": "4488 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 465672,
            "unit": "B/op",
            "extra": "4488 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5564,
            "unit": "allocs/op",
            "extra": "4488 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 766839,
            "unit": "ns/op\t1423561 B/op\t17563 allocs/op",
            "extra": "1554 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 766839,
            "unit": "ns/op",
            "extra": "1554 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423561,
            "unit": "B/op",
            "extra": "1554 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1554 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1204,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "888636 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1204,
            "unit": "ns/op",
            "extra": "888636 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "888636 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "888636 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 210172,
            "unit": "ns/op\t363064 B/op\t4625 allocs/op",
            "extra": "5485 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 210172,
            "unit": "ns/op",
            "extra": "5485 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363064,
            "unit": "B/op",
            "extra": "5485 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5485 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2069,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "550944 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2069,
            "unit": "ns/op",
            "extra": "550944 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "550944 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "550944 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 396223,
            "unit": "ns/op\t690563 B/op\t8635 allocs/op",
            "extra": "3008 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 396223,
            "unit": "ns/op",
            "extra": "3008 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690563,
            "unit": "B/op",
            "extra": "3008 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3008 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 86660.5,
            "unit": "ns/op\t153780 B/op\t1899 allocs/op",
            "extra": "13497 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 86660.5,
            "unit": "ns/op",
            "extra": "13497 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 153780,
            "unit": "B/op",
            "extra": "13497 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1899,
            "unit": "allocs/op",
            "extra": "13497 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 216775,
            "unit": "ns/op\t367404 B/op\t4712 allocs/op",
            "extra": "5200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 216775,
            "unit": "ns/op",
            "extra": "5200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367404,
            "unit": "B/op",
            "extra": "5200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5200 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 233407,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4777 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 233407,
            "unit": "ns/op",
            "extra": "4777 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4777 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4777 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 423701.5,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2806 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 423701.5,
            "unit": "ns/op",
            "extra": "2806 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2806 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2806 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "23436b5dc230c8659abec2fce52fc4200f95de22",
          "message": "chore(deps): update github/codeql-action action to v4.39.2 (#75)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-03T11:34:04Z",
          "url": "https://github.com/moov-io/wire20022/commit/23436b5dc230c8659abec2fce52fc4200f95de22"
        },
        "date": 1793720704553,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 53466,
            "unit": "ns/op\t71946 B/op\t842 allocs/op",
            "extra": "22467 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 53466,
            "unit": "ns/op",
            "extra": "22467 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 71946,
            "unit": "B/op",
            "extra": "22467 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22467 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 59598.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20065 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 59598.5,
            "unit": "ns/op",
            "extra": "20065 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20065 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20065 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 335553,
            "unit": "ns/op\t460436 B/op\t5512 allocs/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 335553,
            "unit": "ns/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 460436,
            "unit": "B/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5512,
            "unit": "allocs/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1047135.5,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1047135.5,
            "unit": "ns/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1719.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "634880 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1719.5,
            "unit": "ns/op",
            "extra": "634880 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "634880 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "634880 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 294247,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "3897 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 294247,
            "unit": "ns/op",
            "extra": "3897 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "3897 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3897 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2698.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "423392 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2698.5,
            "unit": "ns/op",
            "extra": "423392 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "423392 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "423392 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 520936.5,
            "unit": "ns/op\t690567 B/op\t8635 allocs/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 520936.5,
            "unit": "ns/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690567,
            "unit": "B/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2274 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 125939,
            "unit": "ns/op\t164350 B/op\t2029 allocs/op",
            "extra": "8614 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 125939,
            "unit": "ns/op",
            "extra": "8614 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 164350,
            "unit": "B/op",
            "extra": "8614 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 2029,
            "unit": "allocs/op",
            "extra": "8614 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 292182.5,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 292182.5,
            "unit": "ns/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4053 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 309253,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3722 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 309253,
            "unit": "ns/op",
            "extra": "3722 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3722 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3722 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 584929.5,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "2049 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 584929.5,
            "unit": "ns/op",
            "extra": "2049 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "2049 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2049 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "23436b5dc230c8659abec2fce52fc4200f95de22",
          "message": "chore(deps): update github/codeql-action action to v4.39.2 (#75)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-03T11:34:04Z",
          "url": "https://github.com/moov-io/wire20022/commit/23436b5dc230c8659abec2fce52fc4200f95de22"
        },
        "date": 1793807812486,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49371.5,
            "unit": "ns/op\t72068 B/op\t842 allocs/op",
            "extra": "24350 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49371.5,
            "unit": "ns/op",
            "extra": "24350 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72068,
            "unit": "B/op",
            "extra": "24350 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24350 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55436,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21619 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55436,
            "unit": "ns/op",
            "extra": "21619 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21619 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21619 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 321059.5,
            "unit": "ns/op\t466202 B/op\t5574 allocs/op",
            "extra": "3668 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 321059.5,
            "unit": "ns/op",
            "extra": "3668 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466202,
            "unit": "B/op",
            "extra": "3668 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5574,
            "unit": "allocs/op",
            "extra": "3668 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 986668.5,
            "unit": "ns/op\t1423562 B/op\t17563 allocs/op",
            "extra": "1220 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 986668.5,
            "unit": "ns/op",
            "extra": "1220 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423562,
            "unit": "B/op",
            "extra": "1220 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1220 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1562,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "735306 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1562,
            "unit": "ns/op",
            "extra": "735306 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "735306 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "735306 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 262521.5,
            "unit": "ns/op\t363057 B/op\t4625 allocs/op",
            "extra": "4502 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 262521.5,
            "unit": "ns/op",
            "extra": "4502 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363057,
            "unit": "B/op",
            "extra": "4502 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4502 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2639,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "452924 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2639,
            "unit": "ns/op",
            "extra": "452924 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "452924 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "452924 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 492610.5,
            "unit": "ns/op\t690557 B/op\t8635 allocs/op",
            "extra": "2414 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 492610.5,
            "unit": "ns/op",
            "extra": "2414 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690557,
            "unit": "B/op",
            "extra": "2414 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2414 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 106482,
            "unit": "ns/op\t150771 B/op\t1862 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 106482,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 150771,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1862,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 272463,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4330 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 272463,
            "unit": "ns/op",
            "extra": "4330 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4330 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4330 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 286400.5,
            "unit": "ns/op\t414389 B/op\t4981 allocs/op",
            "extra": "4105 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 286400.5,
            "unit": "ns/op",
            "extra": "4105 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414389,
            "unit": "B/op",
            "extra": "4105 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4105 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 544139,
            "unit": "ns/op\t779850 B/op\t9775 allocs/op",
            "extra": "2173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 544139,
            "unit": "ns/op",
            "extra": "2173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779850,
            "unit": "B/op",
            "extra": "2173 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2173 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "22fa8a61e3a02e81c024af0b51ef9357b6cf37e9",
          "message": "chore(deps): update github/codeql-action action to v4.39.3 (#76)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T18:01:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/22fa8a61e3a02e81c024af0b51ef9357b6cf37e9"
        },
        "date": 1793894491912,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73253,
            "unit": "ns/op\t72142 B/op\t842 allocs/op",
            "extra": "16411 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73253,
            "unit": "ns/op",
            "extra": "16411 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "16411 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16411 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 81092.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 81092.5,
            "unit": "ns/op",
            "extra": "14808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14808 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 466089.5,
            "unit": "ns/op\t466240 B/op\t5579 allocs/op",
            "extra": "2528 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 466089.5,
            "unit": "ns/op",
            "extra": "2528 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466240,
            "unit": "B/op",
            "extra": "2528 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5579,
            "unit": "allocs/op",
            "extra": "2528 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1415989.5,
            "unit": "ns/op\t1423575 B/op\t17563 allocs/op",
            "extra": "866 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1415989.5,
            "unit": "ns/op",
            "extra": "866 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423575,
            "unit": "B/op",
            "extra": "866 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "866 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2265,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "503595 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2265,
            "unit": "ns/op",
            "extra": "503595 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "503595 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "503595 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 388835.5,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "3030 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 388835.5,
            "unit": "ns/op",
            "extra": "3030 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "3030 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3030 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3699.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "322882 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3699.5,
            "unit": "ns/op",
            "extra": "322882 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "322882 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "322882 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 736168.5,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1662 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 736168.5,
            "unit": "ns/op",
            "extra": "1662 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1662 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1662 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 167741,
            "unit": "ns/op\t160577 B/op\t1983 allocs/op",
            "extra": "6441 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 167741,
            "unit": "ns/op",
            "extra": "6441 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 160577,
            "unit": "B/op",
            "extra": "6441 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1983,
            "unit": "allocs/op",
            "extra": "6441 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 399338,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "2888 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 399338,
            "unit": "ns/op",
            "extra": "2888 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "2888 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2888 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 424447,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2754 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 424447,
            "unit": "ns/op",
            "extra": "2754 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2754 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2754 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 797988.5,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "1478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 797988.5,
            "unit": "ns/op",
            "extra": "1478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "1478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1478 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "22fa8a61e3a02e81c024af0b51ef9357b6cf37e9",
          "message": "chore(deps): update github/codeql-action action to v4.39.3 (#76)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T18:01:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/22fa8a61e3a02e81c024af0b51ef9357b6cf37e9"
        },
        "date": 1793979332374,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 59276,
            "unit": "ns/op\t72068 B/op\t842 allocs/op",
            "extra": "19882 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 59276,
            "unit": "ns/op",
            "extra": "19882 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72068,
            "unit": "B/op",
            "extra": "19882 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "19882 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 66009,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "18008 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 66009,
            "unit": "ns/op",
            "extra": "18008 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "18008 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "18008 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 384206,
            "unit": "ns/op\t466656 B/op\t5584 allocs/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 384206,
            "unit": "ns/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466656,
            "unit": "B/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5584,
            "unit": "allocs/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1179768.5,
            "unit": "ns/op\t1423570 B/op\t17563 allocs/op",
            "extra": "990 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1179768.5,
            "unit": "ns/op",
            "extra": "990 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423570,
            "unit": "B/op",
            "extra": "990 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "990 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1871,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "584257 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1871,
            "unit": "ns/op",
            "extra": "584257 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "584257 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "584257 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 320474.5,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "3679 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 320474.5,
            "unit": "ns/op",
            "extra": "3679 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "3679 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3679 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3198,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "363831 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3198,
            "unit": "ns/op",
            "extra": "363831 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "363831 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "363831 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 600133.5,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "1954 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 600133.5,
            "unit": "ns/op",
            "extra": "1954 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "1954 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1954 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 138592,
            "unit": "ns/op\t162380 B/op\t2004 allocs/op",
            "extra": "8547 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 138592,
            "unit": "ns/op",
            "extra": "8547 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 162380,
            "unit": "B/op",
            "extra": "8547 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 2004,
            "unit": "allocs/op",
            "extra": "8547 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 329426.5,
            "unit": "ns/op\t367394 B/op\t4712 allocs/op",
            "extra": "3572 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 329426.5,
            "unit": "ns/op",
            "extra": "3572 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367394,
            "unit": "B/op",
            "extra": "3572 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3572 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 348622,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3325 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 348622,
            "unit": "ns/op",
            "extra": "3325 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3325 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3325 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 662400,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "1843 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 662400,
            "unit": "ns/op",
            "extra": "1843 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "1843 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1843 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "22fa8a61e3a02e81c024af0b51ef9357b6cf37e9",
          "message": "chore(deps): update github/codeql-action action to v4.39.3 (#76)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T18:01:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/22fa8a61e3a02e81c024af0b51ef9357b6cf37e9"
        },
        "date": 1794062270570,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 39363.5,
            "unit": "ns/op\t72144 B/op\t842 allocs/op",
            "extra": "30240 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 39363.5,
            "unit": "ns/op",
            "extra": "30240 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72144,
            "unit": "B/op",
            "extra": "30240 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "30240 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 43246.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "28010 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 43246.5,
            "unit": "ns/op",
            "extra": "28010 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "28010 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "28010 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 256923.5,
            "unit": "ns/op\t462453 B/op\t5522 allocs/op",
            "extra": "4586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 256923.5,
            "unit": "ns/op",
            "extra": "4586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 462453,
            "unit": "B/op",
            "extra": "4586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5522,
            "unit": "allocs/op",
            "extra": "4586 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 766405,
            "unit": "ns/op\t1423560 B/op\t17563 allocs/op",
            "extra": "1605 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 766405,
            "unit": "ns/op",
            "extra": "1605 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423560,
            "unit": "B/op",
            "extra": "1605 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1605 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1198,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "909376 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1198,
            "unit": "ns/op",
            "extra": "909376 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "909376 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "909376 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 204542,
            "unit": "ns/op\t363066 B/op\t4625 allocs/op",
            "extra": "5524 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 204542,
            "unit": "ns/op",
            "extra": "5524 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363066,
            "unit": "B/op",
            "extra": "5524 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5524 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 1991.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "568712 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 1991.5,
            "unit": "ns/op",
            "extra": "568712 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "568712 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "568712 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 380835.5,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "3079 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 380835.5,
            "unit": "ns/op",
            "extra": "3079 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "3079 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3079 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 84468,
            "unit": "ns/op\t151568 B/op\t1872 allocs/op",
            "extra": "14119 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 84468,
            "unit": "ns/op",
            "extra": "14119 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151568,
            "unit": "B/op",
            "extra": "14119 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1872,
            "unit": "allocs/op",
            "extra": "14119 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 214527.5,
            "unit": "ns/op\t367401 B/op\t4712 allocs/op",
            "extra": "5467 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 214527.5,
            "unit": "ns/op",
            "extra": "5467 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367401,
            "unit": "B/op",
            "extra": "5467 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5467 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 226650,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "5023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 226650,
            "unit": "ns/op",
            "extra": "5023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "5023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5023 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 439777,
            "unit": "ns/op\t779846 B/op\t9775 allocs/op",
            "extra": "2798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 439777,
            "unit": "ns/op",
            "extra": "2798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779846,
            "unit": "B/op",
            "extra": "2798 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2798 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "22fa8a61e3a02e81c024af0b51ef9357b6cf37e9",
          "message": "chore(deps): update github/codeql-action action to v4.39.3 (#76)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T18:01:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/22fa8a61e3a02e81c024af0b51ef9357b6cf37e9"
        },
        "date": 1794149019915,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52831.5,
            "unit": "ns/op\t72064 B/op\t842 allocs/op",
            "extra": "22551 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52831.5,
            "unit": "ns/op",
            "extra": "22551 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72064,
            "unit": "B/op",
            "extra": "22551 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22551 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 57957.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20724 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 57957.5,
            "unit": "ns/op",
            "extra": "20724 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20724 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20724 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 333714.5,
            "unit": "ns/op\t466511 B/op\t5580 allocs/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 333714.5,
            "unit": "ns/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466511,
            "unit": "B/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5580,
            "unit": "allocs/op",
            "extra": "3464 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1026779,
            "unit": "ns/op\t1423580 B/op\t17563 allocs/op",
            "extra": "1176 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1026779,
            "unit": "ns/op",
            "extra": "1176 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423580,
            "unit": "B/op",
            "extra": "1176 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1176 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1704.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "647043 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1704.5,
            "unit": "ns/op",
            "extra": "647043 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "647043 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "647043 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 280478,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4082 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 280478,
            "unit": "ns/op",
            "extra": "4082 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4082 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4082 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2678.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "427611 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2678.5,
            "unit": "ns/op",
            "extra": "427611 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "427611 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "427611 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 524953,
            "unit": "ns/op\t690566 B/op\t8635 allocs/op",
            "extra": "2263 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 524953,
            "unit": "ns/op",
            "extra": "2263 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690566,
            "unit": "B/op",
            "extra": "2263 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2263 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 115734.5,
            "unit": "ns/op\t155540 B/op\t1920 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 115734.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155540,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1920,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 285677,
            "unit": "ns/op\t367391 B/op\t4712 allocs/op",
            "extra": "3998 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 285677,
            "unit": "ns/op",
            "extra": "3998 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367391,
            "unit": "B/op",
            "extra": "3998 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3998 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 304232,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3837 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 304232,
            "unit": "ns/op",
            "extra": "3837 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3837 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3837 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 582511.5,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "2054 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 582511.5,
            "unit": "ns/op",
            "extra": "2054 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "2054 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2054 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "22fa8a61e3a02e81c024af0b51ef9357b6cf37e9",
          "message": "chore(deps): update github/codeql-action action to v4.39.3 (#76)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T18:01:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/22fa8a61e3a02e81c024af0b51ef9357b6cf37e9"
        },
        "date": 1794326503562,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 75403.5,
            "unit": "ns/op\t72074 B/op\t842 allocs/op",
            "extra": "16125 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 75403.5,
            "unit": "ns/op",
            "extra": "16125 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72074,
            "unit": "B/op",
            "extra": "16125 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16125 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 81677,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14527 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 81677,
            "unit": "ns/op",
            "extra": "14527 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14527 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14527 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 470699,
            "unit": "ns/op\t468618 B/op\t5608 allocs/op",
            "extra": "2526 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 470699,
            "unit": "ns/op",
            "extra": "2526 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 468618,
            "unit": "B/op",
            "extra": "2526 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5608,
            "unit": "allocs/op",
            "extra": "2526 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1440062.5,
            "unit": "ns/op\t1423558 B/op\t17563 allocs/op",
            "extra": "826 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1440062.5,
            "unit": "ns/op",
            "extra": "826 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423558,
            "unit": "B/op",
            "extra": "826 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "826 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2295,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "495718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2295,
            "unit": "ns/op",
            "extra": "495718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "495718 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "495718 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 398684,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 398684,
            "unit": "ns/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3016 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3772,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "304803 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3772,
            "unit": "ns/op",
            "extra": "304803 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "304803 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "304803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 730723,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "1581 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 730723,
            "unit": "ns/op",
            "extra": "1581 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "1581 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1581 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 168692,
            "unit": "ns/op\t159802 B/op\t1974 allocs/op",
            "extra": "6606 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 168692,
            "unit": "ns/op",
            "extra": "6606 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 159802,
            "unit": "B/op",
            "extra": "6606 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1974,
            "unit": "allocs/op",
            "extra": "6606 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 404351.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 404351.5,
            "unit": "ns/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2908 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 437181.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2670 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 437181.5,
            "unit": "ns/op",
            "extra": "2670 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2670 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2670 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 804246.5,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "1490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 804246.5,
            "unit": "ns/op",
            "extra": "1490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "1490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1490 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3570085b957df37d0a8f992225b5417f3d4f52b9",
          "message": "chore(deps): update go toolchain directive to v1.27.4 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T17:42:44Z",
          "url": "https://github.com/moov-io/wire20022/commit/3570085b957df37d0a8f992225b5417f3d4f52b9"
        },
        "date": 1794412140352,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 39740.5,
            "unit": "ns/op\t71989 B/op\t842 allocs/op",
            "extra": "30247 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 39740.5,
            "unit": "ns/op",
            "extra": "30247 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 71989,
            "unit": "B/op",
            "extra": "30247 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "30247 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 43713,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "27056 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 43713,
            "unit": "ns/op",
            "extra": "27056 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "27056 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "27056 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 235659,
            "unit": "ns/op\t465233 B/op\t5558 allocs/op",
            "extra": "4894 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 235659,
            "unit": "ns/op",
            "extra": "4894 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 465233,
            "unit": "B/op",
            "extra": "4894 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5558,
            "unit": "allocs/op",
            "extra": "4894 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 728728.5,
            "unit": "ns/op\t1423571 B/op\t17563 allocs/op",
            "extra": "1618 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 728728.5,
            "unit": "ns/op",
            "extra": "1618 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423571,
            "unit": "B/op",
            "extra": "1618 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1618 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1150,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "938146 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1150,
            "unit": "ns/op",
            "extra": "938146 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "938146 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "938146 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 197324.5,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "5533 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 197324.5,
            "unit": "ns/op",
            "extra": "5533 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "5533 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5533 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 1903.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "594927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 1903.5,
            "unit": "ns/op",
            "extra": "594927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "594927 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "594927 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 358841,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "3240 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 358841,
            "unit": "ns/op",
            "extra": "3240 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "3240 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3240 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 80295.5,
            "unit": "ns/op\t155258 B/op\t1917 allocs/op",
            "extra": "14904 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 80295.5,
            "unit": "ns/op",
            "extra": "14904 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155258,
            "unit": "B/op",
            "extra": "14904 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1917,
            "unit": "allocs/op",
            "extra": "14904 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 194543,
            "unit": "ns/op\t367402 B/op\t4712 allocs/op",
            "extra": "5956 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 194543,
            "unit": "ns/op",
            "extra": "5956 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367402,
            "unit": "B/op",
            "extra": "5956 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5956 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 214284,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "5521 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 214284,
            "unit": "ns/op",
            "extra": "5521 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "5521 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5521 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 405941.5,
            "unit": "ns/op\t779864 B/op\t9775 allocs/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 405941.5,
            "unit": "ns/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779864,
            "unit": "B/op",
            "extra": "2942 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2942 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3570085b957df37d0a8f992225b5417f3d4f52b9",
          "message": "chore(deps): update go toolchain directive to v1.27.4 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T17:42:44Z",
          "url": "https://github.com/moov-io/wire20022/commit/3570085b957df37d0a8f992225b5417f3d4f52b9"
        },
        "date": 1794501088721,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38979,
            "unit": "ns/op\t72105 B/op\t842 allocs/op",
            "extra": "31233 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38979,
            "unit": "ns/op",
            "extra": "31233 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72105,
            "unit": "B/op",
            "extra": "31233 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "31233 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 42551,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "28842 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 42551,
            "unit": "ns/op",
            "extra": "28842 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "28842 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "28842 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 245214.5,
            "unit": "ns/op\t465244 B/op\t5555 allocs/op",
            "extra": "4813 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 245214.5,
            "unit": "ns/op",
            "extra": "4813 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 465244,
            "unit": "B/op",
            "extra": "4813 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5555,
            "unit": "allocs/op",
            "extra": "4813 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 784753,
            "unit": "ns/op\t1423558 B/op\t17563 allocs/op",
            "extra": "1582 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 784753,
            "unit": "ns/op",
            "extra": "1582 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423558,
            "unit": "B/op",
            "extra": "1582 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1582 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1225,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "900758 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1225,
            "unit": "ns/op",
            "extra": "900758 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "900758 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "900758 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 208621,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "5762 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 208621,
            "unit": "ns/op",
            "extra": "5762 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "5762 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5762 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 1998,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "570000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 1998,
            "unit": "ns/op",
            "extra": "570000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "570000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "570000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 394571,
            "unit": "ns/op\t690571 B/op\t8635 allocs/op",
            "extra": "3025 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 394571,
            "unit": "ns/op",
            "extra": "3025 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690571,
            "unit": "B/op",
            "extra": "3025 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3025 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 90667.5,
            "unit": "ns/op\t160461 B/op\t1981 allocs/op",
            "extra": "13255 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 90667.5,
            "unit": "ns/op",
            "extra": "13255 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 160461,
            "unit": "B/op",
            "extra": "13255 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1981,
            "unit": "allocs/op",
            "extra": "13255 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 217326,
            "unit": "ns/op\t367407 B/op\t4712 allocs/op",
            "extra": "5451 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 217326,
            "unit": "ns/op",
            "extra": "5451 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367407,
            "unit": "B/op",
            "extra": "5451 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5451 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 234265.5,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "5070 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 234265.5,
            "unit": "ns/op",
            "extra": "5070 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "5070 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5070 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 438718,
            "unit": "ns/op\t779872 B/op\t9775 allocs/op",
            "extra": "2689 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 438718,
            "unit": "ns/op",
            "extra": "2689 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779872,
            "unit": "B/op",
            "extra": "2689 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2689 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3570085b957df37d0a8f992225b5417f3d4f52b9",
          "message": "chore(deps): update go toolchain directive to v1.27.4 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T17:42:44Z",
          "url": "https://github.com/moov-io/wire20022/commit/3570085b957df37d0a8f992225b5417f3d4f52b9"
        },
        "date": 1794585205096,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49133,
            "unit": "ns/op\t72038 B/op\t842 allocs/op",
            "extra": "24513 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49133,
            "unit": "ns/op",
            "extra": "24513 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72038,
            "unit": "B/op",
            "extra": "24513 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24513 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55725,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21494 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55725,
            "unit": "ns/op",
            "extra": "21494 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21494 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21494 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 320342.5,
            "unit": "ns/op\t461048 B/op\t5509 allocs/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 320342.5,
            "unit": "ns/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461048,
            "unit": "B/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5509,
            "unit": "allocs/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 990172,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "1200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 990172,
            "unit": "ns/op",
            "extra": "1200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "1200 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1200 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1555.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "746175 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1555.5,
            "unit": "ns/op",
            "extra": "746175 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "746175 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "746175 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 267217.5,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 267217.5,
            "unit": "ns/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2652.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "444993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2652.5,
            "unit": "ns/op",
            "extra": "444993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "444993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "444993 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 494005,
            "unit": "ns/op\t690558 B/op\t8635 allocs/op",
            "extra": "2391 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 494005,
            "unit": "ns/op",
            "extra": "2391 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690558,
            "unit": "B/op",
            "extra": "2391 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2391 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 111991,
            "unit": "ns/op\t156928 B/op\t1938 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 111991,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156928,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1938,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 274936,
            "unit": "ns/op\t367395 B/op\t4712 allocs/op",
            "extra": "4308 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 274936,
            "unit": "ns/op",
            "extra": "4308 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367395,
            "unit": "B/op",
            "extra": "4308 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4308 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 287419,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4034 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 287419,
            "unit": "ns/op",
            "extra": "4034 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4034 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4034 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 548547,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2187 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 548547,
            "unit": "ns/op",
            "extra": "2187 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2187 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2187 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3570085b957df37d0a8f992225b5417f3d4f52b9",
          "message": "chore(deps): update go toolchain directive to v1.27.4 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T17:42:44Z",
          "url": "https://github.com/moov-io/wire20022/commit/3570085b957df37d0a8f992225b5417f3d4f52b9"
        },
        "date": 1794667460969,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 36980,
            "unit": "ns/op\t72142 B/op\t842 allocs/op",
            "extra": "32586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 36980,
            "unit": "ns/op",
            "extra": "32586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "32586 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "32586 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 42068,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "29253 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 42068,
            "unit": "ns/op",
            "extra": "29253 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "29253 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "29253 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 245344.5,
            "unit": "ns/op\t467878 B/op\t5587 allocs/op",
            "extra": "5136 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 245344.5,
            "unit": "ns/op",
            "extra": "5136 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467878,
            "unit": "B/op",
            "extra": "5136 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5587,
            "unit": "allocs/op",
            "extra": "5136 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 733277.5,
            "unit": "ns/op\t1423578 B/op\t17563 allocs/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 733277.5,
            "unit": "ns/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423578,
            "unit": "B/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1171.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "925606 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1171.5,
            "unit": "ns/op",
            "extra": "925606 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "925606 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "925606 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 201187.5,
            "unit": "ns/op\t363064 B/op\t4625 allocs/op",
            "extra": "5564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 201187.5,
            "unit": "ns/op",
            "extra": "5564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363064,
            "unit": "B/op",
            "extra": "5564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5564 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 1938.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "584755 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 1938.5,
            "unit": "ns/op",
            "extra": "584755 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "584755 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "584755 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 372274,
            "unit": "ns/op\t690566 B/op\t8635 allocs/op",
            "extra": "3184 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 372274,
            "unit": "ns/op",
            "extra": "3184 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690566,
            "unit": "B/op",
            "extra": "3184 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3184 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 85651.5,
            "unit": "ns/op\t156488 B/op\t1932 allocs/op",
            "extra": "14076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 85651.5,
            "unit": "ns/op",
            "extra": "14076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156488,
            "unit": "B/op",
            "extra": "14076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1932,
            "unit": "allocs/op",
            "extra": "14076 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 202652.5,
            "unit": "ns/op\t367402 B/op\t4712 allocs/op",
            "extra": "5684 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 202652.5,
            "unit": "ns/op",
            "extra": "5684 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367402,
            "unit": "B/op",
            "extra": "5684 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5684 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 220490,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "5367 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 220490,
            "unit": "ns/op",
            "extra": "5367 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "5367 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5367 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 412344.5,
            "unit": "ns/op\t779861 B/op\t9775 allocs/op",
            "extra": "2947 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 412344.5,
            "unit": "ns/op",
            "extra": "2947 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779861,
            "unit": "B/op",
            "extra": "2947 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2947 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3570085b957df37d0a8f992225b5417f3d4f52b9",
          "message": "chore(deps): update go toolchain directive to v1.27.4 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T17:42:44Z",
          "url": "https://github.com/moov-io/wire20022/commit/3570085b957df37d0a8f992225b5417f3d4f52b9"
        },
        "date": 1794755667269,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52003,
            "unit": "ns/op\t72158 B/op\t842 allocs/op",
            "extra": "23274 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52003,
            "unit": "ns/op",
            "extra": "23274 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72158,
            "unit": "B/op",
            "extra": "23274 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "23274 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 59188,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20704 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 59188,
            "unit": "ns/op",
            "extra": "20704 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20704 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20704 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 340801.5,
            "unit": "ns/op\t468938 B/op\t5610 allocs/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 340801.5,
            "unit": "ns/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 468938,
            "unit": "B/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5610,
            "unit": "allocs/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1033984.5,
            "unit": "ns/op\t1423582 B/op\t17563 allocs/op",
            "extra": "1171 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1033984.5,
            "unit": "ns/op",
            "extra": "1171 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423582,
            "unit": "B/op",
            "extra": "1171 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1171 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1671.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "659505 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1671.5,
            "unit": "ns/op",
            "extra": "659505 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "659505 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "659505 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 277281,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "4119 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 277281,
            "unit": "ns/op",
            "extra": "4119 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "4119 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4119 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2637.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "440190 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2637.5,
            "unit": "ns/op",
            "extra": "440190 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "440190 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "440190 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 510034.5,
            "unit": "ns/op\t690566 B/op\t8635 allocs/op",
            "extra": "2348 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 510034.5,
            "unit": "ns/op",
            "extra": "2348 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690566,
            "unit": "B/op",
            "extra": "2348 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2348 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 117016.5,
            "unit": "ns/op\t155940 B/op\t1926 allocs/op",
            "extra": "9171 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 117016.5,
            "unit": "ns/op",
            "extra": "9171 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155940,
            "unit": "B/op",
            "extra": "9171 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1926,
            "unit": "allocs/op",
            "extra": "9171 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 282067,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4110 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 282067,
            "unit": "ns/op",
            "extra": "4110 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4110 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4110 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 305999.5,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3868 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 305999.5,
            "unit": "ns/op",
            "extra": "3868 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3868 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3868 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 578385,
            "unit": "ns/op\t779861 B/op\t9775 allocs/op",
            "extra": "2085 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 578385,
            "unit": "ns/op",
            "extra": "2085 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779861,
            "unit": "B/op",
            "extra": "2085 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2085 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3570085b957df37d0a8f992225b5417f3d4f52b9",
          "message": "chore(deps): update go toolchain directive to v1.27.4 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T17:42:44Z",
          "url": "https://github.com/moov-io/wire20022/commit/3570085b957df37d0a8f992225b5417f3d4f52b9"
        },
        "date": 1794851331863,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49863,
            "unit": "ns/op\t72080 B/op\t842 allocs/op",
            "extra": "23984 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49863,
            "unit": "ns/op",
            "extra": "23984 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72080,
            "unit": "B/op",
            "extra": "23984 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "23984 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 56004.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21639 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 56004.5,
            "unit": "ns/op",
            "extra": "21639 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21639 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21639 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 320468.5,
            "unit": "ns/op\t466870 B/op\t5580 allocs/op",
            "extra": "3564 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 320468.5,
            "unit": "ns/op",
            "extra": "3564 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466870,
            "unit": "B/op",
            "extra": "3564 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5580,
            "unit": "allocs/op",
            "extra": "3564 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 985189,
            "unit": "ns/op\t1423572 B/op\t17563 allocs/op",
            "extra": "1218 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 985189,
            "unit": "ns/op",
            "extra": "1218 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423572,
            "unit": "B/op",
            "extra": "1218 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1218 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1550.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "744832 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1550.5,
            "unit": "ns/op",
            "extra": "744832 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "744832 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "744832 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 263999,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 263999,
            "unit": "ns/op",
            "extra": "4478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4478 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4478 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2642.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "437906 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2642.5,
            "unit": "ns/op",
            "extra": "437906 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "437906 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "437906 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 487846,
            "unit": "ns/op\t690554 B/op\t8635 allocs/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 487846,
            "unit": "ns/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690554,
            "unit": "B/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 106015,
            "unit": "ns/op\t152108 B/op\t1878 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 106015,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 152108,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1878,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 274135,
            "unit": "ns/op\t367395 B/op\t4712 allocs/op",
            "extra": "4279 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 274135,
            "unit": "ns/op",
            "extra": "4279 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367395,
            "unit": "B/op",
            "extra": "4279 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4279 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 288659,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4078 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 288659,
            "unit": "ns/op",
            "extra": "4078 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4078 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4078 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 548313,
            "unit": "ns/op\t779848 B/op\t9775 allocs/op",
            "extra": "2168 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 548313,
            "unit": "ns/op",
            "extra": "2168 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779848,
            "unit": "B/op",
            "extra": "2168 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2168 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "96ae7daa37322461024df2bbeabc5c68e32e55ae",
          "message": "chore(deps): update actions/setup-go action to v7.1.0 (#78)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T05:34:50Z",
          "url": "https://github.com/moov-io/wire20022/commit/96ae7daa37322461024df2bbeabc5c68e32e55ae"
        },
        "date": 1794935968217,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49994,
            "unit": "ns/op\t72020 B/op\t842 allocs/op",
            "extra": "24276 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49994,
            "unit": "ns/op",
            "extra": "24276 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72020,
            "unit": "B/op",
            "extra": "24276 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24276 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55613,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21489 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55613,
            "unit": "ns/op",
            "extra": "21489 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21489 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21489 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 324140.5,
            "unit": "ns/op\t471376 B/op\t5634 allocs/op",
            "extra": "3598 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 324140.5,
            "unit": "ns/op",
            "extra": "3598 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 471376,
            "unit": "B/op",
            "extra": "3598 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5634,
            "unit": "allocs/op",
            "extra": "3598 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 980382.5,
            "unit": "ns/op\t1423567 B/op\t17563 allocs/op",
            "extra": "1239 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 980382.5,
            "unit": "ns/op",
            "extra": "1239 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423567,
            "unit": "B/op",
            "extra": "1239 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1239 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1555.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "759226 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1555.5,
            "unit": "ns/op",
            "extra": "759226 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "759226 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "759226 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 268190,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 268190,
            "unit": "ns/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2648.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "439521 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2648.5,
            "unit": "ns/op",
            "extra": "439521 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "439521 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "439521 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 490924.5,
            "unit": "ns/op\t690557 B/op\t8635 allocs/op",
            "extra": "2437 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 490924.5,
            "unit": "ns/op",
            "extra": "2437 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690557,
            "unit": "B/op",
            "extra": "2437 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2437 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 111845,
            "unit": "ns/op\t157036 B/op\t1940 allocs/op",
            "extra": "9936 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 111845,
            "unit": "ns/op",
            "extra": "9936 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 157036,
            "unit": "B/op",
            "extra": "9936 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1940,
            "unit": "allocs/op",
            "extra": "9936 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 272954.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4238 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 272954.5,
            "unit": "ns/op",
            "extra": "4238 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4238 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4238 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 288995,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4069 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 288995,
            "unit": "ns/op",
            "extra": "4069 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4069 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4069 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 547007.5,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2193 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 547007.5,
            "unit": "ns/op",
            "extra": "2193 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2193 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2193 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "96ae7daa37322461024df2bbeabc5c68e32e55ae",
          "message": "chore(deps): update actions/setup-go action to v7.1.0 (#78)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T05:34:50Z",
          "url": "https://github.com/moov-io/wire20022/commit/96ae7daa37322461024df2bbeabc5c68e32e55ae"
        },
        "date": 1795020894581,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49724,
            "unit": "ns/op\t72054 B/op\t842 allocs/op",
            "extra": "24067 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49724,
            "unit": "ns/op",
            "extra": "24067 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72054,
            "unit": "B/op",
            "extra": "24067 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24067 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55395,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21229 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55395,
            "unit": "ns/op",
            "extra": "21229 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21229 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21229 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 324134,
            "unit": "ns/op\t467672 B/op\t5588 allocs/op",
            "extra": "3560 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 324134,
            "unit": "ns/op",
            "extra": "3560 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467672,
            "unit": "B/op",
            "extra": "3560 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5588,
            "unit": "allocs/op",
            "extra": "3560 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 996978,
            "unit": "ns/op\t1423566 B/op\t17563 allocs/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 996978,
            "unit": "ns/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423566,
            "unit": "B/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1567.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "726260 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1567.5,
            "unit": "ns/op",
            "extra": "726260 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "726260 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "726260 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 267458.5,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4353 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 267458.5,
            "unit": "ns/op",
            "extra": "4353 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4353 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4353 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2632,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "440396 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2632,
            "unit": "ns/op",
            "extra": "440396 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "440396 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "440396 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 488955,
            "unit": "ns/op\t690558 B/op\t8635 allocs/op",
            "extra": "2440 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 488955,
            "unit": "ns/op",
            "extra": "2440 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690558,
            "unit": "B/op",
            "extra": "2440 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2440 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 109520.5,
            "unit": "ns/op\t155140 B/op\t1916 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 109520.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155140,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1916,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 273211.5,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "4285 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 273211.5,
            "unit": "ns/op",
            "extra": "4285 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "4285 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4285 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 289160,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 289160,
            "unit": "ns/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 554325,
            "unit": "ns/op\t779849 B/op\t9775 allocs/op",
            "extra": "2146 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 554325,
            "unit": "ns/op",
            "extra": "2146 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779849,
            "unit": "B/op",
            "extra": "2146 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2146 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "96ae7daa37322461024df2bbeabc5c68e32e55ae",
          "message": "chore(deps): update actions/setup-go action to v7.1.0 (#78)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T05:34:50Z",
          "url": "https://github.com/moov-io/wire20022/commit/96ae7daa37322461024df2bbeabc5c68e32e55ae"
        },
        "date": 1795107664313,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52319.5,
            "unit": "ns/op\t72111 B/op\t842 allocs/op",
            "extra": "23318 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52319.5,
            "unit": "ns/op",
            "extra": "23318 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72111,
            "unit": "B/op",
            "extra": "23318 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "23318 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 59218.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20373 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 59218.5,
            "unit": "ns/op",
            "extra": "20373 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20373 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20373 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 341993.5,
            "unit": "ns/op\t466869 B/op\t5585 allocs/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 341993.5,
            "unit": "ns/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466869,
            "unit": "B/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5585,
            "unit": "allocs/op",
            "extra": "3435 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1035565.5,
            "unit": "ns/op\t1423580 B/op\t17563 allocs/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1035565.5,
            "unit": "ns/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423580,
            "unit": "B/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1685,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "661166 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1685,
            "unit": "ns/op",
            "extra": "661166 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "661166 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "661166 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 283165.5,
            "unit": "ns/op\t363061 B/op\t4625 allocs/op",
            "extra": "4076 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 283165.5,
            "unit": "ns/op",
            "extra": "4076 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363061,
            "unit": "B/op",
            "extra": "4076 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2649,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "425695 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2649,
            "unit": "ns/op",
            "extra": "425695 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "425695 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "425695 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 521622,
            "unit": "ns/op\t690566 B/op\t8635 allocs/op",
            "extra": "2248 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 521622,
            "unit": "ns/op",
            "extra": "2248 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690566,
            "unit": "B/op",
            "extra": "2248 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2248 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 115401.5,
            "unit": "ns/op\t150623 B/op\t1862 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 115401.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 150623,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1862,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 291928.5,
            "unit": "ns/op\t367399 B/op\t4712 allocs/op",
            "extra": "3880 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 291928.5,
            "unit": "ns/op",
            "extra": "3880 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367399,
            "unit": "B/op",
            "extra": "3880 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "3880 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 312124,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 312124,
            "unit": "ns/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3577 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 579440,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "2048 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 579440,
            "unit": "ns/op",
            "extra": "2048 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "2048 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2048 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "96ae7daa37322461024df2bbeabc5c68e32e55ae",
          "message": "chore(deps): update actions/setup-go action to v7.1.0 (#78)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T05:34:50Z",
          "url": "https://github.com/moov-io/wire20022/commit/96ae7daa37322461024df2bbeabc5c68e32e55ae"
        },
        "date": 1795192681366,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49300.5,
            "unit": "ns/op\t72087 B/op\t842 allocs/op",
            "extra": "24312 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49300.5,
            "unit": "ns/op",
            "extra": "24312 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72087,
            "unit": "B/op",
            "extra": "24312 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24312 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55275,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21859 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55275,
            "unit": "ns/op",
            "extra": "21859 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21859 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21859 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 321905.5,
            "unit": "ns/op\t467664 B/op\t5589 allocs/op",
            "extra": "3867 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 321905.5,
            "unit": "ns/op",
            "extra": "3867 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467664,
            "unit": "B/op",
            "extra": "3867 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5589,
            "unit": "allocs/op",
            "extra": "3867 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 987452,
            "unit": "ns/op\t1423564 B/op\t17563 allocs/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 987452,
            "unit": "ns/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423564,
            "unit": "B/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1203 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1557.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "742760 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1557.5,
            "unit": "ns/op",
            "extra": "742760 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "742760 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "742760 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 264266,
            "unit": "ns/op\t363059 B/op\t4625 allocs/op",
            "extra": "4504 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 264266,
            "unit": "ns/op",
            "extra": "4504 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363059,
            "unit": "B/op",
            "extra": "4504 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4504 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2641.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "439837 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2641.5,
            "unit": "ns/op",
            "extra": "439837 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "439837 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "439837 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 483593.5,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "2458 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 483593.5,
            "unit": "ns/op",
            "extra": "2458 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "2458 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2458 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 112178,
            "unit": "ns/op\t158967 B/op\t1962 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 112178,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158967,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1962,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 274607,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "4328 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 274607,
            "unit": "ns/op",
            "extra": "4328 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "4328 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4328 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 286052,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4144 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 286052,
            "unit": "ns/op",
            "extra": "4144 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4144 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4144 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 545432,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2220 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 545432,
            "unit": "ns/op",
            "extra": "2220 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2220 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2220 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b1fbd85d6530a518da1d6f182087224516db805c",
          "message": "chore(deps): update github/codeql-action action to v4.39.4 (#80)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-20T16:42:32Z",
          "url": "https://github.com/moov-io/wire20022/commit/b1fbd85d6530a518da1d6f182087224516db805c"
        },
        "date": 1795276397059,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1195952.5,
            "unit": "ns/op\t1832991 B/op\t22052 allocs/op",
            "extra": "1084 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1195952.5,
            "unit": "ns/op",
            "extra": "1084 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1832991,
            "unit": "B/op",
            "extra": "1084 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22052,
            "unit": "allocs/op",
            "extra": "1084 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 36898.5,
            "unit": "ns/op\t72128 B/op\t842 allocs/op",
            "extra": "32198 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 36898.5,
            "unit": "ns/op",
            "extra": "32198 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72128,
            "unit": "B/op",
            "extra": "32198 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "32198 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 40763,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "29738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 40763,
            "unit": "ns/op",
            "extra": "29738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "29738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "29738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 236728,
            "unit": "ns/op\t467350 B/op\t5582 allocs/op",
            "extra": "4845 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 236728,
            "unit": "ns/op",
            "extra": "4845 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467350,
            "unit": "B/op",
            "extra": "4845 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5582,
            "unit": "allocs/op",
            "extra": "4845 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 718570,
            "unit": "ns/op\t1423582 B/op\t17563 allocs/op",
            "extra": "1672 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 718570,
            "unit": "ns/op",
            "extra": "1672 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423582,
            "unit": "B/op",
            "extra": "1672 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1672 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1155,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "938671 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1155,
            "unit": "ns/op",
            "extra": "938671 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "938671 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "938671 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 200922.5,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "5674 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 200922.5,
            "unit": "ns/op",
            "extra": "5674 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "5674 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5674 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 1901,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "604339 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 1901,
            "unit": "ns/op",
            "extra": "604339 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "604339 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "604339 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 356174.5,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "3344 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 356174.5,
            "unit": "ns/op",
            "extra": "3344 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "3344 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3344 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 80516.5,
            "unit": "ns/op\t155222 B/op\t1917 allocs/op",
            "extra": "15044 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 80516.5,
            "unit": "ns/op",
            "extra": "15044 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155222,
            "unit": "B/op",
            "extra": "15044 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1917,
            "unit": "allocs/op",
            "extra": "15044 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 197690,
            "unit": "ns/op\t367402 B/op\t4712 allocs/op",
            "extra": "5824 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 197690,
            "unit": "ns/op",
            "extra": "5824 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367402,
            "unit": "B/op",
            "extra": "5824 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5824 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 218340.5,
            "unit": "ns/op\t414393 B/op\t4981 allocs/op",
            "extra": "5152 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 218340.5,
            "unit": "ns/op",
            "extra": "5152 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414393,
            "unit": "B/op",
            "extra": "5152 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "5152 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 415112.5,
            "unit": "ns/op\t779866 B/op\t9775 allocs/op",
            "extra": "2803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 415112.5,
            "unit": "ns/op",
            "extra": "2803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779866,
            "unit": "B/op",
            "extra": "2803 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2803 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b1fbd85d6530a518da1d6f182087224516db805c",
          "message": "chore(deps): update github/codeql-action action to v4.39.4 (#80)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-20T16:42:32Z",
          "url": "https://github.com/moov-io/wire20022/commit/b1fbd85d6530a518da1d6f182087224516db805c"
        },
        "date": 1795362779413,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1544266.5,
            "unit": "ns/op\t1829046 B/op\t22046 allocs/op",
            "extra": "775 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1544266.5,
            "unit": "ns/op",
            "extra": "775 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1829046,
            "unit": "B/op",
            "extra": "775 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22046,
            "unit": "allocs/op",
            "extra": "775 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 50281.5,
            "unit": "ns/op\t72046 B/op\t842 allocs/op",
            "extra": "24474 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 50281.5,
            "unit": "ns/op",
            "extra": "24474 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72046,
            "unit": "B/op",
            "extra": "24474 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24474 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55637.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21471 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55637.5,
            "unit": "ns/op",
            "extra": "21471 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21471 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21471 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 322134.5,
            "unit": "ns/op\t462859 B/op\t5535 allocs/op",
            "extra": "3811 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 322134.5,
            "unit": "ns/op",
            "extra": "3811 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 462859,
            "unit": "B/op",
            "extra": "3811 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5535,
            "unit": "allocs/op",
            "extra": "3811 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 996678.5,
            "unit": "ns/op\t1423566 B/op\t17563 allocs/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 996678.5,
            "unit": "ns/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423566,
            "unit": "B/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1566,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "742444 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1566,
            "unit": "ns/op",
            "extra": "742444 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "742444 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "742444 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 267901.5,
            "unit": "ns/op\t363057 B/op\t4625 allocs/op",
            "extra": "4399 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 267901.5,
            "unit": "ns/op",
            "extra": "4399 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363057,
            "unit": "B/op",
            "extra": "4399 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4399 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2675.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "435810 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2675.5,
            "unit": "ns/op",
            "extra": "435810 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "435810 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "435810 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 493299,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "2385 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 493299,
            "unit": "ns/op",
            "extra": "2385 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "2385 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2385 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 110150,
            "unit": "ns/op\t155098 B/op\t1916 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 110150,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155098,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1916,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 272656,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "4363 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 272656,
            "unit": "ns/op",
            "extra": "4363 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "4363 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4363 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 290973.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3978 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 290973.5,
            "unit": "ns/op",
            "extra": "3978 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3978 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3978 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 553433,
            "unit": "ns/op\t779852 B/op\t9775 allocs/op",
            "extra": "2154 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 553433,
            "unit": "ns/op",
            "extra": "2154 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779852,
            "unit": "B/op",
            "extra": "2154 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2154 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b1fbd85d6530a518da1d6f182087224516db805c",
          "message": "chore(deps): update github/codeql-action action to v4.39.4 (#80)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-20T16:42:32Z",
          "url": "https://github.com/moov-io/wire20022/commit/b1fbd85d6530a518da1d6f182087224516db805c"
        },
        "date": 1795463161109,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 2208890,
            "unit": "ns/op\t1834380 B/op\t22055 allocs/op",
            "extra": "568 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 2208890,
            "unit": "ns/op",
            "extra": "568 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1834380,
            "unit": "B/op",
            "extra": "568 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22055,
            "unit": "allocs/op",
            "extra": "568 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 74603,
            "unit": "ns/op\t72126 B/op\t842 allocs/op",
            "extra": "16124 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 74603,
            "unit": "ns/op",
            "extra": "16124 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72126,
            "unit": "B/op",
            "extra": "16124 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16124 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 81746,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14767 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 81746,
            "unit": "ns/op",
            "extra": "14767 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14767 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14767 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 470887,
            "unit": "ns/op\t470670 B/op\t5624 allocs/op",
            "extra": "2577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 470887,
            "unit": "ns/op",
            "extra": "2577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 470670,
            "unit": "B/op",
            "extra": "2577 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5624,
            "unit": "allocs/op",
            "extra": "2577 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1389173.5,
            "unit": "ns/op\t1423583 B/op\t17563 allocs/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1389173.5,
            "unit": "ns/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423583,
            "unit": "B/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2259.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "507138 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2259.5,
            "unit": "ns/op",
            "extra": "507138 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "507138 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "507138 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 398851,
            "unit": "ns/op\t363066 B/op\t4625 allocs/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 398851,
            "unit": "ns/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363066,
            "unit": "B/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "2836 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3672,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "312291 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3672,
            "unit": "ns/op",
            "extra": "312291 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "312291 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "312291 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 729594,
            "unit": "ns/op\t690562 B/op\t8635 allocs/op",
            "extra": "1630 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 729594,
            "unit": "ns/op",
            "extra": "1630 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690562,
            "unit": "B/op",
            "extra": "1630 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1630 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 155772.5,
            "unit": "ns/op\t147191 B/op\t1818 allocs/op",
            "extra": "7334 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 155772.5,
            "unit": "ns/op",
            "extra": "7334 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 147191,
            "unit": "B/op",
            "extra": "7334 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1818,
            "unit": "allocs/op",
            "extra": "7334 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 400161,
            "unit": "ns/op\t367401 B/op\t4712 allocs/op",
            "extra": "2862 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 400161,
            "unit": "ns/op",
            "extra": "2862 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367401,
            "unit": "B/op",
            "extra": "2862 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2862 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 436488,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 436488,
            "unit": "ns/op",
            "extra": "2738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 805840,
            "unit": "ns/op\t779844 B/op\t9775 allocs/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 805840,
            "unit": "ns/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779844,
            "unit": "B/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1484 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b1fbd85d6530a518da1d6f182087224516db805c",
          "message": "chore(deps): update github/codeql-action action to v4.39.4 (#80)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-20T16:42:32Z",
          "url": "https://github.com/moov-io/wire20022/commit/b1fbd85d6530a518da1d6f182087224516db805c"
        },
        "date": 1795547870293,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1204147.5,
            "unit": "ns/op\t1832863 B/op\t22053 allocs/op",
            "extra": "924 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1204147.5,
            "unit": "ns/op",
            "extra": "924 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1832863,
            "unit": "B/op",
            "extra": "924 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22053,
            "unit": "allocs/op",
            "extra": "924 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38563,
            "unit": "ns/op\t72220 B/op\t842 allocs/op",
            "extra": "31054 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38563,
            "unit": "ns/op",
            "extra": "31054 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72220,
            "unit": "B/op",
            "extra": "31054 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "31054 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 43448,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "27723 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 43448,
            "unit": "ns/op",
            "extra": "27723 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "27723 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "27723 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 255080.5,
            "unit": "ns/op\t462576 B/op\t5525 allocs/op",
            "extra": "4755 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 255080.5,
            "unit": "ns/op",
            "extra": "4755 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 462576,
            "unit": "B/op",
            "extra": "4755 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5525,
            "unit": "allocs/op",
            "extra": "4755 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 776182,
            "unit": "ns/op\t1423562 B/op\t17563 allocs/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 776182,
            "unit": "ns/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423562,
            "unit": "B/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1225,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "893986 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1225,
            "unit": "ns/op",
            "extra": "893986 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "893986 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "893986 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 211958,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "5560 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 211958,
            "unit": "ns/op",
            "extra": "5560 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "5560 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5560 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2063.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "552076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2063.5,
            "unit": "ns/op",
            "extra": "552076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "552076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "552076 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 413946,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 413946,
            "unit": "ns/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2853 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 80272.5,
            "unit": "ns/op\t148519 B/op\t1834 allocs/op",
            "extra": "14556 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 80272.5,
            "unit": "ns/op",
            "extra": "14556 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 148519,
            "unit": "B/op",
            "extra": "14556 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1834,
            "unit": "allocs/op",
            "extra": "14556 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 210438,
            "unit": "ns/op\t367404 B/op\t4712 allocs/op",
            "extra": "5562 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 210438,
            "unit": "ns/op",
            "extra": "5562 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367404,
            "unit": "B/op",
            "extra": "5562 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5562 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 228514,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "4944 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 228514,
            "unit": "ns/op",
            "extra": "4944 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "4944 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4944 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 431714,
            "unit": "ns/op\t779850 B/op\t9775 allocs/op",
            "extra": "2821 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 431714,
            "unit": "ns/op",
            "extra": "2821 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779850,
            "unit": "B/op",
            "extra": "2821 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2821 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1795630989278,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1501544,
            "unit": "ns/op\t1829820 B/op\t22048 allocs/op",
            "extra": "801 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1501544,
            "unit": "ns/op",
            "extra": "801 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1829820,
            "unit": "B/op",
            "extra": "801 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22048,
            "unit": "allocs/op",
            "extra": "801 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49523,
            "unit": "ns/op\t72036 B/op\t842 allocs/op",
            "extra": "24502 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49523,
            "unit": "ns/op",
            "extra": "24502 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72036,
            "unit": "B/op",
            "extra": "24502 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24502 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 54869.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21758 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 54869.5,
            "unit": "ns/op",
            "extra": "21758 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21758 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21758 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 319368.5,
            "unit": "ns/op\t466556 B/op\t5585 allocs/op",
            "extra": "3643 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 319368.5,
            "unit": "ns/op",
            "extra": "3643 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466556,
            "unit": "B/op",
            "extra": "3643 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5585,
            "unit": "allocs/op",
            "extra": "3643 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 974902.5,
            "unit": "ns/op\t1423561 B/op\t17563 allocs/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 974902.5,
            "unit": "ns/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423561,
            "unit": "B/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1548,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "742256 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1548,
            "unit": "ns/op",
            "extra": "742256 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "742256 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "742256 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 263954,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4418 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 263954,
            "unit": "ns/op",
            "extra": "4418 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4418 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4418 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2626,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "445444 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2626,
            "unit": "ns/op",
            "extra": "445444 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "445444 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "445444 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 488383,
            "unit": "ns/op\t690558 B/op\t8635 allocs/op",
            "extra": "2388 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 488383,
            "unit": "ns/op",
            "extra": "2388 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690558,
            "unit": "B/op",
            "extra": "2388 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2388 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 106978.5,
            "unit": "ns/op\t151654 B/op\t1873 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 106978.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151654,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1873,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 271131,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4299 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 271131,
            "unit": "ns/op",
            "extra": "4299 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4299 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4299 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 287087.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 287087.5,
            "unit": "ns/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 544565,
            "unit": "ns/op\t779854 B/op\t9775 allocs/op",
            "extra": "2192 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 544565,
            "unit": "ns/op",
            "extra": "2192 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779854,
            "unit": "B/op",
            "extra": "2192 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2192 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1795716254804,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1615541.5,
            "unit": "ns/op\t1831947 B/op\t22052 allocs/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1615541.5,
            "unit": "ns/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1831947,
            "unit": "B/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22052,
            "unit": "allocs/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 51823,
            "unit": "ns/op\t72095 B/op\t842 allocs/op",
            "extra": "22947 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 51823,
            "unit": "ns/op",
            "extra": "22947 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72095,
            "unit": "B/op",
            "extra": "22947 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22947 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 58038.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20763 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 58038.5,
            "unit": "ns/op",
            "extra": "20763 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20763 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20763 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 339534,
            "unit": "ns/op\t470424 B/op\t5624 allocs/op",
            "extra": "3298 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 339534,
            "unit": "ns/op",
            "extra": "3298 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 470424,
            "unit": "B/op",
            "extra": "3298 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5624,
            "unit": "allocs/op",
            "extra": "3298 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1015051.5,
            "unit": "ns/op\t1423581 B/op\t17563 allocs/op",
            "extra": "1177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1015051.5,
            "unit": "ns/op",
            "extra": "1177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423581,
            "unit": "B/op",
            "extra": "1177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1177 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1681,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "655207 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1681,
            "unit": "ns/op",
            "extra": "655207 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "655207 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "655207 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 283773.5,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4003 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 283773.5,
            "unit": "ns/op",
            "extra": "4003 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4003 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4003 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2666,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "434857 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2666,
            "unit": "ns/op",
            "extra": "434857 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "434857 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "434857 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 513313,
            "unit": "ns/op\t690568 B/op\t8635 allocs/op",
            "extra": "2322 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 513313,
            "unit": "ns/op",
            "extra": "2322 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690568,
            "unit": "B/op",
            "extra": "2322 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2322 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 120244.5,
            "unit": "ns/op\t161772 B/op\t1998 allocs/op",
            "extra": "9872 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 120244.5,
            "unit": "ns/op",
            "extra": "9872 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 161772,
            "unit": "B/op",
            "extra": "9872 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1998,
            "unit": "allocs/op",
            "extra": "9872 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 284986.5,
            "unit": "ns/op\t367400 B/op\t4712 allocs/op",
            "extra": "4000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 284986.5,
            "unit": "ns/op",
            "extra": "4000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367400,
            "unit": "B/op",
            "extra": "4000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 306921,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 306921,
            "unit": "ns/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 574045.5,
            "unit": "ns/op\t779859 B/op\t9775 allocs/op",
            "extra": "2077 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 574045.5,
            "unit": "ns/op",
            "extra": "2077 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779859,
            "unit": "B/op",
            "extra": "2077 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2077 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1795801700937,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1640980,
            "unit": "ns/op\t1832706 B/op\t22052 allocs/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1640980,
            "unit": "ns/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1832706,
            "unit": "B/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22052,
            "unit": "allocs/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 54142.5,
            "unit": "ns/op\t72082 B/op\t842 allocs/op",
            "extra": "22340 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 54142.5,
            "unit": "ns/op",
            "extra": "22340 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72082,
            "unit": "B/op",
            "extra": "22340 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22340 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 59476,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "19860 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 59476,
            "unit": "ns/op",
            "extra": "19860 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "19860 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "19860 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 343341,
            "unit": "ns/op\t461252 B/op\t5518 allocs/op",
            "extra": "3428 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 343341,
            "unit": "ns/op",
            "extra": "3428 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461252,
            "unit": "B/op",
            "extra": "3428 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5518,
            "unit": "allocs/op",
            "extra": "3428 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1049070.5,
            "unit": "ns/op\t1423578 B/op\t17563 allocs/op",
            "extra": "1134 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1049070.5,
            "unit": "ns/op",
            "extra": "1134 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423578,
            "unit": "B/op",
            "extra": "1134 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1134 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1713.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "645092 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1713.5,
            "unit": "ns/op",
            "extra": "645092 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "645092 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "645092 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 297133.5,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "3872 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 297133.5,
            "unit": "ns/op",
            "extra": "3872 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "3872 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3872 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2677.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "427029 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2677.5,
            "unit": "ns/op",
            "extra": "427029 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "427029 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "427029 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 524170,
            "unit": "ns/op\t690570 B/op\t8635 allocs/op",
            "extra": "2277 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 524170,
            "unit": "ns/op",
            "extra": "2277 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690570,
            "unit": "B/op",
            "extra": "2277 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2277 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 112520,
            "unit": "ns/op\t148504 B/op\t1836 allocs/op",
            "extra": "9644 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 112520,
            "unit": "ns/op",
            "extra": "9644 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 148504,
            "unit": "B/op",
            "extra": "9644 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1836,
            "unit": "allocs/op",
            "extra": "9644 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 288250.5,
            "unit": "ns/op\t367401 B/op\t4712 allocs/op",
            "extra": "4024 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 288250.5,
            "unit": "ns/op",
            "extra": "4024 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367401,
            "unit": "B/op",
            "extra": "4024 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4024 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 319232.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3631 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 319232.5,
            "unit": "ns/op",
            "extra": "3631 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3631 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3631 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 599841,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "1965 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 599841,
            "unit": "ns/op",
            "extra": "1965 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "1965 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1965 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1795883719960,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1531986,
            "unit": "ns/op\t1831051 B/op\t22048 allocs/op",
            "extra": "788 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1531986,
            "unit": "ns/op",
            "extra": "788 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1831051,
            "unit": "B/op",
            "extra": "788 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22048,
            "unit": "allocs/op",
            "extra": "788 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 50235,
            "unit": "ns/op\t72017 B/op\t842 allocs/op",
            "extra": "23900 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 50235,
            "unit": "ns/op",
            "extra": "23900 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72017,
            "unit": "B/op",
            "extra": "23900 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "23900 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55740,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21588 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55740,
            "unit": "ns/op",
            "extra": "21588 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21588 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21588 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 324424.5,
            "unit": "ns/op\t471310 B/op\t5643 allocs/op",
            "extra": "3580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 324424.5,
            "unit": "ns/op",
            "extra": "3580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 471310,
            "unit": "B/op",
            "extra": "3580 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5643,
            "unit": "allocs/op",
            "extra": "3580 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 989878.5,
            "unit": "ns/op\t1423568 B/op\t17563 allocs/op",
            "extra": "1219 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 989878.5,
            "unit": "ns/op",
            "extra": "1219 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423568,
            "unit": "B/op",
            "extra": "1219 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1219 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1552.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "740457 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1552.5,
            "unit": "ns/op",
            "extra": "740457 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "740457 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "740457 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 268912,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "4614 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 268912,
            "unit": "ns/op",
            "extra": "4614 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "4614 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4614 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2630.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "439437 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2630.5,
            "unit": "ns/op",
            "extra": "439437 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "439437 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "439437 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 492593.5,
            "unit": "ns/op\t690558 B/op\t8635 allocs/op",
            "extra": "2428 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 492593.5,
            "unit": "ns/op",
            "extra": "2428 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690558,
            "unit": "B/op",
            "extra": "2428 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2428 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 118780,
            "unit": "ns/op\t165166 B/op\t2039 allocs/op",
            "extra": "9411 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 118780,
            "unit": "ns/op",
            "extra": "9411 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 165166,
            "unit": "B/op",
            "extra": "9411 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 2039,
            "unit": "allocs/op",
            "extra": "9411 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 277922.5,
            "unit": "ns/op\t367395 B/op\t4712 allocs/op",
            "extra": "4214 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 277922.5,
            "unit": "ns/op",
            "extra": "4214 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367395,
            "unit": "B/op",
            "extra": "4214 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4214 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 288891.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 288891.5,
            "unit": "ns/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4040 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 551487,
            "unit": "ns/op\t779846 B/op\t9775 allocs/op",
            "extra": "2143 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 551487,
            "unit": "ns/op",
            "extra": "2143 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779846,
            "unit": "B/op",
            "extra": "2143 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2143 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1795970538977,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1670604,
            "unit": "ns/op\t1830631 B/op\t22050 allocs/op",
            "extra": "708 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1670604,
            "unit": "ns/op",
            "extra": "708 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1830631,
            "unit": "B/op",
            "extra": "708 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22050,
            "unit": "allocs/op",
            "extra": "708 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 53371.5,
            "unit": "ns/op\t72142 B/op\t842 allocs/op",
            "extra": "22878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 53371.5,
            "unit": "ns/op",
            "extra": "22878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "22878 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22878 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 58263.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20506 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 58263.5,
            "unit": "ns/op",
            "extra": "20506 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20506 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20506 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 336872.5,
            "unit": "ns/op\t464325 B/op\t5556 allocs/op",
            "extra": "3489 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 336872.5,
            "unit": "ns/op",
            "extra": "3489 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 464325,
            "unit": "B/op",
            "extra": "3489 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5556,
            "unit": "allocs/op",
            "extra": "3489 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1043569.5,
            "unit": "ns/op\t1423578 B/op\t17563 allocs/op",
            "extra": "1137 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1043569.5,
            "unit": "ns/op",
            "extra": "1137 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423578,
            "unit": "B/op",
            "extra": "1137 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1137 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1685,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "652640 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1685,
            "unit": "ns/op",
            "extra": "652640 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "652640 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "652640 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 289493,
            "unit": "ns/op\t363063 B/op\t4625 allocs/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 289493,
            "unit": "ns/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363063,
            "unit": "B/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2638.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "431545 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2638.5,
            "unit": "ns/op",
            "extra": "431545 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "431545 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "431545 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 516325,
            "unit": "ns/op\t690568 B/op\t8635 allocs/op",
            "extra": "2210 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 516325,
            "unit": "ns/op",
            "extra": "2210 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690568,
            "unit": "B/op",
            "extra": "2210 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2210 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 115558.5,
            "unit": "ns/op\t153943 B/op\t1902 allocs/op",
            "extra": "9724 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 115558.5,
            "unit": "ns/op",
            "extra": "9724 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 153943,
            "unit": "B/op",
            "extra": "9724 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1902,
            "unit": "allocs/op",
            "extra": "9724 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 288631,
            "unit": "ns/op\t367395 B/op\t4712 allocs/op",
            "extra": "4143 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 288631,
            "unit": "ns/op",
            "extra": "4143 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367395,
            "unit": "B/op",
            "extra": "4143 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4143 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 311192,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3582 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 311192,
            "unit": "ns/op",
            "extra": "3582 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3582 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3582 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 588523,
            "unit": "ns/op\t779858 B/op\t9775 allocs/op",
            "extra": "2030 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 588523,
            "unit": "ns/op",
            "extra": "2030 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779858,
            "unit": "B/op",
            "extra": "2030 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2030 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796071715716,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1627505,
            "unit": "ns/op\t1833235 B/op\t22054 allocs/op",
            "extra": "742 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1627505,
            "unit": "ns/op",
            "extra": "742 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1833235,
            "unit": "B/op",
            "extra": "742 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22054,
            "unit": "allocs/op",
            "extra": "742 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 52641.5,
            "unit": "ns/op\t72132 B/op\t842 allocs/op",
            "extra": "22563 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 52641.5,
            "unit": "ns/op",
            "extra": "22563 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72132,
            "unit": "B/op",
            "extra": "22563 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "22563 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 57897.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "20587 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 57897.5,
            "unit": "ns/op",
            "extra": "20587 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "20587 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "20587 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 341594.5,
            "unit": "ns/op\t467828 B/op\t5592 allocs/op",
            "extra": "3640 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 341594.5,
            "unit": "ns/op",
            "extra": "3640 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 467828,
            "unit": "B/op",
            "extra": "3640 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5592,
            "unit": "allocs/op",
            "extra": "3640 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1035548,
            "unit": "ns/op\t1423588 B/op\t17564 allocs/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1035548,
            "unit": "ns/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423588,
            "unit": "B/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17564,
            "unit": "allocs/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1685.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "651844 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1685.5,
            "unit": "ns/op",
            "extra": "651844 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "651844 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "651844 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 286378.5,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "3993 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 286378.5,
            "unit": "ns/op",
            "extra": "3993 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "3993 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2645,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "431047 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2645,
            "unit": "ns/op",
            "extra": "431047 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "431047 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "431047 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 515222.5,
            "unit": "ns/op\t690560 B/op\t8635 allocs/op",
            "extra": "2314 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 515222.5,
            "unit": "ns/op",
            "extra": "2314 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690560,
            "unit": "B/op",
            "extra": "2314 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2314 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 112689.5,
            "unit": "ns/op\t150972 B/op\t1864 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 112689.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 150972,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1864,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 288279.5,
            "unit": "ns/op\t367400 B/op\t4712 allocs/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 288279.5,
            "unit": "ns/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367400,
            "unit": "B/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4084 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 310141.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "3800 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 310141.5,
            "unit": "ns/op",
            "extra": "3800 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "3800 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "3800 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 573255,
            "unit": "ns/op\t779850 B/op\t9775 allocs/op",
            "extra": "2053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 573255,
            "unit": "ns/op",
            "extra": "2053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779850,
            "unit": "B/op",
            "extra": "2053 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2053 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796188788223,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1514281.5,
            "unit": "ns/op\t1829732 B/op\t22048 allocs/op",
            "extra": "795 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1514281.5,
            "unit": "ns/op",
            "extra": "795 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1829732,
            "unit": "B/op",
            "extra": "795 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22048,
            "unit": "allocs/op",
            "extra": "795 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49898,
            "unit": "ns/op\t72054 B/op\t842 allocs/op",
            "extra": "24260 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49898,
            "unit": "ns/op",
            "extra": "24260 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72054,
            "unit": "B/op",
            "extra": "24260 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24260 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55047.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21720 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55047.5,
            "unit": "ns/op",
            "extra": "21720 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21720 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21720 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 319116.5,
            "unit": "ns/op\t463836 B/op\t5546 allocs/op",
            "extra": "3576 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 319116.5,
            "unit": "ns/op",
            "extra": "3576 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463836,
            "unit": "B/op",
            "extra": "3576 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5546,
            "unit": "allocs/op",
            "extra": "3576 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 988705.5,
            "unit": "ns/op\t1423565 B/op\t17563 allocs/op",
            "extra": "1213 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 988705.5,
            "unit": "ns/op",
            "extra": "1213 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423565,
            "unit": "B/op",
            "extra": "1213 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1213 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1560,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "746988 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1560,
            "unit": "ns/op",
            "extra": "746988 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "746988 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "746988 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 262953,
            "unit": "ns/op\t363062 B/op\t4625 allocs/op",
            "extra": "4464 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 262953,
            "unit": "ns/op",
            "extra": "4464 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363062,
            "unit": "B/op",
            "extra": "4464 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4464 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2651.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "441675 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2651.5,
            "unit": "ns/op",
            "extra": "441675 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "441675 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "441675 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 486508.5,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "2490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 486508.5,
            "unit": "ns/op",
            "extra": "2490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "2490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2490 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 114208,
            "unit": "ns/op\t159112 B/op\t1966 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 114208,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 159112,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1966,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 274049.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4281 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 274049.5,
            "unit": "ns/op",
            "extra": "4281 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4281 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4281 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 289296,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 289296,
            "unit": "ns/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4075 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 547762,
            "unit": "ns/op\t779856 B/op\t9775 allocs/op",
            "extra": "2179 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 547762,
            "unit": "ns/op",
            "extra": "2179 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779856,
            "unit": "B/op",
            "extra": "2179 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2179 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796291117446,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1520904.5,
            "unit": "ns/op\t1828560 B/op\t22047 allocs/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1520904.5,
            "unit": "ns/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1828560,
            "unit": "B/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22047,
            "unit": "allocs/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 50131.5,
            "unit": "ns/op\t72062 B/op\t842 allocs/op",
            "extra": "24076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 50131.5,
            "unit": "ns/op",
            "extra": "24076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72062,
            "unit": "B/op",
            "extra": "24076 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24076 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55755,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21548 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55755,
            "unit": "ns/op",
            "extra": "21548 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21548 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21548 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 319500.5,
            "unit": "ns/op\t466602 B/op\t5576 allocs/op",
            "extra": "3808 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 319500.5,
            "unit": "ns/op",
            "extra": "3808 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466602,
            "unit": "B/op",
            "extra": "3808 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5576,
            "unit": "allocs/op",
            "extra": "3808 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 983180.5,
            "unit": "ns/op\t1423570 B/op\t17563 allocs/op",
            "extra": "1237 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 983180.5,
            "unit": "ns/op",
            "extra": "1237 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423570,
            "unit": "B/op",
            "extra": "1237 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1237 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1553.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "738679 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1553.5,
            "unit": "ns/op",
            "extra": "738679 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "738679 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "738679 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 267401,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "4494 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 267401,
            "unit": "ns/op",
            "extra": "4494 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "4494 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4494 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2628.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "444649 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2628.5,
            "unit": "ns/op",
            "extra": "444649 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "444649 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "444649 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 487286,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "2443 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 487286,
            "unit": "ns/op",
            "extra": "2443 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "2443 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2443 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 112417,
            "unit": "ns/op\t158941 B/op\t1963 allocs/op",
            "extra": "9980 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 112417,
            "unit": "ns/op",
            "extra": "9980 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 158941,
            "unit": "B/op",
            "extra": "9980 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1963,
            "unit": "allocs/op",
            "extra": "9980 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 273038,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4375 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 273038,
            "unit": "ns/op",
            "extra": "4375 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4375 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4375 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 286617,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4117 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 286617,
            "unit": "ns/op",
            "extra": "4117 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4117 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4117 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 546727.5,
            "unit": "ns/op\t779852 B/op\t9775 allocs/op",
            "extra": "2133 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 546727.5,
            "unit": "ns/op",
            "extra": "2133 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779852,
            "unit": "B/op",
            "extra": "2133 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2133 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796402246268,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1300848.5,
            "unit": "ns/op\t1834334 B/op\t22057 allocs/op",
            "extra": "986 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1300848.5,
            "unit": "ns/op",
            "extra": "986 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1834334,
            "unit": "B/op",
            "extra": "986 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22057,
            "unit": "allocs/op",
            "extra": "986 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 42348.5,
            "unit": "ns/op\t72157 B/op\t842 allocs/op",
            "extra": "28670 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 42348.5,
            "unit": "ns/op",
            "extra": "28670 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72157,
            "unit": "B/op",
            "extra": "28670 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "28670 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 46197,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "25327 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 46197,
            "unit": "ns/op",
            "extra": "25327 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "25327 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "25327 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 266720,
            "unit": "ns/op\t464764 B/op\t5554 allocs/op",
            "extra": "4821 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 266720,
            "unit": "ns/op",
            "extra": "4821 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 464764,
            "unit": "B/op",
            "extra": "4821 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5554,
            "unit": "allocs/op",
            "extra": "4821 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 813051,
            "unit": "ns/op\t1423571 B/op\t17563 allocs/op",
            "extra": "1491 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 813051,
            "unit": "ns/op",
            "extra": "1491 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423571,
            "unit": "B/op",
            "extra": "1491 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1491 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1281,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "852120 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1281,
            "unit": "ns/op",
            "extra": "852120 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "852120 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "852120 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 220635.5,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "5131 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 220635.5,
            "unit": "ns/op",
            "extra": "5131 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "5131 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5131 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2125.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "532682 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2125.5,
            "unit": "ns/op",
            "extra": "532682 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "532682 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "532682 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 403676.5,
            "unit": "ns/op\t690564 B/op\t8635 allocs/op",
            "extra": "2864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 403676.5,
            "unit": "ns/op",
            "extra": "2864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690564,
            "unit": "B/op",
            "extra": "2864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2864 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 95071.5,
            "unit": "ns/op\t160646 B/op\t1984 allocs/op",
            "extra": "12763 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 95071.5,
            "unit": "ns/op",
            "extra": "12763 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 160646,
            "unit": "B/op",
            "extra": "12763 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1984,
            "unit": "allocs/op",
            "extra": "12763 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 228957,
            "unit": "ns/op\t367400 B/op\t4712 allocs/op",
            "extra": "4873 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 228957,
            "unit": "ns/op",
            "extra": "4873 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367400,
            "unit": "B/op",
            "extra": "4873 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4873 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 253357.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4604 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 253357.5,
            "unit": "ns/op",
            "extra": "4604 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4604 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4604 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 462704.5,
            "unit": "ns/op\t779859 B/op\t9775 allocs/op",
            "extra": "2538 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 462704.5,
            "unit": "ns/op",
            "extra": "2538 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779859,
            "unit": "B/op",
            "extra": "2538 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2538 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796489198835,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1537799,
            "unit": "ns/op\t1829220 B/op\t22048 allocs/op",
            "extra": "778 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1537799,
            "unit": "ns/op",
            "extra": "778 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1829220,
            "unit": "B/op",
            "extra": "778 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22048,
            "unit": "allocs/op",
            "extra": "778 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 50311.5,
            "unit": "ns/op\t72038 B/op\t842 allocs/op",
            "extra": "23911 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 50311.5,
            "unit": "ns/op",
            "extra": "23911 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72038,
            "unit": "B/op",
            "extra": "23911 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "23911 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55979,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21108 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55979,
            "unit": "ns/op",
            "extra": "21108 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21108 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21108 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 324788.5,
            "unit": "ns/op\t466522 B/op\t5580 allocs/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 324788.5,
            "unit": "ns/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466522,
            "unit": "B/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5580,
            "unit": "allocs/op",
            "extra": "3507 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 986275,
            "unit": "ns/op\t1423556 B/op\t17563 allocs/op",
            "extra": "1215 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 986275,
            "unit": "ns/op",
            "extra": "1215 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423556,
            "unit": "B/op",
            "extra": "1215 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1215 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1563,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "738100 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1563,
            "unit": "ns/op",
            "extra": "738100 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "738100 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "738100 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 266946.5,
            "unit": "ns/op\t363060 B/op\t4625 allocs/op",
            "extra": "4417 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 266946.5,
            "unit": "ns/op",
            "extra": "4417 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363060,
            "unit": "B/op",
            "extra": "4417 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4417 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2673.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "436191 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2673.5,
            "unit": "ns/op",
            "extra": "436191 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "436191 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "436191 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 484322.5,
            "unit": "ns/op\t690557 B/op\t8635 allocs/op",
            "extra": "2446 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 484322.5,
            "unit": "ns/op",
            "extra": "2446 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690557,
            "unit": "B/op",
            "extra": "2446 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2446 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 105847.5,
            "unit": "ns/op\t148124 B/op\t1829 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 105847.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 148124,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1829,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 274468.5,
            "unit": "ns/op\t367396 B/op\t4712 allocs/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 274468.5,
            "unit": "ns/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367396,
            "unit": "B/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4395 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 289906,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 289906,
            "unit": "ns/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4023 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 551378.5,
            "unit": "ns/op\t779857 B/op\t9775 allocs/op",
            "extra": "2156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 551378.5,
            "unit": "ns/op",
            "extra": "2156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779857,
            "unit": "B/op",
            "extra": "2156 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2156 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796575642190,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1328121.5,
            "unit": "ns/op\t1833486 B/op\t22054 allocs/op",
            "extra": "973 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1328121.5,
            "unit": "ns/op",
            "extra": "973 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1833486,
            "unit": "B/op",
            "extra": "973 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22054,
            "unit": "allocs/op",
            "extra": "973 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 38465,
            "unit": "ns/op\t72114 B/op\t842 allocs/op",
            "extra": "31466 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 38465,
            "unit": "ns/op",
            "extra": "31466 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72114,
            "unit": "B/op",
            "extra": "31466 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "31466 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 44941.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "26835 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 44941.5,
            "unit": "ns/op",
            "extra": "26835 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "26835 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "26835 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 257273,
            "unit": "ns/op\t466686 B/op\t5581 allocs/op",
            "extra": "4610 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 257273,
            "unit": "ns/op",
            "extra": "4610 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 466686,
            "unit": "B/op",
            "extra": "4610 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5581,
            "unit": "allocs/op",
            "extra": "4610 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 773640,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "1576 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 773640,
            "unit": "ns/op",
            "extra": "1576 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "1576 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1576 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1245,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "885891 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1245,
            "unit": "ns/op",
            "extra": "885891 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "885891 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "885891 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 206615,
            "unit": "ns/op\t363063 B/op\t4625 allocs/op",
            "extra": "5860 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 206615,
            "unit": "ns/op",
            "extra": "5860 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363063,
            "unit": "B/op",
            "extra": "5860 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "5860 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2007.5,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "575148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2007.5,
            "unit": "ns/op",
            "extra": "575148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "575148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "575148 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 378473,
            "unit": "ns/op\t690560 B/op\t8635 allocs/op",
            "extra": "3062 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 378473,
            "unit": "ns/op",
            "extra": "3062 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690560,
            "unit": "B/op",
            "extra": "3062 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "3062 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 84328.5,
            "unit": "ns/op\t156014 B/op\t1926 allocs/op",
            "extra": "14235 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 84328.5,
            "unit": "ns/op",
            "extra": "14235 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156014,
            "unit": "B/op",
            "extra": "14235 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1926,
            "unit": "allocs/op",
            "extra": "14235 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 211473,
            "unit": "ns/op\t367400 B/op\t4712 allocs/op",
            "extra": "5460 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 211473,
            "unit": "ns/op",
            "extra": "5460 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367400,
            "unit": "B/op",
            "extra": "5460 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "5460 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 226881,
            "unit": "ns/op\t414392 B/op\t4981 allocs/op",
            "extra": "4993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 226881,
            "unit": "ns/op",
            "extra": "4993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414392,
            "unit": "B/op",
            "extra": "4993 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4993 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 429006,
            "unit": "ns/op\t779868 B/op\t9775 allocs/op",
            "extra": "2786 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 429006,
            "unit": "ns/op",
            "extra": "2786 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779868,
            "unit": "B/op",
            "extra": "2786 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2786 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3be9cc01aa24dad06a11497ad0d61095b6921610",
          "message": "chore(deps): update github/codeql-action action to v4.39.5 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T00:05:38Z",
          "url": "https://github.com/moov-io/wire20022/commit/3be9cc01aa24dad06a11497ad0d61095b6921610"
        },
        "date": 1796678348800,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 2196613.5,
            "unit": "ns/op\t1833172 B/op\t22054 allocs/op",
            "extra": "544 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 2196613.5,
            "unit": "ns/op",
            "extra": "544 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1833172,
            "unit": "B/op",
            "extra": "544 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22054,
            "unit": "allocs/op",
            "extra": "544 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 74280.5,
            "unit": "ns/op\t72105 B/op\t842 allocs/op",
            "extra": "16316 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 74280.5,
            "unit": "ns/op",
            "extra": "16316 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72105,
            "unit": "B/op",
            "extra": "16316 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "16316 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 80828.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14810 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 80828.5,
            "unit": "ns/op",
            "extra": "14810 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14810 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14810 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 468629.5,
            "unit": "ns/op\t478552 B/op\t5718 allocs/op",
            "extra": "2842 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 468629.5,
            "unit": "ns/op",
            "extra": "2842 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 478552,
            "unit": "B/op",
            "extra": "2842 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5718,
            "unit": "allocs/op",
            "extra": "2842 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1390456.5,
            "unit": "ns/op\t1423554 B/op\t17563 allocs/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1390456.5,
            "unit": "ns/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423554,
            "unit": "B/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2247.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "505177 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2247.5,
            "unit": "ns/op",
            "extra": "505177 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "505177 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "505177 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 388872,
            "unit": "ns/op\t363064 B/op\t4625 allocs/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 388872,
            "unit": "ns/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363064,
            "unit": "B/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3664,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "315415 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3664,
            "unit": "ns/op",
            "extra": "315415 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "315415 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "315415 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 701074,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "1666 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 701074,
            "unit": "ns/op",
            "extra": "1666 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "1666 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1666 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 159917.5,
            "unit": "ns/op\t155030 B/op\t1914 allocs/op",
            "extra": "6976 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 159917.5,
            "unit": "ns/op",
            "extra": "6976 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 155030,
            "unit": "B/op",
            "extra": "6976 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1914,
            "unit": "allocs/op",
            "extra": "6976 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 399938,
            "unit": "ns/op\t367402 B/op\t4712 allocs/op",
            "extra": "2883 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 399938,
            "unit": "ns/op",
            "extra": "2883 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367402,
            "unit": "B/op",
            "extra": "2883 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2883 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 417321,
            "unit": "ns/op\t414391 B/op\t4981 allocs/op",
            "extra": "2796 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 417321,
            "unit": "ns/op",
            "extra": "2796 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414391,
            "unit": "B/op",
            "extra": "2796 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2796 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 792262.5,
            "unit": "ns/op\t779846 B/op\t9775 allocs/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 792262.5,
            "unit": "ns/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779846,
            "unit": "B/op",
            "extra": "1514 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1514 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5ea53042021d96b8a967fc5e9f53f32dad1a66ea",
          "message": "chore(deps): update go toolchain directive to v1.27.5 (#84)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T17:15:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/5ea53042021d96b8a967fc5e9f53f32dad1a66ea"
        },
        "date": 1796761037183,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 2250996.5,
            "unit": "ns/op\t1835164 B/op\t22056 allocs/op",
            "extra": "536 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 2250996.5,
            "unit": "ns/op",
            "extra": "536 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1835164,
            "unit": "B/op",
            "extra": "536 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22056,
            "unit": "allocs/op",
            "extra": "536 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 73813.5,
            "unit": "ns/op\t72130 B/op\t842 allocs/op",
            "extra": "15937 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 73813.5,
            "unit": "ns/op",
            "extra": "15937 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72130,
            "unit": "B/op",
            "extra": "15937 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "15937 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 81080,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "14725 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 81080,
            "unit": "ns/op",
            "extra": "14725 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "14725 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "14725 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 451624.5,
            "unit": "ns/op\t463678 B/op\t5541 allocs/op",
            "extra": "2624 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 451624.5,
            "unit": "ns/op",
            "extra": "2624 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 463678,
            "unit": "B/op",
            "extra": "2624 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5541,
            "unit": "allocs/op",
            "extra": "2624 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 1428418.5,
            "unit": "ns/op\t1423580 B/op\t17563 allocs/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 1428418.5,
            "unit": "ns/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423580,
            "unit": "B/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "864 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 2245,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "496574 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 2245,
            "unit": "ns/op",
            "extra": "496574 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "496574 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "496574 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 379722,
            "unit": "ns/op\t363063 B/op\t4625 allocs/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 379722,
            "unit": "ns/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363063,
            "unit": "B/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "3081 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 3633,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "307190 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 3633,
            "unit": "ns/op",
            "extra": "307190 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "307190 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "307190 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 699476,
            "unit": "ns/op\t690567 B/op\t8635 allocs/op",
            "extra": "1738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 699476,
            "unit": "ns/op",
            "extra": "1738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690567,
            "unit": "B/op",
            "extra": "1738 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "1738 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 161429,
            "unit": "ns/op\t156966 B/op\t1938 allocs/op",
            "extra": "6734 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 161429,
            "unit": "ns/op",
            "extra": "6734 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 156966,
            "unit": "B/op",
            "extra": "6734 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1938,
            "unit": "allocs/op",
            "extra": "6734 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 394456,
            "unit": "ns/op\t367405 B/op\t4712 allocs/op",
            "extra": "2923 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 394456,
            "unit": "ns/op",
            "extra": "2923 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367405,
            "unit": "B/op",
            "extra": "2923 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "2923 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 424870,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "2632 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 424870,
            "unit": "ns/op",
            "extra": "2632 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "2632 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "2632 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 786720.5,
            "unit": "ns/op\t779850 B/op\t9775 allocs/op",
            "extra": "1490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 786720.5,
            "unit": "ns/op",
            "extra": "1490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779850,
            "unit": "B/op",
            "extra": "1490 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "1490 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5ea53042021d96b8a967fc5e9f53f32dad1a66ea",
          "message": "chore(deps): update go toolchain directive to v1.27.5 (#84)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T17:15:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/5ea53042021d96b8a967fc5e9f53f32dad1a66ea"
        },
        "date": 1796857311418,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1519622.5,
            "unit": "ns/op\t1829282 B/op\t22046 allocs/op",
            "extra": "802 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1519622.5,
            "unit": "ns/op",
            "extra": "802 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1829282,
            "unit": "B/op",
            "extra": "802 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22046,
            "unit": "allocs/op",
            "extra": "802 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49459.5,
            "unit": "ns/op\t71998 B/op\t842 allocs/op",
            "extra": "24241 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49459.5,
            "unit": "ns/op",
            "extra": "24241 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 71998,
            "unit": "B/op",
            "extra": "24241 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24241 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55371,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21643 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55371,
            "unit": "ns/op",
            "extra": "21643 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21643 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21643 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 322756,
            "unit": "ns/op\t476538 B/op\t5699 allocs/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 322756,
            "unit": "ns/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 476538,
            "unit": "B/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5699,
            "unit": "allocs/op",
            "extra": "3792 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 969521,
            "unit": "ns/op\t1423574 B/op\t17563 allocs/op",
            "extra": "1236 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 969521,
            "unit": "ns/op",
            "extra": "1236 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423574,
            "unit": "B/op",
            "extra": "1236 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1236 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1544.5,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "753319 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1544.5,
            "unit": "ns/op",
            "extra": "753319 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "753319 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "753319 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 262762.5,
            "unit": "ns/op\t363058 B/op\t4625 allocs/op",
            "extra": "4509 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 262762.5,
            "unit": "ns/op",
            "extra": "4509 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363058,
            "unit": "B/op",
            "extra": "4509 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4509 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2609,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "448236 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2609,
            "unit": "ns/op",
            "extra": "448236 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "448236 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "448236 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 486354.5,
            "unit": "ns/op\t690556 B/op\t8635 allocs/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 486354.5,
            "unit": "ns/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690556,
            "unit": "B/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2473 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 106098,
            "unit": "ns/op\t151180 B/op\t1868 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 106098,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 151180,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1868,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 268453.5,
            "unit": "ns/op\t367399 B/op\t4712 allocs/op",
            "extra": "4482 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 268453.5,
            "unit": "ns/op",
            "extra": "4482 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367399,
            "unit": "B/op",
            "extra": "4482 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4482 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 287505.5,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4176 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 287505.5,
            "unit": "ns/op",
            "extra": "4176 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4176 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4176 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 541319,
            "unit": "ns/op\t779846 B/op\t9775 allocs/op",
            "extra": "2209 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 541319,
            "unit": "ns/op",
            "extra": "2209 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779846,
            "unit": "B/op",
            "extra": "2209 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2209 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5ea53042021d96b8a967fc5e9f53f32dad1a66ea",
          "message": "chore(deps): update go toolchain directive to v1.27.5 (#84)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T17:15:03Z",
          "url": "https://github.com/moov-io/wire20022/commit/5ea53042021d96b8a967fc5e9f53f32dad1a66ea"
        },
        "date": 1796950830448,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCustomerCreditTransfer",
            "value": 1531577,
            "unit": "ns/op\t1828772 B/op\t22047 allocs/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - ns/op",
            "value": 1531577,
            "unit": "ns/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - B/op",
            "value": 1828772,
            "unit": "B/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkCustomerCreditTransfer - allocs/op",
            "value": 22047,
            "unit": "allocs/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck",
            "value": 49602,
            "unit": "ns/op\t72028 B/op\t842 allocs/op",
            "extra": "24381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - ns/op",
            "value": 49602,
            "unit": "ns/op",
            "extra": "24381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - B/op",
            "value": 72028,
            "unit": "B/op",
            "extra": "24381 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ConnectionCheck - allocs/op",
            "value": 842,
            "unit": "allocs/op",
            "extra": "24381 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck",
            "value": 55173.5,
            "unit": "ns/op\t72142 B/op\t955 allocs/op",
            "extra": "21698 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - ns/op",
            "value": 55173.5,
            "unit": "ns/op",
            "extra": "21698 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - B/op",
            "value": 72142,
            "unit": "B/op",
            "extra": "21698 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ConnectionCheck - allocs/op",
            "value": 955,
            "unit": "allocs/op",
            "extra": "21698 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest",
            "value": 317104.5,
            "unit": "ns/op\t461789 B/op\t5518 allocs/op",
            "extra": "3760 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - ns/op",
            "value": 317104.5,
            "unit": "ns/op",
            "extra": "3760 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - B/op",
            "value": 461789,
            "unit": "B/op",
            "extra": "3760 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/DrawdownRequest - allocs/op",
            "value": 5518,
            "unit": "allocs/op",
            "extra": "3760 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest",
            "value": 991978.5,
            "unit": "ns/op\t1423570 B/op\t17563 allocs/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - ns/op",
            "value": 991978.5,
            "unit": "ns/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - B/op",
            "value": 1423570,
            "unit": "B/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/DrawdownRequest - allocs/op",
            "value": 17563,
            "unit": "allocs/op",
            "extra": "1202 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master",
            "value": 1548,
            "unit": "ns/op\t1024 B/op\t18 allocs/op",
            "extra": "754828 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - ns/op",
            "value": 1548,
            "unit": "ns/op",
            "extra": "754828 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - B/op",
            "value": 1024,
            "unit": "B/op",
            "extra": "754828 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/Master - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "754828 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master",
            "value": 265253.5,
            "unit": "ns/op\t363059 B/op\t4625 allocs/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - ns/op",
            "value": 265253.5,
            "unit": "ns/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - B/op",
            "value": 363059,
            "unit": "B/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/Master - allocs/op",
            "value": 4625,
            "unit": "allocs/op",
            "extra": "4423 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn",
            "value": 2631,
            "unit": "ns/op\t3744 B/op\t41 allocs/op",
            "extra": "440949 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - ns/op",
            "value": 2631,
            "unit": "ns/op",
            "extra": "440949 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - B/op",
            "value": 3744,
            "unit": "B/op",
            "extra": "440949 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentReturn - allocs/op",
            "value": 41,
            "unit": "allocs/op",
            "extra": "440949 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn",
            "value": 489676.5,
            "unit": "ns/op\t690555 B/op\t8635 allocs/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - ns/op",
            "value": 489676.5,
            "unit": "ns/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - B/op",
            "value": 690555,
            "unit": "B/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentReturn - allocs/op",
            "value": 8635,
            "unit": "allocs/op",
            "extra": "2425 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest",
            "value": 114148.5,
            "unit": "ns/op\t161414 B/op\t1994 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - ns/op",
            "value": 114148.5,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - B/op",
            "value": 161414,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/PaymentStatusRequest - allocs/op",
            "value": 1994,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest",
            "value": 273011,
            "unit": "ns/op\t367398 B/op\t4712 allocs/op",
            "extra": "4318 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - ns/op",
            "value": 273011,
            "unit": "ns/op",
            "extra": "4318 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - B/op",
            "value": 367398,
            "unit": "B/op",
            "extra": "4318 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/PaymentStatusRequest - allocs/op",
            "value": 4712,
            "unit": "allocs/op",
            "extra": "4318 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse",
            "value": 286118,
            "unit": "ns/op\t414390 B/op\t4981 allocs/op",
            "extra": "4148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - ns/op",
            "value": 286118,
            "unit": "ns/op",
            "extra": "4148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - B/op",
            "value": 414390,
            "unit": "B/op",
            "extra": "4148 times\n2 procs"
          },
          {
            "name": "BenchmarkWriteXML/ReturnRequestResponse - allocs/op",
            "value": 4981,
            "unit": "allocs/op",
            "extra": "4148 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse",
            "value": 545819,
            "unit": "ns/op\t779850 B/op\t9775 allocs/op",
            "extra": "2202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - ns/op",
            "value": 545819,
            "unit": "ns/op",
            "extra": "2202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - B/op",
            "value": 779850,
            "unit": "B/op",
            "extra": "2202 times\n2 procs"
          },
          {
            "name": "BenchmarkParseXML/ReturnRequestResponse - allocs/op",
            "value": 9775,
            "unit": "allocs/op",
            "extra": "2202 times\n2 procs"
          }
        ]
      }
    ]
  }
}