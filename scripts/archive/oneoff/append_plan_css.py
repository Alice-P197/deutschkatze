p = r'C:\Users\Fischer\Desktop\德语学习\assets\css\views.css'
s = open(p, encoding='utf-8').read()
extra = '''

/* ==========================================================================
   Home · 今日 15 分钟任务流 (A)
   ========================================================================== */
.plan-card { padding: 18px 22px 16px; margin-bottom: 16px; }
.plan-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
.plan-title { font-family: var(--font-display); font-size: 1.32rem; font-weight: 700; margin-top: 3px; }
.plan-progress-wrap { display: flex; align-items: center; gap: 10px; }
.plan-progress { width: 130px; height: 6px; border-radius: 99px; background: var(--surface-3); overflow: hidden; }
.plan-progress i { display: block; height: 100%; background: var(--accent); border-radius: 99px; transition: width 0.3s; }
.plan-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.plan-step {
  display: flex; align-items: center; gap: 10px; text-align: left; padding: 11px 13px;
  border-radius: 12px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
  cursor: pointer; transition: border-color 0.14s, background 0.14s, transform 0.14s; min-width: 0;
}
.plan-step:hover { border-color: var(--accent); transform: translateY(-1px); }
.plan-step-ico { width: 32px; height: 32px; border-radius: 9px; background: var(--accent-soft); color: var(--accent); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.plan-step-body { display: flex; flex-direction: column; min-width: 0; gap: 2px; }
.plan-step-body strong { font-size: 0.86rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plan-step-body em { font-style: normal; font-size: 0.74rem; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plan-step.done { border-color: color-mix(in srgb, var(--ok) 40%, transparent); background: var(--ok-soft); }
.plan-step.done .plan-step-ico { background: var(--ok); color: #fff; }
.plan-foot { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

/* ==========================================================================
   In-text word lookup popover (B)
   ========================================================================== */
.lk-w { border-radius: 3px; cursor: pointer; transition: background-color 0.12s, color 0.12s; }
.lk-w:hover { background: var(--accent-soft); color: var(--accent); }
#lScript { cursor: default; }
.wd-pop {
  position: fixed; z-index: 160; width: min(300px, calc(100vw - 20px));
  padding: 12px 14px 12px; background: var(--surface-solid); border: 1px solid var(--border-strong);
  border-radius: 12px; box-shadow: var(--shadow-lg); font-size: 0.86rem;
}
.wd-pop-head { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
.wd-pop-head strong { font-family: var(--font-display); font-size: 1.08rem; }
.wd-pop-x { margin-left: auto; width: 24px; height: 24px; }
.wd-pop-zh { font-size: 0.98rem; font-weight: 600; margin-bottom: 2px; }
.wd-pop-en { font-family: var(--font-body); font-style: italic; color: var(--text-2); font-size: 0.82rem; }
.wd-pop-ex { font-family: var(--font-body); color: var(--text-2); font-size: 0.82rem; margin-top: 5px; padding-top: 5px; border-top: 1px dashed var(--border); line-height: 1.55; }
.wd-pop-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
@media (max-width: 720px) {
  .plan-steps { grid-template-columns: 1fr; }
}
'''
if '.plan-card' not in s:
    s = s.rstrip() + extra
    open(p, 'w', encoding='utf-8', newline='').write(s)
    print('css appended')
else:
    print('css already present')
