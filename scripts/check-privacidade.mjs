#!/usr/bin/env node
// Check de privacidade do repo imprensa (ADR-010 do vault heat-brain).
// Sem dependências. Uso: node scripts/check-privacidade.mjs [pasta-de-edicoes]
// Sai com código 1 se qualquer edição violar uma regra.

import { readdirSync, readFileSync } from "node:fs"
import { join, basename } from "node:path"

export const MIN_SAMPLE = 30

/** Chaves que nunca podem existir num JSON público (comparadas em minúsculas, sem _ nem -). */
const FORBIDDEN_KEYS = new Set(
  [
    "user_id", "userid", "user_pseudo_id", "email", "e_mail", "device_id", "deviceid",
    "idfa", "gaid", "advertising_id", "ip", "ip_address", "phone", "telefone", "cpf",
    "token", "password", "senha", "secret", "api_key", "apikey", "couple_id", "coupleid",
    "custom_dare", "desafio_personalizado",
  ].map((k) => k.replace(/[_-]/g, "")),
)

/** Uma célula publicada tem uma destas chaves numéricas e, por isso, precisa de `n`. */
const CELL_KEYS = ["value", "share", "likes", "growth", "othersShare"]

const RE_EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
const RE_UUID = /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i
const RE_CPF = /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v)

/**
 * Valida uma edição já parseada. Devolve a lista de problemas (vazia = aprovada).
 * `fileName` é o nome do arquivo sem pasta, para conferir o id (AAAA-MM.json).
 */
export function checkEdition(edition, fileName) {
  const problems = []
  const add = (path, msg) => problems.push(`${fileName}: ${path || "(raiz)"}: ${msg}`)

  if (!isObject(edition)) {
    add("", "a edição precisa ser um objeto JSON")
    return problems
  }

  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(String(edition.id ?? ""))) add("id", "id precisa ser AAAA-MM")
  else if (`${edition.id}.json` !== fileName) add("id", `id "${edition.id}" não bate com o nome do arquivo`)

  if (edition.status !== "published") {
    add("status", `só edição "published" entra neste repo (veio ${JSON.stringify(edition.status)})`)
  }
  if (edition.minSample !== MIN_SAMPLE) add("minSample", `precisa ser ${MIN_SAMPLE}`)
  if (edition.unit !== "players") add("unit", 'precisa ser "players" (jogadores = dispositivos)')
  for (const key of ["method", "period", "publishedAt"]) {
    const v = edition[key]
    if (v === undefined || v === null || v === "" || (isObject(v) && Object.keys(v).length === 0)) {
      add(key, "obrigatório em edição published")
    }
  }

  walk(edition, "", (node, path) => {
    // Chaves proibidas.
    for (const key of Object.keys(node)) {
      if (FORBIDDEN_KEYS.has(key.toLowerCase().replace(/[_-]/g, ""))) {
        add(`${path}.${key}`.replace(/^\./, ""), `chave proibida "${key}"`)
      }
    }
    // Célula publicada: precisa de n >= 30.
    const isCell = CELL_KEYS.some((k) => typeof node[k] === "number") ||
      (Array.isArray(node.values) && node.values.some((x) => typeof x === "number"))
    if (isCell) {
      if (!Number.isInteger(node.n)) add(path, 'célula publicada sem "n" (jogadores) inteiro')
      else if (node.n < MIN_SAMPLE) add(path, `n=${node.n} abaixo do mínimo de ${MIN_SAMPLE}; agrupe em "outros"`)
    }
    if (typeof node.compare === "number") {
      if (!Number.isInteger(node.compareN)) add(path, '"compare" sem "compareN" inteiro')
      else if (node.compareN < MIN_SAMPLE) add(path, `compareN=${node.compareN} abaixo do mínimo de ${MIN_SAMPLE}`)
    }
  })

  // Valores: e-mail, UUID e CPF em qualquer string.
  walkStrings(edition, "", (s, path) => {
    if (RE_EMAIL.test(s)) add(path, "parece um e-mail")
    if (RE_UUID.test(s)) add(path, "parece um UUID (id de pessoa, casal ou aparelho)")
    if (RE_CPF.test(s)) add(path, "parece um CPF")
  })

  return problems
}

function walk(value, path, fn) {
  if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`, fn))
  else if (isObject(value)) {
    fn(value, path)
    for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k, fn)
  }
}

function walkStrings(value, path, fn) {
  if (typeof value === "string") fn(value, path)
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(v, `${path}[${i}]`, fn))
  else if (isObject(value)) for (const [k, v] of Object.entries(value)) walkStrings(v, path ? `${path}.${k}` : k, fn)
}

/** Confere todos os .json de uma pasta. */
export function checkDir(dir) {
  const problems = []
  let files
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
  } catch {
    return [`${dir}: pasta não encontrada`]
  }
  for (const file of files) {
    let parsed
    try {
      parsed = JSON.parse(readFileSync(join(dir, file), "utf8"))
    } catch (e) {
      problems.push(`${file}: JSON inválido (${e.message})`)
      continue
    }
    problems.push(...checkEdition(parsed, file))
  }
  return problems
}

const isMain = process.argv[1] && basename(process.argv[1]) === "check-privacidade.mjs"
if (isMain) {
  const dir = process.argv[2] ?? "edicoes"
  const problems = checkDir(dir)
  if (problems.length) {
    console.error(`Check de privacidade REPROVADO (${problems.length} problema${problems.length > 1 ? "s" : ""}):`)
    for (const p of problems) console.error(`  - ${p}`)
    process.exit(1)
  }
  console.log(`Check de privacidade aprovado em ${dir}/.`)
}
