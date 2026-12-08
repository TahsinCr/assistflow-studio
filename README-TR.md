[![CI][ci-shield]][ci-url]
[![Node.js 20.19+ | 22.12+][node-shield]][node-url]
[![Platformlar][platform-shield]][repository]
[![GPL-3.0-only][license-shield]][license]
[![Sponsor][sponsor-shield]][sponsor-url]

[English][readme-en] | **Türkçe**

# AssistFlowStudio

[Depo][repository] · [Değişiklik Günlüğü][changelog] · [Performans Ölçümleri][benchmarks] · [AssistVoxFlow][assistvoxflow] · [Katkıda Bulunma][contributing] · [Güvenlik][security] · [GPL-3.0 Lisansı][license]

**AssistFlow ekosistemi için çok platformlu yerel mühendislik, canlı ses hata ayıklama ve donanım performans ölçüm stüdyosu.**

Gerçek zamanlı STT, TTS, Silero VAD, GTCRN gürültü bastırma, WebRTC AEC3/AGC2, tam çift yönlü (full-duplex) ses hatlarını ve tekrarlanabilir donanım performans testlerini tarayıcı arayüzünde çalıştırmak için **Linux**, **macOS** ve **Windows** üzerinde doğrudan klonlayıp çalıştırın.

> **Köken ve Kapsam:** **AssistFlowStudio** (`assistflow-studio`), [**AssistVoxFlow**][assistvoxflow] deposundan (başlangıçtaki `tools/workbench` ve `benchmarks/` bileşenleri) ayrılarak daha geniş **AssistFlow** ekosistemi için bağımsız bir stüdyo deposu haline getirilmiştir. Paket yöneticisi yerine doğrudan **git clone** ile çekilip çalıştırılacak şekilde tasarlanmıştır.

[Öne Çıkanlar][highlights] · [AssistFlow Ekosistemi][ecosystem] · [Hızlı Başlangıç][quickstart] · [Yapılandırma][config] · [Performans Ölçümleri][benchmarks-sec] · [Mimari][architecture] · [Lisans][license-sec]

---

## Öne Çıkanlar

### Canlı Ses ve Tam Çift Yönlü (Full-Duplex) Test Laboratuvarı

Yerel **Whisper** ve iki dilli Türkçe/İngilizce **Balbal** STT, akışlı **Supertonic 3** TTS, **Silero VAD**, **GTCRN** gürültü azaltma ve **WebRTC AEC3/AGC2** motorlarını doğrudan yerel C++/Node-API ses cihazları veya tarayıcı WebAudio akışları üzerinde test edin. Konuşarak kesme (barge-in) telemetrisi, CPU/RAM/GPU VRAM izleme ve ayrı worker süreci izolasyonu içerir.

### Tekrarlanabilir Donanım ve Model Performans Ölçümleri

Tam AssistFlow donanım/model benchmark paketini ([`benchmarks/run_benchmark.py`](benchmarks/run_benchmark.py)), 16 kHz EN/TR referans ses örneklerini ve kayıtlı raporları ([`benchmarks/reports/`](benchmarks/reports)) içerir. Studio Web arayüzünden veya Python CLI üzerinden WER/CER doğruluğu, gecikme yüzdelikleri (`p50`/`p95`), RTF, TTFA ve tepe bellek (RSS) karşılaştırmaları çalıştırılabilir.

### 3 İşletim Sisteminde Klonla ve Çalıştır (Linux · macOS · Windows)

Ortak Node.js başlatıcısı ([`scripts/studio.mjs`](scripts/studio.mjs)) ve platforma özel sarmalayıcılar (`./studio.sh`, `studio.ps1`, `studio.cmd`) sayesinde yan yana klonlanmış `../assistvoxflow` / `../local-voice-runtime` dizinlerini, işletim sistemine özgü yerel kütüphaneleri (`.so`, `.dylib`, `.dll`), Node-API eklentilerini ve Python `.venv` yollarını otomatik algılar.

### Modüler AssistFlow Ekosistemi İçin Tasarlandı

