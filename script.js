const svg = 'http://www.w3.org/2000/svg';
const petals = document.querySelector('.petals');
const layers = [
  { count: 12, radius: 58, width: 116, height: 172, gradient: 'url(#petal)', delay: 0.1 },
  { count: 10, radius: 42, width: 102, height: 151, gradient: 'url(#petal)', delay: 0.45 },
  { count: 8, radius: 25, width: 86, height: 126, gradient: 'url(#innerPetal)', delay: 0.8 },
  { count: 6, radius: 8, width: 67, height: 100, gradient: 'url(#innerPetal)', delay: 1.15 },
];

function makePetalPath(width, height) {
  const half = width / 2;
  return `M 0 2
    C ${-half * .48} ${-height * .08}, ${-half * 1.2} ${-height * .45}, ${-half * .92} ${-height * .73}
    C ${-half * .68} ${-height * 1.02}, ${half * .52} ${-height * 1.08}, ${half * .92} ${-height * .76}
    C ${half * 1.25} ${-height * .46}, ${half * .43} ${-height * .12}, 0 2 Z`;
}

for (const [layerIndex, layer] of layers.entries()) {
  for (let i = 0; i < layer.count; i++) {
    const angle = (360 / layer.count) * i + layerIndex * 17 + Math.sin(i * 2.7 + layerIndex) * 8;
    const radians = (angle - 90) * Math.PI / 180;
    const radius = layer.radius + Math.sin(i * 4.1 + layerIndex) * 7;
    const width = layer.width * (.86 + ((i * 13 + layerIndex * 5) % 9) / 30);
    const height = layer.height * (.88 + ((i * 7 + layerIndex * 3) % 8) / 28);
    const x = 300 + Math.cos(radians) * radius;
    const y = 347 + Math.sin(radians) * radius * .68;
    const group = document.createElementNS(svg, 'g');
    const opener = document.createElementNS(svg, 'g');
    opener.classList.add('petal-unit');
    opener.style.setProperty('--delay', `${layer.delay + i * .045}s`);
    group.classList.add('petal-anchor');
    group.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`);

    const shadow = document.createElementNS(svg, 'path');
    shadow.setAttribute('d', makePetalPath(width, height));
    shadow.setAttribute('class', 'petal-shadow');
    const body = document.createElementNS(svg, 'path');
    body.setAttribute('d', makePetalPath(width, height));
    body.setAttribute('fill', layer.gradient);
    body.setAttribute('class', 'petal-body');
    const fold = document.createElementNS(svg, 'path');
    fold.setAttribute('d', `M 0 -8 C ${-width * .23} ${-height * .28}, ${width * .18} ${-height * .53}, 0 ${-height * .83}`);
    fold.setAttribute('class', 'petal-fold');

    opener.append(shadow, body, fold);
    group.appendChild(opener);
    petals.appendChild(group);
  }
}

document.querySelectorAll('.center-curl path').forEach((path, index) => {
  path.style.setProperty('--curl-delay', `${1.6 + index * .15}s`);
});

const particleField = document.querySelector('.particles');
for (let i = 0; i < 32; i++) {
  const particle = document.createElement('i');
  particle.className = 'particle';
  particle.style.setProperty('--x', `${(i * 47 + 13) % 100}%`);
  particle.style.setProperty('--y', `${(i * 71 + 8) % 100}%`);
  particle.style.setProperty('--size', `${2 + (i % 3)}px`);
  particle.style.setProperty('--duration', `${6 + (i % 8)}s`);
  particle.style.setProperty('--delay', `${-((i * 1.7) % 14)}s`);
  particleField.appendChild(particle);
}
