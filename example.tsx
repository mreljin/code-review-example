type Props = {
  items: any[];
  onItemClick?: Function;
  loading?: Boolean;
  variant?: string;
};

export const ItemList = ({
  items,
  onItemClick,
  loading,
  variant,
}: Props) => {
  if (loading) {
    return <div>Loading...</div>;
  }

  if (!items) {
    return <div>No items</div>;
  }

  return (
    <div>
      {items.map((item, index) => (
        <div
          key={index}
          className={`item item-${variant}`}
          onClick={() => onItemClick && onItemClick(item)}
          style={{
            cursor: 'pointer',
            padding: '10px',
            borderBottom: '1px solid #ccc',
          }}
        >
          <div>{item.label}</div>

          {item.description && (
            <div style={{ fontSize: 12 }}>
              {item.description}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
