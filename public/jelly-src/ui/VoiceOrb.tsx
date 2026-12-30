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
export function VoiceOrb({
  level,
  onListeningChange,
}: {
  level?: number;
  onListeningChange?: (active: boolean) => void;
}) {
  const [active, toggle] = React.useState(false);
  const strength = active ? Math.min(1, Math.max(0, level ?? 0.65)) : 0;

  return (
    <div className="juVoiceOrb">
      <style>{`
.juVoiceOrb{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juVoiceOrb,.juVoiceOrb *{box-sizing:border-box}
.juVoiceOrb :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juVoiceOrb button,.juVoiceOrb .jr{display:flex;gap:7px;align-items:center}
.juVoiceOrb button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juVoiceOrb button:hover{background-color:var(--fog)}
.juVoiceOrb button:active{scale:.91 .85;transition-duration:.09s}
.juVoiceOrb button:disabled{opacity:.45;cursor:default}
.juVoiceOrb :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juVoiceOrb .roundJ{flex:none;width:36px;height:36px;padding:0}
.juVoiceOrb .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juVoiceOrb .softJ{background:var(--fog)}
.juVoiceOrb .mutedJ{opacity:.63;font-size:12px}
.juVoiceOrb .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juVoiceOrb.stackJ{flex-direction:column;align-items:stretch}
.juVoiceOrb .popJ{animation:VoiceOrbpop .46s both}
@keyframes VoiceOrbpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juVoiceOrb{background:none;width:auto;box-shadow:none!important;padding:0}.juVoiceOrb button,.juVoiceOrb button:hover{flex-direction:column;gap:19px;padding:12px;background:none}.juVoiceOrb .orb{display:flex;align-items:center;justify-content:center;gap:4px;width:84px;height:84px;border-radius:50%;background:#977aff;transition:scale .28s var(--give),background .36s;box-shadow:0 0 0 7px #977aff1d}.juVoiceOrb i{width:5px;border-radius:6px;background:white;transition:height .25s var(--give)}.juVoiceOrb [aria-pressed=true] .orb{background:#339cff;animation:VoiceOrbwobble 2s ease-in-out infinite alternate}.juVoiceOrb [aria-pressed=true] i{animation:VoiceOrbvoice .54s ease-in-out infinite alternate}@keyframes VoiceOrbvoice{to{transform:scaleY(.42)}}@keyframes VoiceOrbwobble{0%{border-radius:48% 52% 57% 43%}50%{border-radius:56% 44% 46% 54%}100%{border-radius:42% 58% 52% 48%}}
.juVoiceOrb button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juVoiceOrb button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juVoiceOrb button:disabled{scale:1}
.juVoiceOrb button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juVoiceOrb button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juVoiceOrb .jr>svg,.juVoiceOrb button>svg{flex-shrink:0}
.juVoiceOrb button{min-width:128px;gap:23px}
.juVoiceOrb .orb{transition:scale .43s var(--give),box-shadow .32s,background .34s,border-radius .4s}
.juVoiceOrb button:hover .orb{box-shadow:0 0 0 10px #977aff25}
.juVoiceOrb button[aria-pressed=true] .orb{box-shadow:0 0 0 7px #339cff22}
.juVoiceOrb button[data-quiet=true] :is(i,.orb){animation:none}
@media(prefers-reduced-motion:reduce){.juVoiceOrb,.juVoiceOrb *,.juVoiceOrb *::after,.juVoiceOrb *::before{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        aria-label="Listen"
        aria-pressed={active}
        data-quiet={!strength}
        onClick={() => {
          toggle(!active);
          onListeningChange?.(!active);
        }}
      >
        <span className="orb" style={{ scale: String(1 + 0.16 * strength) }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <i
              key={i}
              style={{
                height: active ? 10 + strength * (26 - 8 * Math.abs(i - 2)) : 8,
                animationDelay: -i * 0.13 + "s",
              }}
            />
          ))}
        </span>
        <span key={String(active)} className="popJ">
          {active ? "Listening…" : "Tap to speak"}
        </span>
      </button>
    </div>
  );
}
