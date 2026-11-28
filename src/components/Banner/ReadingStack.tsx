import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

const layers = [
  { label: "Interface", note: "Na tela, o leitor marca um livro para ler depois." },
  { label: "API", note: "A API recebe o pedido, valida o livro e confirma que ele entrou na lista." },
  { label: "Dados", note: "O banco guarda o livro e o status para a próxima vez que o leitor abrir a lista." },
] as const;

export function ReadingStack() {
  const [active, select] = useState(0);
  const drag = useRef<AbortController | null>(null);
  useEffect(() => () => drag.current?.abort(), []);
  const advanceOnExit = useRef(false);
  const step = (direction: number) => select(i => (i + direction + layers.length) % layers.length);

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    const scene = event.currentTarget;
    const { clientX: x, clientY: y, pointerId } = event;
    const limit = scene.clientWidth * 0.14;
    const controller = new AbortController();
    drag.current = controller;
    advanceOnExit.current = false;
    scene.dataset.dragging = "true";
    const options = { signal: controller.signal };
    function release() {
      controller.abort();
      drag.current = null;
      scene.style.removeProperty("--drag-x");
      delete scene.dataset.dragging;
    }
    window.addEventListener("pointermove", e => {
      if (e.pointerId !== pointerId) return;
      if (!e.buttons) { release(); return; }
      const dx = e.clientX - x;
      const offset = Math.abs(dx) > Math.abs(e.clientY - y) ? limit * Math.tanh(dx / limit) : 0;
      scene.style.setProperty("--drag-x", `${offset}px`);
    }, options);
    window.addEventListener("pointerup", e => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - x;
      if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(e.clientY - y) * 1.25) step(dx < 0 ? 1 : -1);
      release();
    }, options);
    window.addEventListener("pointercancel", e => { if (e.pointerId === pointerId) release(); }, options);
    window.addEventListener("blur", release, options);
  }

  return (
    <figure className="reading-stack" aria-label="Exemplo ilustrativo: salvar um livro na lista">
      <div className="reading-scene" aria-hidden="true"
        onPointerEnter={event => {
          advanceOnExit.current = event.pointerType === "mouse" && !event.buttons && !drag.current;
        }}
        onPointerLeave={event => {
          const armed = advanceOnExit.current;
          advanceOnExit.current = false;
          if (!armed || drag.current || event.buttons || event.pointerType !== "mouse") return;
          // Moving to the explicit controls must not select a card on the way there.
          const to = event.relatedTarget;
          if (to instanceof Node && event.currentTarget.closest("figure")?.contains(to)) return;
          step(1);
        }}
        onPointerDown={startDrag}
      >
        {[0, 1, 2].map(i => (
          <div key={i} className="reading-sheet" data-depth={(i - active + 3) % 3}>
            <div className="sheet-heading"><span>{layers[i].label}</span><span>0{i + 1} / 03</span></div>
            {i === 0 ? (
              <div className="reading-shelf">
                <svg viewBox="0 0 82 110" fill="none" focusable="false">
                  <path d="M10 13 59 5l15 9v83l-49 9-15-9Z" fill="var(--sheet-accent)" />
                  <path d="m10 13 15 9 49-8M25 22v84" stroke="var(--sheet-bg)" />
                  <path d="m34 38 29-5m-29 12 20-3" stroke="var(--sheet-bg)" strokeWidth="3" />
                </svg>
                <div><strong>Lista de leitura</strong><span>Um livro para ler depois</span></div>
              </div>
            ) : i === 1 ? (
              <div className="reading-request">
                <code>POST /leituras</code>
                <span>↓</span><code>201 · Criado</code>
              </div>
            ) : (
              <div className="reading-record">
                <strong>leituras</strong>
                <div><span>livro_id</span><span>status</span></div>
                <div><code>42</code><code>a_ler</code></div>
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption>
        <div className="reading-switch" role="group" aria-label="Explorar as camadas da lista de leitura">
          {layers.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={i === active} onClick={() => select(i)}>
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{layers[active].note}</p>
      </figcaption>
    </figure>
  );
}
