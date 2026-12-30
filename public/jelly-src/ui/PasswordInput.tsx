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
import { JellyEye, JellyLock } from "madeofjelly";

type Props = {
  name?: string;
  autoComplete?: "current-password" | "new-password" | "off";
  defaultValue?: string;
  onChange?: (v: string) => void;
};
export function PasswordInput({
  name = "password",
  autoComplete = "current-password",
  defaultValue = "",
  onChange,
}: Props) {
  const [show, set] = React.useState(false);
  return (
    <div className="juPasswordInput">
      <style dangerouslySetInnerHTML={{ __html: `
.juPasswordInput{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juPasswordInput, .juPasswordInput *{box-sizing:border-box}
.juPasswordInput button,.juPasswordInput input,.juPasswordInput select,.juPasswordInput textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juPasswordInput input,.juPasswordInput textarea{font-weight:450;font-size:16px}
.juPasswordInput button,.juPasswordInput .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juPasswordInput button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juPasswordInput button:disabled{opacity:.48;cursor:default}
.juPasswordInput button:hover:not(:disabled){background:#9595aa16}
.juPasswordInput button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juPasswordInput :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juPasswordInput input:focus,.juPasswordInput textarea:focus{outline:none}
.juPasswordInput .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juPasswordInput .round{width:36px;min-height:36px;padding:0;flex:none}
.juPasswordInput [hidden]{display:none!important}
@keyframes PasswordInputPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juPasswordInput .shell{padding:4px 5px 4px 15px;width:254px}.juPasswordInput input{flex:1;width:0}.juPasswordInput input[type=password]{letter-spacing:.08em}.juPasswordInput input::placeholder{letter-spacing:normal}
.juPasswordInput button{position:relative}.juPasswordInput button:after{content:"";position:absolute;transform:rotate(-42deg) scaleX(0);border-radius:5px;width:23px;height:2px;background:currentColor;box-shadow:0 0 0 1.5px var(--surface);transition:transform .35s var(--spring)}
.juPasswordInput input[type=password]+.visibility button:after{transform:rotate(-42deg) scaleX(1)}
.juPasswordInput .visibility{position:relative;flex:none;display:flex}.juPasswordInput .visibility>span{position:absolute;inset:7px;pointer-events:none}
 @media(prefers-reduced-motion:reduce){.juPasswordInput, .juPasswordInput *{transition:none!important;animation:none!important}}` }} />
      <div
        className="shell row"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) set(false);
        }}
      >
        <JellyLock size={21} trigger="hover" />
        <input
          name={name}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          aria-label="Password"
          type={show ? "text" : "password"}
          placeholder="Password"
          onChange={(e) => onChange?.(e.target.value)}
        />
        <span className="visibility">
          <JellyEye size={22} trigger="manual" />
          <button
            className="round"
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => set(!show)}
          ></button>
        </span>
      </div>
    </div>
  );
}
