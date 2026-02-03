/*
 * Shared data helpers for the ARC Raiders recycle helper app.
 *
 * This module imports the static item data from a JSON file and provides
 * convenient functions for retrieving all items, looking up an item by ID,
 * and finding all items that produce a given material when recycled. The
 * ranking logic (sorting by quantity per recycle) lives here so that API
 * routes and pages can remain thin and focused on presentation.
 */
import itemsData from '@/data/items.json';

// The shape of each item can vary depending on which data source you use.
// Sample data shipped with this project uses `recycleOutputs`, but the
// RaidTheory dataset uses `recyclesInto` and `salvagesInto`. We define a
// flexible type to encompass both formats. When you run the build-data
// script on the RaidTheory dataset, your items will have the `recyclesInto`
// field. When using the small sample data, `recycleOutputs` will be
// present instead.
export type RecycleOutput = { materialId: string; qty: number };
export type Item = {
  id: string;
  name: string | Record<string, string>;
  description?: Record<string, string> | string;
  type?: string | null;
  rarity?: string | null;
  value?: number | null;
  weightKg?: number | null;
  stackSize?: number | null;
  recyclesInto?: Record<string, number | undefined>;
  salvagesInto?: Record<string, number | undefined>;
  recycleOutputs?: RecycleOutput[];
  image: string;
  updatedAt?: string | null;
};

const typedItems = itemsData as Item[];

/**
 * Return a list of all items. Items can be materials or recycle-able items.
 */
export function getAllItems(): Item[] {
  return typedItems;
}

/**
 * Find an item by its ID. Returns undefined if not found.
 */
export function findItemById(id: string): Item | undefined {
  return typedItems.find((x) => x.id === id);
}

/**
 * Internal helper to compute how many units of the target material are
 * produced per recycle for a given item. Handles both the sample data
 * (`recycleOutputs`) and the RaidTheory data (`recyclesInto`).
 */
function qtyFromItem(item: Item, targetId: string): number {
  // RaidTheory style: recyclesInto is a map of id -> qty
  if (item.recyclesInto) {
    return item.recyclesInto[targetId] || 0;
  }
  // Sample style: recycleOutputs is an array of { materialId, qty }
  if (item.recycleOutputs) {
    const found = item.recycleOutputs.find((o) => o.materialId === targetId);
    return found ? found.qty : 0;
  }
  return 0;
}

/**
 * Given a target material ID, return all items that produce that material when
 * recycled. The result contains the item and the quantity of the target
 * material produced per recycle. Results are sorted descending by quantity.
 */
export function findItemsThatRecycleTo(targetMaterialId: string) {
  const results = typedItems
    .map((item) => {
      const qty = qtyFromItem(item, targetMaterialId);
      if (!qty) return null;
      return { item, qtyPerRecycle: qty };
    })
    .filter(Boolean) as { item: Item; qtyPerRecycle: number }[];
  results.sort((a, b) => b.qtyPerRecycle - a.qtyPerRecycle);
  return results;
}
