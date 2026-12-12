// Printed matter shares the station's existing sign atlas. These panels
// are small enough to read from the opposite window at the platform.
const cream = '#fff2ce',
  umber = '#613f30',
  oak = '#a4673d',
  leaf = '#446b45',
  honey = '#f0ae4a';
const theme = ['#1c685e', '#c4611a', '#287166', '#195985', '#a94839', '#455786'];
const titles = ['本站发车', '今日鲜果', '风铃小铺', '今日定食', '庭院茶单', '本月新书'];
const items = [
  ['环岛慢车', '晨风号', '星灯号'],
  ['香芒', '青柑', '蜜桃'],
  ['琉璃铃', '陶铃', '铜铃'],
  ['烤鱼饭', '海苔面', '鲜虾汤'],
  ['山茶', '抹茶', '樱花饼'],
  ['潮汐图', '星座志', '旧车票'],
];
export function paintCounter(c, index) {
  const ink = theme[index],
    sea = ['#4e9893', '#2b8884', '#63899d', '#166391', '#5a8b77', '#455575'][index];
  const text = (str, x, y, size, color, align = 'center') => {
    c.font = 'bold ' + size + 'px "Microsoft YaHei", sans-serif';
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(str, x, y);
  };
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const dot = (x, y, r, color) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };
  // One menu and one railway poster, each framed in dark wood.
  rect(1024, 0, 390, 512, '#203e39');
  rect(1034, 10, 370, 492, cream);
  rect(1040, 16, 358, 480, '#244842');
  text(titles[index], 1219, 88, 58, cream);
  rect(1072, 148, 290, 4, honey);
  items[index].forEach((s, i) => {
    const y = 216 + i * 89;
    text(s, 1082, y, index === 0 ? 39 : 46, cream, 'left');
    text(
      index === 0 ? ['08:30', '11:20', '17:45'][i] : ['15', '24', '18'][i],
      1363,
      y,
      index === 0 ? 32 : 41,
      '#f9cf80',
      'right'
    );
  });
  rect(1423, 0, 395, 512, cream);
  rect(1437, 14, 367, 425, '#f8ac6d');
  const sun = index === 5 ? '#fdf3ac' : '#fff4c1';
  dot(1621, 177, 114, sun);
  for (let i = 0; i < 3; i++) {
    c.fillStyle = [ink, '#4b8882', sea][i];
    c.beginPath();
    c.moveTo(1437, 340);
    for (let k = 0; k <= 40; k++) c.lineTo(1437 + k * 9.17, 244 + 30 * i + 35 * Math.sin(0.114 * k + i * 2));
    c.lineTo(1804, 431);
    c.lineTo(1437, 431);
    c.fill();
  }
  rect(1437, 329, 367, 110, sea);
  for (let i = 0; i < 17; i++) rect(1439 + ((i * 81) % 314), 336 + i * 5.7, 44, 2, '#fbdeb5');
  c.fillStyle = cream;
  c.beginPath();
  c.moveTo(1549, 350);
  c.lineTo(1636, 224);
  c.lineTo(1636, 350);
  c.fill();
  rect(1548, 355, 132, 11, umber);
  rect(1640, 214, 5, 144, umber);
  text('C L O U D L I N E', 1621, 474, 31, ink);
  rect(1825, 0, 223, 512, ink);
  text(['车票', '芒果', '风铃', '食堂', '茶寮', '书房'][index][0], 1936, 158, 134, cream);
  text(['车票', '芒果', '风铃', '食堂', '茶寮', '书房'][index][1], 1936, 333, 134, cream);
  rect(1850, 462, 171, 9, cream);
  rect(1850, 482, 171, 4, cream);
}
export function buildCounter({ index, box, cone, quad, sign, beam, blob, lightBox }) {
  const color = theme[index],
    lamp = '#d3562c';
  // Deep timber counter, facade boards and recessed brass kick plate.
  box(6.1, 1.42, -0.34, 0.51, 1.08, 4.38, umber);
  box(5.819, 1.428, -0.34, 0.063, 0.882, 4.38, umber);
  box(5.77, 0.994, -0.34, 0.12, 0.15, 4.41, umber);
  box(5.79, 1.84, -0.34, 0.079, 0.036, 4.42, honey);
  box(6, 1.94, -0.34, 0.94, 0.13, 4.57, umber);
  box(6, 2.018, -0.34, 0.95, 0.048, 4.58, '#d39156');
  // The ticket timetable, painted travel poster and the hand-lettered menu.
  const board = 1.14;
  box(6.187, 2.665, board, 0.095, 1.069, 0.835, umber);
  sign(6.129, 2.665, board, 0.775, 1, 0, 512, 1024, 1414);
  box(6.37, 2.522, -3.565, 0.15, 1.899, 1.48, umber);
  sign(6.282, 2.522, -3.565, 1.36, 1.76, 0, 512, 1423, 1818);
  if (index !== 0) {
    const curtains = index !== 1;
    const count = curtains ? 7 : 13;
    for (let i = 0; i < count; i++) {
      const dz = 4.59 / count,
        z = -2.635 + dz * i,
        end = z + dz - 0.009;
      const c =
        i % 2 === 0 ? color : curtains ? ['', '', '#377f74', '#236c8b', '#b45b47', '#59668e'][index] : cream;
      quad([6.37, 3.528, z], [5.44, 3.287, z], [5.44, 3.287, end], [6.37, 3.528, end], c);
    }
    box(5.478, 3.305, -0.34, 0.125, 0.075, 4.83, umber);
    for (const z of [-2.66, 1.99]) beam([6.36, 2.814, z], [5.46, 3.269, z], 0.061, oak);
    box(5.31, 2.924, 2.36, 0.065, 1.365, 0.59, umber);
    beam([5.29, 3.62, 2.36], [6.38, 3.62, 2.36], 0.085, umber);
    sign(5.266, 2.924, 2.36, 0.535, 1.302, 0, 512, 1825, 2048);
  }
  function lantern(z, x, base) {
    box(x, base + 0.59, z, 0.026, 0.85, 0.026, umber);
    blob(x, base, z, 0.207, 0.329, 0.217, index === 3 ? lamp : lightBox, 8);
    for (let i = -1; i <= 1; i++) {
      const r = i === 0 ? 0.218 : 0.19;
      cone(x, base + i * 0.164, z, r, r, 0.025, '#d79958', 8);
    }
    for (const dy of [-0.31, 0.3]) cone(x, base + dy, z, 0.134, 0.134, 0.079, umber, 8);
  }
  function plant(z, base, s) {
    cone(5.853, base, z, s * 0.6, s, s * 0.97, '#b4603c', 7);
    for (let j = 0; j < 6; j++) {
      const a = j * 1.05;
      blob(
        5.853 + s * 0.64 * Math.sin(a),
        base + s * (1.31 + 0.31 * Math.sin(6 * a + 1.6)),
        z + s * 0.64 * Math.cos(a),
        s * 0.52,
        s * (0.51 + j * 0.127),
        s * 0.49,
        j % 2 ? leaf : '#77a546',
        5
      );
    }
  }
  switch (index) {
    case 0:
      // Round enamel post box with a cream letter slot.
      cone(5.66, 0.86, -3.51, 0.285, 0.205, 0.48, umber);
      cone(5.66, 1.24, -3.51, 0.349, 0.349, 0.879, '#c33424', 14);
      cone(5.66, 2.116, -3.51, 0.387, 0.318, 0.118, '#9c2a20', 14);
      blob(5.66, 2.205, -3.51, 0.33, 0.146, 0.33, '#dc4029', 10);
      box(5.299, 1.92, -3.51, 0.124, 0.111, 0.39, umber);
      for (const y of [1.754, 1.656]) box(5.289, y, -3.51, 0.032, 0.048, 0.291, cream);
      box(5.289, 1.59, -3.51, 0.037, 0.175, 0.057, cream);
      plant(0.41, 2.04, 0.129);
      lantern(-2.442, 5.85, 3.12);
      break;
    case 2:
      // The bells pivot from the awning with the wind (shops.js).
      break;
    case 3:
      lantern(-2.243, 5.19, 2.747);
      for (const z of [-1.802, -1.128, 0.179]) box(5.886, 2.06, z, 0.485, 0.043, 0.61, '#4c372c');
      break;
    case 4:
      plant(-2.01, 2.04, 0.192);
      plant(0.42, 2.04, 0.124);
      lantern(-2.321, 5.23, 2.788);
      break;
    case 5:
      lantern(-2.242, 5.26, 2.75);
      plant(0.595, 2.04, 0.132);
      break;
  }
}
