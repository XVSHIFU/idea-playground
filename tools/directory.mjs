import { readFile, writeFile } from 'node:fs/promises';
import { loadProjects } from './catalog.mjs';

const projects = await loadProjects();
const check = process.argv[2] === '--check';
const [room, ...ids] = check ? [] : process.argv.slice(2);
const active = projects.filter(p => p.enabled !== false);
if (room) {
  if (!['annex','main'].includes(room) || !ids.length) throw Error('用法：npm run room -- annex|main 项目ID ...');
  const selection = ids.map(id => {
    const p = active.find(p => p.id === id);
    if (!p) throw Error('没有已发布的项目 ' + id);
    return p;
  });
  for (const p of selection) {
    if (room === 'annex') p.annex = true;
    else delete p.annex;
  }
  await writeFile('idea-hub/projects.json', JSON.stringify(projects, null, 2) + '\n');
}
const main = active.filter(p => !p.annex);
const annex = active.filter(p => p.annex);
const doc = 'docs/HTML-COLLECTION.md';
const previous = await readFile(doc,'utf8');
const notes = previous.slice(previous.indexOf('## 多版本与子页面')).replace(/## 整理前已有的 20 个作品[\s\S]*?(?=## 运行说明)/,'');
const lines = ['# HTML 作品目录','', '共 ' + active.length + ' 个公开入口，主馆 ' + main.length + ' 个，别馆 ' + annex.length + ' 个。合集按一个入口计。','',
  '使用 `npm start` 打开游乐场。科幻放映厅收录主馆中的科幻短片。别馆单独展示，作品链接保持不变。','',
  '运行 `npm run room -- annex 项目ID` 移入别馆，使用 `npm run room -- main 项目ID` 放回主馆。可一次输入多个 ID。重新启动本地服务或构建网站后生效。',''];
function section(name,list) {
  lines.push('## '+name+'（'+list.length+'）','');
  if (!list.length) return lines.push('暂无作品。','');
  lines.push('| 作品 | 项目 ID | 简介 |','| --- | --- | --- |');
  for (const p of list) lines.push('| ['+p.name+'](../'+p.id+') | `'+p.id+'` | '+p.description.replaceAll('|','\\|')+' |');
  lines.push('');
}
for (const [category,list] of Object.entries(Object.groupBy(main,p=>p.category)).sort((a,b)=>b[1].length-a[1].length)) section(category,list);
section('别馆',annex);
const output = lines.join('\n')+'\n'+notes;
if (check) {
  if (previous !== output) throw Error('作品目录过期，请运行 npm run directory');
} else await writeFile(doc,output);
