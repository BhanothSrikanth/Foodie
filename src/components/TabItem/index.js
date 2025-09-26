import "./index.css";

const TabItem = (props) => {
  const { tabItemDetails, onClickTab } = props;
  const { name } = tabItemDetails;
  return (
    <li>
      <button type="button" onClick={() => onClickTab(name)} className="tabitem-button">
        {name}
      </button>
    </li>
  );
};

export default TabItem;
