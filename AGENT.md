# AGENT.md - MCP Server Usage Guide

## Overview
Dokumentasi ini menjelaskan bagaimana agent AI dapat menggunakan berbagai MCP (Model Context Protocol) servers yang tersedia untuk membantu pengembangan proyek authentication dengan Next.js + Better Auth + Prisma + TypeScript.

## Available MCP Servers

### 1. Context7 (`mcp_context7_*`)
**Purpose**: Mendapatkan dokumentasi terbaru dan akurat dari berbagai library/framework

**When to use**:
- Butuh dokumentasi terbaru dari library tertentu
- Verifikasi API yang benar untuk library
- Mencari contoh kode yang up-to-date
- Memastikan compatibility antar dependencies

**Available Functions**:
- `mcp_context7_resolve-library-id`: Mencari library ID yang kompatibel
- `mcp_context7_get-library-docs`: Mendapatkan dokumentasi library

**Example Usage**:
```typescript
// 1. Resolve library ID first
await mcp_context7_resolve-library-id({ libraryName: "better-auth" })

// 2. Get documentation 
await mcp_context7_get-library-docs({ 
  context7CompatibleLibraryID: "/better-auth/better-auth",
  topic: "next.js integration prisma adapter",
  tokens: 5000 
})
```

**Best Practices**:
- Selalu resolve library ID terlebih dahulu
- Gunakan topik yang spesifik untuk mendapatkan informasi yang relevan
- Sesuaikan jumlah tokens berdasarkan kompleksitas dokumentasi yang dibutuhkan

### 2. Sequential Thinking (`mcp_sequentialthi_sequentialthinking`)
**Purpose**: Memecah masalah kompleks menjadi langkah-langkah terstruktur

**When to use**:
- Debugging masalah kompleks yang melibatkan multiple components
- Merencanakan implementasi fitur besar
- Analisis masalah yang membutuhkan pendekatan step-by-step
- Problem solving yang butuh revisi/iterasi

**Parameters**:
- `thought`: Langkah pemikiran saat ini
- `nextThoughtNeeded`: Apakah butuh langkah selanjutnya
- `thoughtNumber`: Nomor langkah saat ini
- `totalThoughts`: Estimasi total langkah yang dibutuhkan
- `isRevision`: Apakah ini revisi dari langkah sebelumnya
- `revisesThought`: Nomor langkah yang direvisi (jika `isRevision` true)

**Example Usage**:
```typescript
// Starting complex problem analysis
await mcp_sequentialthi_sequentialthinking({
  thought: "Analyzing authentication flow issue: user can login but session is not persisting across page reloads",
  nextThoughtNeeded: true,
  thoughtNumber: 1,
  totalThoughts: 5,
  isRevision: false
})
```

### 3. Playwright Browser Automation (`mcp_playwright_browser_*`)
**Purpose**: Testing dan automasi browser untuk memverifikasi fungsi authentication

**When to use**:
- End-to-end testing untuk auth flows
- Verifikasi UI authentication components
- Screenshot untuk dokumentasi
- Testing responsive design

**Key Functions**:
- `mcp_playwright_browser_navigate`: Navigasi ke URL
- `mcp_playwright_browser_snapshot`: Capture accessibility snapshot
- `mcp_playwright_browser_take_screenshot`: Ambil screenshot
- `mcp_playwright_browser_click`: Click elements
- `mcp_playwright_browser_type`: Input text
- `mcp_playwright_browser_fill_form`: Fill multiple form fields

**Example Usage**:
```typescript
// Testing login flow
await mcp_playwright_browser_navigate({ url: "http://localhost:3000/login" })
await mcp_playwright_browser_fill_form({
  fields: [
    { name: "email", type: "textbox", ref: "input[name='email']", value: "test@example.com" },
    { name: "password", type: "textbox", ref: "input[name='password']", value: "password123" }
  ]
})
await mcp_playwright_browser_click({ element: "Login button", ref: "button[type='submit']" })
```

### 4. Memory Management (`mcp_memory_*`)
**Purpose**: Knowledge graph untuk menyimpan dan mengorganisir informasi proyek

**When to use**:
- Tracking dependencies dan versi yang digunakan
- Menyimpan konfigurasi penting
- Dokumentasi decision log
- Relationship mapping antar components

**Key Functions**:
- `mcp_memory_create_entities`: Buat entitas baru
- `mcp_memory_create_relations`: Buat relasi antar entitas
- `mcp_memory_search_nodes`: Cari berdasarkan query
- `mcp_memory_read_graph`: Baca seluruh knowledge graph

### 5. Prisma Postgres (`mcp_prisma-postgr_*`)
**Purpose**: Manajemen database PostgreSQL melalui Prisma

**When to use**:
- Setup database untuk authentication
- Manage database schema
- Execute queries untuk testing
- Backup dan restore data

**Key Functions**:
- `mcp_prisma-postgr_create_prisma_postgres_database`: Buat database baru
- `mcp_prisma-postgr_introspect_database_schema`: Inspect schema
- `mcp_prisma-postgr_execute_sql_query`: Execute SQL queries
- `mcp_prisma-postgr_create_prisma_postgres_connection_string`: Buat connection string

## Integration Workflows

### Authentication Setup Workflow
1. **Research Phase**: Gunakan `context7` untuk mendapatkan dokumentasi terbaru Better Auth dan Prisma
2. **Planning Phase**: Gunakan `sequential thinking` untuk merencanakan implementasi
3. **Database Setup**: Gunakan `prisma-postgres` untuk setup database
4. **Implementation**: Implement berdasarkan dokumentasi yang didapat
5. **Testing Phase**: Gunakan `playwright` untuk e2e testing
6. **Documentation**: Gunakan `memory` untuk menyimpan konfigurasi dan decisions

### Debugging Complex Issues Workflow
1. **Problem Analysis**: Gunakan `sequential thinking` untuk break down masalah
2. **Context Gathering**: Gunakan `context7` untuk verifikasi API dan best practices
3. **Testing**: Gunakan `playwright` untuk reproduce issue
4. **Knowledge Storage**: Gunakan `memory` untuk menyimpan solution dan lessons learned

## Best Practices

### Context7 Usage
- Selalu gunakan library ID yang tepat
- Spesifik dalam topic yang dicari
- Verifikasi versi compatibility

### Sequential Thinking Usage
- Mulai dengan problem statement yang jelas
- Gunakan revision ketika mendapat informasi baru
- Set realistic total thoughts estimate

### Playwright Usage
- Selalu ambil snapshot sebelum interaksi
- Gunakan descriptive element names
- Handle async operations dengan wait_for

### Memory Usage
- Buat entitas dengan nama yang descriptive
- Gunakan relasi untuk menghubungkan konsep
- Regular cleanup untuk menjaga relevance

## Troubleshooting

### Common Issues
1. **Context7 tidak menemukan library**: Coba variasi nama library atau gunakan official repository name
2. **Sequential thinking stuck**: Revisi langkah sebelumnya atau adjust total thoughts
3. **Playwright timeout**: Gunakan wait_for untuk async operations
4. **Memory conflicts**: Delete obsolete entities dan relations

### Error Handling
- Selalu check response status dari MCP calls
- Implement fallback strategies
- Log important decisions untuk future reference

## Security Considerations
- Jangan simpan credentials di memory entities
- Gunakan environment variables untuk sensitive data
- Validate input sebelum execute SQL queries
- Review playwright scripts untuk avoid security issues

---

**Note**: Dokumentasi ini akan diupdate seiring dengan perkembangan proyek dan penambahan MCP servers baru.