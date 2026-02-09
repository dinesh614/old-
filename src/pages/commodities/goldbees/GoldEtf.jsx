import {
  DataTable,
  Column,
  Button,
  InputNumber,
  FloatLabel,
  Card,
} from "../../../components/ui/primereact";
import React, { useState, useEffect } from "react";

import { useToast } from "../../../components/services/ToastContext";
import { addCommodity, getCommodities } from "../../../services/authServices";


import './gold.css'

const GoldEtf = () => {
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);
  const [investedAmount, setInvestedAmount] = useState(0);
  const [products, setProducts] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    setInvestedAmount(qty * price);
  }, [price]);

  useEffect(() => {
    const fetchCommodities = async () => {
      try {
        const resp = await getCommodities({ asset_name: "GoldBees" });
        console.log("resp", resp.data.message);

        if (resp?.data?.success === true) {
          setProducts(resp.data.message);
        } else {
          showToast("info", "Validation Failed", resp?.data?.message);
        }
      } catch (error) {
        console.error(error);
        showToast("error", "Error", "Failed to load data");
      }
    };

    fetchCommodities();
  }, []);

const handleAdd = async (e) => {
  e.preventDefault();
  try {
    const res = await addCommodity({
      asset_name: "GoldBees",
      transaction_type: "buy",
      quantity: qty,
      buy_price: price,
      total_investment: investedAmount,
    });

    if (res.status === 200) {
      setQty(0);
      setPrice(0);
      setInvestedAmount(0);

      // 🔥 fetch latest data
      const latest = await getCommodities({ asset_name: "GoldBees" });
      if (latest?.data?.success) {
        setProducts(latest.data.message);
      }
    }
  } catch (err) {
    console.error(err);
    showToast("error", "Error", "Failed to add commodity");
  }
};

  const handleClear = (e) => {
    e.preventDefault();
    setQty(0);
    setPrice(0);
    setInvestedAmount(0);
  };

  const actionTemplate = (rowData) => {
  return (
    <div className="flex gap-2">
      <Button
        className="p-button-rounded p-button-success"
        label="Edit"
        onClick={() => handleEdit(rowData)}
      />
      <Button
        className="p-button-rounded p-button-danger"
        label="Sell"
        onClick={() => handleDelete(rowData)}
      />
    </div>
  );
};


  return (
    <div className="card">
        
         
         <Card title="Gold ETF">
      <div className="flex align-items-end gap-3 flex-wrap mb-7">
        <FloatLabel>
          <InputNumber
            id="qty"
            className="mr-2"
            value={qty}
            onChange={(e) => setQty(e.value)}
          ></InputNumber>
          <label htmlFor="qty">Qty</label>
        </FloatLabel>
        <FloatLabel>
          <InputNumber
            id="price"
            className="mr-2"
            value={price}
            onChange={(e) => setPrice(e.value)}
            minFractionDigits={2}
            maxFractionDigits={5}
            mode="currency"
            currency="INR"
          ></InputNumber>
          <label htmlFor="price">Price</label>
        </FloatLabel>
        <FloatLabel>
          <InputNumber
            id="investedAmount"
            className="mr-2"
            value={investedAmount}
            minFractionDigits={2}
            maxFractionDigits={5}
            mode="currency"
            currency="INR"
          ></InputNumber>
          <label htmlFor="investedAmount">Invested Amount</label>
        </FloatLabel>
        <Button
          icon="pi pi-plus"
          className="p-button-rounded p-button-success"
          label="Add"
          onClick={handleAdd}
        ></Button>
        <Button
          icon="pi pi-eraser"
          className="p-button-rounded p-button-error"
          label="Clear"
          onClick={handleClear}
        ></Button>
      </div>
        </Card>
<Card>
        <div className="table-wrapper">
      <DataTable value={products} tableStyle={{ minWidth: "50rem" }}>
        <Column field="buy_date" header="Date"></Column>
        <Column field="quantity" header="Quantity"></Column>
        <Column field="buy_price" header="Buy Price"></Column>
        <Column field="total_investment" header="Invested Amount"></Column>
        <Column field="currentPrice" header="Current Price"></Column>
        <Column field="buy_charges" header="Buy Charges"></Column>
        <Column field="sell_charges" header="Sell Charges"></Column>
        <Column field="profit_loss" header="Profit / Loss"></Column>
        <Column field="return_percentage" header="Return %"></Column>
        <Column  header="Actions" body={actionTemplate}   />
      </DataTable>
      </div>
      </Card>
    </div>
  );
};

export default GoldEtf;
