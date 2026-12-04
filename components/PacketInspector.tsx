'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Lesson, MetricValue, Scene, Step } from '../src/types';
import { GlossaryHtml } from './Glossary';

type Tab = 'story' | 'raw' | 'timeline';

function metricText(v: MetricValue | undefined): string {
  if (v === undefined) return '—';
  return typeof v === 'string' ? v : v.v;
}

function traceRaw(scene: Scene): string {
  const trace = scene.entities.trace;
  if (trace?.lines?.length) return trace.lines.join('\n');
  if (trace?.title) return trace.title;
  return '';
}

export default function PacketInspector({
  lesson,
  stepIndex,
  step,
  values,
  scene,
}: {
  lesson: Lesson;
  stepIndex: number;
  step: Step;
  values: Record<string, MetricValue>;
  scene: Scene;
}) {
  const t = useTranslations();
  const [tab, setTab] = useState<Tab>('story');
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raw = traceRaw(scene) || step.body.join('\n').replace(/<[^>]+>/g, '');

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = () => {
    const text = tab === 'raw' ? raw : step.body.map((p) => p.replace(/<[^>]+>/g, '')).join('\n\n');
    void navigator.clipboard?.writeText(text);
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="inspector-card">
      <div className="inspector-head">
        <span>{t('inspector.title')}</span>
        <button type="button" className="btn small inspector-copy" onClick={copy}>
          {copied ? t('inspector.copied') : t('inspector.copy')}
        </button>
      </div>
      <div className="inspector-tabs" role="tablist">
        {(
          [
            ['story', t('inspector.summary')],
            ['raw', t('inspector.raw')],
            ['timeline', t('inspector.timeline')],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? 'is-on' : ''}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="inspector-panel">
        {tab === 'story' && (
          <ul className="inspector-fields">
            {lesson.metrics.map((m) => (
              <li key={m.id}>
                <span>{m.label}</span>
                <strong>{metricText(values[m.id])}</strong>
              </li>
            ))}
            {step.callout && (
              <li className="inspector-callout">
                <span>{t('inspector.note')}</span>
                <span><GlossaryHtml html={step.callout.text} /></span>
              </li>
            )}
          </ul>
        )}
        {tab === 'raw' && <pre className="inspector-raw">{raw}</pre>}
        {tab === 'timeline' && (
          <ol className="inspector-timeline">
            {lesson.steps.slice(0, stepIndex + 1).map((s, i) => {
              const pct = Math.max(12, Math.round(((i + 1) / lesson.steps.length) * 100));
              return (
                <li key={i}>
                  <div className="inspector-tl-row">
                    <span className="inspector-tl-i">{i + 1}</span>
                    <span className="inspector-tl-label">{s.short}</span>
                    <span className="inspector-tl-ch">{t(`chapter.${s.chapter}`)}</span>
                  </div>
                  <div className="inspector-tl-bar">
                    <i className={`ch-${s.chapter}`} style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}