**AssistFlow** çatısı altında bağımsız bir stüdyo olarak konumlandırılmıştır; çekirdek çalışma zamanı kütüphanelerini şişirmeden ileride eklenecek ajan, MCP, RAG ve **AssistCore** motorlarıyla aynı arayüz üzerinden bütünleşir.

---

## AssistFlow Ekosistemi

| Bileşen | Görevi | Durum |
| --- | --- | --- |
| [**AssistFlowStudio**][repository] | Yerel Web arayüzü, HTTP/WS worker köprüsü, ses/ajan test laboratuvarı ve benchmark paketi (`assistflow-studio`) | Aktif (bu depo) |
| [**AssistVoxFlow**][assistvoxflow] | Çekirdek C99/C++17 yerel ses çalışma zamanı (STT, TTS, VAD, AEC3, GTCRN), Python ve Node.js SDK'ları | Aktif |
| **AssistAgentFlow** | Yerel öncelikli yapay zeka ajan çalışma zamanı (araç çağırma, MCP entegrasyonu, RAG/bellek ve çok adımlı orkestrasyon) | Planlanan |
| **AssistCore** | Yerel LLM, ses ve ajan iş yüklerini besleyen ortak çoklu motor çekirdeği | Planlanan |

---

## Hızlı Başlangıç (Klonla ve Çalıştır)

**Gereksinimler:**
- **Node.js `20.19+` veya `22.12+`** (ve `npm`)
- `numpy` içeren **Python `3.10+`** (yalnızca benchmark çalıştırmak için gerekir)
- Aynı üst klasörde klonlanmış [**AssistVoxFlow**][assistvoxflow] (`../assistvoxflow` veya `../local-voice-runtime`) ya da sistemde kurulu `assistvoxflow` Node.js/Python paketi

### 1. Depoyu klonlayın

```bash
git clone https://github.com/TahsinCr/assistflow-studio.git
cd assistflow-studio
```

### 2. AssistFlowStudio'yu başlatın

#### Linux ve macOS

```bash
./studio.sh
# veya npm üzerinden:
npm run studio
```

#### Windows (PowerShell veya Komut İstemi)

```powershell
# PowerShell:
.\studio.ps1

# Komut İstemi (cmd.exe):
studio.cmd

# Veya npm üzerinden:
npm run studio
```

İlk çalıştırmada başlatıcı `web` ve `server` bağımlılıklarını otomatik kurar, Vite Web arayüzü ile TypeScript sunucusunu derler ve Studio'yu `http://127.0.0.1:8765` adresinde açar.

Özel adres ve port belirtmek için:

```bash
./studio.sh --host 0.0.0.0 --port 9000
```

```powershell
.\studio.ps1 --host 127.0.0.1 --port 9000
```

---

## Yapılandırma

Studio varsayılan olarak yan dizindeki `../assistvoxflow` (veya `../local-voice-runtime`) deposunu otomatik bulur. Ortam değişkenleriyle tüm yollar özelleştirilebilir:

| Değişken | Açıklama | Varsayılan |
| --- | --- | --- |
| `ASSISTVOXFLOW_ROOT` | Yerel `AssistVoxFlow` deposunun yolu | Otomatik (`../assistvoxflow` veya `../local-voice-runtime`) |
| `ASSISTVOXFLOW_NODE_ADDON` | `assistvoxflow_node.node` dosyasının yolu | `$ASSISTVOXFLOW_ROOT/build` içinden otomatik algılanır |
| `ASSISTVOXFLOW_LIB` | Yerel paylaşımlı kütüphane yolu (`.so` / `.dylib` / `.dll`) | `$ASSISTVOXFLOW_ROOT/build` içinden otomatik algılanır |
| `ASSISTFLOW_MODELS_DIR` | İndirilmiş GGUF/GGML ses modellerinin klasörü | `$ASSISTVOXFLOW_ROOT/data/models` |
| `ASSISTFLOW_REPORTS_DIR` | Benchmark raporlarının kaydedileceği klasör | `./benchmarks/reports` |
| `ASSISTFLOW_BENCH_AUDIO_DIR` | Benchmark referans ses dosyalarının klasörü | `./benchmarks/data` |
| `ASSISTFLOW_STUDIO_CONFIG` | Kaydedilen Studio ayarları JSON dosyası | `./data/studio.config.json` |
| `HOST` / `PORT` | HTTP/WebSocket dinleme adresi ve portu | `127.0.0.1` / `8765` |

