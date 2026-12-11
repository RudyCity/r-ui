/**
 * React fixture app for scripts/react-audit.mjs.
 * Mounts the real reference implementations from
 * references/r-ui-compound-components.tsx (no showcase clones) so the
 * audit can drive their actual keyboard flows in Chrome.
 */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Accordion,
  CheckboxGroup,
  ColorSwatchPicker,
  Combobox,
  CommandPalette,
  DataTable,
  DatePicker,
  Drawer,
  DropdownMenu,
  Dropzone,
  DualRangeSlider,
  Modal,
  MultiSelect,
  NumberStepper,
  OtpInput,
  RadioCardGroup,
  SearchableSelect,
  SegmentedControl,
  Select,
  SliderField,
  SwitchField,
  Tabs,
  TagInput,
  TimePicker,
  TreeView,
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
  const [multiValues, setMultiValues] = useState<string[]>(['eu']);
  const [comboValue, setComboValue] = useState('');
  const [createdValue, setCreatedValue] = useState('');
  const [timeValue, setTimeValue] = useState('09:00');
  const [treeSelected, setTreeSelected] = useState('eu1');
  const [tabValue, setTabValue] = useState('overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [checkValues, setCheckValues] = useState<string[]>(['email']);
  const [switchOn, setSwitchOn] = useState(false);
  const [sliderValue, setSliderValue] = useState(40);
  const [dualRange, setDualRange] = useState<[number, number]>([20, 80]);
  const [tags, setTags] = useState<string[]>(['edge', 'prod']);
  const [stepValue, setStepValue] = useState(2);
  const [otpValue, setOtpValue] = useState('');
  const [swatchValue, setSwatchValue] = useState('#38bdf8');
  const [dropFiles, setDropFiles] = useState<Array<{ id: string; name: string; size: number }>>([]);
  const [segmentValue, setSegmentValue] = useState('7d');
  const [radioValue, setRadioValue] = useState('auto');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuResult, setMenuResult] = useState('');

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

      <section id="fixture-multiselect">
        <h2>MultiSelect</h2>
        <MultiSelect
          label="Regions"
          options={[
            { value: 'eu', label: 'Europe (eu-west)' },
            { value: 'us', label: 'United States (us-east)' },
            { value: 'ap', label: 'Asia Pacific (ap-south)' },
          ]}
          selectedValues={multiValues}
          onChange={setMultiValues}
        />
        <div id="multiValue">{multiValues.join(',') || 'none'}</div>
      </section>

      <section id="fixture-combobox">
        <h2>Combobox</h2>
        <Combobox
          label="Home region"
          options={[
            { value: 'eu', label: 'Europe (eu-west)' },
            { value: 'us', label: 'United States (us-east)' },
            { value: 'ap', label: 'Asia Pacific (ap-south)' },
          ]}
          value={comboValue}
          onChange={setComboValue}
          onCreateOption={(v) => setCreatedValue(v)}
        />
        <div id="comboValue">{comboValue || 'none'}</div>
        <div id="createdValue">{createdValue || 'none'}</div>
      </section>

      <section id="fixture-timepicker">
        <h2>TimePicker</h2>
        <TimePicker value={timeValue} onChange={setTimeValue} />
        <div id="timeValue">{timeValue}</div>
      </section>

      <section id="fixture-treeview">
        <h2>TreeView</h2>
        <TreeView
          selectedId={treeSelected}
          onSelect={setTreeSelected}
          nodes={[
            {
              id: 'eu',
              label: 'eu-west-1a',
              children: [
                { id: 'eu1', label: 'edge-eu-01' },
                { id: 'eu2', label: 'edge-eu-02' },
              ],
            },
            { id: 'us', label: 'us-east-1', children: [{ id: 'us1', label: 'edge-us-01' }] },
          ]}
        />
        <div id="treeValue">{treeSelected}</div>
      </section>

      <section id="fixture-tabs">
        <h2>Tabs</h2>
        <Tabs
          value={tabValue}
          onChange={setTabValue}
          items={[
            { id: 'overview', label: 'Overview' },
            { id: 'telemetry', label: 'Telemetry' },
            { id: 'access', label: 'Access' },
          ]}
        />
        <div id="tabValue">{tabValue}</div>
      </section>

      <section id="fixture-modal">
        <h2>Modal</h2>
        <button type="button" id="openModalBtn" onClick={() => setModalOpen(true)}>
          Open modal
        </button>
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          <Modal.Header>
            <Modal.Title>Delete gateway draft</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Draft gateway gw-19 will be removed permanently.</p>
          </Modal.Body>
          <Modal.Footer>
            <Modal.Close>Cancel</Modal.Close>
          </Modal.Footer>
        </Modal>
      </section>

      <section id="fixture-checkboxgroup">
        <h2>CheckboxGroup</h2>
        <CheckboxGroup
          label="Alert channels"
          options={[
            { value: 'email', label: 'Email alerts' },
            { value: 'pager', label: 'PagerDuty service' },
          ]}
          selectedValues={checkValues}
          onChange={setCheckValues}
        />
        <div id="checkValue">{checkValues.join(',') || 'none'}</div>
      </section>

      <section id="fixture-switch">
        <h2>SwitchField</h2>
        <SwitchField title="Auto-restart on failure" checked={switchOn} onChange={setSwitchOn} />
        <div id="switchValue">{String(switchOn)}</div>
      </section>

      <section id="fixture-slider">
        <h2>SliderField + DualRangeSlider</h2>
        <SliderField label="Latency budget" value={sliderValue} onChange={setSliderValue} unit="ms" />
        <div id="sliderValue">{sliderValue}</div>
        <DualRangeSlider label="Window" value={dualRange} onChange={setDualRange} unit="ms" />
        <div id="dualValue">{dualRange.join('-')}</div>
      </section>

      <section id="fixture-taginput">
        <h2>TagInput</h2>
        <TagInput label="Tags" tags={tags} onChange={setTags} />
        <div id="tagValue">{tags.join(',') || 'none'}</div>
      </section>

      <section id="fixture-stepper">
        <h2>NumberStepper</h2>
        <NumberStepper label="Replicas" value={stepValue} onChange={setStepValue} min={0} max={10} />
        <div id="stepValue">{stepValue}</div>
      </section>

      <section id="fixture-otp">
        <h2>OtpInput</h2>
        <OtpInput label="Verification code" length={4} value={otpValue} onChange={setOtpValue} />
        <div id="otpValue">{otpValue || 'none'}</div>
      </section>

      <section id="fixture-swatch">
        <h2>ColorSwatchPicker</h2>
        <ColorSwatchPicker
          label="Accent"
          value={swatchValue}
          onChange={setSwatchValue}
          swatches={[
            { value: '#38bdf8', label: 'Sky' },
            { value: '#10b981', label: 'Emerald' },
            { value: '#f43f5e', label: 'Rose' },
          ]}
        />
        <div id="swatchValue">{swatchValue}</div>
      </section>

      <section id="fixture-dropzone">
        <h2>Dropzone</h2>
        <Dropzone
          files={dropFiles}
          onFilesAdded={(list) =>
            setDropFiles((prev) => [
              ...prev,
              ...Array.from(list).map((f, i) => ({ id: `${f.name}-${prev.length + i}`, name: f.name, size: f.size })),
            ])
          }
          onRemoveFile={(id) => setDropFiles((prev) => prev.filter((f) => f.id !== id))}
        />
        <div id="dropValue">{dropFiles.map((f) => f.name).join(',') || 'none'}</div>
      </section>

      <section id="fixture-accordion">
        <h2>Accordion</h2>
        <Accordion
          items={[
            { id: 'retention', title: 'Retention policy', content: 'Telemetry retained 30 days hot.' },
            { id: 'encryption', title: 'Encryption at rest', content: 'AES-256 with per-tenant keys.' },
          ]}
        />
      </section>

      <section id="fixture-segmented">
        <h2>SegmentedControl</h2>
        <SegmentedControl
          value={segmentValue}
          onChange={setSegmentValue}
          options={[
            { value: '24h', label: '24h' },
            { value: '7d', label: '7d' },
            { value: '30d', label: '30d' },
          ]}
        />
        <div id="segmentValue">{segmentValue}</div>
      </section>

      <section id="fixture-radiogroup">
        <h2>RadioCardGroup</h2>
        <RadioCardGroup
          value={radioValue}
          onChange={setRadioValue}
          options={[
            { value: 'auto', label: 'Automatic rollout' },
            { value: 'manual', label: 'Manual approval' },
          ]}
        />
        <div id="radioValue">{radioValue}</div>
      </section>

      <section id="fixture-drawer">
        <h2>Drawer</h2>
        <button type="button" id="openDrawerBtn" onClick={() => setDrawerOpen(true)}>
          Open inspector
        </button>
        <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} title="Node inspector">
          <p>edge-eu-01 details</p>
        </Drawer>
      </section>

      <section id="fixture-dropdown">
        <h2>DropdownMenu</h2>
        <DropdownMenu
          triggerLabel="Node actions"
          items={[
            { id: 'restart', label: 'Restart node', onSelect: () => setMenuResult('restart') },
            { id: 'drain', label: 'Drain traffic', onSelect: () => setMenuResult('drain') },
          ]}
        />
        <div id="menuValue">{menuResult || 'none'}</div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
