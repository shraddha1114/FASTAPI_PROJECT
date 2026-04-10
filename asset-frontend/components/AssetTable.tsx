"use client";

import { useEffect, useState } from "react";
import { getAssets } from "../services/assetService";

export default function AssetTable() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    getAssets().then(setAssets);
  }, []);

  return (
    <div>
      <h2>Assets</h2>
      <pre>{JSON.stringify(assets, null, 2)}</pre>
    </div>
  );
}