---

## Performans Ölçümleri (Benchmarks)

Benchmark paketini doğrudan bu depo içinden çalıştırabilir (veya Web arayüzündeki **Benchmark** sekmesinden başlatabilirsiniz):

```bash
# Linux / macOS
python3 benchmarks/run_benchmark.py --suite tts,stt --runs 3 --warmup 1

# Windows
python benchmarks/run_benchmark.py --suite tts,stt --runs 3 --warmup 1
```

Sonuçlar ve geçmiş raporlar [`benchmarks/reports/`](benchmarks/reports) altında saklanır. Derlem (corpus) testleri, WER/CER metrikleri ve rapor karşılaştırma seçenekleri için [Benchmark Rehberi][benchmarks] dosyasına bakın.

---

## Mimari ve Geliştirme

```text
assistflow-studio/
├── server/               # TypeScript + Express + ws çalışma zamanı sunucusu, worker köprüsü ve telemetri
│   └── test/             # Node.js tam çift yönlü oturum ve iptal yaşam döngüsü testleri
├── web/                  # React 19 + Vite + Lucide mühendislik Studio arayüzü
├── benchmarks/           # Donanım/model benchmark paketi, referans sesler ve kayıtlı raporlar
├── scripts/studio.mjs    # Çok platformlu Node.js başlatıcısı (Linux, macOS, Windows)
├── studio.sh             # Linux / macOS başlatma sarmalayıcısı
├── studio.ps1            # Windows PowerShell başlatma sarmalayıcısı
└── studio.cmd            # Windows Komut İstemi (cmd.exe) başlatma sarmalayıcısı
```

Manuel derleme ve doğrulama komutları:

```bash
npm run install:all
npm run build
npm test
```

---

## Lisans

[AssistVoxFlow][assistvoxflow] ve **AssistFlow** ekosistemi ile uyumlu şekilde **GNU General Public License v3.0 only (`GPL-3.0-only`)** altında lisanslanmıştır. Tüm koşullar ve üçüncü taraf bildirimleri için [`LICENSE`](LICENSE), [`COPYRIGHT`](COPYRIGHT) ve [`NOTICE`](NOTICE) dosyalarına bakın.

[ci-shield]: https://img.shields.io/github/actions/workflow/status/TahsinCr/assistflow-studio/ci.yml?branch=main&event=push&label=CI&style=for-the-badge&logo=github&logoColor=white
[ci-url]: https://github.com/TahsinCr/assistflow-studio/actions/workflows/ci.yml
[node-shield]: https://img.shields.io/badge/Node.js-20.19%2B%20%7C%2022.12%2B-339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white
[node-url]: https://nodejs.org/
[platform-shield]: https://img.shields.io/badge/Platform-Linux%20%7C%20macOS%20%7C%20Windows-555555.svg?style=for-the-badge
[license-shield]: https://img.shields.io/badge/license-GPL--3.0--only-blue.svg?style=for-the-badge
[sponsor-shield]: https://img.shields.io/badge/Sponsor-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white
[sponsor-url]: https://github.com/sponsors/TahsinCr
[repository]: https://github.com/TahsinCr/assistflow-studio
[readme-en]: README.md
[changelog]: CHANGELOG.md
[benchmarks]: benchmarks/README.md
[assistvoxflow]: https://github.com/TahsinCr/assistvoxflow
[contributing]: CONTRIBUTING.md
[security]: SECURITY.md
[license]: LICENSE
[highlights]: #öne-çıkanlar
[ecosystem]: #assistflow-ekosistemi
[quickstart]: #hızlı-başlangıç-klonla-ve-çalıştır
[config]: #yapılandırma
[benchmarks-sec]: #performans-ölçümleri-benchmarks
[architecture]: #mimari-ve-geliştirme
[license-sec]: #lisans
