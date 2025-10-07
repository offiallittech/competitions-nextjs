import { List, AutoSizer } from "react-virtualized";

const VirtualizedList = ({
  childeren,
  height,
  width,
  rowHeight,
  rowCount,
  rowRenderer,
  overscanRowCount = 10,
}) => {
  return (
    <List
      height={height}
      width={width}
      rowCount={rowCount}
      rowHeight={rowHeight}
      rowRenderer={rowRenderer}
      overscanRowCount={overscanRowCount}
    />
  );
};

export default VirtualizedList;
