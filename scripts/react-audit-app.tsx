/**
 * React fixture app for scripts/react-audit.mjs.
 * Mounts the real reference implementations from
 * references/r-ui-compound-components.tsx (no showcase clones) so the
 * audit can drive their actual keyboard flows in Chrome.
 */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CommandPalette,
  DataTable,
  DatePicker,
  SearchableSelect,
  Select,
} from '../references/r-ui-compound-components';

type Row = { id: string; node: string; p95: number };

const TABLE_ROWS: Row[] = [
  { id: 'eu1', node: 'edge-eu-01', p95: 142 },
  { id: 'us1', node: 'edge-us-01', p95: 96 },
  { id: 'batch', node: 'batch-runner-03', p95: 320 },
];

function App() {
  const [sel, setSel] = useState('eu');
  const [searchVal, setSearchVal] = useState('amelia');
  const [date, setDate] = useState<string | null>('2026-12-10');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteResult, setPaletteResult] = useState('');
  const [sortKey, setSortKey] = useState('p95');
  const [sortAsc, setSortAsc] = useState(true);

  const sortedRows = [...TABLE_ROWS].sort((a, b) =>
    sortAsc ? a.p95 - b.p95 : b.p95 - a.p95,
  );

  return (
    <main style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 560 }}>
      <h1>React fixture</h1>

      <section id="fixture-select">
        <h2>Select</h2>
        <Select value={sel} onChange={setSel} label="Region">
          <Select.Trigger placeholder="Choose region" />
          <Select.Content>
            <Select.Option value="eu">Europe (eu-west)</Select.Option>
            <Select.Option value="us">United States (us-east)</Select.Option>
            <Select.Option value="ap">Asia Pacific (ap-south)</Select.Option>
          </Select.Content>
        </Select>
        <div id="selectValue">{sel}</div>
      </section>

      <section id="fixture-searchable">
        <h2>SearchableSelect</h2>
        <SearchableSelect
          label="Assignee"
          value={searchVal}
          onChange={setSearchVal}
          options={[
            { value: 'amelia', label: 'Amelia Mahesa — ops' },
            { value: 'rafi', label: 'Rafi Cahyadi — platform' },
            { value: 'bagus', label: 'Bagus Prasetyo — sre' },
          ]}
        />
        <div id="searchableValue">{searchVal}</div>
      </section>

      <section id="fixture-datepicker">
        <h2>DatePicker</h2>
        <DatePicker value={date} onChange={setDate} label="Maintenance date" />
        <div id="dateValue">{date ?? 'none'}</div>
      </section>

      <section id="fixture-command">
        <h2>CommandPalette</h2>
        <button type="button" id="openPaletteBtn" onClick={() => setPaletteOpen(true)}>
          Open command palette
        </button>
        <div id="paletteValue">{paletteResult || 'none'}</div>
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          items={[
            { id: 'dash', label: 'Open telemetry dashboard', onSelect: () => setPaletteResult('dashboard') },
            { id: 'bill', label: 'Billing & quota', group: 'Actions', onSelect: () => setPaletteResult('billing') },
            { id: 'fleet', label: 'Edge fleet nodes', group: 'Navigate', onSelect: () => setPaletteResult('fleet') },
          ]}
        />
      </section>

      <section id="fixture-datatable">
        <h2>DataTable</h2>
        <DataTable<Row>
          columns={[
            { key: 'node', header: 'Node' },
            { key: 'p95', header: 'p95 latency', sortable: true, numeric: true },
          ]}
          rows={sortedRows}
          sortKey={sortKey}
          sortAsc={sortAsc}
          onSort={(key) => {
            if (key === sortKey) setSortAsc((v) => !v);
            else {
              setSortKey(key);
              setSortAsc(true);
            }
          }}
        />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
