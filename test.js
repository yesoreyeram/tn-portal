const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const { records, search } = require("./dist/data");
const source = ["data", "app"]
  .map((n) => fs.readFileSync("dist/" + n + ".js", "utf8"))
  .join("\n");
test("directory coverage and URLs", () => {
  for (const [group, size] of Object.entries({
    Districts: 38,
    Municipalities: 146,
    "City corporations": 25,
  })) {
    assert.equal(records.filter((x) => x.group === group).length, size);
  }
  const direct = records.filter((x) => x.tags !== "locator");
  assert.equal(new Set(direct.map((x) => x.url)).size, direct.length);
  assert.equal(records.length - direct.length, 8);
  for (const { url } of records) assert.equal(new URL(url).protocol, "https:");
});
test("Tamil and common aliases", () => {
  for (const [q, id] of [
    ["பட்டா", 21],
    ["EB bill", 12],
    ["Trichy", 163],
    ["Kovai", 138],
  ])
    assert(search(q).some((x) => x.id === id));
});
function render(path, hash) {
  const nodes = {};
  const noop = () => {};
  const document = {
    documentElement: {},
    querySelector: (s) => (nodes[s] ??= { focus: noop, querySelector: noop }),
    addEventListener: noop,
  };
  vm.runInNewContext(source, {
    document,
    window: { scrollTo: noop, addEventListener: noop },
    location: { pathname: path, hash },
    URL,
  });
  return nodes.main.innerHTML;
}
test("both entry points and shared script scope", () => {
  assert.match(render("/", ""), /Find a government service/);
  assert.match(render("/next-gen", ""), /How can we help/);
  assert.match(render("/", "#s/12"), /https:\/\/www.tnebnet.org/);
  assert.doesNotMatch(render("/next-gen/", "#s/12"), /href="https:/);
  for (const id of [31, 15, 16, 17])
    assert(render("/", "#tax").includes("#s/" + id + '"'));
  assert(!render("/", "#all/-1/%22%3E%3Cscript%3E").includes("<script>"));
});
test("all proposed service pages have a local interaction", () => {
  for (const r of records) {
    const html = render("/next-gen", "#s/" + r.id);
    assert(html.includes('id="trial"'));
    assert(!html.includes('href="https:'));
  }
});
