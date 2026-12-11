import { test } from "node:test"
import assert from "node:assert/strict"
import { checkEdition, checkDir } from "../scripts/check-privacidade.mjs"

const base = () => ({
  id: "2099-01",
  status: "published",
  minSample: 30,
  unit: "players",
  method: "1.0",
  period: { pt: "exemplo" },
  publishedAt: "2099-02-01",
  where: {
    states: [
      { id: "SP", value: 24.4, n: 5000 },
      { id: "BA", value: 7.2, n: 30 },
    ],
    othersShare: 22.7,
    n: 1200,
  },
})

const run = (e, file = "2099-01.json") => checkEdition(e, file)

test("edição válida passa", () => {
  assert.deepEqual(run(base()), [])
})

test("célula com n=29 reprova", () => {
  const e = base()
  e.where.states[1].n = 29
  const p = run(e)
  assert.equal(p.length, 1)
  assert.match(p[0], /n=29 abaixo do mínimo de 30/)
})

test("célula sem n reprova", () => {
  const e = base()
  delete e.where.states[0].n
  assert.match(run(e).join("\n"), /sem "n"/)
})

test("edição em prévia reprova", () => {
  const e = base()
  e.status = "preview"
  assert.match(run(e).join("\n"), /só edição "published"/)
})

test("id diferente do nome do arquivo reprova", () => {
  assert.match(run(base(), "2099-02.json").join("\n"), /não bate com o nome/)
})

test("chave proibida reprova, mesmo escrita de outro jeito", () => {
  for (const key of ["user_id", "userId", "email", "Device-ID", "couple_id"]) {
    const e = base()
    e.where[key] = "x"
    assert.match(run(e).join("\n"), /chave proibida/, key)
  }
})

test("e-mail, UUID e CPF em texto reprovam", () => {
  for (const s of ["fale com ana@exemplo.com", "id 123e4567-e89b-12d3-a456-426614174000", "cpf 123.456.789-09"]) {
    const e = base()
    e.where.note = s
    assert.ok(run(e).length >= 1, s)
  }
})

test("compare sem compareN suficiente reprova", () => {
  const e = base()
  e.where.states[0].compare = 10
  assert.match(run(e).join("\n"), /"compare" sem "compareN"/)
  e.where.states[0].compareN = 12
  assert.match(run(e).join("\n"), /compareN=12 abaixo/)
  e.where.states[0].compareN = 40
  assert.deepEqual(run(e), [])
})

test("unit e minSample errados reprovam", () => {
  const e = base()
  e.minSample = 10
  e.unit = "couples"
  const p = run(e).join("\n")
  assert.match(p, /minSample/)
  assert.match(p, /unit/)
})

test("a pasta edicoes/ do repo está limpa", () => {
  assert.deepEqual(checkDir(new URL("../edicoes", import.meta.url).pathname), [])
})
