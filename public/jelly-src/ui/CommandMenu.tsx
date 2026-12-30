/*
MIT License

Copyright (c) 2026 Minwook Shin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
"use client";
import * as React from "react";
import { JellySearch } from "madeofjelly";

type Props = { actions: string[]; onSelect: (action: string) => void };
export function CommandMenu({ actions, onSelect }: Props) {
  const backdrop = React.useRef(false);
  function outside(e: React.MouseEvent<HTMLDialogElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return (
      e.target === e.currentTarget &&
      (e.clientX < r.left ||
        e.clientX >= r.right ||
        e.clientY < r.top ||
        e.clientY >= r.bottom)
    );
  }
  const modal = React.useRef<HTMLDialogElement>(null);
  const id = React.useId();

  const [q, query] = React.useState(""),
    [index, move] = React.useState(0);
  const results = actions.filter((a) =>
    a.toLowerCase().includes(q.toLowerCase()),
  );
  const busy = false;
  function run(action: string) {
    modal.current?.close();
    onSelect(action);
  }
  React.useEffect(() => {
    modal.current
      ?.querySelector("[aria-selected=true]")
      ?.scrollIntoView({ block: "nearest" });
  }, [index, q]);
  return (
    <div className="juCommandMenu">
      <style>{`
.juCommandMenu{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juCommandMenu, .juCommandMenu *{box-sizing:border-box}
.juCommandMenu button,.juCommandMenu input,.juCommandMenu select,.juCommandMenu textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juCommandMenu input,.juCommandMenu textarea{font-weight:450;font-size:16px}
.juCommandMenu button,.juCommandMenu .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juCommandMenu button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juCommandMenu button:disabled{opacity:.48;cursor:default}
.juCommandMenu button:hover:not(:disabled){background:#9595aa16}
.juCommandMenu button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juCommandMenu :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juCommandMenu input:focus,.juCommandMenu textarea:focus{outline:none}
.juCommandMenu .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juCommandMenu .pop{animation:CommandMenuPop .42s var(--spring)}
.juCommandMenu .field{width:100%;padding:10px;background:#9292a310;border-radius:12px}
.juCommandMenu [hidden]{display:none!important}
@keyframes CommandMenuPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}

.juCommandMenu dialog{margin:auto;border:0;border-radius:26px;width:min(352px,92vw);max-height:86dvh;overflow:auto;background:var(--surface);color:inherit;padding:22px;box-shadow:0 18px 85px #1113}
.juCommandMenu dialog::backdrop{background:#17172840;backdrop-filter:blur(5px)}
.juCommandMenu dialog[open]{animation:CommandMenuPop .34s var(--spring)}
.juCommandMenu dialog h3{font:inherit;font-size:20px;font-weight:650;letter-spacing:-.04em;margin:0 0 15px}
.juCommandMenu dialog p{line-height:1.45;overflow-wrap:anywhere}
.juCommandMenu dialog form{display:grid;gap:10px}
.juCommandMenu dialog .buttons{display:flex;justify-content:flex-end;gap:4px;margin-top:12px}
.juCommandMenu dialog input:focus{outline:none;box-shadow:inset 0 0 0 1px #80808035}
.juCommandMenu [role=listbox]{max-height:40vh;overflow:auto;margin:12px 0}
.juCommandMenu button[role=option]{display:flex;width:100%;justify-content:flex-start;border-radius:12px}
.juCommandMenu button[aria-selected=true]{background:#977aff26}

@media(prefers-reduced-motion:reduce){.juCommandMenu, .juCommandMenu *{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        className="shell"
        aria-haspopup="dialog"
        onClick={() => {
          query("");
          move(0);
          modal.current?.showModal();
        }}
      >
        <JellySearch size={21} trigger="hover" />
        Quick actions
      </button>
      <dialog
        onPointerDown={(e) => {
          backdrop.current = e.button === 0 && outside(e);
        }}
        onPointerCancel={() => {
          backdrop.current = false;
        }}
        onClick={(e) => {
          const dismiss = backdrop.current && outside(e);
          backdrop.current = false;
          if (dismiss && !busy) e.currentTarget.close();
        }}
        ref={modal}
        aria-labelledby={id}
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <h3 id={id}>Quick actions</h3>
        <input
          className="field"
          role="combobox"
          aria-expanded={true}
          aria-controls={id + "list"}
          aria-activedescendant={results[index] ? id + index : undefined}
          aria-label="Search actions"
          placeholder="Find an action"
          value={q}
          onChange={(e) => {
            move(0);
            query(e.target.value);
          }}
          onKeyDown={(e) => {
            if (!results.length) return;
            if (e.key === "Enter" && !e.nativeEvent.isComposing) {
              e.preventDefault();
              run(results[index]);
            }
            if (["ArrowUp", "ArrowDown"].includes(e.key)) {
              e.preventDefault();
              move(
                (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                  results.length,
              );
            }
          }}
        />
        <div role="listbox" aria-label="Actions" id={id + "list"}>
          {results.map((a, i) => (
            <button
              type="button"
              role="option"
              tabIndex={-1}
              key={a}
              id={id + i}
              aria-selected={i === index}
              onMouseMove={() => move(i)}
              onClick={() => run(a)}
            >
              {a}
            </button>
          ))}
        </div>
        {!results.length && <p role="status">No actions found</p>}
        <div className="buttons">
          <button type="button" onClick={() => modal.current?.close()}>
            Cancel
          </button>
        </div>
      </dialog>
    </div>
  );
}
