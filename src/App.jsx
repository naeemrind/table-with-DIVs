import TableBody from "./components/TableBody";
import TableHeader from "./components/TableHeader";

const index = () => {
  return (
    <>
      <div className="main p-2 md:p-6">
        <div className="TABLE_PARENT">
          <TableHeader />
          <TableBody />
        </div>
      </div>
    </>
  );
};

export default index;
