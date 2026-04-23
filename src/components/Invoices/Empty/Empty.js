import empty from "../../../images/assets/illustration-empty.svg";

const Empty = () => {
  return (
    <div className="invoices__empty-wrap">
      <img className="invoices__empty-img" src={empty} alt="No invoices found"></img>

      <div className="invoices__empty-title-wrap">
        <p className="invoices__empty-title">Nothing to show here</p>
        <p className="invoices__empty-text">
          {" "}
          Hit the New Invoice button to create your first invoice and get the ball rolling
        </p>
      </div>
    </div>
  );
};
export default Empty;
