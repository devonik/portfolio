<template>
  <div class="diagram-wrap">
    <svg viewBox="0 0 680 330" role="img" aria-label="At build time, Nitro prerenders the Nuxt Content collections into static JSON files. In the browser, an agent calls the four tools on document.modelContext, and the tool code fetches the JSON files only when it needs them">
      <defs>
        <marker id="cwm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
      </defs>

      <text class="label" x="20" y="22">Build time</text>

      <g class="node source">
        <rect x="20" y="36" width="170" height="56" rx="8" />
        <text class="title" x="105" y="56" text-anchor="middle" dominant-baseline="central">Nuxt Content</text>
        <text class="subtitle" x="105" y="75" text-anchor="middle" dominant-baseline="central">blog collection</text>
      </g>

      <line x1="190" y1="64" x2="253" y2="64" class="arr" marker-end="url(#cwm-arrow)" />

      <g class="node source">
        <rect x="255" y="36" width="170" height="56" rx="8" />
        <text class="title" x="340" y="56" text-anchor="middle" dominant-baseline="central">Nitro prerender</text>
        <text class="subtitle" x="340" y="75" text-anchor="middle" dominant-baseline="central">queryCollection</text>
      </g>

      <line x1="425" y1="64" x2="488" y2="64" class="arr" marker-end="url(#cwm-arrow)" />

      <g class="node files">
        <rect x="490" y="36" width="170" height="56" rx="8" />
        <text class="title" x="575" y="56" text-anchor="middle" dominant-baseline="central">Static JSON</text>
        <text class="subtitle" x="575" y="75" text-anchor="middle" dominant-baseline="central">index + one file per post</text>
      </g>

      <text class="label" x="20" y="196">In the browser</text>

      <g class="node agent">
        <rect x="20" y="210" width="170" height="56" rx="8" />
        <text class="title" x="105" y="230" text-anchor="middle" dominant-baseline="central">AI agent</text>
        <text class="subtitle" x="105" y="249" text-anchor="middle" dominant-baseline="central">e.g. Gemini via extension</text>
      </g>

      <line x1="190" y1="238" x2="253" y2="238" class="arr" marker-end="url(#cwm-arrow)" />

      <g class="node active">
        <rect x="255" y="210" width="170" height="56" rx="8" />
        <text class="title" x="340" y="230" text-anchor="middle" dominant-baseline="central">modelContext</text>
        <text class="subtitle" x="340" y="249" text-anchor="middle" dominant-baseline="central">4 read-only tools</text>
      </g>

      <line x1="425" y1="238" x2="488" y2="238" class="arr" marker-end="url(#cwm-arrow)" />

      <g class="node source">
        <rect x="490" y="210" width="170" height="56" rx="8" />
        <text class="title" x="575" y="230" text-anchor="middle" dominant-baseline="central">Tool code</text>
        <text class="subtitle" x="575" y="249" text-anchor="middle" dominant-baseline="central">search, filter, chunk</text>
      </g>

      <line x1="575" y1="210" x2="575" y2="94" class="arr dashed" marker-end="url(#cwm-arrow)" />
      <text class="subtitle" x="565" y="148" text-anchor="end">fetched on first use</text>
      <text class="subtitle" x="565" y="164" text-anchor="end">(index: 9.1 KB)</text>

      <text class="caption" x="340" y="310" text-anchor="middle">No content in the JS bundle, no database</text>
    </svg>
  </div>
</template>

<style scoped>
.diagram-wrap {
  width: 100%;
  margin: 1.5rem 0;
  border-radius: 12px;
  padding: 1rem;
  background: light-dark(#fafafa, #171717);
  border: 1px solid light-dark(#e5e5e5, #404040);
}

svg {
  width: 100%;
  height: auto;
  display: block;
  color: light-dark(#171717, #f5f5f5);
}

.label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  fill: light-dark(#737373, #a3a3a3);
}

.title {
  font-size: 14px;
  font-weight: 500;
  fill: light-dark(#171717, #f5f5f5);
}

.subtitle {
  font-size: 12px;
  fill: light-dark(#737373, #a3a3a3);
}

.caption {
  font-size: 12px;
  fill: light-dark(#737373, #a3a3a3);
}

.node.source rect,
.node.agent rect {
  fill: light-dark(#f5f5f5, #262626);
  stroke: light-dark(#a3a3a3, #737373);
  stroke-width: 0.5;
}

.node.files rect {
  fill: light-dark(#eff6ff, #1e3a8a);
  stroke: light-dark(#3b82f6, #60a5fa);
  stroke-width: 1;
}

.node.files .title,
.node.files .subtitle,
.node.active .title,
.node.active .subtitle {
  fill: light-dark(#1e40af, #dbeafe);
}

.node.active rect {
  fill: light-dark(#eff6ff, #1e40af);
  stroke: light-dark(#3b82f6, #93c5fd);
  stroke-width: 1;
}

.arr {
  stroke: currentColor;
  stroke-width: 1;
  opacity: 0.7;
}

.arr.dashed {
  stroke-dasharray: 4 3;
}
</style>
