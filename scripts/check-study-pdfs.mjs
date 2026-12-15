// Run from the repository root with a local Next.js production server.
import { readFile } from "node:fs/promises";
import { strict as assert } from "node:assert";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { createCanvas } from "@napi-rs/canvas";

const [base = "http://127.0.0.1:3000", block = "I", ...selected] = process.argv.slice(2);
const topics = JSON.parse(await readFile("src/data/gsi-temario-oficial.json", "utf8"))
  .filter(t => t.bloque === block && (!selected.length || selected.includes(String(t.tema))));
if (selected.length) assert.equal(topics.length, selected.length, "Unrecognized or repeated topic");
assert.ok(topics.length);
const list = await (await fetch(base + "/study")).text();

async function openPdf(path) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type"), /^application\/pdf/);
  const bytes = new Uint8Array(await response.arrayBuffer());
  assert.ok((await readFile("public" + path)).equals(bytes), path);
  return getDocument({ data: bytes, standardFontDataUrl: process.cwd() + "/node_modules/pdfjs-dist/standard_fonts/" }).promise;
}
async function render(page, width) {
  const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
  const canvas = createCanvas(width, Math.ceil(viewport.height));
  const canvasContext = canvas.getContext("2d");
  await page.render({ canvas, canvasContext, viewport }).promise;
  const pixels = canvasContext.getImageData(0, 0, canvas.width, canvas.height).data;
  assert.ok(pixels.some((component, i) => i % 4 === 0 && component < 100));
}
async function target(doc, link) {
  const dest = typeof link.dest === "string" ? await doc.getDestination(link.dest) : link.dest;
  return (await doc.getPageIndex(dest[0])) + 1;
}
for (const [edition, suffix, book] of [["long", "larga", "Estudio"], ["short", "corta", "Repaso"]]) {
  const path = `/study/GSI_A2_Bloque_${block}_${book}.pdf`;
  if (!selected.length) assert.ok(list.includes(path), path);
  const full = selected.length ? null : await openPdf(path);
  const contents = full ? await full.getOutline() : [];
  const links = full ? (await (await full.getPage(1)).getAnnotations()).filter(link => link.dest) : [];
  if (full) {
    assert.equal(links.length, topics.length);
    assert.equal(contents.length, topics.length + 1);
  }
  let pageNumber = 2;
  for (const [index, topic] of topics.entries()) {
    const key = block + "." + topic.tema;
    const route = "/study/" + key;
    assert.ok(list.includes(route));
    const response = await fetch(base + route);
    assert.equal(response.status, 200, route);
    assert.ok((await response.text()).includes(topic.titulo.slice(0, 24)), key);
    const file = `/study/${edition}/${block}_${String(topic.tema).padStart(2, "0")}_Version_${suffix}.pdf`;
    const doc = await openPdf(file);
    const outline = await doc.getOutline();
    assert.equal((await doc.getMetadata()).info.Title.split(" ")[0], key);
    assert.equal(await target(doc, outline[0]), 1);
    if (selected.length) assert.equal(outline[0].title.split(" ")[0], key);
    if (full) {
      assert.equal(await target(full, links[index]), pageNumber);
      assert.equal(await target(full, contents[index+1]), pageNumber);
      assert.equal(contents[index+1].title.split(" ")[0], key);
    }
    for (let n = 1; n <= doc.numPages; n++) {
      const individual = await doc.getPage(n);
      const read = async page => (await page.getTextContent()).items.map(x => x.str).join("").replace(/\s|Volver al índice/g, "");
      const text = await read(individual);
      assert.doesNotMatch(text, /[\u0000\uFFFD]/u, file + " page " + n);
      if (key === "III.5" && n === (edition === "long" ? 3 : 1)) {
        assert.ok(text.includes("Ω") && text.includes("Θ"), "Check asymptotic notation");
      }
      assert.ok(text.includes("/"+key+"·") && text.length > 300, key);
      await render(individual, 390);
      if (full) {
        const compiled = await full.getPage(pageNumber++);
        assert.equal((await read(compiled)).replace("Volveralíndice", ""), text, file);
        const back = (await compiled.getAnnotations()).find(link => link.dest);
        assert.equal(await target(full, back), 1);
        await render(compiled, 960);
        compiled.cleanup();
      } else {
        await render(individual, 960);
      }
      individual.cleanup();
    }
    console.log(key, edition, doc.numPages);
    await doc.destroy();
  }
  if (!full) continue;
  assert.equal(pageNumber - 1, full.numPages);
  console.log(path, full.numPages, "OK");
  await full.destroy();
}
