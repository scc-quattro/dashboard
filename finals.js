const projects = document.querySelector("#projects-list");
const delivery = document.querySelector("#deliverables");
const updated = document.querySelector("#updated");
const refresh = document.querySelector("#refresh");
const beijingTime = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hour12: false
});

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function statusLabel(text) {
  const pill = element("span", text, "status");
  pill.dataset.status = text;
  return pill;
}

function caseTable(cases) {
  const section = element("div", null, "case-list");
  section.append(element("h3", "正式测例"));
  const scroll = element("div", null, "table-scroll");
  const table = element("table");
  table.setAttribute("aria-label", "SuperJUNO 正式测例记录");
  const header = table.createTHead().insertRow();
  for (const title of ["测例", "Slurm 作业", "TOTAL (s)", "PE", "tvE", "退出码"]) {
    const cell = element("th", title);
    cell.scope = "col";
    header.append(cell);
  }
  const body = table.createTBody();
  for (const run of cases) {
    const row = body.insertRow();
    const label = element("th", run.id);
    label.scope = "row";
    row.append(label);
    for (const value of [run.job, run.seconds, run.pe, run.tve, run.exitCode]) {
      row.insertCell().textContent = value ?? "—";
    }
  }
  scroll.append(table);
  section.append(scroll);
  return section;
}

function projectRow(project) {
  const details = element("details", null, "project");
  details.dataset.project = project.name;
  const summary = element("summary");
  const identity = element("span", null, "identity");
  identity.append(element("strong", project.name), element("span", project.platform, "platform"));
  const result = project.result ?? (project.cases ? "已登记 " + project.cases.filter(run => run.job != null).length + " / 10 个作业" : "暂无决赛结果");
  const chevron = element("span", null, "chevron");
  chevron.setAttribute("aria-hidden", "true");
  summary.append(identity, element("span", result, "metric"), statusLabel(project.status), chevron);
  const content = element("div", null, "details-body");
  content.append(element("h3", "运行与校验"), element("p", project.check), element("h3", "提交材料"));
  const materials = element("ul", null, "file-list");
  for (const path of project.materials) {
    const item = element("li");
    item.append(element("code", path));
    materials.append(item);
  }
  content.append(materials);
  if (project.cases) content.append(caseTable(project.cases));
  details.append(summary, content);
  return details;
}

function deliverableRow(item) {
  const row = element("div", null, "deliverable");
  const heading = element("div");
  heading.append(element("h3", item.name), statusLabel(item.status));
  row.append(heading, element("p", item.description));
  return row;
}

let displayed = "";
async function load() {
  if (refresh.disabled) return;
  refresh.disabled = true;
  try {
    const response = await fetch(new URL("./status.json", document.baseURI), {cache: "no-store", signal: AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error(String(response.status));
    const text = await response.text();
    const data = JSON.parse(text);
    const date = beijingTime.format(new Date(data.updatedAt));
    if (displayed !== text) {
      const open = new Set([...projects.querySelectorAll("details[open]")].map(node => node.dataset.project));
      const rows = data.projects.map(projectRow);
      const items = data.deliverables.map(deliverableRow);
      for (const row of rows) row.open = open.has(row.dataset.project);
      projects.replaceChildren(...rows);
      delivery.replaceChildren(...items);
      displayed = text;
    }
    updated.textContent = "记录更新 " + date + "（北京）";
  } catch {
    updated.textContent = displayed ? "更新失败，显示上次记录" : "状态文件读取失败，请重试";
  } finally {
    refresh.disabled = false;
  }
}

refresh.addEventListener("click", load);
document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
setInterval(() => { if (!document.hidden) load(); }, 60000);
load();
