import { expenses } from "../Data";

const TableBody = () => {
  return (
    <>
      {expenses.map((item) => (
        <div key={item.id} className="tbody">
          <span className="body-item">
            <span className="header-for-mobile">Name</span>
            {item.name}
          </span>
          <span className="body-item">
            <span className="header-for-mobile">Amount</span>
            Rs. {item.amount}
          </span>
          <span className="body-item">
            <span className="header-for-mobile">Date</span>
            {item.date}
          </span>
          <span className="body-item">
            <span className="header-for-mobile">Category</span>
            {item.category}
          </span>
        </div>
      ))}
    </>
  );
};

export default TableBody;
