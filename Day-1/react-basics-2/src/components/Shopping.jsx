import { useState } from "react";
import "../App.css";

const Shopping = () => {
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(5);
  const [totalAmount, setTotalAmount] = useState(0);
  const [gst, setGst] = useState(0);
  const [finalBill, setFinalBill] = useState(0);
  const [result, setResult] = useState(false);

  const handleCalculate = () => {
    const total = quantity * price;
    const d = total * (discount / 100);
    const g = total * (10 / 100);
    const bill = total - d + g;
    setTotalAmount(total);
    setDiscount(d);
    setGst(g);
    setFinalBill(bill);
    setResult(true);
  };

  return (
    <div className="container">
      <h2>Shopping Bill Calculator</h2>

      <div className="form-group">
        <label>Enter Quantity:</label>
        <input
          type="number"
          placeholder="Enter quantity"
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Enter Price:</label>
        <input
          type="number"
          placeholder="Enter price"
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Select Discount:</label>
        <select onChange={(e) => setDiscount(e.target.value)}>
          <option value={5}>5%</option>
          <option value={10}>10%</option>
        </select>
      </div>

      <button onClick={handleCalculate}>Calculate</button>

      <div className="result">
        {result && (
          <>
            <p>Total Amount: {totalAmount.toFixed(2)}</p>
            <p>Discount: {discount.toFixed(2)}%</p>
            <p>GST: {gst.toFixed(2)}</p>
            <p>Final Bill: {finalBill.toFixed(2)}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default Shopping;
