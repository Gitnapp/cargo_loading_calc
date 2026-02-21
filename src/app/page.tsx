"use client";

import { useState } from "react";

type Dimensions = [number, number, number];

interface PackingResult {
  maxItems: number;
  orientation: Dimensions | null;
  arrangement: Dimensions | null;
  boxSize: Dimensions | null;
  volume: number | null;
  totalPcs: number | null;
  totalWeight: number | null;
  limitingFactor: "weight" | "volume" | null;
}

function packingAlgorithm(
  maxBoxDim: Dimensions,
  maxWeight: number,
  itemDim: Dimensions,
  itemWeight: number
): PackingResult {
  const orientations: Dimensions[] = [
    [itemDim[0], itemDim[1], itemDim[2]],
    [itemDim[0], itemDim[2], itemDim[1]],
    [itemDim[1], itemDim[0], itemDim[2]],
    [itemDim[1], itemDim[2], itemDim[0]],
    [itemDim[2], itemDim[0], itemDim[1]],
    [itemDim[2], itemDim[1], itemDim[0]],
  ];

  const best: PackingResult = {
    maxItems: 0,
    orientation: null,
    arrangement: null,
    boxSize: null,
    volume: null,
    totalPcs: null,
    totalWeight: null,
    limitingFactor: null,
  };

  const maxItemsByWeight = Math.floor(maxWeight / itemWeight);

  for (const orientation of orientations) {
    const [l, w, h] = orientation;
    const maxCounts = [
      Math.floor(maxBoxDim[0] / l),
      Math.floor(maxBoxDim[1] / w),
      Math.floor(maxBoxDim[2] / h),
    ];

    for (let x = 1; x <= maxCounts[0]; x++) {
      for (let y = 1; y <= maxCounts[1]; y++) {
        for (let z = 1; z <= maxCounts[2]; z++) {
          const count = x * y * z;
          if (count > maxItemsByWeight) continue;

          const boxL = x * l;
          const boxW = y * w;
          const boxH = z * h;

          if (boxL <= maxBoxDim[0] && boxW <= maxBoxDim[1] && boxH <= maxBoxDim[2]) {
            if (count > best.maxItems) {
              best.maxItems = count;
              best.orientation = orientation;
              best.arrangement = [x, y, z];
              best.boxSize = [boxL, boxW, boxH];
              best.volume = boxL * boxW * boxH;
              best.totalPcs = count;
              best.totalWeight = count * itemWeight;
              best.limitingFactor = count === maxItemsByWeight ? "weight" : "volume";
            }
          }
        }
      }
    }
  }

  return best;
}

export default function Home() {
  const [boxLength, setBoxLength] = useState<number>(600);
  const [boxWidth, setBoxWidth] = useState<number>(600);
  const [boxHeight, setBoxHeight] = useState<number>(600);
  const [maxWeight, setMaxWeight] = useState<number>(20000);

  const [itemLength, setItemLength] = useState<number>(201);
  const [itemWidth, setItemWidth] = useState<number>(41);
  const [itemHeight, setItemHeight] = useState<number>(83);
  const [itemWeight, setItemWeight] = useState<number>(250);

  const result = packingAlgorithm(
    [boxLength, boxWidth, boxHeight],
    maxWeight,
    [itemLength, itemWidth, itemHeight],
    itemWeight
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Cargo Loading Calculator
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Optimize your box packing arrangements
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 bg-gray-50 border-r border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Parameters</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">Box Dimensions (mm)</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Length</label>
                      <input type="number" value={boxLength} onChange={(e) => setBoxLength(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Width</label>
                      <input type="number" value={boxWidth} onChange={(e) => setBoxWidth(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Height</label>
                      <input type="number" value={boxHeight} onChange={(e) => setBoxHeight(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">Box Constraints</h3>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Max Weight (g)</label>
                    <input type="number" value={maxWeight} onChange={(e) => setMaxWeight(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>

                <hr className="border-gray-200" />

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">Item Dimensions (mm)</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Length</label>
                      <input type="number" value={itemLength} onChange={(e) => setItemLength(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Width</label>
                      <input type="number" value={itemWidth} onChange={(e) => setItemWidth(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Height</label>
                      <input type="number" value={itemHeight} onChange={(e) => setItemHeight(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">Item Details</h3>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Weight (g)</label>
                    <input type="number" value={itemWeight} onChange={(e) => setItemWeight(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-white">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Packing Results</h2>
              
              {result.totalPcs ? (
                <div className="space-y-6">
                  <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                    <div className="text-center">
                      <span className="block text-sm font-medium text-blue-800 uppercase tracking-wider mb-1">Total Items</span>
                      <span className="text-5xl font-black text-blue-600">{result.totalPcs} pcs</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Limiting Factor</span>
                      <span className="text-lg font-bold text-gray-900 capitalize">{result.limitingFactor}</span>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Weight</span>
                      <span className="text-lg font-bold text-gray-900">{(result.totalWeight! / 1000).toFixed(2)} kg</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Box Used Volume</span>
                      <span className="font-medium text-gray-900">{(result.volume! / 1000000).toFixed(2)} L</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Box Used Size</span>
                      <span className="font-medium text-gray-900">{result.boxSize![0]} × {result.boxSize![1]} × {result.boxSize![2]} mm</span>
                    </div>

                    <div className="pt-2">
                      <span className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Placement Layout (Count × Item Edge)</span>
                      <div className="grid grid-cols-1 gap-2">
                        <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                          <span className="text-xs font-bold text-gray-500 uppercase w-16">X-Axis</span>
                          <span className="font-mono text-sm text-gray-900 flex-1 text-center">
                            {result.arrangement![0]}<span className="text-xs text-gray-400 mx-1">pcs</span>
                            <span className="text-gray-300 mx-1">×</span>
                            {result.orientation![0]}<span className="text-xs text-gray-400 mx-1">mm</span>
                          </span>
                          <span className="font-mono text-sm font-medium text-gray-700 w-16 text-right">
                            {result.boxSize![0]}<span className="text-xs text-gray-400 ml-1">mm</span>
                          </span>
                        </div>
                        <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                          <span className="text-xs font-bold text-gray-500 uppercase w-16">Y-Axis</span>
                          <span className="font-mono text-sm text-gray-900 flex-1 text-center">
                            {result.arrangement![1]}<span className="text-xs text-gray-400 mx-1">pcs</span>
                            <span className="text-gray-300 mx-1">×</span>
                            {result.orientation![1]}<span className="text-xs text-gray-400 mx-1">mm</span>
                          </span>
                          <span className="font-mono text-sm font-medium text-gray-700 w-16 text-right">
                            {result.boxSize![1]}<span className="text-xs text-gray-400 ml-1">mm</span>
                          </span>
                        </div>
                        <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                          <span className="text-xs font-bold text-gray-500 uppercase w-16">Z-Axis</span>
                          <span className="font-mono text-sm text-gray-900 flex-1 text-center">
                            {result.arrangement![2]}<span className="text-xs text-gray-400 mx-1">pcs</span>
                            <span className="text-gray-300 mx-1">×</span>
                            {result.orientation![2]}<span className="text-xs text-gray-400 mx-1">mm</span>
                          </span>
                          <span className="font-mono text-sm font-medium text-gray-700 w-16 text-right">
                            {result.boxSize![2]}<span className="text-xs text-gray-400 ml-1">mm</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  <p>No valid arrangement found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
