import React from "react";

/*
 * "Select all items" + "Delete selected items" bar.
 * Selection is local page state used for bulk removal.
 */
const SelectionBar = ({ allSelected, someSelected, selectedCount, onToggleAll, onDeleteSelected }) => (
  <div className="c4cart__selectbar">
    <label className="c4cart__select">
      <input
        type="checkbox"
        checked={allSelected}
        ref={(el) => {
          if (el) el.indeterminate = !allSelected && someSelected;
        }}
        onChange={onToggleAll}
      />
      <span className="c4cart__tick" aria-hidden="true" />
      <span className="c4cart__selectbar-label">Select all items</span>
    </label>

    <button
      type="button"
      className="c4cart__linkbtn"
      onClick={onDeleteSelected}
      disabled={!selectedCount}
    >
      Delete selected items
      {selectedCount ? ` (${selectedCount})` : ""}
    </button>
  </div>
);

export default SelectionBar;
