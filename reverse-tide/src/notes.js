// The notebook contains measurements only. Replaying a point hands its
// step number to the live experiment, never the recorded outcome.
function notebook(entries, total, onReplay) {
  const by = id => document.getElementById(id);
  const slide = by('choose'), curve = by('curve'), figure = by('plot');
  const format = new Intl.NumberFormat('en-US');
  const n = value => format.format(value);
  const x0 = 38, y0 = 12;
  let axis, active;
  const chartX = index => x0 + axis.width*index/(entries.length-1);
  const chartY = value => y0 + (1-value/total)*axis.height;

  function show() {
    const t = slide.valueAsNumber, [blue,amount] = entries[t-1];
    const difference = t>1 ? amount - entries[t-2][1] : 0;
    const percent = amount * 100 / total;
    const delta = t===1 ? '。' : difference===0 ? '，与上一步相同。' :
      '，比第 '+(t-1)+' 步'+(difference<0?'少':'多')+'了 '+n(Math.abs(difference))+' 个。';
    by('logStep').textContent = '第 '+t+' 步';
    by('logBlue').textContent = '蓝色值 '+blue+' → '+(blue^1);
    by('logPercent').textContent = percent.toFixed(percent<1?4:2)+'%';
    by('reading').textContent = '有 '+n(amount)+' 个像素不同'+delta;
    by('replay').querySelector('span').textContent = '从头试第 '+t+' 步';
    slide.setAttribute('aria-valuetext','第 '+t+' 步，'+n(amount)+' 个像素不同');
    if (!active) return;
    const x=chartX(t-1), y=chartY(amount);
    active.setAttribute('transform','translate('+x+' '+y+')');
    active.querySelector('line').setAttribute('y2',chartY(0)-y);
  }

  function plot() {
    const w=figure.clientWidth, h=figure.clientHeight;
    if (!w || !h) return;
    axis={ width:w-x0-15, height:h-y0-27 };
    const label=(x,y,text,anchor='middle') =>
      '<text x="'+x+'" y="'+y+'" font-size="12.5" fill="#40595d" text-anchor="'+anchor+'">'+text+'</text>';
    const bottom=chartY(0);
    let lines='';
    for(let t=0;t<=100;t+=20) {
      const y=chartY(t*total/100);
      lines+=label(x0-8,y+4,t+'%','end')+
        '<path d="M'+x0+' '+y+'h'+axis.width+'" stroke="'+(t?'#c7c5b6':'#7d908d')+'"/>';
    }
    for(let t=0;t<=entries.length;t+=w>470?20:40) {
      lines+=label(chartX(t===0?0:t-1),bottom+20,t||1);
    }
    let stems='', path='';
    entries.forEach((entry,i) => {
      const x=chartX(i), y=chartY(entry[1]);
      stems+='M'+x+' '+bottom+'V'+y;
      path+=(i?'L':'M')+x+' '+y;
    });
    curve.innerHTML = lines +
      '<path d="'+stems+'" stroke="#224d59" opacity=".34" fill="none" stroke-width="'+(w>420?'1.2':'.75')+'"/>'+
      '<path d="'+path+'" stroke="#133c47" stroke-width="1.8" fill="none" stroke-linejoin="round"/>'+
      '<g><line stroke="#b83c1c" stroke-width="2"/><circle r="5.2" fill="#b83c1c" stroke="#f5efdf" stroke-width="2"/></g>';
    active = curve.querySelector('g');
    show();
  }
  slide.addEventListener('input',show);
  by('replay').addEventListener('click',() => onReplay(slide.valueAsNumber));
  new ResizeObserver(plot).observe(figure);
  return plot;
}
