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
import { JellyTrash, JellyWarning } from "madeofjelly";

type Props = { item: string; onConfirm: () => Promise<void> };
export function ConfirmDelete({ item, onConfirm }: Props) {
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
  const [busy, set] = React.useState(false),
    [error, fail] = React.useState(false);
  return (
    <div className="juConfirmDelete">
      <style>{`
.juConfirmDelete{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juConfirmDelete, .juConfirmDelete *{box-sizing:border-box}
.juConfirmDelete button,.juConfirmDelete input,.juConfirmDelete select,.juConfirmDelete textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juConfirmDelete input,.juConfirmDelete textarea{font-weight:450;font-size:16px}
.juConfirmDelete button,.juConfirmDelete .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juConfirmDelete button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juConfirmDelete button:disabled{opacity:.48;cursor:default}
.juConfirmDelete button:hover:not(:disabled){background:#9595aa16}
.juConfirmDelete button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juConfirmDelete :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juConfirmDelete input:focus,.juConfirmDelete textarea:focus{outline:none}
.juConfirmDelete .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juConfirmDelete .pop{animation:ConfirmDeletePop .42s var(--spring)}
.juConfirmDelete .fail{color:#dd385e;font-size:13px}
.juConfirmDelete [hidden]{display:none!important}
@keyframes ConfirmDeletePop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}

.juConfirmDelete dialog{margin:auto;border:0;border-radius:26px;width:min(352px,92vw);max-height:86dvh;overflow:auto;background:var(--surface);color:inherit;padding:22px;box-shadow:0 18px 85px #1113}
.juConfirmDelete dialog::backdrop{background:#17172840;backdrop-filter:blur(5px)}
.juConfirmDelete dialog[open]{animation:ConfirmDeletePop .34s var(--spring)}
.juConfirmDelete dialog h3{font:inherit;font-size:20px;font-weight:650;letter-spacing:-.04em;margin:0 0 15px}
.juConfirmDelete dialog p{line-height:1.45;overflow-wrap:anywhere}
.juConfirmDelete dialog form{display:grid;gap:10px}
.juConfirmDelete dialog .buttons{display:flex;justify-content:flex-end;gap:4px;margin-top:12px}
.juConfirmDelete dialog input:focus{outline:none;box-shadow:inset 0 0 0 1px #80808035}
.juConfirmDelete button.remove,.juConfirmDelete button.remove:hover:not(:disabled){background:#fa4165;color:white}.juConfirmDelete h3{overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){.juConfirmDelete, .juConfirmDelete *{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        className="shell"
        aria-haspopup="dialog"
        onClick={() => {
          fail(false);
          modal.current?.showModal();
        }}
      >
        <JellyTrash size={21} trigger="hover" />
        Delete {item}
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
        <JellyWarning size={32} />
        <h3 id={id}>Delete {item}?</h3>
        <p>This action can’t be undone.</p>
        {error && (
          <p className="fail" role="alert">
            Could not delete. Try again.
          </p>
        )}
        <div className="buttons">
          <button
            type="button"
            disabled={busy}
            onClick={() => modal.current?.close()}
          >
            Cancel
          </button>
          <button
            className="remove"
            disabled={busy}
            type="button"
            onClick={async () => {
              set(true);
              fail(false);
              try {
                await onConfirm();
                modal.current?.close();
              } catch {
                fail(true);
              } finally {
                set(false);
              }
            }}
          >
            {busy ? "Deleting…" : "Delete"}
          </button>
        </div>
      </dialog>
    </div>
  );
}
