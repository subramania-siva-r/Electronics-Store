"use client";

import { useMemo, useState } from "react";

const PRESET_TIP_PERCENTAGES = [10, 15, 20, 25] as const;

function parseNonNegativeNumber(value: string) {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

export default function TipCalculator() {
  const [billInput, setBillInput] = useState("");
  const [peopleInput, setPeopleInput] = useState("1");
  const [selectedPresetTip, setSelectedPresetTip] = useState<number | null>(15);
  const [customTipInput, setCustomTipInput] = useState("");

  const billAmount = parseNonNegativeNumber(billInput);
  const peopleCountRaw = parseNonNegativeNumber(peopleInput);
  const peopleCount = peopleCountRaw !== null ? Math.max(1, Math.floor(peopleCountRaw)) : null;

  const activeTipPercentage = useMemo(() => {
    if (customTipInput.trim() !== "") {
      const customTip = parseNonNegativeNumber(customTipInput);
      return customTip;
    }

    return selectedPresetTip;
  }, [customTipInput, selectedPresetTip]);

  const tipAmount = useMemo(() => {
    if (billAmount === null || activeTipPercentage === null) {
      return null;
    }

    return billAmount * (activeTipPercentage / 100);
  }, [billAmount, activeTipPercentage]);

  const totalAmount = useMemo(() => {
    if (billAmount === null || tipAmount === null) {
      return null;
    }

    return billAmount + tipAmount;
  }, [billAmount, tipAmount]);

  const perPersonAmount = useMemo(() => {
    if (totalAmount === null || peopleCount === null || peopleCount <= 0) {
      return null;
    }

    // Round up to nearest cent as requested.
    return Math.ceil((totalAmount / peopleCount) * 100) / 100;
  }, [peopleCount, totalAmount]);

  const isUsingCustomTip = customTipInput.trim() !== "";

  function handlePresetSelect(percentage: number) {
    setSelectedPresetTip(percentage);
    setCustomTipInput("");
  }

  function handleReset() {
    setBillInput("");
    setPeopleInput("1");
    setSelectedPresetTip(15);
    setCustomTipInput("");
  }

  function formatCurrency(value: number | null) {
    if (value === null) {
      return "--";
    }

    return `₹${value.toFixed(2)}`;
  }

  return (
    <section
      id="tip-calculator"
      className="rounded-xl border border-zinc-300 p-6 dark:border-zinc-700"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Exercise 1: Tip Calculator</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Practice managing related state with derived values.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer rounded-md border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Bill amount</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={billInput}
              onChange={(event) => setBillInput(event.target.value)}
              placeholder="e.g. 1250"
              className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700"
            />
          </label>

          <div className="space-y-2">
            <p className="text-sm font-medium">Tip percentage</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_TIP_PERCENTAGES.map((percentage) => {
                const isActive = !isUsingCustomTip && selectedPresetTip === percentage;

                return (
                  <button
                    key={percentage}
                    type="button"
                    onClick={() => handlePresetSelect(percentage)}
                    className={`cursor-pointer rounded-md border px-3 py-2 text-sm transition ${
                      isActive
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
                    }`}
                  >
                    {percentage}%
                  </button>
                );
              })}
            </div>
          </div>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Custom tip (%)</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={customTipInput}
              onChange={(event) => setCustomTipInput(event.target.value)}
              placeholder="Enter custom tip"
              className={`w-full rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 ${
                isUsingCustomTip ? "border-blue-600" : "border-zinc-300 dark:border-zinc-700"
              }`}
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Number of people</span>
            <input
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={peopleInput}
              onChange={(event) => setPeopleInput(event.target.value)}
              placeholder="e.g. 3"
              className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700"
            />
          </label>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">Summary</h3>

          <dl className="mt-3 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt>Tip %</dt>
              <dd>{activeTipPercentage !== null ? `${activeTipPercentage}%` : "--"}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Tip amount</dt>
              <dd>{formatCurrency(tipAmount)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Total amount</dt>
              <dd className="font-semibold">{formatCurrency(totalAmount)}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <dt>Total per person (rounded up)</dt>
              <dd className="text-base font-bold">{formatCurrency(perPersonAmount)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}