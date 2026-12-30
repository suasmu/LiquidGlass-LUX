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
import { JellyMention, JellyClose } from "madeofjelly";
export function MentionInput({
  people,
  onChange,
}: {
  people: { id: string; name: string }[];
  onChange: (ids: string[]) => void;
}) {
  const [query, search] = React.useState(""),
    [picked, set] = React.useState<string[]>([]),
    [open, expand] = React.useState(false),
    [index, focus] = React.useState(0);
  const field = React.useRef<HTMLInputElement>(null),
    host = React.useRef<HTMLDivElement>(null),
    id = React.useId();
  const options = people
    .filter(
      (p) =>
        !picked.includes(p.id) &&
        p.name.toLowerCase().includes(query.replace(/^@/, "").toLowerCase()),
    )
    .slice(0, 3);
  function change(ids: string[]) {
    set(ids);
    onChange(ids);
    focus(0);
    search("");
  }
  function addPerson(person: string) {
    change([...picked, person]);
    expand(false);
  }
  React.useEffect(() => {
    function away(e: Event) {
      if (!host.current?.contains(e.target as Node)) expand(false);
    }
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);

  return (
    <div className="juMentionInput">
      <style dangerouslySetInnerHTML={{ __html: `
.juMentionInput{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juMentionInput,.juMentionInput *{box-sizing:border-box}
.juMentionInput button,.juMentionInput input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juMentionInput button,.juMentionInput .jxRow{display:flex;align-items:center;gap:8px}
.juMentionInput button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juMentionInput button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juMentionInput button:disabled{cursor:default;opacity:.56}
.juMentionInput button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juMentionInput .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juMentionInput .jxSoft{background:var(--softFill)}
.juMentionInput .jxDark{background:var(--pulp);color:var(--milk)}
.juMentionInput .jxSoft:hover{background:#9393a125}
.juMentionInput .jxIcon{padding:0;width:34px;flex:none}
.juMentionInput .jxIn{animation:MentionInputIn .46s both}
.juMentionInput .jxEnd{margin-left:auto}
.juMentionInput .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juMentionInput small{font-size:12px;opacity:.66;font-weight:500}
@keyframes MentionInputIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juMentionInput{width:254px}
.juMentionInput .jxFace{padding:8px}
.juMentionInput .jxRow{min-height:34px}
.juMentionInput .jxRow>span:has(>svg),.juMentionInput button>span:has(>svg){display:flex;flex:none;align-items:center}
.juMentionInput .jxRow>button{min-width:0}
.juMentionInput button:hover:not(:disabled){background-color:var(--softFill)}
.juMentionInput button.jxDark:hover:not(:disabled){background:var(--pulp);opacity:.92}
.juMentionInput .jxFold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.22,.9,.3,1),opacity .2s,visibility .34s;opacity:0;visibility:hidden}
.juMentionInput .jxFold[data-open=true]{grid-template-rows:1fr;opacity:1;visibility:visible}
.juMentionInput .jxFold>div{min-height:0;overflow:hidden}
.juMentionInput .jxFold[data-open=true]>div{animation:MentionInputIn .44s}

.juMentionInput .jxFace{position:relative;padding:5px}
.juMentionInput .entry{padding:0 9px;gap:8px}
.juMentionInput .entry input{flex:1;width:0;outline:none;font-weight:480}
.juMentionInput .people{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px}
.juMentionInput .people button{font-size:12px;min-height:28px;gap:5px;padding:0 6px 0 5px;max-width:100%}
.juMentionInput .ava{width:22px;height:22px;flex:none;display:grid;place-items:center;font-weight:700;font-size:11px;color:white;border-radius:50%}
.juMentionInput .people .ava{height:18px;width:18px}
.juMentionInput .person{padding:0 9px;gap:8px;cursor:pointer;border-radius:14px;font-size:13px;min-height:32px}
.juMentionInput .person[aria-selected=true]{background:var(--softFill)}
.juMentionInput .person[aria-selected=true] .ava{transform:scale(1.08) rotate(-8deg)}
.juMentionInput .ava{transition:transform .32s var(--give)}
.juMentionInput small.person{padding-left:39px;cursor:default}
.juMentionInput .person small{margin-left:auto;display:grid;place-items:center;animation:MentionInputIn .34s}
.juMentionInput .person{transition:background-color .14s}
.juMentionInput .people button:hover .ava{transform:rotate(-9deg) scale(1.1)}
.juMentionInput .person:active .ava{transform:scale(.91,.84);transition-duration:.08s}

@media(prefers-reduced-motion:reduce){.juMentionInput,.juMentionInput *,.juMentionInput *::before,.juMentionInput *::after{animation:none!important;transition:none!important}}
` }} />
      <div
        ref={host}
        className="jxFace"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
        }}
      >
        {picked.length > 0 && (
          <div className="people">
            {picked.map((key) => {
              const p = people.find((person) => person.id === key);
              return p ? (
                <button
                  type="button"
                  className="jxSoft jxIn"
                  key={key}
                  aria-label={"Remove " + p.name}
                  onClick={() => {
                    change(picked.filter((v) => v !== key));
                    field.current?.focus();
                  }}
                >
                  <span
                    className="ava"
                    style={{
                      background: ["#ff4769", "#399fff", "#9571ff"][
                        people.indexOf(p) % 3
                      ],
                    }}
                  >
                    {p.name[0]}
                  </span>
                  <span className="jxCut">{p.name}</span>
                  <JellyClose size={13} />
                </button>
              ) : null;
            })}
          </div>
        )}
        <div className="jxRow entry" onClick={() => field.current?.focus()}>
          <JellyMention size={22} />
          <input
            ref={field}
            role="combobox"
            aria-label="Mention someone"
            aria-expanded={open}
            aria-controls={id}
            aria-autocomplete="list"
            autoComplete="off"
            aria-activedescendant={
              open && options[index] ? id + "-" + index : undefined
            }
            placeholder={picked.length ? "Add another" : "Mention someone"}
            onFocus={() => expand(true)}
            onClick={() => expand(true)}
            value={query}
            onChange={(e) => {
              search(e.target.value);
              focus(0);
              expand(true);
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Escape") {
                expand(false);
                return;
              }
              if (e.key === "Backspace" && !query && picked.length) {
                change(picked.slice(0, -1));
                return;
              }
              if (!options.length) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                expand(true);
                focus(
                  (index + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
                    options.length,
                );
              }
              if (e.key === "Enter" && open && options[index]) {
                e.preventDefault();
                addPerson(options[index].id);
              }
            }}
          />
        </div>
        <div className="jxFold" data-open={open}>
          <div id={id} role="listbox" aria-label="People">
            {options.map((p, i) => (
              <div
                role="option"
                className="person jxRow"
                id={id + "-" + i}
                key={p.id}
                aria-selected={i === index}
                onPointerMove={() => focus(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => addPerson(p.id)}
              >
                <span
                  className="ava"
                  style={{
                    background: ["#ff4769", "#399fff", "#9571ff"][
                      people.indexOf(p) % 3
                    ],
                  }}
                >
                  {p.name[0]}
                </span>
                <span className="jxCut">{p.name}</span>
                {i === index && (
                  <small aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M13 3v5q0 1-1 1H3m3-3L3 9l3 3"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </small>
                )}
              </div>
            ))}
            {!options.length && (
              <small className="person jxRow">No matches</small>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
